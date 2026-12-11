"""Buat halaman-rekam.html dari naskah.md. Jalankan: python3 out/panggilan-ketiga/suara/buat_halaman_rekam.py"""
import re, html, json, pathlib

D = pathlib.Path(__file__).resolve().parent
baris = {}
for l in (D.parent / "naskah.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d+)\s*\|\s*([A-Z]+)\s*\|(.*?)\|(.*?)\|\s*$", l)
    if m:
        no, tokoh, teks, gaya = m.groups()
        teks = re.sub(r"^\([^)]*\)\s*", "", teks.strip())
        baris[int(no)] = (tokoh, teks, gaya.strip())
assert sorted(baris) == list(range(1, 91)), "nomor baris tidak lengkap"

UMUM = ("Speak Indonesian. The text contains only lines to be spoken, one line per paragraph. "
        "Read every paragraph exactly as written, in order, even when the same words repeat. Do not add, skip or merge anything. "
        'Leave a clear pause of about two seconds between paragraphs. "..." means a short breath pause: never read it aloud. ')

def no_dari(tokoh): return [n for n in sorted(baris) if baris[n][0] == tokoh]
meniru = [52, 54, 56]

BLOK = [
 ("narator", "NARATOR", "Charon", "pria, pencerita", no_dari("NARATOR"),
  "A medium-low male storyteller voice with a soft Central Javanese accent (not Banyumasan ngapak). Calm, flat and slow, with a cold edge, telling a village ghost story. Normal projected volume, no whispering. The last paragraph is plain and matter-of-fact."),
 ("sumirah", "SUMIRAH", "Sulafat", "wanita 43, alto tenang dan hangat", sorted(no_dari("SUMIRAH") + meniru),
  "A calm, warm alto voice of a 43-year-old Javanese village midwife with a refined Javanese accent. Restrained and sparing. Tension is shown by a slower, lower delivery. Her mood changes from paragraph to paragraph: follow the direction list below. The three paragraphs that say only \"Bayu...\" are different: a soft, eerie, toneless whisper, still clearly audible, as if something is imitating her."),
 ("bayu", "BAYU", "Leda", "anak laki-laki 9 tahun, nyaring tipis", no_dari("BAYU"),
  "A 9-year-old Javanese village boy: thin, high, small voice, innocent, short sentences. Never sounds like an adult acting cute."),
 ("warsi", "WARSI", "Gacrux", "nenek 62, serak gemetar", no_dari("WARSI"),
  "A 62-year-old Javanese village woman, a traditional birth attendant. Old, hoarse, trembling voice with a thick Javanese accent. Halting sentences, frightened and guilty."),
 ("darmo", "DARMO", "Algenib", "pria 52, bariton berat", no_dari("DARMO"),
  "A 52-year-old Javanese village head. Heavy baritone, refined Javanese accent, authoritative. Friendly on the surface, threatening underneath. Mostly quiet and controlled. Only the paragraph that begins \"Lepas!\" is a terrified shout, and the last paragraph is broken and weak, sobbing."),
 ("laras", "LARAS", "Achernar", "hantu gadis 17, rendah dan dingin", [n for n in no_dari("LARAS") if n not in meniru],
  "The ghost of a 17-year-old girl. Very low, cold, almost toneless voice, slow, no clear accent. A whisper is allowed but every word must stay clearly audible. No echo or effects: record dry."),
 ("perempuan", "PEREMPUAN", "Vindemiatrix", "perempuan tua di luar pintu", no_dari("PEREMPUAN"),
  "An old Javanese woman calling from outside a door at night. Old, hoarse, slow. The three calls sound the same, patient and unnatural. Record dry, no effects."),
]

# arahan per paragraf (dari kolom gaya naskah, tanpa kata efek yang dibuat saat edit)
EN = {1:"whisper, cold",6:"whisper, closer",8:"hoarse",13:"faint, quivering",16:"cold",18:"faint",37:"cold",39:"drawn out",58:"hoarse",59:"hoarse, faint"}

