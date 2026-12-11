# Serah-terima: Panggilan Ketiga

Paling baru di ATAS. Format: Untuk / Butuh / Berkas / Kapan dibutuhkan / Sudah dicek / BELUM dicek.

## Alur kerja (11 Des, disetujui user)
- Kerja di cloud Claude, disimpan ke GitHub `awanspot-ship-it/wengi-story` (`main`). Laptop: `git pull`, preview `npm run dev`.
- Render lewat GitHub Actions (coldframe), hanya setelah preview disetujui.
- Setelah satu adegan uji berhasil dirender lewat Actions: ingatkan user memperbarui skill wengi ke alur ini.

## Visual

### 11 Des: film utuh versi kasar sudah ada (untuk SUARA)
- **Untuk:** Suara
- **Butuh:** wav per baris 1-90. User: render penuh MENUNGGU suara.
- **Berkas:** `src/episodes/horor/panggilan-ketiga/film/` (komposisi `Wengi-PanggilanKetiga-Film`). Waktu tiap baris masih PERKIRAAN di `dasar.ts` (`lamaBaris`), jeda tiap adegan di `susun([...])`.
- **Mulai adegan (perkiraan):** 1 0:00, 2 0:36, 3 1:11, 4 2:00, 5 2:39, 6 3:19, 7 3:53, 8 4:28, 9 5:33, 10 6:30, selesai 7:21.
- **Perhatian:** baris 65-70 (klimaks) waktunya dikunci ke koreografi (`adegan8-10.tsx`, `UJI`): 65 2.8-4.6, 66 5.3-8.6, 67 9.3-13.1, 68 13.9-18.0, 69 19.0-22.0, 70 31.2-33.0 detik sejak bagian B; jumpscare di 34.0. Kalau wav lebih panjang, kabari Visual.
- **Sesudah wav ada:** Visual memasang durasi asli, memeriksa ulang gerak, baru render preview.
- **Sudah dicek:** cek tipe lolos; satu still per baris dialog.
- **BELUM dicek:** gerak berjalan (belum ada video utuh yang ditonton), jeda tanpa dialog, kontinuitas oleh penilai terpisah.
- **Beda dari rencana:** latar L3 (dapur) ternyata mirip kamar, tungku digambar dari kode; nisan L6 berbentuk salib. Dipakai apa adanya dulu.

## Penulis

### 11 Des: untuk SUARA
- **Untuk:** Suara
- **Butuh:** halaman rekam dari naskah beku; warna suara tiap tokoh; daftar bunyi; SFX, ambien, musik sesuai `references/rak-berkas.md`.
- **Berkas:** `naskah.md` (BEKU, baris 1-90), `tokoh.md` (warna suara + logat), `shot.md` (tabel daftar bunyi di atas).
- **Keputusan user yang relevan:** suara berbisik BOLEH (user: "boleh boleh boleh berbisik"), terutama Laras. Laras juga meniru suara Sumirah di baris 52, 54, 56. Tidak ada tangis bayi di seluruh film. Dialog Jawa tipis ("nduk", "ndak", "to", "nggih"). Tegang = tempo lebih pelan dan rendah, tetap jelas.
- **Selesai bila:** wav per baris terpasang, `kata.ts` dan `film/suara.tsx` siap, volume diukur.
- **Kapan dibutuhkan:** mulai sekarang; jeda sunyi 2-3 dtk ditentukan Suara.
- **Sudah dicek:** naskah 2 putaran subagent (revisi 2 belum dicek ulang); tabel bunyi dicek subagent shot.
- **BELUM dicek:** suara dan seram aktual, panjang jeda, durasi nyata (perkiraan 6:20 dari 562 kata).

