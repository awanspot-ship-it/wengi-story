"""Buat rekam.html + naskah-ai-studio-bersih-<tokoh>.txt dari naskah.md, SEMUA baris, satu blok per tokoh.
Format mengikuti out/kebun-cemara/suara/rekam.html: tag <...> per baris, <long pause> antar baris."""
import re, html, pathlib

D = pathlib.Path(__file__).resolve().parent
baris = {}
for l in (D.parent / "naskah.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d+[a-z]?)\s*\|\s*([A-Z]+(?: \([a-z]+\))?)\s*\|(.*?)\|(.*?)\|\s*$", l)
    if m:
        no, tokoh, teks, gaya = m.groups()
        baris[no] = ({"LARAS (hidup)": "LARAS_HIDUP"}.get(tokoh, tokoh.split(" (")[0]), teks.strip(), gaya.strip())
SEMUA = [n for n in baris if n != "90"]  # urut film; baris 90 sengaja tanpa suara
MENIRU = ["52", "54", "56"]  # Laras meniru suara Sumirah

# kolom "Gaya suara" -> tag. None = efek yang dibuat saat edit.
TAG = {"berbisik":"whispering","bergaung":None,"suara Sumirah":None,"dingin":"cold","lebih dekat":"closer","pelan":"quiet","datar":"flat",
 "polos":"innocent","takut":"scared","tertegun":"stunned","gemetar":"trembling","tegas":"firm","parau":"hoarse","menahan":"holding back",
 "tenang":"calm","hangat":"warm","lirih":"faint","bergetar":"quivering","waspada":"wary","serak":"hoarse","cepat":"hurried","menekan":"pressing",
 "terputus":"halting","menyelidik":"probing","memohon":"pleading","ketakutan":"terrified","ramah palsu":"falsely friendly","berat":"heavy",
 "tajam":"sharp","ramah":"friendly","mengantuk":"sleepy","berwibawa":"authoritative","mengancam":"threatening","lelah":"tired","jauh":"distant",
 "memanjang":"drawn out","panik":"panicked","rendah":"low","pecah":"breaking","hancur":"devastated","keras":"loud","teriak":"shouting",
 "lambat":"slow","muda":None,"takut":"scared","tegang":"tense","ragu":"hesitant","memberanikan diri":"gathering courage","memotong":"cutting in","berharap":"hopeful","menghindar":"evasive","heran":"puzzled","was-was":"uneasy","mendesak":"urgent","menusuk":"piercing","akhirnya berani":"finally finding courage","hening sesudahnya":None,"panik":"panicked","ditahan":"suppressed","membentak":"snapping","lambat":"slow","lemah":"weak","getir":"bitter","kaku":"stiff","tua":"old"}
TAMBAH = {"16":"cold", "37":"cold", "57":"sleep-talking", "63":"tearful", "80":"sobbing"}

def tag(n):
    t = [TAMBAH[n]] if n in TAMBAH else []
    t += [TAG[x.strip()] for x in re.split("[,;]", baris[n][2]) if TAG[x.strip()]]
    return ", ".join(dict.fromkeys(t))

def ucap(n): return re.sub(r"^\([^)]*\)\s*", "", baris[n][1])

ATURAN = ("Emotion follows the <tag> before each line; never read the tags aloud and never say the tag as a word. "
          "<long pause> means a long silence between lines. '...' is a short natural hesitation, never read aloud. "
          "Do not add words, fillers, laughs, sighs, grunts or any sound that is not written. Read every line once, in order, even when the same words repeat. ")
TANPA_BISIK = "Clearly audible, never whispering. Always a full, normal speaking voice: never whisper, never breathy, not even on quiet, sad or scared lines. "
UCAPAN = {"Sumirah": "su-MI-rah", "Mirah": "MI-rah", "Bayu": "BA-yu", "Laras": "LA-ras", "Warsi": "WAR-si", "Ningsih": "NING-sih"}
def nama_di(nomor):
    ada = [f"{k} = '{v}'" for k, v in UCAPAN.items() if any(re.search(rf"\b{k}\b", baris[n][1]) for n in nomor)]
    return "Pronounce the names the same way every time: " + ", ".join(ada) + "." if ada else ""
