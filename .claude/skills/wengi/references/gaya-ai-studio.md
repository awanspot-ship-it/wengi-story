# Naskah AI Studio (untuk direkam user)

Berkas `out/<slug>/naskah-ai-studio-bersih.txt` berisi tiga bagian: judul + catatan, `=== GAYA ===`, `=== TEKS ===`. User menempel GAYA di kolom gaya dan TEKS di kolom teks Google AI Studio (Speaker 1, narator laki-laki), lalu mengirim wav.

## Aturan TEKS
- Sama persis dengan naskah rekam, tanpa tag (`[..]`, SFX, kartu), tanpa kata bunyi (BRAAK).
- **Hapus semua koma** (`text.replace(", "," ").replace(",","")`): banyak koma membuat AI terlalu dramatis. Titik, "..." dan jeda antarparagraf sudah cukup.
- "..." = jeda napas pendek (dijelaskan di GAYA). Kalimat pemicu tetap ada.
- Paragraf = gabungan kalimat di antara `[JEDA]`.

## Blok GAYA (sesuaikan nama tokoh dan sifat suara)
```
A medium-low, warm male voice, clear and engaging, like a storyteller telling a ghost story to friends at night. NOT whispering and NOT hushed: normal projected volume with natural intensity. Never whisper at any point, not even for the ghost's line or for quiet moments: always a normal, full, projected speaking voice. Show tension with slower pace and lower pitch, never by whispering or breathy voice. Speak Indonesian with a soft, pleasant Central Javanese accent (gentle, smooth and unhurried, with the slightly drawn-out melodic intonation of Javanese speakers). Not the Banyumasan "ngapak" accent. Start right away in a tone of controlled unease, as if you just noticed something is wrong. Pace: slow and weighty on suspense sentences, tighter on short sentences. Leave a natural pause at every full stop and a longer pause between paragraphs. "..." means a short natural breath pause: never read it aloud. Only a few lines are spoken as dialogue; deliver them in the character's voice at normal volume. Sari is young, tired and gentle, her voice cracks when she is afraid or crying. Mbah Karto is an old village elder, firm, calm and slow. Kang Darman's few words are very low, hoarse and strained, almost a groan, but still clearly audible and never whispered. The closing lines are low, slow and tender, with a faint chill, like a memory that will not fade. Read the text exactly as written, do not add any words.
```
Ganti baris tokoh (Sari/Mbah Karto/Kang Darman) dengan tokoh cerita baru. Jangan minta bisikan; ketegangan dari tempo lambat dan nada rendah.
