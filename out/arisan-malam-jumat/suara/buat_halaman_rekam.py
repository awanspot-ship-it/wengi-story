"""Buat rekam.html + naskah-ai-studio-bersih-<blok>.txt dari naskah.md (beku, 233 baris).
Arisan Malam Jumat, gaya tutur narator: narator perempuan muda SATU blok (keputusan user 16 Des), tiap tokoh satu blok. Diturunkan dari skrip Penglaris."""
import re, html, pathlib

D = pathlib.Path(__file__).resolve().parent
N = 233
baris = {}
for l in (D.parent / "naskah.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|\s*([A-Z][A-Z ]*?)\s*\|(.*?)\|(.*?)\|\s*$", l)
    if m:
        baris[int(m[1])] = (m[2].replace(" ", "_"), m[3].strip(), m[4].strip())
assert sorted(baris) == list(range(1, N + 1)), "baris naskah tidak lengkap"

TAG = {"acuh": "indifferent", "berat": "heavy", "bercerita": None, "bingung": "confused", "cepat": "quicker",
 "curiga": "suspicious", "datar": "flat", "dingin": "cold", "gemetar": "trembling", "hangat": "warm", "heran": "puzzled",
 "jelas": "clear", "ketus": "curt", "lambat": "slow", "lelah": "tired", "lirih": "soft", "manis": "sweet",
 "memohon": "pleading", "menekan": "pressing", "mengantuk": "sleepy", "menghitung": "counting", "merendah": "lower",
 "panik": "panicked", "pecah": "breaking", "pelan": "quiet", "polos": "innocent", "rendah": "low", "ringan": "light",
 "serius": "serious", "takut": "scared", "tegang": "tense", "tegas": "firm", "tenang": "calm", "tercekat": "choked"}

def tag(n):
    t = [TAG[x] for x in baris[n][2].replace(",", " ").split()]
    return ", ".join(dict.fromkeys(y for y in t if y)) or "storytelling"

def ucap(n):
    s = re.sub(r"\([^)]*\)", "", baris[n][1])
    s = s.replace(",", "")  # aturan AI Studio: tanpa koma
    return re.sub(r"\s+", " ", s).strip()

ATURAN = ("Emotion follows the <tag> before each line; never read the tags aloud and never say the tag as a word. "
          "<long pause> means a long silence. '...' is a short natural hesitation, never read aloud. "
          "Do not add words, fillers, laughs, sighs, grunts or any sound that is not written. Read every line once, in order. ")
TANPA_BISIK = "Clearly audible, never whispering. Always a full, normal speaking voice: never whisper, never breathy, not even on quiet or scared lines. Show tension with slower pace and lower pitch."
UCAPAN = {"Sekar": "SE-kar", "Bagas": "BA-gas", "Ratmi": "RAT-mi", "Darsih": "DAR-sih", "Endang": "EN-dang", "Yati": "YA-ti",
          "Wulan": "WU-lan", "Haryo": "HAR-yo", "Rio": "RI-o", "Kliwon": "KLI-won", "Pon": "'pon' (one syllable)",
          "Nduk": "'nduk' (one syllable)", "weton": "WE-ton", "selapan": "se-LA-pan", "dingklik": "DING-klik", "Kenanga": "ke-NA-nga"}

def nama_di(nomor):
    ada = [f"{k} = {v}" for k, v in UCAPAN.items() if any(re.search(rf"\b{k}\b", baris[n][1]) for n in nomor)]
    return " Pronounce these the same way every time: " + "; ".join(ada) + "." if ada else ""

def logat(x):
    return f"Speak Indonesian with {x}. Not the Banyumasan 'ngapak' accent. "

def style(identitas, aksen):
    return identitas + " " + aksen + ATURAN + TANPA_BISIK

NAR = ("A young female narrator in her mid 20s telling a horror story about a deadly neighbourhood arisan. VOICE IDENTITY: a young, clear, warm female voice with a slightly low register, "
       "like a young woman telling a ghost story to friends at night; calm, intimate, quietly ominous, never girlish. Not a news reader and not a movie trailer. "
       "PACE: a steady, engaging storytelling pace of about 125 words per minute; keep moving, short natural pauses at full stops, a longer pause only where <long pause> is written. "
       "Read the opening rules ('Kalau kamu... jangan...') directly to the listener, low and pressing.")
NAR_AKSEN = "Speak standard Indonesian with a neutral accent. "
# bagian narator: batas adegan (baris awal tiap bagian)
BAGIAN = [(1, 233)]  # satu blok (user: narator jangan dipecah)

# (kunci, tokoh di naskah, nomor baris, voice, cadangan, keterangan, style)
BLOK = []
for i, (a, b) in enumerate(BAGIAN, 1):
    BLOK.append(("NARATOR", "NARATOR", [n for n in range(a, b + 1) if baris[n][0] == "NARATOR"], "Leda", "Zephyr",
                 "Narator perempuan muda (pertengahan 20-an), seluruh film dalam satu blok (±1.800 kata, ±14 menit).", style(NAR, NAR_AKSEN)))
