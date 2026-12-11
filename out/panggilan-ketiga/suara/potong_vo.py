"""Potong rekaman/PK_*.wav per baris -> public/wengi/panggilan-ketiga/vo/NN.wav (-19 LUFS), lalu tulis film/kata.ts.
Butuh rekaman/PK_*.json (transkrip_semua.py). Bisa dijalankan ulang saat rekaman baru masuk."""
import difflib, json, pathlib, re, subprocess
from faster_whisper import WhisperModel

D = pathlib.Path(__file__).resolve().parent
AKAR = D.parents[2]
R, VO = D / "rekaman", AKAR / "public/wengi/panggilan-ketiga/vo"
KATA = AKAR / "src/episodes/horor/panggilan-ketiga/film/kata.ts"
MENIRU = [52, 54, 56]

naskah = {}
for l in (D.parent / "naskah.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|\s*([A-Z]+)\s*\|(.*?)\|(.*?)\|\s*$", l)
    if m:
        naskah[int(m[1])] = (("SUMIRAH" if int(m[1]) in MENIRU else m[2]), re.sub(r"^\([^)]*\)\s*", "", m[3].strip()))

def polos(s): return re.sub(r"[^a-z0-9]", "", s.lower())
def ff(*a): return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *a], capture_output=True, text=True, check=True).stderr
def lama(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]))

def sunyi(f):
    s = ff("-i", str(f), "-af", "silencedetect=noise=-40dB:d=0.12", "-f", "null", "-")
    a = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", s)]
    b = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", s)]
    return list(zip(a, b + [lama(f)] * (len(a) - len(b))))

def sejajar(acuan, dengar):
    """untuk tiap kata acuan: indeks kata dengar yang cocok (per huruf), atau None"""
    a = "".join(polos(w) for w in acuan); b = "".join(polos(w) for w in dengar)
    peta_b = [i for i, w in enumerate(dengar) for _ in polos(w)]
    cocok = {}
    for blok in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blok.size):
            cocok[blok.a + k] = peta_b[blok.b + k]
    out, pos = [], 0
    for w in acuan:
        n = len(polos(w)); kena = [cocok[i] for i in range(pos, pos + n) if i in cocok]; pos += n
        # satu-dua huruf nyasar ke kata tetangga tidak dihitung
        kuat = [i for i in set(kena) if kena.count(i) >= max(min(2, n), n * 0.34)]
        out.append((min(kuat), max(kuat)) if kuat else None)
    return out

VO.mkdir(parents=True, exist_ok=True)
potongan = {}
for f in sorted(R.glob("PK_*.wav")):
    tokoh = f.stem[3:]
    kata = json.loads(f.with_suffix(".json").read_text(encoding="utf-8"))
    nomor = [n for n in sorted(naskah) if naskah[n][0] == tokoh]
    acuan, milik = [], []
    for n in nomor:
        for w in naskah[n][1].split():
            if polos(w): acuan.append(w); milik.append(n)
    idx = sejajar(acuan, [k["w"] for k in kata])
    rentang = {}
    for n, i in zip(milik, idx):
        if i:
            a, b = rentang.get(n, i)
            rentang[n] = (min(a, i[0]), max(b, i[1]))
    # baris tanpa kata yang cocok = tidak terekam
    ada = [n for n in nomor if n in rentang and rentang[n][0] < len(kata)]
    hening, total = sunyi(f), lama(f)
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
    awal = next((e - 0.08 for s, e in hening if s <= 0.05), 0)
    akhir = next((s + 0.2 for s, e in reversed(hening) if e >= total - 0.05), total)
    mulai = [max(0, awal)] + [b[1] for b in batas]
    selesai = [b[0] for b in batas] + [min(akhir, total)]
    for n, a, b in zip(ada, mulai, selesai):
        assert b - a > 0.3, f"baris {n} terpotong {a:.2f}-{b:.2f}"
        potongan[n] = (f, a, b)
    print(tokoh, "baris terekam", len(ada), "/", len(nomor), "tidak ada:", [n for n in nomor if n not in ada])

model = WhisperModel("small", device="cpu", compute_type="int8")
LAMA, WAKTU, ragu = {}, {}, []
for n in sorted(potongan):
    f, a, b = potongan[n]
    pot, trim = ["-i", str(f)], f"atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS"  # input seek gagal di sebagian wav
    s = ff(*pot, "-af", trim + ",ebur128", "-f", "null", "-")
    gain = -19 - float(re.findall(r"^\s+I:\s+(-?[\d.]+)", s, re.M)[-1])
    out = VO / f"{n:02d}.wav"
    ff("-y", *pot, "-af", f"{trim},volume={gain:.2f}dB,alimiter=limit=0.79:level=false,afade=t=in:d=0.02,afade=t=out:st={max(0, b - a - 0.08):.3f}:d=0.08",
       "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", str(out))
    LAMA[str(n)] = round(lama(out), 2)
    segs, _ = model.transcribe(str(out), language="id", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    dengar = [w for s in segs for w in (s.words or [])]
    acuan = [w for w in naskah[n][1].split() if polos(w)]
    mirip = difflib.SequenceMatcher(None, "".join(map(polos, acuan)), "".join(polos(w.word) for w in dengar), autojunk=False).ratio()
    if mirip < 0.8:
        ragu.append((n, round(mirip, 2), naskah[n][1], " ".join(w.word.strip() for w in dengar)))
    baris, lalu = [], 0.0
    for w, i in zip(acuan, sejajar(acuan, [x.word for x in dengar])):
        s_, e_ = (dengar[i[0]].start, dengar[i[1]].end) if i else (lalu, lalu)
        baris.append([polos(w), round(s_, 2), round(e_, 2)]); lalu = e_
    WAKTU[str(n)] = baris

KATA.parent.mkdir(parents=True, exist_ok=True)
isi = ",\n".join(f'  "{n}": {json.dumps(v, separators=(",", ":"))}' for n, v in WAKTU.items())
KATA.write_text(f"""// DIBUAT SKRIP out/panggilan-ketiga/suara/potong_vo.py (milik Suara). Jangan disunting tangan.
// LAMA_VO: lama wav public/wengi/panggilan-ketiga/vo/<no dua angka>.wav (detik). Kata memakai ejaan naskah.
export const LAMA_VO: Record<string, number> = {json.dumps(LAMA, separators=(",", ":"))};

export const WAKTU_KATA: Record<string, [string, number, number][]> = {{
{isi},
}};

// detik mulai kata pertama berawalan `awalan` di baris `no` (relatif awal baris); `cadangan` bila tidak ketemu
export const kataDi = (no: string, awalan: string, cadangan: number) =>
  WAKTU_KATA[no]?.find(([w]) => w.startsWith(awalan))?.[1] ?? cadangan;
""", encoding="utf-8")
print("\npotongan", len(LAMA), "total detik", round(sum(LAMA.values()), 1))
print("belum ada:", [n for n in sorted(naskah) if str(n) not in LAMA])
print("PERLU DICEK (transkrip potongan beda dari naskah):")
for r in ragu: print(" ", r)

import subprocess, sys, pathlib
subprocess.run([sys.executable, str(pathlib.Path(__file__).with_name("buat_gema.py"))], check=True)
