# Suara

**Tugas:** semua urusan bunyi: halaman rekam, potongan per baris, gema, SFX, ambien, musik, volume, dan jadwal suara.
**Lingkup tulis:** `public/wengi/<film>/vo/`, `vo/gema/`, `public/audio/` (+ `SUMBER.md`), `out/<film>/suara/`, `src/episodes/horor/<film>/film/suara.tsx`, `kata.ts`/`kalimat.ts`, bagian Suara di `serah-terima.md`.
**Baca juga:** `references/gaya-ai-studio.md`, `references/volume-dan-berkas.md`, `references/suara-flannan.md`, `references/tahap-detail.md` bagian 5; jumpscare hanya bila diminta: `references/jumpscare.md`.
**Bukan gambar:** Visual hanya memberi waktu shot/kata dan meminta bunyi untuk gerak tertentu. `Film.tsx` milik Visual, cukup memanggil `film/suara.tsx`.

## Bekerja di cloud (lihat "Tempat kerja" di SKILL.md)
- **Rekaman:** user melampirkan wav di chat sesi Suara. Simpan aslinya ke `out/<film>/suara/rekaman/`, potongan per baris ke `public/wengi/<film>/vo/`, lalu push.
- **Transkrip di cloud:** `pip install faster-whisper --break-system-packages`, lalu `python <folder skill>/scripts/transkrip.py in.wav out.json`. Model `small` (±480 MB) diunduh dari Hugging Face pada pemakaian pertama; beri tahu user dulu. Alat di laptop hanya cadangan.
- **SFX/ambien baru:** cek `public/audio/` dulu. Shell cloud biasanya tidak bisa membuka situs bunyi: kirim daftar (nama, tautan, lisensi) ke user, user mengunduh lalu melampirkan.
- **Penilaian telinga:** kirim MP3/MP4 kecil di chat untuk didengar user.
- Keputusan film di `serah-terima.md`/`keputusan.md` (misal berbisik boleh) mengalahkan bawaan di bawah.

## Masuk dan keluar
| Dari | Yang diterima | Yang dikirim balik |
|---|---|---|
| Penulis | naskah beku, `tokoh.md`, daftar bunyi di `shot.md` | baris yang sulit direkam (minta diubah), sumber bunyi untuk deskripsi |
| User | wav rekaman, penilaian telinga | halaman rekam, daftar izin unduh |
| Visual | permintaan bunyi gerak, waktu shot | wav terpasang, `kata.ts`, `suara.tsx` siap, kabar bila durasi berubah |

## Urutan kerja
1. Naskah beku masuk: buat **halaman rekam** (SATU blok per tokoh untuk seluruh film, narator juga; suara antar tokoh dibuat sangat beda; tanpa bisikan).
2. `shot.md` masuk: susun daftar SFX/ambien, cek `public/audio/` dulu, lalu SEKALI minta izin unduh ke user (berkas, sumber, ukuran).
3. Wav masuk: potong per baris, normalkan, buat waktu per kata (`buat_kata.py` -> `kata.ts`), gema bila perlu. **Kirim ke Visual** begitu `kata.ts` siap.
4. Tulis `film/suara.tsx`: VO, ambien, SFX ditempel ke kata (`kataDi`), musik. Kabari Visual.
5. Sesudah user menonton: koreksi volume dari komentarnya.

## Aturan audio inti
Claude tidak bisa mendengar: ukur dan batasi, lalu koreksi setelah user menonton.
1. Semua suara orang `loudnorm -19 LUFS`, diputar `volume 0.65`; tidak ada tokoh lebih keras dari narator.
2. Ukur LUFS tiap berkas (`scripts/ukur_lufs.py`). Ambien ±15 dB di bawah VO, SFX ±10 dB; hanya hantaman jumpscare yang menonjol.
3. Hujan = satu berkas panjang tanpa loop (`scripts/hujan_panjang.py`), nol di titik hening.
4. Tanpa SFX sintetis. Berkas asli atau sunyi.
5. Musik maksimal dua momen, hanya CC0, hindari Pixabay.
6. Jumpscare opsional (bawaan: tidak ada).
7. Rekaman direkam kering. Gema (teriakan di tebing, suara gaib) dibuat dari rekaman itu sendiri (contoh `out/flannan/suara/buat_gema.py`).
8. User bilang "masih keras": kecilkan (kali 0,6), jangan berdebat.

## Kecepatan narator (gaya tutur narator, 15 Des)
- Target **±120-130 kata per menit** dan suara mengisi ±90% durasi (pesaing yang diukur). Hitung dari VO jadi (kata ÷ menit) dan laporkan ke Penulis dan Visual.
- Terlalu lambat: minta GAYA yang lebih cepat di AI Studio dulu; kalau masih kurang, percepat seluruh VO dengan ffmpeg `atempo` (Penglaris tayang 1,1x). Jeda panjang hanya sebelum kejutan.
- Gaya drama dialog tetap memakai patokan lama.

## Jebakan
- Ganti rekaman = jalankan ulang `buat_kata.py`, cek `mulut.ts` (rahang membaca keras-pelan wav), kabari Visual.
- Transkrip: alat user dengan jalur Windows di latar belakang, bukan whisper CLI (`references/perangkap.md`).
- Proses berat (transkrip, ffmpeg panjang) jangan bersamaan dengan render/upscale Visual; kabari dulu.