kartu, semua = [], []
for kunci, nama, suara, ket, nomor, gaya in BLOK:
    semua += nomor
    arahan = []
    for i, n in enumerate(nomor, 1):
        g = EN.get(n) or baris[n][2]
        g = re.sub(r",?\s*(bergaung|suara Sumirah)\s*,?", " ", g).strip(" ,")
        arahan.append(f"{i}. {g}")
    gaya_penuh = (UMUM + gaya + "\n\nDirection per paragraph (Indonesian notes, never read them aloud):\n" + "\n".join(arahan))
    teks = "\n\n".join(re.sub(r",\s*", " ", baris[n][1]) for n in nomor)
    rinci = "".join(f"<tr><td>{n}</td><td>{html.escape(baris[n][1])}</td><td>{html.escape(baris[n][2])}</td></tr>" for n in nomor)
    kartu.append(f"""<section id="{kunci}">
<h2>{nama.title()} <small>{len(nomor)} baris</small></h2>
<p class="s">Saran suara: <b>{suara}</b> &middot; {ket} &middot; simpan sebagai <code>{kunci}.wav</code></p>
<label>GAYA <button data-t="g-{kunci}">Salin gaya</button></label><pre id="g-{kunci}">{html.escape(gaya_penuh)}</pre>
<label>TEKS <button data-t="t-{kunci}">Salin teks</button></label><pre id="t-{kunci}">{html.escape(teks)}</pre>
<details><summary>Daftar nomor baris</summary><table>{rinci}</table></details>
<p><label class="c"><input type="checkbox" data-k="{kunci}"> sudah direkam</label></p>
</section>""")
assert sorted(semua) == list(range(1, 91)), "ada baris dobel atau hilang"

nav = "".join(f'<a href="#{b[0]}">{b[1].title()}</a>' for b in BLOK)
(D / "halaman-rekam.html").write_text(f"""<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Halaman rekam: Panggilan Ketiga</title><style>
body{{margin:0 auto;max-width:760px;padding:16px;background:#14110f;color:#e8e0d6;font:16px/1.5 system-ui,sans-serif}}
a{{color:#e0a86a;margin-right:12px}}section{{background:#1e1a17;border-radius:12px;padding:16px;margin:20px 0}}
h2{{margin:0}}small,.s{{color:#a99d90;font-weight:400;font-size:14px}}
pre{{white-space:pre-wrap;background:#0d0b0a;border-radius:8px;padding:12px;font:14px/1.55 ui-monospace,monospace;max-height:260px;overflow:auto}}
button{{float:right;background:#8c2f25;color:#fff;border:0;border-radius:6px;padding:6px 12px;cursor:pointer}}
label{{display:block;margin-top:14px;overflow:hidden;font-weight:600}}table{{border-collapse:collapse;font-size:14px}}td{{border-top:1px solid #3a332d;padding:4px 8px;vertical-align:top}}
</style><h1>Panggilan Ketiga: halaman rekam</h1>
<p>Google AI Studio, mode satu pembicara. Satu tokoh = satu kali generate = satu berkas wav. Tempel GAYA di kolom gaya, TEKS di kolom teks.</p>
<ul><li>Dengarkan dulu: jumlah ucapan harus sama dengan jumlah baris, tanpa nomor atau catatan yang ikut terbaca.</li>
<li>Rekam kering, tanpa gema atau musik. Gema dan jeda panjang saya buat saat edit.</li>
<li>Kalau satu baris jelek, generate ulang satu tokoh itu, atau kirim baris itu saja dengan nama <code>tokoh-nomor.wav</code>.</li></ul>
<nav>{nav}</nav>{''.join(kartu)}
<script>
document.querySelectorAll('button[data-t]').forEach(b=>b.onclick=()=>{{const el=document.getElementById(b.dataset.t),s=b.textContent;
const ok=()=>{{b.textContent='Tersalin';setTimeout(()=>b.textContent=s,1500)}};
const manual=()=>{{const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r);if(document.execCommand('copy'))ok();else b.textContent='Tekan Ctrl+C'}};
navigator.clipboard?navigator.clipboard.writeText(el.textContent).then(ok,manual):manual()}});
document.querySelectorAll('input[data-k]').forEach(c=>{{const k='pk-'+c.dataset.k;try{{c.checked=localStorage.getItem(k)==='1'}}catch(e){{}}c.onchange=()=>{{try{{localStorage.setItem(k,c.checked?'1':'0')}}catch(e){{}}}}}});
</script></html>""", encoding="utf-8")
for b in BLOK: print(b[1], len(b[4]), b[4])