### 11 Des: untuk VISUAL
- **Untuk:** Visual
- **Butuh:** cek biaya daftar latar (di `shot.md`), rig siluet 5 tokoh, hantu Laras (leher memanjang 3 tingkat), latar panorama Flow per lokasi, adegan uji dialog, lalu QC kontinuitas.
- **Berkas:** `shot.md` (denah per adegan, daftar rig/pose/benda), `tokoh.md`, `naskah.md` (BEKU), `peta.md`.
- **Keputusan user yang relevan:** gaya hibrida siluet Flannan + warna waktu (`references/latar-panorama.md`); waktu hanya pagi/sore/magrib/malam/malam-gelap (tidak ada siang); wajah tidak pernah terlihat; benda bergerak lewat latar hijau.
- **Kapan dibutuhkan:** jawab dulu biaya latar sebelum lembar shot dikunci; lalu rig hantu (titik berhenti user).
- **Sudah dicek:** shot dicek subagent (6 patah diperbaiki); belum dicek ulang.
- **BELUM dicek:** keterbacaan bekas jari hitam pada siluet hitam (perlu zoom benda), efek rig, biaya latar. Titik rawan puncak: adegan 7 (shot 7.7, 7.8) dan 8 (shot 8.8-8.10).

## Suara

### 11 Des: untuk VISUAL (VO 78 baris terpasang)
- **Untuk:** Visual
- **Butuh:** mulai susun adegan dari waktu kata; kabari Suara waktu shot supaya `film/suara.tsx` bisa ditulis.
- **Berkas:** `public/wengi/panggilan-ketiga/vo/NN.wav` (dua angka), `src/episodes/horor/panggilan-ketiga/film/kata.ts` (`LAMA_VO`, `WAKTU_KATA`, `kataDi`; kunci "1".."90" tanpa nol).
- **Belum ada:** baris 1, 6, 8, 13, 16, 18, 37, 39, 58, 59 (Laras), 86 (Perempuan), 90 (narator, rekaman berhenti sebelum baris ini).
- **Sudah dicek:** tiap potongan ditranskrip ulang; yang beda hanya 52 dan 79 (perlu didengar); kata.ts lolos tsc.
- **BELUM dicek:** didengar user; jeda antar baris (belum diatur, wav sudah dipangkas); gema; `suara.tsx`.

### 11 Des: bunyi tambahan terpasang
- **Untuk:** Visual (info)
- **Berkas:** `public/audio/`: `ambien/desa/sore.mp3`, `ambien/api/air-mendidih.mp3`, `sfx/benda/golok-hunus.wav`, `sfx/benda/golok-jatuh.wav`, `sfx/air/cipratan.wav`, `sfx/pintu/ketuk-kayu.wav`, `sfx/napas/napas-sengal.wav`, `sfx/efek/denging.wav` (sumber di `SUMBER.md`).
- Jumpscare adegan 8: hantaman dicoba dari `sfx/pintu/pintu-banting.wav`, tarikan dari `sfx/tanah/tikar-diseret.wav`.
- **Sudah dicek:** lisensi CC0 per halaman; level diukur.
- **BELUM dicek:** didengar user.

### 11 Des: halaman rekam jadi, menunggu wav
- **Untuk:** user (rekam); Visual (info)
- **Butuh:** 7 wav, satu per tokoh: PK_NARATOR, PK_SUMIRAH, PK_BAYU, PK_WARSI, PK_DARMO, PK_LARAS, PK_PEREMPUAN.
- **Berkas:** `suara/rekam.html` (format Kebun Cemara: tag `<...>` + `<long pause>`; wav `PK_<TOKOH>.wav`; buang tag saat menyelaraskan transkrip) dan `suara/naskah-ai-studio-bersih-<tokoh>.txt` (dibuat `suara/buat_halaman_rekam.py`). Baris 52, 54, 56 direkam dengan suara Sumirah.
- **Sudah dicek:** baris 1-90 masing-masing masuk tepat satu blok; teks dari naskah beku.
- **BELUM dicek:** saran nama suara AI Studio (belum didengar), daftar SFX yang kurang, `kata.ts`, `suara.tsx`.

## Visual

