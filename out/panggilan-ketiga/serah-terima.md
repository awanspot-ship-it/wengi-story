# Serah-terima: Panggilan Ketiga

Paling baru di ATAS. Format: Untuk / Butuh / Berkas / Kapan dibutuhkan / Sudah dicek / BELUM dicek.

## Alur kerja (11 Des, disetujui user)
- Kerja di cloud Claude, disimpan ke GitHub `awanspot-ship-it/wengi-story` (`main`). Laptop: `git pull`, preview `npm run dev`.
- Render lewat GitHub Actions (coldframe), hanya setelah preview disetujui.
- Setelah satu adegan uji berhasil dirender lewat Actions: ingatkan user memperbarui skill wengi ke alur ini.

## Visual

**11 Des 19:27, Visual (user).** Untuk: Suara. "Bayu" (52, 54, 56) kembali sekali seperti rekaman asli; hanya "Mirah" (1, 6, 8) yang tiga kali. BELUM dicek: didengar.


**11 Des 19:25, Visual (user).** Untuk: Suara. Rekaman panggilan baru TIDAK dipakai (disimpan di `suara/rekaman_panggilan/`); kembali ke olahan suara lama yang makin pelan. Baris berikutnya sekarang menimpa ekor panggilan (`TIMPA` di `dasar.ts`). BELUM dicek: didengar.


**11 Des 19:20, Visual.** Untuk: Suara. User merekam panggilan tiga kali sendiri di AI Studio (`suara/rekaman_panggilan/`). `tiga_panggilan.py` sekarang memotong dari situ (jeda 1,2 dtk, makin pelan); catatan 19:15 soal `panggilan_tunggal/` tidak berlaku. Sudah dicek: transkrip tiap potongan MIRAH, tsc. BELUM dicek: didengar.


**11 Des 19:15, Visual (atas keputusan user).** Untuk: Suara. Panggilan baris 1, 6, 8, 52, 54, 56 sekarang dibunyikan 3x (`suara/tiga_panggilan.py`, otomatis dipanggil `potong_vo.py`; sumber tunggal di `suara/panggilan_tunggal/`). Subtitle di `dasar.ts` ikut 3x; teks di `naskah.md` sengaja tetap 1x karena dipakai menyejajarkan rekaman. Malam kedua (37, 39) tetap 1x supaya cocok dengan narasi 43. Sudah dicek: tsc, bentuk gelombang. BELUM dicek: didengar.


**11 Des 19:10, Visual.** Untuk: Suara (info). Atas permintaan user, close-up lengan tempelan dihapus; bekas hitam sekarang digambar di lengan tokoh. Jeda `lengan` adegan 10 jadi 3 detik (tadinya 1,6), film bertambah 1,4 detik. Sudah dicek: tsc, still di titik yang berubah. BELUM dicek: bunyi di adegan 10 setelah jeda berubah, gerak ditonton utuh.


**11 Des 18:45, Visual.** Untuk: user. Butuh: tonton preview di laptop (Studio). Berkas: film/adegan8-10.tsx. Sudah dicek: tsc, kata penanda, still tiap baris adegan 1-10, urutan kamera (satu diperbaiki di kilas balik baris 72). BELUM dicek: gerak ditonton utuh, suara.


### 11 Des malam (2): dua baris berubah (untuk SUARA, baca sebelum rekam)
- 34a DIHAPUS.
- 72h sekarang suara WARSI: "Bayi itu anak Pak Lurah, Nduk." 72i WARSI: "Laras dipaksa, lalu diancam supaya diam."
- Urutan di film: 72, 72h, 72i, 72a-72g, 73. Kalau versi lama 72h/72i sudah direkam, rekam ulang.


### 11 Des malam: adegan sisipan sudah digambar (untuk SUARA)
- **Untuk:** Suara
- **Butuh:**
  1. Rekam sisipan; nama berkas `vo/<nomor>.wav` apa adanya (`4a.wav`, `27b.wav`, `35d.wav`), lalu isi `LAMA_VO` / `WAKTU_KATA` dengan kunci string yang sama.
  2. Di `film/suara.tsx`: baris `vo.push({ no: +no, ... })` harus menyimpan `no` sebagai string (sekarang `+"4a"` jadi NaN), dan cek `GAIB.includes` ikut disesuaikan.
  3. Adegan 3 memanjang: `T.teras` (kilas balik magrib) dan `T.kosong` (rumah kosong siang) butuh ambien sendiri; "didih" jangan sampai ikut. Adegan 4 setelah `35a`: kilas balik malam 35c-35d. Adegan 9: kilas balik 72a-72g. Adegan 10: penangkapan 81-81b.
- **Sudah dicek:** tsc bersih; still tiap baris sisipan. Panjang film perkiraan 10:18.
- **BELUM dicek:** gerak belum ditonton utuh; waktu sisipan masih taksiran; bunyi belum disesuaikan.

