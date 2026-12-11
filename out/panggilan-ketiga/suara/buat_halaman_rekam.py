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

# Blok GAYA mengikuti template references/gaya-ai-studio.md: satu paragraf per tokoh.
TANPA_BISIK = ("NOT whispering and NOT hushed: normal projected volume with natural intensity. Never whisper at any point, not even for quiet moments: "
               "always a normal, full, projected speaking voice. Show tension with slower pace and lower pitch, never by whispering or breathy voice. ")
JAWA = ('Speak Indonesian with a soft, pleasant Central Javanese accent (gentle, smooth and unhurried, with the slightly drawn-out melodic intonation of Javanese speakers). '
        'Not the Banyumasan "ngapak" accent. ')
JEDA = 'Leave a natural pause at every full stop and a longer pause between paragraphs. "..." means a short natural breath pause: never read it aloud. '
TUTUP = "Read the text exactly as written, do not add any words, and read every paragraph even when it repeats."

def gaya(suara, bisik, logat, awal, tempo, tokoh):
    return f"{suara} {bisik}{logat}Start right away {awal}. Pace: {tempo}. {JEDA}{tokoh} {TUTUP}"

def no_dari(tokoh): return [n for n in sorted(baris) if baris[n][0] == tokoh]
meniru = [52, 54, 56]

BLOK = [
 ("narator", "NARATOR", "Charon", "pria, pencerita", no_dari("NARATOR"), gaya(
  "A medium-low, warm male voice, clear and engaging, like a storyteller telling a ghost story to friends at night.", TANPA_BISIK, JAWA,
  "in a tone of controlled unease, as if you just noticed something is wrong", "slow and weighty on suspense sentences, tighter on short sentences",
  'You are the narrator, calm and flat with a faint chill. "Ia sudah menjawab" is cold and final. The very last paragraph is plain and matter-of-fact.')),
 ("sumirah", "SUMIRAH", "Sulafat", "wanita 43, alto tenang dan hangat", sorted(no_dari("SUMIRAH") + meniru), gaya(
  "A calm, warm alto female voice, a 43-year-old village midwife who speaks little and holds herself together.",
  'Normal projected volume. Never whisper, with ONE exception: the three paragraphs that say only "Bayu..." are a soft, eerie, toneless whisper, still clearly audible, as if something is imitating her. Everywhere else show tension with slower pace and lower pitch. ', JAWA,
  "quietly stunned, as if she just heard a voice that should be gone", "unhurried and restrained, firmer on short commands",
  'She is gentle and warm with her son ("Nak"), flat and sharp when questioning Mbok Warsi and Pak Lurah, panicked but held in when she says "Jangan jawab Nak", loud and breaking only on "Laras! Aku di sini!", and low and devastated when she admits she heard the girl and stayed silent.')),
 ("bayu", "BAYU", "Leda", "anak laki-laki 9 tahun, nyaring tipis", no_dari("BAYU"), gaya(
  "A 9-year-old village boy: a thin, high, small child's voice, innocent, never like an adult imitating a child.", TANPA_BISIK, JAWA,
  "scared but quiet, holding a pillow", "simple and short, like a real child",
  'Some lines are sleepy. "Iya Bu. Saya datang." is flat and distant, as if talking in his sleep. "Bu itu bukan orang." is frightened.')),
 ("warsi", "WARSI", "Gacrux", "nenek 62, serak gemetar", no_dari("WARSI"), gaya(
  "A 62-year-old village woman, a traditional birth attendant, with an old, hoarse, trembling voice.", TANPA_BISIK,
  'Speak Indonesian with a thick Central Javanese village accent. Not the Banyumasan "ngapak" accent. ',
  "nervous, as if she has just seen something she hoped was buried", "slow and halting, rushed when she is frightened",
  "She begs and evades at first, panics when she shouts to stop the digging, then breaks down crying as she confesses. Her last line about Ningsih is soft and sorrowful.")),
 ("darmo", "DARMO", "Algenib", "pria 52, bariton berat", no_dari("DARMO"), gaya(
  "A 52-year-old village head with a heavy, calm baritone, authoritative.", TANPA_BISIK, JAWA,
  "friendly on the surface with a threat underneath", "slow and controlled, never in a hurry",
  'He sounds polite while threatening, colder each time. Only "Lepas! Siapa itu?!" is a terrified shout. The last paragraph is weak and broken, sobbing.')),
 ("laras", "LARAS", "Achernar", "hantu gadis 17, rendah dan dingin", [n for n in no_dari("LARAS") if n not in meniru], gaya(
  "The ghost of a 17-year-old girl: a very low, cold, almost toneless female voice.",
  'The calls "Mirah..." are whispered, and a whisper is allowed elsewhere, but every word must stay clearly audible. Record dry, with no echo or effects. ',
  "Speak Indonesian with no noticeable regional accent. ",
  "calling from far outside a door at night", "very slow",
  "Each call of the name comes closer and longer than the one before. The lines about her baby and the cold are hoarse and faint.")),
 ("perempuan", "PEREMPUAN", "Vindemiatrix", "perempuan tua di luar pintu", no_dari("PEREMPUAN"), gaya(
  "An old village woman with a hoarse, slow voice.", TANPA_BISIK + "Record dry, with no echo or effects. ", JAWA,
  "calling from outside a door at night", "slow and patient",
  "The three calls sound exactly the same, unnaturally patient.")),
]

kartu, semua = [], []
for kunci, nama, suara, ket, nomor, gaya_tokoh in BLOK:
    semua += nomor
    teks = "\n\n".join(re.sub(r",\s*", " ", baris[n][1]) for n in nomor)
    berkas = D / f"naskah-ai-studio-bersih-{kunci}.txt"
    berkas.write_text(f"Panggilan Ketiga: {nama.title()}\nSuara: {suara} ({ket}). Satu pembicara. Simpan sebagai {kunci}.wav\n\n=== GAYA ===\n{gaya_tokoh}\n\n=== TEKS ===\n{teks}\n", encoding="utf-8")
    gaya_penuh, teks = [x.strip() for x in re.split(r"=== (?:GAYA|TEKS) ===", berkas.read_text(encoding="utf-8"))[1:]]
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
<ul><li>Dengarkan dulu: jumlah ucapan harus sama dengan jumlah baris, tanpa kata tambahan.</li>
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
