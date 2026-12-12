"""Buat rekam.html + naskah-ai-studio-bersih-<tokoh>.txt dari naskah.md, semua baris, satu blok per tokoh."""
import re, html, pathlib

D = pathlib.Path(__file__).resolve().parent
# baris warga perempuan (W2); sisanya warga laki-laki (W1), sesuai pembagian mulut di film/adegan-*.tsx
WARGA_WANITA = {9, 14, 90}
baris = {}
for l in (D.parent / "naskah.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|\s*([A-Z][A-Z ]*?)\s*\|(.*?)\|(.*?)\|\s*$", l)
    if m:
        no, tokoh, teks, gaya = int(m[1]), m[2], m[3].strip(), m[4].strip()
        if tokoh == "WARGA":
            tokoh = "WARGA_WANITA" if no in WARGA_WANITA else "WARGA_PRIA"
        baris[no] = (tokoh.replace("SI KECIL", "SI_KECIL"), teks, gaya)
assert sorted(baris) == list(range(1, 142)), "baris naskah tidak lengkap"

TAG = {"pelan": "quiet", "heran": "puzzled", "tak percaya": "disbelief", "bingung": "confused", "dingin": "cold",
 "ramai": "loud", "marah": "angry", "curiga": "suspicious", "tersinggung": "offended", "keras": "loud", "menuduh": "accusing",
 "iba": "pitying", "tegas": "firm", "ramah": "friendly", "tenang": "calm", "lirih": "faint", "lega": "relieved",
 "gemetar": "trembling", "panik": "panicked", "tipis": "thin", "pecah": "breaking", "gelisah": "restless", "lembut": "gentle",
 "lelah": "tired", "cepat": "hurried", "rendah": "low", "runtut": "measured", "yakin": "certain", "serak": "hoarse",
 "gugup": "nervous", "licin": "smooth, sly", "ragu": "hesitant", "memohon": "pleading", "polos": "innocent",
 "bohong": "evasive", "takut": "scared", "geram": "seething", "tertahan": "holding back", "waspada": "wary",
 "parau": "hoarse", "berat": "heavy", "histeris": "hysterical", "kilas balik": None, "putus asa": "desperate",
 "berwibawa": "authoritative", "membujuk": "coaxing", "halus": "soft, pushy", "memaksa": "pushy", "menyesal": "regretful",
 "tertekan": "under pressure", "tertegun": "stunned", "datar": "flat", "menyembunyikan": "guarded", "memerintah": "commanding",
 "lemah": "weak", "tergoda": "tempted", "terbata": "halting", "kaget": "shocked", "patah": "heartbroken", "tinggi": "high pitched",
 "memanggil": "calling softly", "berteriak": "shouting", "menahan tangis": "holding back tears", "pasrah": "resigned",
 "cemas": "worried", "tegang": "tense", "ramah dipaksakan": "forced friendliness", "menahan curiga": "guarded suspicion"}
# penekanan tambahan untuk baris tertentu
TAMBAH = {22: "slow counting", 93: "slow counting", 116: "quiet", 140: "slow counting"}

def tag(n):
    t = [TAMBAH[n]] if n in TAMBAH else []
    for x in baris[n][2].split(","):
        x = x.strip()
        if x:
            t.append(TAG[x])
    return ", ".join(dict.fromkeys(y for y in t if y))

def ucap(n):
    s = baris[n][1].replace("(jeda)", "...")
    s = re.sub(r"\([^)]*\)", "", s)
    s = s.replace(",", "")  # aturan AI Studio: tanpa koma supaya tidak terlalu dramatis
    return re.sub(r"\s+", " ", s).strip()

ATURAN = ("Emotion follows the <tag> before each line; never read the tags aloud and never say the tag as a word. "
          "<long pause> means a long silence between lines. '...' is a short natural hesitation, never read aloud. "
          "Do not add words, fillers, laughs, sighs, grunts or any sound that is not written. Read every line once, in order, even when the same words repeat. ")
TANPA_BISIK = "Clearly audible, never whispering. Always a full, normal speaking voice: never whisper, never breathy, not even on quiet, sad or scared lines. Show tension with slower pace and lower pitch."
UCAPAN = {"Karti": "KAR-ti", "Suryo": "SUR-yo", "Dirman": "DIR-man", "Sulaiman": "su-LAI-man", "Hartono": "har-TO-no",
          "Rani": "RA-ni", "Joyo": "JO-yo", "Yem": "'yem' (one syllable)", "Kliwon": "KLI-won", "Le": "'lè' (Javanese, a child)",
          "Nduk": "'nduk' (one syllable)", "Mbok": "'mbok' (one syllable)", "nggih": "'ng-gih'", "tuyul": "TU-yul"}

def nama_di(nomor):
    ada = [f"{k} = {v}" for k, v in UCAPAN.items() if any(re.search(rf"\b{k}\b", baris[n][1]) for n in nomor)]
    return " Pronounce these the same way every time: " + "; ".join(ada) + "." if ada else ""

