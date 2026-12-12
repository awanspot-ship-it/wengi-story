# Tahap detail

Isi: 1 Naskah, 2 Rig hantu, 3 Tabel adegan, 5 Membangun dari wav, 6 Editing, 7 Setelah render.

## 1. Naskah dan peta ketegangan
- `out/<slug>/naskah-rekam.txt`: judul, catatan rekam, lalu isi. Narator orang ketiga, bahasa Indonesia, ±1.000-1.100 kata menjadi ±7-8,5 menit (suara AI membaca pelan: 1.077 kata menjadi 8:36 setelah 1,15x). Tanda untuk penyuntingan dalam `[KURUNG SIKU]` (`[SFX..]`, `[JEDA]`, `[PEMICU]`); kalimat bertanda `[PEMICU]` tetap direkam lalu dibisukan.
- Struktur: pembuka/pantangan, dunia normal, retakan, naik, napas, puncak, pengungkapan, penutup menggantung.
- `peta-ketegangan.md`: tokoh dan hantu, tangga jumpscare (lihat `references/jumpscare.md`), peta menit per menit, titik potong audio, dunia visual.
- Periksa logika aturan cerita (contoh nyata: pantangan "tali kafan harus dilepas" lalu tokoh memakai tali itu memunculkan pertanyaan "bukankah sudah dilepas?"; aturan harus konsisten dengan tindakan tokoh).
- Hitung perkiraan waktu per kejadian dari jumlah kata (waktu = kata / total kata × durasi) untuk memeriksa jarak jumpscare 60-90 detik, lalu tambahkan jeda/adegan bila terlalu rapat.

## 2. Rig hantu
- File `src/episodes/horor/<slug>/Hantu.tsx` + `HantuLembar.tsx` (komposisi lembar 8-10 pose, 1920x1080).
- Parameter pose: miring, badan (condong), lompat/melayang, mata, alis, tangis, robek, lepas, lengan, tali, hadap (depan/samping/belakang). Sediakan fungsi `poseDi(keyframes, t)` untuk interpolasi.
- Contoh: `kang/KangDarman.tsx` (kafan berwarna, wajah terbaca dari bawah kain, robek untuk jumpscare, lepas untuk wajah manusia), `sinden/NyiKenanga.tsx` (siluet dengan aksen warna).
- Periksa lembar lewat satu still lalu zoom wajah dengan PIL. Wajah jangan seperti kartun lucu: kontras rongga mata kuat, alis halus, ekspresi memohon bila hantu bukan jahat.
- Filter SVG hanya bila skala ≤ 1.8.

## 3. Tabel adegan
Kolom: No, Detik (±), Adegan, Lapisan/isi, Hantu/gerak, Suara. Di bawah tabel: dunia visual (palet, motif berulang, peralihan), peta jumpscare dengan jarak, titik hening, kalimat pemicu yang dibisukan, musik (maks. 2 momen), kebutuhan dari user (rekaman, suara khusus).

## 5. Membangun dari wav (sekaligus, tanpa bolak-balik)
1. Salin wav ke `public/wengi/<slug>/vo-asli.wav`. Percepat dan normalkan: `ffmpeg -i vo-asli.wav -filter:a "atempo=1.15,loudnorm=I=-19:TP=-2:LRA=9" -ar 44100 -ac 1 vo-1.15x.wav`.
2. Transkrip kata-per-kata (alat user, bukan whisper CLI): `scripts/transkrip.py`. Di Git Bash pakai jalur Windows dan latar belakang: `"D:\\projek\\trankrip\\.venv\\Scripts\\python.exe" scripts/transkrip.py public/wengi/<slug>/vo-asli.wav public/wengi/<slug>/transkrip-1.15x.json 1.15`. Memakan beberapa menit.
3. Selaraskan: `python scripts/selaras.py <transkrip.json> <naskah-ai-studio-bersih.txt> src/episodes/horor/<slug>/kalimat.ts`. Hasil: waktu ASLI per kalimat (ejaan naskah, bukan salah dengar ASR).
4. Tulis `waktu.ts` (BATAS adegan, T_* jumpscare, `BISU_ASLI`, `GAP` bila ada hening sisipan), `ruang.tsx`, `umum.tsx`, `adegan*.tsx`, `Film.tsx` mengikuti `references/kerangka-kode.md`; daftarkan di `src/Root.tsx`.
5. Ukur: `tsc` bersih, still kunci, lalu berikan URL Studio.

## 6. Editing
**Cut to cut wajib, bukan one shot.** Di dalam satu shot kamera hanya boleh bergerak pelan. Potong secukupnya: obrolan ditahan di shot berdua, potong ke wajah hanya di momen kuat (potongan terlalu sering membuat penonton capek).

| Keperluan | Transisi |
|---|---|
| Di dalam satu adegan | cut biasa |
| Pindah lokasi | kabut atau benda depan (bambu, tiang) |
| Pindah waktu | fade ke hitam atau shot drone |
| Hampir tiap perpindahan | jembatan suara |
| "Lampu padam" dan match cut | maksimal 1-2 kali per film |

Hindari whip, glitch, dan zoom cepat.

## 7. Setelah render
`out/<slug>/<nama>.mp4`, thumbnail 1920x1080 (hook teks besar, wajah/adegan terbaik, pojok kanan bawah kosong), `meta.md` (3 judul, deskripsi + bab, hashtag, tag, catatan unggah, disclaimer "kisah fiksi, narasi suara sintetis").