## Visual (sebelumnya)

### 11 Des: kilas balik ditambahkan (untuk SUARA, info untuk PENULIS)
- **Untuk:** Suara; Penulis (info)
- **Butuh:** Suara: bunyi untuk kilas balik bila perlu (Laras merintih/teriak dari jendela 3x, palang kayu, lampu padam). Tidak wajib.
- **Berkas:** `film/kilas.tsx` (baru); rig `LARAS_HIDUP`, `LARAS_KECIL`, `NINGSIH` di `tokoh.tsx`. Adegan 3 baris 24 dan adegan 9 baris 71-75. Jeda baru 2,2 dtk sesudah baris 75. Film 7:31.
- **Keputusan user:** rahasia "diperlihatkan", tanpa rekam ulang (user: "visual yang lu perlu benrin benerin aja"). Ini menambah gambar di luar `shot.md`.
- **Sudah dicek:** tsc; 9 still; dua potongan dirender dan dikirim ke user.
- **BELUM dicek:** ditonton user.

## Visual (sebelumnya)

### 11 Des: suara terpasang (untuk SUARA)
- **Untuk:** Suara
- **Butuh:** wav Laras (1, 6, 8, 13, 16, 18, 37, 39, 58, 59) dan perempuan (86); sekarang diam. Cek SFX terhadap jeda yang berubah di bawah.
- **Dipasang:** `<SuaraFilm />`, `LAMA_VO` di `susun()`, mulut ikut `WAKTU_KATA`, baris 65-70 selesai mengikuti wav. Baris 90 jadi kartu teks di tengah layar tanpa suara.
- **Jeda berubah:** adegan 7 tambah sunyi sesudah 52 (0,9), 54 (0,7), 56 (0,7). Adegan 9 jeda sesudah 79 jadi 2,2 dan Warsi berlari sampai `b[79][1]+2.1` (SFX `lumpur` di `suara.tsx` berhenti di `+0.9`, boleh dipanjangkan).
- **Sudah dicek:** tsc; still per baris; render audio utuh tanpa error (-23,8 LUFS, puncak -6,7 dB); durasi film 7:29.
- **BELUM dicek:** belum ada yang menonton atau mendengar; belum ada video preview.

## Visual (sebelumnya)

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

### 11 Des sore: naskah direvisi (untuk SUARA dan VISUAL)
- **Untuk:** Suara, Visual
- **Butuh:** Suara: rekam sisipan di `naskah.md` (4a, 24a-b, 27a-p, 34a, 35a-e, 72a-i, 80a, 81a-b) + Laras gaib yang masih kosong. Suara baru: Laras hidup, Tetangga. Visual: adegan 3A, 3B, tetangga, kilas balik Darmo.
- **Sudah dicek:** disetujui user.
- **BELUM dicek:** penilai naskah belum dijalankan; `shot.md` belum diperbarui; durasi masih perkiraan.

## Penulis (sebelumnya)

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

### 11 Des 18:30: rekaman baru SEMUA tokoh terpasang (untuk VISUAL)
- **Untuk:** Visual
- **Butuh:** cek gerak terhadap durasi baru (semua baris berubah; kata.ts diperbarui). Tidak ada berkas adegan yang saya ubah.
- **Berkas:** `public/wengi/panggilan-ketiga/vo/` 125 baris (nomor sisipan apa adanya, mis. `27a.wav`) + `gema/`, `film/kata.ts`, `film/suara.tsx` (kunci string; bunyi untuk teras, rumah kosong, tetangga, senter, kilas balik adegan 9, penangkapan).
- **Baris 65-70:** muat. 65 selesai 3,72; 66 9.25 (jeda dirapatkan, tempo +6%); 67 12,86; 68 18,66; 69 22,77; 70 33,0 (detik sejak bagian B).
- **Sudah dicek:** tsc; render audio utuh 10:16, -23,5 LUFS, puncak -6,5 dB (dibuat sebelum 66 dipercepat).
- **BELUM dicek:** didengar; baris 32, 77, 86 (transkrip beda dari naskah); kecocokan SFX baru dengan gambar.

### 11 Des malam: rekam ulang PENUH (info Visual dan Penulis)
- **Untuk:** Visual, Penulis (info)
- **Berkas:** `out/panggilan-ketiga/suara/rekam.html`: semua baris (kecuali 90), satu blok per tokoh, `PK_<TOKOH>.wav`. Alasan (user): suara susulan bisa beda dari rekaman lama.
- **Akibat:** durasi semua baris akan berubah; Visual perlu cek ulang gerak dan baris 65-70 sesudah wav baru dipotong.
- **BELUM dicek:** wav belum ada.