JAWA = "Speak Indonesian with a soft Central Javanese accent, not the Banyumasan 'ngapak' accent. "

def style(identitas, logat=JAWA, bisik=TANPA_BISIK):
    return identitas + " " + logat + ATURAN + bisik

def no_dari(t): return [n for n in SEMUA if baris[n][0] == t and n not in MENIRU]

BLOK = [
 ("NARATOR", "Gacrux", "Kore", no_dari("NARATOR"),
  "PEREMPUAN, gaya sama dengan Kebun Cemara: alto rendah agak serak, dewasa, tenang tapi sedikit mengancam. Tidak berlogat. Harus jelas beda dari Sumirah (lebih bening dan hangat).",
  style('A female narrator in her late 40s, telling a horror story. VOICE IDENTITY: a low, dark, husky alto with a slightly smoky texture, mature and grounded; never high, never thin, never shrill, never girlish, never bright or cheerful. She has character: a calm, knowing, slightly ominous woman who has seen what happened in that village and is not surprised by it, with a faint, controlled coldness under the warmth. Think of a quiet woman telling a ghost story by lamplight: intimate, steady and unsettling, not a news reader, not a documentary, not a horror-movie trailer. She stays close to Sumirah, a midwife who stayed silent when she should have answered, and feels what she feels, sometimes with quiet bitterness. Pace: slow and deliberate, letting words land, with a natural pause at every full stop; slightly tighter on short sentences. Unease is shown by a lower pitch, a slower pace, a darker tone and more weight, never by drama, gasps or a raised voice.',
        logat="Speak standard Indonesian (bahasa Indonesia baku) with a neutral accent: no regional accent. ")),
 ("SUMIRAH", "Sulafat", "Despina", [n for n in SEMUA if baris[n][0] == "SUMIRAH" or n in MENIRU],
  "Bidan desa 43 tahun, alto tenang dan hangat. Tiga \"Bayu...\" (52, 54, 56) adalah Laras yang meniru suaranya, jadi direkam di blok ini.",
  style("A 43-year-old village midwife. VOICE IDENTITY: a calm, warm, clear and smooth female voice, medium-low, not husky, mature, sparing with words, holding herself together. Never high, never girlish, never theatrical.",
        bisik="Clearly audible. Never whisper, with ONE exception: lines tagged <whispering> are a soft, eerie, toneless whisper, as if something is imitating her. ")),
 ("BAYU", "Leda", "Puck", no_dari("BAYU"),
  "Anak laki-laki 9 tahun, nyaring tipis.",
  style("A 9-year-old village boy. VOICE IDENTITY: a thin, high, small child's voice, innocent, short simple sentences; never like an adult imitating a child.")),
 ("WARSI", "Vindemiatrix", "Autonoe", no_dari("WARSI"),
  "Dukun bayi 62 tahun, serak, tua, gemetar, logat Jawa kental.",
  style("A 62-year-old village woman, a traditional birth attendant. VOICE IDENTITY: old, hoarse, trembling, halting, frightened and guilty.",
        logat="Speak Indonesian with a thick Central Javanese village accent, not the Banyumasan 'ngapak' accent. ")),
 ("DARMO", "Algenib", "Alnilam", no_dari("DARMO"),
  "Pak Lurah 52 tahun, bariton berat, ramah palsu.",
  style("A 52-year-old village head. VOICE IDENTITY: a heavy, calm baritone, authoritative, polite on the surface and threatening underneath. Slow and controlled. Lines tagged <panicked> or <terrified> lose that control but stay low; only lines tagged <snapping> or <shouting> are loud.")),
 ("LARAS", "Achernar", "Erinome", no_dari("LARAS"),
  "Hantu gadis 17 tahun: rendah, dingin, hampir tanpa nada. Direkam kering, gema saya tambahkan.",
  style("The ghost of a 17-year-old girl. VOICE IDENTITY: very low, cold, almost expressionless, slow, as if calling from outside at night. Not a scream, not theatrical, no growl. Speak dry and clean: no echo or reverb in the recording.",
        logat="Plain Indonesian with no noticeable regional accent. ",
        bisik="Lines tagged <whispering> are whispered; every word must stay clearly audible. ")),
 ("LARAS_HIDUP", "Zephyr", "Aoede", no_dari("LARAS_HIDUP"),
  "SUARA BARU. Laras semasa hidup, gadis muda: hangat, ragu. Harus jelas beda dari suara hantunya.",
  style("A 17-year-old village girl who is alive, secretly pregnant and frightened. VOICE IDENTITY: a young, soft, warm, light female voice, hesitant and hopeful, natural and human; never cold, never ghostly, never childish. Clearly different from an adult woman.")),
 ("TETANGGA", "Laomedeia", "Pulcherrima", no_dari("TETANGGA"),
  "SUARA BARU. Ibu tetangga paruh baya, was-was.",
  style("A middle-aged village woman, a neighbour, afraid of being overheard. VOICE IDENTITY: an ordinary, slightly nasal, quick-tongued middle-aged female voice, nervous and secretive, not old and not hoarse.",
        bisik="She speaks in a hushed, secretive voice; lines tagged <whispering> are whispered. Every word must stay clearly audible. ")),
 ("PEREMPUAN", "Callirrhoe", "Aoede", no_dari("PEREMPUAN"),
  "Perempuan tua yang memanggil dari luar di akhir film. Direkam kering.",
  style("An old village woman calling from outside a door at night. VOICE IDENTITY: old, hoarse, slow, patient in an unnatural way. The three calls sound the same. No echo or reverb in the recording.")),
]