def logat(x):
    return f"Speak Indonesian with {x}. Not the Banyumasan 'ngapak' accent. "

HALUS = logat("a soft coastal Central Javanese accent, gentle and light")

def style(identitas, aksen=HALUS):
    return identitas + " " + aksen + ATURAN + TANPA_BISIK

# (tokoh, voice, cadangan, keterangan, style)
BLOK = [
 ("NARATOR", "Charon", "Sadaltager",
  "Narator laki-laki, sedang-rendah, hangat, bercerita. Tanpa logat daerah.",
  style("A male narrator in his 40s telling a horror story about a village market. VOICE IDENTITY: a medium-low, warm, clear male voice, like a storyteller telling a ghost story to friends at night; calm, knowing, slightly ominous. Not a news reader and not a movie trailer. Pace: slow and weighty on suspense sentences, tighter on short sentences, a natural pause at every full stop. The last line is flat and plain.",
        "Speak standard Indonesian with a neutral accent. ")),
 ("KARTI", "Autonoe", "Despina",
  "Pedagang pasar 42 th. Alto serak, napas pendek, cepat dan putus-putus saat takut.",
  style("Karti, a 42-year-old market trader and a mother, thin and exhausted, hiding a terrible secret. VOICE IDENTITY: a husky alto with short breath, hurried and broken when afraid, tender with her child, weak and faint near the end of her life.")),
 ("SURYO", "Iapetus", "Schedar",
  "Ketua paguyuban dan bendahara, 50 th. Bariton tenang, tegas, runtut, sopan.",
  style("Pak Suryo, a 50-year-old head and treasurer of a market traders' association. VOICE IDENTITY: a calm, measured middle baritone, orderly, polite and firm, a man who counts everything. When he counts 'satu... dua...' it is slow and careful.",
        logat("a light, formal refined Javanese accent"))),
 ("HAJI", "Algieba", "Umbriel",
  "Rentenir 58 th. Bariton ramah dan licin; dingin di bawah. Meninggi hanya saat terbongkar.",
  style("Haji Sulaiman, a 58-year-old moneylender and gold shop owner. VOICE IDENTITY: a round, smooth, deep-ish baritone, excessively friendly and unhurried, with coldness underneath. Lines tagged <panicked> or <high pitched> lose all composure.",
        logat("a refined Javanese accent, with an occasional soft Arabic colour on words like 'nggih'"))),
 ("DIRMAN", "Fenrir", "Alnilam",
  "Kuli panggul 35 th. Tenor kasar, jujur, singkat.",
  style("Dirman, a 35-year-old porter who carries rice sacks. VOICE IDENTITY: a rough, earthy tenor, honest and blunt, short sentences; loud when offended, small and broken when he loses hope.",
        logat("a rough working-class Javanese market accent"))),
 ("YEM", "Gacrux", "Vindemiatrix",
  "Penjual jamu 68 th. Serak tua, pelan, logat Jawa kental.",
  style("Mbok Yem, a 68-year-old herbal drink seller. VOICE IDENTITY: an old, hoarse, slow female voice, calm and certain about the supernatural; panicked only on the line about her lost money.",
        logat("a thick village Central Javanese accent"))),
 ("WARGA_PRIA", "Orus", "Achird",
  "Satu laki-laki pasar untuk semua baris warga pria. Boleh keras, ini kerumunan.",
  style("A man in a village market crowd, about 40. VOICE IDENTITY: an ordinary, loud, quick-tempered male voice. Lines are shouted or muttered across a crowd, natural and unpolished.",
        logat("an everyday Javanese accent"))),
 ("WARGA_WANITA", "Laomedeia", "Pulcherrima",
  "Ibu pasar paruh baya, suka bergunjing. 3 baris pendek.",
  style("A middle-aged market woman who likes to gossip. VOICE IDENTITY: a bright, slightly nasal, quick-tongued female voice, ordinary and sharp; not old, not hoarse.",
        logat("an everyday Javanese accent"))),
 ("RANI", "Leda", "Zephyr",
  "Anak perempuan 11 th, nyaring jernih, polos.",
  style("Rani, an 11-year-old village girl. VOICE IDENTITY: a small, clear, high child's voice, innocent, short simple sentences; never like an adult imitating a child.",
        logat("a soft Javanese accent"))),
 ("JOYO", "Algenib", "Rasalgethi",
  "Dukun 80 th. Parau, berat, pelan. Jawa kuno.",
  style("Mbah Joyo, an 80-year-old shaman. VOICE IDENTITY: very old, gravelly, heavy and slow, calm and merciless, never raising his voice.",
        logat("a very old-fashioned, deep village Javanese accent"))),
 ("HARTONO", "Enceladus", "Zubenelgenubi",
  "Suami Karti, lumpuh sejak stroke. Hanya \"Ra... ni.\": buat 2-3 kali, pilih yang paling susah payah.",
  style("A 47-year-old man who has been paralysed by a stroke and cannot speak; with enormous effort he forces out his daughter's name. VOICE IDENTITY: a hoarse, heavy, slurred male voice, each syllable a struggle.",
        "")),
 ("SI_KECIL", "Puck", "Aoede",
  "Tuyul, tampak seperti anak 4 th. Hanya menghitung. Tipis, datar. Gema saya tambahkan.",
  style("A small ghost child, about four years old, counting. VOICE IDENTITY: a very thin, small, toneless child's voice, slow and even, strangely calm, with a long gap between each number. Not cute, not scary acting, not whispered. Dry recording with no echo.",
        "Plain Indonesian with no accent. ")),
]

