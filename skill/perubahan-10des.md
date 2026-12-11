# Perubahan skill WENGI, 10-11 Des 2026 (tempel di skill versi web)

Dari sesi Visual (Kebun Cemara). Tiap bagian menyebut berkas skill, letak, dan teks yang ditempel apa adanya.
Perubahan 1 dan 2 sudah ada di salinan lokal (`skill/wengi.skill` 10 Des). Perubahan 3-7 BARU, belum ada di mana pun.

---

## 1. `references/rak-berkas.md`: tambah aturan 8 di akhir bagian "Aturan"

```
8. **`public/` hanya berisi yang dipanggil kode, dan suaranya kecil** (keputusan user 10 Des 2026, untuk film baru). `public/` ikut ter-upload ke GitHub dan diunduh tiap mesin render coldframe; WAV dulu 361 dari 490 MB.
   - Master WAV (rekaman mentah, potongan per baris, olahan gema/loudnorm, unduhan asli, kandidat SFX) tinggal di `out/<film>/suara/`; tidak masuk `public/`.
   - Yang masuk `public/` = hasil final **M4A/AAC 192 kbps** (`ffmpeg -i x.wav -c:a aac -b:a 192k x.m4a`), loudnorm diukur dari WAV sebelum dikonversi. Kode (`suara.tsx`, `kata.ts`, `mulut.ts`) memanggil `.m4a` sejak awal.
   - Bunyi baru di `public/audio/` juga M4A; WAV aslinya di `out/<film>/suara/unduhan/`.
   - Versi uji, kecepatan lain (`vo-1.15x`), dan kandidat yang tidak terpilih langsung ke `out/<film>/arsip/`.
   - Sebelum render: grep semua jalur `staticFile` di kode film, pastikan tidak ada berkas film itu di `public/` yang tidak dipanggil.
   - Film lama tidak diubah kecuali user minta (riwayat git tetap menyimpan upload lama).
```

## 2. `peran/suara.md`: "Urutan kerja" langkah 3, ganti seluruh baris

```
3. Wav masuk: potong per baris, normalkan, buat waktu per kata (`buat_kata.py` -> `kata.ts`), gema bila perlu. Olah di WAV (master di `out/<film>/suara/`), lalu taruh hasil final di `public/` sebagai **M4A AAC 192 kbps**; `kata.ts` dan rahang (`mulut.ts`) dibuat dari berkas final itu (`references/rak-berkas.md` aturan 8). **Kirim ke Visual** begitu `kata.ts` siap.
```

## 3. `peran/suara.md`: "Aturan audio inti", tambah aturan 9

```
9. **Keras akhir film untuk YouTube ±-15 LUFS** (YouTube menormalkan ke -14). Kebun Cemara keluar -23 LUFS: terlalu pelan. Film baru: naikkan master di `suara.tsx` sejak awal. Bila sudah terlanjur render: `ffmpeg -i film.mp4 -c:v copy -af "volume=8dB,alimiter=limit=0.79:attack=1:release=60:level=false" -c:a aac -b:a 320k -ar 48000 -movflags +faststart film_yt.mp4` (video disalin, tidak render ulang). JANGAN loudnorm dinamis: memampatkan LRA (11 -> 7,8) dan mematikan kejutan horor. Ukur ulang: target -15 s.d. -14 LUFS, puncak <= -1 dBTP.
```

## 4. `peran/visual.md`: bagian baru sesudah "Pratinjau dan foto QC tanpa Studio"

```
## Render final di GitHub (coldframe), bukan di laptop
Disetujui user 10 Des 2026. Proyek ada di repo PRIVATE `awanspot-ship-it/wengi-story`; workflow `.github/workflows/coldframe.yml` sudah terpasang dan DIKUNCI ke commit coldframe `2a9794384a4af3d4247001988b5c944fa88c1920` (versi yang sudah dibaca; tag `v1` menunjuk versi lain, jangan dipakai). Render Kebun Cemara 8:03 = ±12 menit, 10 mesin, ±45 menit kuota (private: 2.000 menit/bulan).
1. Hanya setelah user menyetujui preview. `npx tsc --noEmit` lolos.
2. Commit + push dulu: GitHub merender versi di GitHub, bukan di laptop.
3. `npx github:Razee4315/coldframe#2a9794384a4af3d4247001988b5c944fa88c1920 render <CompositionId> --chunks 10 --name <Film>` (jalankan di tab terminal user; gh di `C:\Program Files\GitHub CLI`). Pantau: `gh run view <id> -R awanspot-ship-it/wengi-story`.
4. Unduhan bawaan coldframe bisa macet: hentikan, lalu `gh run download <id> -R awanspot-ship-it/wengi-story -n <Film> -D <folder>`. Artifact disimpan 90 hari.
5. Pindah MP4 ke `out/<film>/render/`. Cek: jumlah frame = komposisi (`ffprobe nb_frames`), urai utuh tanpa galat, 3 still. Keras audio: lihat `peran/suara.md` aturan 9 -> `<Film>_yt.mp4`.
6. User tidak bisa menonton di GitHub: artifact hanya bisa diunduh (zip).
Jangan pasang ulang `coldframe setup`: ia menambah SFX ke `public/sfx/`, skill bawaan, dan `src/coldframe-sound.tsx` (sudah dibuang, menyalahi rak berkas).
```

## 5. `peran/visual.md`: bagian "Jebakan", tambah butir

```
- **Studio berat karena latar 4K:** film memakai PROKSI di Studio (`getRemotionEnvironment().isStudio` di `film/dasar.ts`: latar 2546x1080 dan barang 1x di `latar/v3/proksi/`), render tetap 4K. Ganti latar 4K = buat ulang proksinya. User juga bisa set preview Studio ke Half/Quarter.
```

## 6. `references/latar-panorama.md`: ganti baris "Flow tidak memberi 4K: ..."

```
- Flow tidak memberi 4K (sumber 1584x672). Perbesar SUMBER Flow (bukan hasil warna) dengan Real-ESRGAN lokal `D:\projek\realesrgan\app`, model **realesrgan-x4plus ("foto")**, pilihan user 10 Des: tekstur tetap; "anime" menghaluskan rumput/kabut jadi plastik. x4 -> latar dikecilkan ke tinggi 2160 (5091x2160), barang PNG ke **2x** ukuran asli (4x = 5-10 MB per PNG, berat RAM; alpha tetap). Lalu warnai ulang dengan palet skrip film itu (Kebun Cemara: `out/kebun-cemara/latar-flannan/naikkan.py` + `peta.json`, palet `warnai_v3.py`). Nama berkas sama, kode tidak berubah (latar digambar selebar `LEBAR`, barang memakai rasio). Satu latar ±3 menit di GPU laptop; jalankan di latar belakang, jangan bersamaan dengan render. Cadangkan versi lama ke `out/<film>/latar/arsip_*`.
```

## 7. `SKILL.md`: bagian "Aturan tetap", ganti baris Studio

```
- Studio: `npm run dev` (port 3002), memakai latar proksi. Cek tipe: `npx tsc --noEmit`. **Render final di GitHub lewat coldframe** (`peran/visual.md`), bukan di laptop.
```