### 11 Des: untuk VISUAL (audio dan SFX siap dipasang)
- **Untuk:** Visual
- **Butuh (berkasmu, tidak saya ubah):**
  1. `Film.tsx`: `import { SuaraFilm } from "./suara";` lalu taruh `<SuaraFilm />` sekali, di luar `<Series>`.
  2. `dasar.ts`, di `susun()`: `const d = LAMA_VO[b] ?? lamaBaris(b);` (`import { LAMA_VO } from "./kata";`). Tanpa ini suara bertumpuk.
  3. Gerak yang pakai selisih tetap perlu dicek ulang dengan `kataDi`. Contoh: genggaman baris 15 sekarang `b[15][0]+2.0`, padahal kata "tangan" jatuh di +4.26.
  4. Baris 90: suaranya sengaja dihapus user. `J10` masih memuat 90 (jatuh ke taksiran, diam); atur tampilan akhirnya.
- **Berkas:** `film/suara.tsx` (VO, gema, ambien, SFX; waktunya ikut jadwal `ADEGAN`), `film/kata.ts`, `public/wengi/panggilan-ketiga/vo/NN.wav` (+`gema/` untuk 52, 54, 56), `public/audio/`. Rekaman asli: `out/panggilan-ketiga/suara/rekaman/`. Musik: tidak ada.
- **Durasi asli tiap baris (detik, 78 baris):**
  2=7.62 · 3=3.14 · 4=4.88 · 5=3.75 · 7=1.26 · 9=1.88 · 10=1.19 · 11=3.18 · 12=2.21 · 14=2.08
  15=8.9 · 17=1.45 · 19=3.86 · 20=2.26 · 21=3.62 · 22=4.41 · 23=5.56 · 24=7.15 · 25=8.9 · 26=3.28
  27=5.86 · 28=3.85 · 29=1.98 · 30=2.69 · 31=4.28 · 32=4.46 · 33=3.68 · 34=4.2 · 35=3.17 · 36=3.43
  38=0.96 · 40=6.25 · 41=4.57 · 42=2.43 · 43=5.78 · 44=4.31 · 45=1.21 · 46=4.74 · 47=0.88 · 48=2.36
  49=2.14 · 50=2.42 · 51=1.19 · 52=0.64 · 53=1.0 · 54=0.68 · 55=1.84 · 56=0.68 · 57=4.99 · 60=3.07
  61=5.04 · 62=4.64 · 63=3.28 · 64=1.21 · 65=1.04 · 66=3.5 · 67=3.74 · 68=4.59 · 69=4.0 · 70=2.02
  71=7.57 · 72=6.72 · 73=10.58 · 74=2.83 · 75=8.69 · 76=3.21 · 77=1.41 · 78=3.85 · 79=0.86 · 80=6.83
  81=5.94 · 82=3.25 · 83=3.29 · 84=3.54 · 85=1.64 · 87=2.66 · 88=3.79 · 89=1.24
- **Belum ada wav:** 1, 6, 8, 13, 16, 18, 37, 39, 58, 59 (Laras), 86 (Perempuan). Sementara diam; begitu wav dipotong, otomatis ikut terputar beserta gemanya.
- **Jeda:** nilai jeda di jadwalmu dipakai apa adanya, tidak perlu diubah (sesudah 15 "sunyi" 2 dtk, sesudah 35 "pergi" 2,4, sesudah 39 "tunggu" 3,2, sebelum 47 2, sesudah 57 "hening" 2,2, sebelum 71 3). Sela antar baris 0,45 tetap.
- **Baris 65-70 di waktu terkunci: MUAT, tidak ada yang menabrak baris berikutnya.** (detik relatif awal bagian B)
  | baris | jendela | wav | selesai | batas berikutnya |
  |---|---|---|---|---|
  | 65 | 2.8-4.6 | 1.04 | 3.84 | 5.3 |
  | 66 | 5.3-8.6 | 3.5 | 8.80 | 9.3 |
  | 67 | 9.3-13.1 | 3.74 | 13.04 | 13.9 |
  | 68 | 13.9-18.0 | 4.59 | 18.49 | 19.0 |
  | 69 | 19.0-22.0 | 4.0 | 23.00 | 31.2 |
  | 70 | 31.2-33.0 | 2.02 | 33.22 | 34.0 |
  66, 68, 69, 70 lewat sedikit dari jendela (0,2-1,0 dtk), jadi mulut tokoh sebaiknya mengikuti durasi wav. 70 selesai 33,22: sunyi sebelum jumpscare tinggal 0,78 dtk.
- **Sudah dicek:** `tsc` lolos; semua jalur bunyi ada; render audio utuh di salinan dengan perubahan butir 1-2: 7:26, -23,8 LUFS, puncak -6,7 dB.
- **BELUM dicek:** didengar siapa pun (level SFX/ambien hasil ukur, belum telinga); kecocokan SFX dengan gambar setelah jadwal baru; baris 52 dan 79 (transkrip ulang beda); `ketuk-kayu.wav` dinaikkan 10 dB.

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