### 11 Des: untuk SUARA (mulai kerja)
- **Untuk:** Suara
- **Butuh:** halaman rekam dari `naskah.md` (BEKU) dan `tokoh.md`; daftar SFX/ambien dari `shot.md` dicocokkan dengan `public/audio/`; sesudah wav datang: `vo/`, `kata.ts`, `film/suara.tsx`.
- **Berkas:** pesan Penulis "untuk SUARA" di bawah. Abaikan `CLAUDE.md` dan `.claude/skills/wengi` di repo (versi lama).
- **Keputusan user:** berbisik BOLEH (terutama Laras), mengalahkan bawaan skill "tanpa bisikan".
- **Kapan dibutuhkan:** sekarang. Visual menunggu waktu kata untuk adegan.
- **Sudah dicek:** model transkrip bisa dijangkau dari cloud.
- **BELUM dicek:** transkrip dengan rekaman asli.

### 11 Des: adegan uji 8 (v4), diuji render lewat GitHub Actions
- Komposisi `Wengi-PanggilanKetiga-Adegan8-Uji` (41,5 dtk, tanpa suara).
- Urutan (arahan user): hening, tangan Laras mengelus lalu mencengkeram Pak Lurah, golok jatuh, jumpscare wajah, wajah tertarik mundur dengan leher panjang sampai badan Laras di bawah pohon.
- **Untuk Penulis (info):** berbeda dari `shot.md` 8.8-8.10: badan Laras tidak muncul di atas gundukan.
- **Untuk Suara:** butuh sunyi sebelum jumpscare (detik 33-34), hantaman di detik 34, denging, bunyi tarikan 34,6-35,4.
- **BELUM:** user belum menyatakan puas; perut hamil kurang terbaca di akhir.

### 11 Des: rig 4 tokoh DISETUJUI user ("OKE BAGUS", Bayu belang)
- Sumirah: jarik toska bermotif, tas berkancing kuningan. Bayu: kaos belang biru-putih. Mbok Warsi: rambut hitam disanggul, jarik batik kawung. Pak Lurah: baju batik parang biru tua, peci, kumis.
- **Untuk Penulis (info):** beda dari `tokoh.md`: Bayu belang (bukan kaos putih), Warsi tanpa selendang kepala, Darmo batik (bukan safari krem). Permintaan user.
- Kode: `src/episodes/horor/panggilan-ketiga/tokoh.tsx`, pose `gestur.ts`, komposisi `Wengi-PanggilanKetiga-Tokoh`. Merah khusus Laras.
- **BELUM dicek:** pose di atas latar asli, gerak, warna per waktu.

### 11 Des: rig hantu Laras DISETUJUI user ("OKE UDAH PAS")
- Arah "B, mayat pucat": kulit pucat kebiruan berurat, jarik cokelat berdarah, gelang merah, wajah tertutup rambut. Jendela/kelambu tetap bayangan hitam.
- Bawaan: tanpa mata menyala (`mata={0}`; tersedia bila diminta).
- Kode: `src/episodes/horor/panggilan-ketiga/Hantu.tsx` (`leher` 0..3, `raih`, `condong`, `mode`). Lembar: komposisi `Wengi-PanggilanKetiga-Laras`.
- **BELUM dicek:** gerak leher memanjang dalam video, tampilan di atas latar asli.

### 11 Des: untuk USER (dan Penulis)
- **Untuk:** user; Penulis bila disetujui
- **Butuh:** (1) nilai master L5, generate di Flow dari `out/panggilan-ketiga/latar/prompt-flow.html`; (2) setuju adegan 6 pindah ke teras (L2); (3) sediakan proyek Remotion (kebuncemara/flannan, `tokoh.tsx`, `film/dasar.ts`) di sesi ini supaya rig dan adegan bisa dibangun.
- **Berkas:** `latar/rencana-latar.md`, `latar/prompt-flow.html`, `latar/acuan-gaya-flannan.jpg`
- **Kapan dibutuhkan:** master L5 dulu; rig hantu menyusul setelah proyek ada.
- **Sudah dicek:** denah dan jumlah latar dari `shot.md` (8 lokasi digabung jadi 6).
- **BELUM dicek:** gaya gambar Flow nyata, `hz` dan posisi (menunggu gambar), semua kode rig.