e = html.escape
kartu, ringkas, semua = [], [], []
BLOK = [b for b in BLOK if b[3]]
for i, (nama, voice, cadang, nomor, ket, gaya) in enumerate(BLOK, 1):
    semua += nomor
    berkas = f"PK_{nama}.wav"
    gaya = (gaya + nama_di(nomor)).strip()
    teks = "\n<long pause>\n".join(f"<{tag(n)}> {ucap(n)}" for n in nomor)
    (D / f"naskah-ai-studio-bersih-{nama.lower()}.txt").write_text(
        f"Panggilan Ketiga: {nama.title()}\nVoice: {voice} (cadangan: {cadang}). Satu pembicara. Simpan sebagai {berkas}\n\n=== GAYA ===\n{gaya}\n\n=== TEKS ===\n{teks}\n", encoding="utf-8")
    daftar = ", ".join(nomor)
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
assert sorted(semua) == sorted(SEMUA), ("ada baris dobel atau hilang", set(SEMUA) ^ set(semua))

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
document.querySelectorAll('input[data-c]').forEach(c=>{const k='pk-penuh-'+c.dataset.c;
try{c.checked=localStorage.getItem(k)==='1'}catch(_){}
c.onchange=()=>{try{localStorage.setItem(k,c.checked?'1':'0')}catch(_){}}});"""

(D / "rekam.html").write_text(f"""<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Suara Panggilan Ketiga</title><style>{CSS}</style></head><body><main>
<h1>Panggilan Ketiga &middot; halaman rekam penuh ({len(semua)} baris, {len(BLOK)} tokoh)</h1>
<ol>
<li>Google AI Studio, model Gemini TTS, mode satu pembicara. Satu tokoh = satu blok = satu kali buat, seluruh film (narator juga).</li>
<li>Tempel <b>Style</b> ke kolom gaya, <b>Teks</b> ke kolom teks (tag &lt; &gt; ikut).</li>
<li>Simpan dengan nama di tabel (berawalan <code>PK_</code>), lalu lampirkan di chat sesi Suara.</li>
<li>Sebelum lanjut, dengarkan: tidak ada kata atau tawa tambahan, tag tidak terbaca, baris terakhir ikut terbaca, suaranya jelas beda dari tokoh sebelumnya.</li>
</ol>
<p><small>Nama voice dari ingatan Claude, <b>belum diverifikasi</b> dengan telinga. Jangan memakai satu voice untuk dua tokoh. Gema Laras dan Perempuan ditambahkan Claude.</small></p>
<table><tr><th>Blok</th><th>Tokoh</th><th>Voice</th><th>Cadangan</th><th>Berkas</th><th>Baris</th></tr>{''.join(ringkas)}</table>
{''.join(kartu)}
</main>
<script>{JS}</script>
</body></html>
""", encoding="utf-8")
print("OK", {b[0]: len(b[3]) for b in BLOK})