def tokoh(k, voice, cadang, ket, identitas, aksen):
    BLOK.append((k, k, [n for n in range(1, N + 1) if baris[n][0] == k], voice, cadang, ket, style(identitas, aksen)))
tokoh("SEKAR", "Kore", "Despina", "Menantu baru 27 th. Hangat, sopan; tegang dan cepat saat takut.",
      "Sekar, a 27-year-old young wife living with her mother-in-law. VOICE IDENTITY: a warm, clear young female voice, polite and gentle, tighter and quicker when frightened.",
      logat("a soft Central Javanese accent"))
tokoh("BAGAS", "Orus", "Iapetus", "Suami Sekar 30 th, baru di-PHK. Berat, lelah, kalimat pendek.",
      "Bagas, a 30-year-old man who just lost his factory job. VOICE IDENTITY: a heavy, tired male baritone, short sentences, avoiding; cold and firm when he finally confronts his mother.",
      logat("a light Central Javanese accent"))
tokoh("BU_RATMI", "Sulafat", "Vindemiatrix", "Mertua 58 th, ketua arisan. Manis, lembut, terlalu tenang; dingin saat terbongkar.",
      "Bu Ratmi, a 58-year-old wealthy widow and head of the neighbourhood arisan. VOICE IDENTITY: a sweet, soft, motherly older female voice that is far too calm; underneath it is ice. On <panicked> she loses all composure.",
      logat("a refined, polite Central Javanese accent"))
tokoh("BU_DARSIH", "Pulcherrima", "Laomedeia", "Bendahara arisan 50 th. Ketus, datar, tajam.",
      "Bu Darsih, a 50-year-old arisan treasurer. VOICE IDENTITY: a sharp, flat, slightly nasal female voice, curt and emotionless, every word clipped.",
      logat("an everyday urban Javanese accent"))
tokoh("BU_ENDANG", "Autonoe", "Callirrhoe", "Anggota 45 th, baru kehilangan suami. Paruh baya, gemetar, napas pendek. HARUS beda jelas dari Bu Yati.",
      "Bu Endang, a 45-year-old widow wracked with guilt. VOICE IDENTITY: a middle-aged female voice, soft-bodied and trembling, short breaths, words breaking; NOT old, NOT hoarse.",
      logat("a soft Central Javanese accent"))
tokoh("BU_YATI", "Gacrux", "Erinome", "Pemilik warung 60 th, mantan anggota. Tua, serak, lugas, logat desa kental. HARUS beda jelas dari Bu Endang.",
      "Bu Yati, a 60-year-old village stall owner who lost her son. VOICE IDENTITY: an old, hoarse, gravelly female voice, blunt and plain-spoken, slow and heavy; it cracks once on her son's name.",
      logat("a thick village Central Javanese accent"))
tokoh("WULAN", "Achernar", "Aoede", "Hantu, perempuan muda 26 th. Hanya 3 kalimat. Pelan, berat, kosong. Rekam kering, gema saya tambahkan.",
      "Wulan, the ghost of a young woman who died with a broken neck. VOICE IDENTITY: a young female voice, slow, heavy and hollow, each word low and drawn out, sad rather than angry. Not whispered, not theatrical. Dry recording with no echo.",
      logat("a soft Central Javanese accent"))

e = html.escape
kartu, ringkas, semua = [], [], []
for i, (kunci, nama, nomor, voice, cadang, ket, gaya) in enumerate(BLOK, 1):
    semua += nomor
    berkas = f"AM_{kunci}.wav"
    gaya = gaya + nama_di(nomor)
    if nama == "NARATOR":
        # narator: baris berurutan; jeda panjang hanya di pergantian adegan
        potong = {36, 64, 74, 83, 97, 119, 130, 140, 157, 166, 175, 188, 209, 217}
        teks = "\n".join(("<long pause>\n" if n in potong and n != nomor[0] else "") + f"<{tag(n)}> {ucap(n)}" for n in nomor)
    else:
        teks = "\n<long pause>\n".join(f"<{tag(n)}> {ucap(n)}" for n in nomor)
    (D / f"naskah-ai-studio-bersih-{kunci.lower()}.txt").write_text(
        f"Arisan Malam Jumat: {kunci}\nVoice: {voice} (cadangan: {cadang}). Satu pembicara. Simpan sebagai {berkas}\n\n=== GAYA ===\n{gaya}\n\n=== TEKS ===\n{teks}\n", encoding="utf-8")
    daftar = f"{nomor[0]}-{nomor[-1]}" if nama == "NARATOR" else ", ".join(map(str, nomor))
    ringkas.append(f'<tr><td><a href="#b{i}">{i}</a></td><td>{kunci}</td><td>{voice}</td><td>{cadang}</td><td><code>{berkas}</code></td><td>{len(nomor)}</td></tr>')
    asli = "".join(f"<tr><td>{n}</td><td>{e(baris[n][1])}</td><td>{e(baris[n][2])}</td></tr>" for n in nomor)
    kartu.append(f"""<section id="b{i}">
<h2>{i}. {kunci} &middot; voice: {voice} <small>(cadangan: {cadang})</small></h2>
<p>{e(ket)}<br>Simpan sebagai <code>{berkas}</code> &middot; {len(nomor)} baris: {daftar} <label><input type="checkbox" data-c="{berkas}"> sudah direkam</label></p>
<div class="h"><b>Style</b><button data-t="s{i}">Salin style</button></div>
<pre id="s{i}">{e(gaya)}</pre>
<div class="h"><b>Teks</b><button data-t="t{i}">Salin teks</button></div>
<pre id="t{i}">{e(teks)}</pre>
<details><summary>Baris asli naskah</summary><table><tr><th>No</th><th>Dialog</th><th>Gaya</th></tr>{asli}</table></details>
</section>""")
assert sorted(semua) == list(range(1, N + 1)), ("ada baris dobel atau hilang", set(range(1, N + 1)) ^ set(semua))

