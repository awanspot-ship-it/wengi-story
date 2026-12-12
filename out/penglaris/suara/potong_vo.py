"""Potong rekaman/PG_*.wav per baris -> vo/NNN.wav (master, -19 LUFS) + public/wengi/penglaris/vo/NNN.m4a,
gema di public/wengi/penglaris/vo/gema/, lalu tulis film/vo.ts. Butuh rekaman/PG_*.json (transkrip_semua.py).
Bisa dijalankan ulang saat rekaman baru masuk."""
import difflib, json, pathlib, re, subprocess

D = pathlib.Path(__file__).resolve().parent
AKAR = D.parents[2]
R, MASTER = D / "rekaman", D / "vo"
PUB = AKAR / "public/wengi/penglaris/vo"
TS = AKAR / "src/episodes/horor/penglaris/film/vo.ts"
WARGA_WANITA = {9, 14, 90}

# tag gaya yang ikut terbaca: detik di rekaman tokoh (berlaku untuk rekaman 12 Des; kosongkan bila diganti)
BUANG = {"SURYO": [(51.5, 54.3)], "DIRMAN": [(40.9, 43.5), (54.5, 57.4)]}
# rentang tetap (detik di rekaman) untuk hitungan, yang tidak bisa dicocokkan per kata
TETAP = {22: ("SI_KECIL", 0.0, 4.5), 93: ("SI_KECIL", 6.5, 12.77)}
# baris yang dibelah dua karena dipakai dua shot: potong di hening sebelum kata ini
BELAH = {113: "saya"}
GEMA = {22: "kecil", 93: "kecil", 79: "kilas", 83: "kilas"}
ECHO = {"kecil": "aecho=0:1:55|110|190:0.35|0.22|0.12,lowpass=f=5000",
        "kilas": "aecho=0:1:90|230|420:0.30|0.20|0.12,lowpass=f=3000"}

naskah = {}
for l in (D.parent / "naskah.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|\s*([A-Z][A-Z ]*?)\s*\|(.*?)\|(.*?)\|\s*$", l)
    if m:
        n, tokoh = int(m[1]), m[2].replace(" ", "_")
        if tokoh == "WARGA":
            tokoh = "WARGA_WANITA" if n in WARGA_WANITA else "WARGA_PRIA"
        naskah[n] = (tokoh, re.sub(r"\([^)]*\)", "", m[3]).strip())

def polos(s): return re.sub(r"[^a-z0-9]", "", s.lower())
def ff(*a): return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *a], capture_output=True, text=True, check=True).stderr
def lama(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]))

def sunyi(f, d=0.12, db=-40):
    s = ff("-i", str(f), "-af", f"silencedetect=noise={db}dB:d={d}", "-f", "null", "-")
    a = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", s)]
    b = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", s)]
    return list(zip(a, b + [lama(f)] * (len(a) - len(b))))

def sejajar(acuan, dengar):
    """untuk tiap kata acuan: rentang indeks kata dengar yang cocok (per huruf), atau None"""
    a = "".join(polos(w) for w in acuan); b = "".join(polos(w) for w in dengar)
    peta_b = [i for i, w in enumerate(dengar) for _ in polos(w)]
    cocok = {}
    for blok in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blok.size):
            cocok[blok.a + k] = peta_b[blok.b + k]
    out, pos = [], 0
    for w in acuan:
        n = len(polos(w)); kena = [cocok[i] for i in range(pos, pos + n) if i in cocok]; pos += n
        kuat = [i for i in set(kena) if kena.count(i) >= max(min(2, n), n * 0.34)]
        out.append((min(kuat), max(kuat)) if kuat else None)
    return out

def potong(src, a, b, out, rapat=0.8):
    """potong a..b, buang hening tepi, rapatkan hening dalam yang panjang, setel ke -19 LUFS"""
    tmp = out.with_suffix(".tmp.wav")
    ff("-y", "-i", str(src), "-af", f"atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS", "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", str(tmp))
    total, buang, awal, akhir = lama(tmp), [], 0.0, lama(tmp)
    for s, e in sunyi(tmp, 0.05, -42):
        if s <= 0.02: awal = max(0, e - 0.05)
        elif e >= total - 0.02: akhir = min(total, s + 0.15)
        elif e - s > rapat + 0.3: buang.append((s + rapat / 2, e - rapat / 2))
    tepi = [awal, *[t for pr in buang for t in pr], akhir]
    ps = list(zip(tepi[::2], tepi[1::2]))
    bagian = "".join(f"[0]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS[p{i}];" for i, (x, y) in enumerate(ps))
    gab = bagian + "".join(f"[p{i}]" for i in range(len(ps))) + f"concat=n={len(ps)}:v=0:a=1[g]"
    mid = out.with_suffix(".mid.wav")
    ff("-y", "-i", str(tmp), "-filter_complex", gab, "-map", "[g]", "-c:a", "pcm_s16le", str(mid))
    s = ff("-i", str(mid), "-af", "ebur128=peak=true", "-f", "null", "-")
    i = float(re.findall(r"^\s+I:\s+(-?[\d.]+)", s, re.M)[-1])
    puncak = float(re.findall(r"^\s+Peak:\s+(-?[\d.]+)", s, re.M)[-1])
    gain = -19 - i if i > -60 else -4 - puncak  # potongan sangat pendek tidak punya LUFS
    d = lama(mid)
    ff("-y", "-i", str(mid), "-af", f"volume={gain:.2f}dB,alimiter=limit=0.79:level=false,afade=t=in:d=0.01,afade=t=out:st={max(0, d - 0.06):.3f}:d=0.06",
       "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", str(out))
    tmp.unlink(); mid.unlink()