e = html.escape
kartu, ringkas, semua = [], [], []
for i, (nama, voice, cadang, ket, gaya) in enumerate(BLOK, 1):
    nomor = [n for n in range(1, 142) if baris[n][0] == nama]
    semua += nomor
    berkas = f"PG_{nama}.wav"
    gaya = gaya + nama_di(nomor)
    teks = "\n<long pause>\n".join(f"<{tag(n)}> {ucap(n)}" for n in nomor)
    (D / f"naskah-ai-studio-bersih-{nama.lower()}.txt").write_text(
        f"Penglaris: {nama}\nVoice: {voice} (cadangan: {cadang}). Satu pembicara. Simpan sebagai {berkas}\n\n=== GAYA ===\n{gaya}\n\n=== TEKS ===\n{teks}\n", encoding="utf-8")
    daftar = ", ".join(map(str, nomor))
    ringkas.append(f'<tr><td><a href="#b{i}">{i}</a></td><td>{nama}</td><td>{voice}</td><td>{cadang}</td><td><code>{berkas}</code></td><td>{len(nomor)}</td></tr>')
    asli = "".join(f"<tr><td>{n}</td><td>{e(baris[n][1])}</td><td>{e(baris[n][2])}</td></tr>" for n in nomor)
    kartu.append(f"""<section id="b{i}">
<h2>{i}. {nama} &middot; voice: {voice} <small>(cadangan: {cadang})</small></h2>
<p>{e(ket)}<br>Simpan sebagai <code>{berkas}</code> &middot; {len(nomor)} baris: {daftar} <label><input type="checkbox" data-c="{berkas}"> sudah direkam</label></p>
<div class="h"><b>Style</b><button data-t="s{i}">Salin style</button></div>
<pre id="s{i}">{e(gaya)}</pre>
<div class="h"><b>Teks</b><button data-t="t{i}">Salin teks</button></div>
<pre id="t{i}">{e(teks)}</pre>
<details><summary>Baris asli naskah</summary><table><tr><th>No</th><th>Dialog</th><th>Gaya</th></tr>{asli}</table></details>
</section>""")
assert sorted(semua) == list(range(1, 142)), ("ada baris dobel atau hilang", set(range(1, 142)) ^ set(semua))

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
document.querySelectorAll('input[data-c]').forEach(c=>{const k='pg-'+c.dataset.c;
try{c.checked=localStorage.getItem(k)==='1'}catch(_){}
c.onchange=()=>{try{localStorage.setItem(k,c.checked?'1':'0')}catch(_){}}});"""

(D / "rekam.html").write_text(f"""<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Suara Penglaris</title><style>{CSS}</style></head><body><main>
<h1>Penglaris &middot; halaman rekam ({len(semua)} baris, {len(BLOK)} suara)</h1>
<ol>
<li>Google AI Studio, model Gemini TTS, mode satu pembicara. Satu suara = satu blok = satu kali buat, seluruh film.</li>
<li>Tempel <b>Style</b> ke kolom gaya, <b>Teks</b> ke kolom teks (tag &lt; &gt; ikut).</li>
<li>Simpan dengan nama di tabel (berawalan <code>PG_</code>), lalu lampirkan di chat sesi Suara. Boleh bertahap.</li>
<li>Sebelum lanjut, dengarkan: tidak ada kata atau tawa tambahan, tag tidak terbaca, baris terakhir ikut terbaca, suaranya jelas beda dari tokoh sebelumnya.</li>
</ol>
<p><small>Nama voice dari ingatan Claude, <b>belum diverifikasi</b> dengan telinga. Boleh ganti asal jangan satu voice untuk dua tokoh. Semua direkam kering; gema ditambahkan Claude.</small></p>
<table><tr><th>Blok</th><th>Suara</th><th>Voice</th><th>Cadangan</th><th>Berkas</th><th>Baris</th></tr>{''.join(ringkas)}</table>
{''.join(kartu)}
</main>
<script>{JS}</script>
</body></html>
""", encoding="utf-8")
print("OK", {b[0]: sum(baris[n][0] == b[0] for n in baris) for b in BLOK})