CSS = """body{margin:0;padding:24px 16px 60px;background:#14171c;color:#e6e2d8;font:16px/1.55 system-ui,Segoe UI,sans-serif}
main{max-width:780px;margin:auto} h1{font-size:24px} h2{font-size:19px;color:#f0b35a;margin:0 0 4px} small{color:#9aa3ad}
section{background:#1d2229;border:1px solid #2e353f;border-radius:10px;padding:16px;margin:18px 0}
pre{white-space:pre-wrap;background:#101317;border-radius:8px;padding:12px;margin:6px 0 14px;font:14px/1.6 Consolas,monospace}
.h{display:flex;justify-content:space-between;align-items:center}
button{background:#f0b35a;color:#14171c;border:0;border-radius:6px;padding:8px 14px;font-weight:600;cursor:pointer}
table{border-collapse:collapse;width:100%;font-size:14px} td,th{border:1px solid #2e353f;padding:5px 8px;text-align:left;vertical-align:top}
code{color:#9fd0ff} a{color:#f0b35a} label{margin-left:8px;color:#9aa3ad}"""
JS = """document.querySelectorAll('button[data-t]').forEach(b=>{const label=b.textContent;b.onclick=async()=>{
const t=document.getElementById(b.dataset.t).textContent;let ok=true;
try{await navigator.clipboard.writeText(t)}catch(_){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}
b.textContent=ok?'Tersalin':'Gagal, blok manual';setTimeout(()=>b.textContent=label,1500)}});
document.querySelectorAll('input[data-c]').forEach(c=>{const k='am-'+c.dataset.c;
try{c.checked=localStorage.getItem(k)==='1'}catch(_){}
c.onchange=()=>{try{localStorage.setItem(k,c.checked?'1':'0')}catch(_){}}});"""

(D / "rekam.html").write_text(f"""<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Suara Arisan Malam Jumat</title><style>{CSS}</style></head><body><main>
<h1>Arisan Malam Jumat &middot; halaman rekam ({len(semua)} baris, {len(BLOK)} suara)</h1>
<ol>
<li>Google AI Studio, model Gemini TTS, mode satu pembicara. Satu blok = satu kali buat. Narator satu blok untuk seluruh film; tiap tokoh satu blok.</li>
<li>Tempel <b>Style</b> ke kolom gaya, <b>Teks</b> ke kolom teks (tag &lt; &gt; ikut).</li>
<li>Simpan dengan nama di tabel (berawalan <code>AM_</code>), lalu lampirkan di chat sesi Suara. Boleh bertahap.</li>
<li>Sebelum lanjut, dengarkan: tidak ada kata atau tawa tambahan, tag tidak terbaca, baris terakhir ikut terbaca, suaranya jelas beda dari tokoh sebelumnya.</li>
</ol>
<p><small>Nama voice dari ingatan Claude, <b>belum diverifikasi</b> dengan telinga. Boleh ganti asal jangan satu voice untuk dua tokoh. Semua direkam kering; gema ditambahkan Claude.</small></p>
<table><tr><th>Blok</th><th>Suara</th><th>Voice</th><th>Cadangan</th><th>Berkas</th><th>Baris</th></tr>{''.join(ringkas)}</table>
{''.join(kartu)}
</main>
<script>{JS}</script>
</body></html>
""", encoding="utf-8")
print("OK", {b[0]: len(b[2]) for b in BLOK}, "kata narator per bagian:", [sum(len(ucap(n).split()) for n in b[2]) for b in BLOK if b[1] == "NARATOR"])