def m4a(src, out, af=None):
    ff("-y", "-i", str(src), *(["-af", af] if af else []), "-c:a", "aac", "-b:a", "192k", str(out))

for folder in (MASTER, PUB, PUB / "gema"):
    folder.mkdir(parents=True, exist_ok=True)
    for f in folder.glob("*.*"):
        if f.suffix in (".wav", ".m4a"): f.unlink()

potongan = {}  # nomor -> (wav sumber, awal, akhir)
for f in sorted(R.glob("PG_*.wav")):
    tokoh = f.stem[3:]
    nomor = [n for n in naskah if naskah[n][0] == tokoh and n not in TETAP]
    if not nomor:
        continue
    if len(nomor) == 1:
        potongan[nomor[0]] = (f, 0.0, lama(f)); continue
    buang = BUANG.get(tokoh, [])
    kata = json.loads(f.with_suffix(".json").read_text(encoding="utf-8"))
    kata = [k for k in kata if not any(a <= (k["s"] + k["e"]) / 2 <= b for a, b in buang)]
    acuan, milik = [], []
    for n in nomor:
        for w in naskah[n][1].split():
            if polos(w): acuan.append(w); milik.append(n)
    rentang = {}
    for n, i in zip(milik, sejajar(acuan, [k["w"] for k in kata])):
        if i:
            a, b = rentang.get(n, i)
            rentang[n] = (min(a, i[0]), max(b, i[1]))
    ada = [n for n in nomor if n in rentang]
    hening, total = [], lama(f)
    for a, b in sorted(sunyi(f) + buang):
        if hening and a <= hening[-1][1] + 0.05: hening[-1] = (hening[-1][0], max(hening[-1][1], b))
        else: hening.append((a, b))
    batas = []  # (akhir baris i, awal baris i+1)
    for p, q in zip(ada, ada[1:]):
        wa, wb = kata[rentang[p][1]], kata[rentang[q][0]]
        kiri, kanan = (wa["s"] + wa["e"]) / 2, (wb["s"] + wb["e"]) / 2
        calon = [(min(e, kanan) - max(s, kiri), s, e) for s, e in hening if e > kiri and s < kanan]
        if calon:
            _, s, e = max(calon)
            batas.append((min(s + 0.15, e), max(e - 0.08, s)))
        else:
            print(f"PERIKSA: tidak ada hening antara baris {p} dan {q}")
            batas.append(((wa["e"] + wb["s"]) / 2,) * 2)
    mulai = [0.0] + [b[1] for b in batas]
    selesai = [b[0] for b in batas] + [total]
    for n, a, b in zip(ada, mulai, selesai):
        # tag terbaca yang jatuh di dalam potongan dikeluarkan dari ujungnya
        for x, y in buang:
            if a < x < b: b = x
            elif a < y < b: a = y
        potongan[n] = (f, a, b)
    print(tokoh, "baris terekam", len(ada), "/", len(nomor), "tidak ada:", [n for n in nomor if n not in ada])
for n, (tokoh, a, b) in TETAP.items():
    f = R / f"PG_{tokoh}.wav"
    if f.exists(): potongan[n] = (f, a, b)

LAMA = {}
for n in sorted(potongan):
    src, a, b = potongan[n]
    out = MASTER / f"{n:03d}.wav"
    potong(src, a, b, out)
    m4a(out, PUB / f"{n:03d}.m4a")
    LAMA[str(n)] = round(lama(out), 2)
    if n in GEMA:
        m4a(out, PUB / "gema" / f"{n:03d}.m4a", "apad=pad_dur=0.6," + ECHO[GEMA[n]])
    if n in BELAH:  # dua bagian terpisah; pemisah = hening terakhir sebelum kata BELAH
        kata = json.loads(src.with_suffix(".json").read_text(encoding="utf-8"))
        t = next(k["s"] for k in kata if a <= k["s"] <= b and polos(k["w"]) == BELAH[n]) - a
        s, e = max((h for h in sunyi(out) if h[0] < t), key=lambda h: h[0])
        for sufiks, x, y in (("a", 0.0, min(s + 0.15, e)), ("b", max(e - 0.08, s), lama(out))):
            bag = MASTER / f"{n:03d}{sufiks}.wav"
            potong(out, x, y, bag)
            m4a(bag, PUB / f"{n:03d}{sufiks}.m4a")
            LAMA[f"{n}{sufiks}"] = round(lama(bag), 2)

# Hartono versi kedua: dipilih user di film
h2 = R / "PG_HARTONO2.wav"
if h2.exists():
    out = MASTER / "075_v2.wav"
    potong(h2, 0.0, lama(h2), out)
    m4a(out, PUB / "075_v2.m4a")
    LAMA["75_v2"] = round(lama(out), 2)

isi = json.dumps(LAMA, separators=(", ", ":"))
TS.write_text(f"""// DIBUAT SKRIP out/penglaris/suara/potong_vo.py (milik Suara). Jangan disunting tangan.
// lama berkas public/wengi/penglaris/vo/<nomor tiga angka>[a|b].m4a (detik)
export const LAMA_VO: Record<string, number> = {isi};
""", encoding="utf-8")
print("potongan", len(potongan), "total detik", round(sum(v for k, v in LAMA.items() if k.isdigit()), 1))
print("belum ada:", [n for n in naskah if n not in potongan])
print("lama per baris:", " ".join(f"{k}={v}" for k, v in LAMA.items()))
