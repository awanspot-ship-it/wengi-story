# Serah-terima: Penglaris

Paling baru di ATAS. Format: Untuk / Butuh / Berkas / Kapan dibutuhkan / Sudah dicek / BELUM dicek.

## Suara

**13 Des, Suara: musik M2 dicabut karena klaim Content ID.** Untuk: user.
- **Selesai:** `kebenaran-tersembunyi` dihapus dari `film/suara.tsx`; `render/Penglaris_yt_v2.mp4` (unggah yang ini) dan `Penglaris_v2.mp4` = gambar lama, suara baru.
- **Sudah dicek:** `tsc`; jejak lagu hilang; suara hanya beda di detik 835-902 (YT 12:39-13:40).
- **BELUM dicek:** belum didengar; belum diunggah ulang.

**12 Des 19:05, Suara: semua 141 baris bersuara (termasuk narator).** Untuk: user.
- **Selesai:** `PG_NARATOR.wav` dipotong (27 baris); film 17:46 (1066,8 dtk). User sudah memutar versi sebelum narator: "sudah pas".
- **Sudah dicek:** 141 potongan dicocokkan lewat transkrip; `tsc`; satu gambar diam termuat.
- **BELUM dicek:** user belum memutar versi dengan narator; kelereng (3) dan telapak basah dipasang versi SINTETIK atas permintaan user (`suara/buat_sintetik.py`), belum didengar; Hartono masih versi 1. Belum di-commit, belum dirender.

**12 Des 18:55, Suara: suara tokoh (selain narator) terpotong, `film/suara.tsx` terisi; durasi shot ikut rekaman.** Untuk: user.
- **Selesai:** 11 suara ditranskrip (Groq) dan dipotong jadi 114 baris di `public/wengi/penglaris/vo/` (+ `gema/`, `113a`/`113b`, `075_v2`); `film/vo.ts` (lama per baris); `film/suara.tsx` (VO, gema, ambien, SFX, musik, dengung).
- **Berkas:** `suara/{transkrip_semua,potong_vo,cek_potongan,potong_sfx}.py`, master di `suara/vo/`, mentah di `suara/rekaman/`.
- **Sudah dicek:** 114 potongan dicocokkan lagi lewat transkrip; `npx tsc --noEmit`; satu gambar diam film termuat.
- **BELUM dicek:** semua bunyi belum didengar; film belum diputar. Rekaman narator (27 baris), kelereng, dan telapak basah belum ada.
- **Diubah di berkas Visual (izin user 12 Des):** `film/dasar.ts` = `VO` diisi dari `vo.ts` (+0,4 dtk), `BELAH` baris 113 untuk 15.4a/b; `film/panggung.tsx` = satu baris di `Teks` untuk subtitle pengganti. Durasi shot sekarang ikut rekaman; film 17:51 (narator masih taksiran).

**12 Des, Suara: halaman rekam dan daftar bunyi jadi.** Untuk: user.
- **Selesai:** `suara/rekam.html` (141 baris, 12 suara, satu blok per suara; warga dipecah pria dan wanita, wanita = baris 9, 14, 90) + `naskah-ai-studio-bersih-<tokoh>.txt`; `suara/daftar_bunyi.md`.
- **Berkas:** `out/penglaris/suara/` (halaman dibuat `buat_halaman_rekam.py`).
- **Sudah dicek:** skrip memastikan baris 1-141 masing-masing masuk tepat satu blok.
- **BELUM dicek:** nama voice AI Studio, hasil suara; semua bunyi belum didengar (hanya diukur). Belum ada audio, `film/suara.tsx` masih kosong.
- **Bunyi unduhan:** 7 berkas BigSoundBank CC0 sudah diunduh dan dipotong ke `public/audio/` (`suara/potong_sfx.py`, dicatat di `SUMBER.md`).
- **Butuh dari user:** rekam sendiri 4 bunyi (kelereng lantai, tanah, telapak; telapak basah).
- **Langkah berikut:** user kirim `PG_<TOKOH>.wav` -> transkrip, potong per baris (-19 LUFS), `VO` di `film/dasar.ts`, mulut, `film/suara.tsx`.

## Penulis

**13 Des 14:10, Penulis dan Visual. PERBARUAN: bagian A dan B `shot.md` dipangkas.** Hanya benda yang berubah keadaan, bergerak, atau berdiri di depan tokoh yang dilepas jadi PNG hijau; benda diam (meja kantor, tiang, terpal, lapak Karti, los jamu, dipan, meja + teplok, meja Haji, tungku, tikar) menempel di lukisan. Hasilnya ±33 gambar (bukan ±55): L1 master + latar kosong (tanpa brankas, daun pintu gudang, rantai lapak 13, petromaks) + 10 benda; L2 master final + selimut terangkat; L2b + pintu; L3 master + kosong + etalase, pintu depan, pintu samping, tirai; L4 master final; 2 lembar benda kecil + kelereng + 2 sisipan tulisan. Prompt Agent: `latar-flannan/prompt-agent.txt` (satu prompt semua lokasi). Visual: cek kecocokan bagian B dengan hasil Flow.

**12 Des 13:50, Penulis. PERBARUAN: pakai `shot.md` DRAFT 6 (menggantikan draft 5).** Untuk: **Visual** dan **Suara**. Perubahan dari cek draft 5 (4 patah): (1) semua x kamera sekarang dalam batas panorama (tabel batas 960/z sampai 2546-960/z di bagian atas; dicek skrip); (2) **denah L1 baru**: gudang kiri x 270 (kedalaman tengah), kantor terbuka x 480-1080 (brankas x 760), lorong titik hilang x 1330, los jamu x 1400, lapak Karti x 1650, lapak 13 x 1900, balai latar jauh x 2100-2546; (3) 9B: gembok TERKUNCI, pintu tertahan rantai pendek (celah sejengkal), Dirman duduk terikat di interior gelap (lapisan baru); (4) adegan 15-16: denah mini berkoordinat (Karti di antara Rani dan Si Kecil), buku hitam direbut Haji (15.8) lalu jatuh (16.7); (5) wajah ditulis nyata; tabel bunyi C diturunkan ulang dari kolom Suara; Si Kecil = siluet dengan dua titik putih besar sebagai mata, tanpa mulut; `tokoh.md` diperbaiki (Joyo rig berwarna dan bicara). Sudah dicek: baris 1-141 punya shot (skrip), 136 baris shot, 20 jembatan, semua x kamera dalam batas. BELUM dicek: subagent draft 6, durasi shot, keterbacaan di layar.

**12 Des 14:30, Penulis. PERBARUAN: pakai `shot.md` DRAFT 5 (menggantikan draft 4).** Untuk: **Visual** dan **Suara**. Berkas: `shot.md` DRAFT 5, `naskah.md` BEKU 1-141, `tokoh.md`, `keputusan.md`. Perubahan dari draft 4 (12 temuan cek): skala acuan tokoh vs zoom (tabel di bagian atas; Visual ukur `hz` asli); **kantor paguyuban = los terbuka** (brankas terlihat dari lorong); latar kosong benar-benar kosong (pintu, tiang, meja, tungku pindah ke lapisan bagian B); tulisan terbaca (tanda tangan 9.2, buku hitam 14.2) = PNG sisipan dekat; lapak 13 di kedalaman tengah; kamera: titik awal -> akhir (x dunia, zoom), pembukaan adegan divariasi, batas geser <= 180 px/s; kolom wajah/ekspresi ditulis nyata; W1 dan W2 = dua warga rig sederhana bermulut; daftar bunyi (bagian C) ditambah kelereng di 1.1 dan jam tiap shot montase 17. Zoom sampai 4x sudah diuji; angka kamera hanya usulan, **Visual yang merancang final**. Suara: bagian C = daftar bunyi, 20 jembatan antar-adegan. Sudah dicek: semua baris 1-141 punya shot (skrip), 133 shot, 20 jembatan. BELUM dicek: subagent draft 5, durasi shot (isi setelah wav), keterbacaan di layar.

**12 Des 13:20, Penulis. PERBARUAN: abaikan `shot.md` DRAFT 3 (dicabut).** Untuk: **Visual** dan **Suara**. Berkas: `shot.md` DRAFT 4 (dicek putaran 1 oleh subagent segera), `naskah.md` BEKU 1-141, `tokoh.md`, `keputusan.md`. Perubahan konsep (arahan user): (1) **latar = lapisan utuh KOSONG tanpa benda**; benda yang bergerak/dibuka-tutup = PNG latar hijau per keadaan, ukuran dan posisi sama (tabel `shot.md` bagian B); (2) **rig berwarna**, wajah dan mulut tampak; siluet hanya Si Kecil; Mbah Joyo rig berwarna; (3) **kamera memakai panorama dan perspektif**: tiap shot menulis titik awal -> akhir dan zoom z (sampai 4x, sudah diuji tidak pecah; angka hanya usulan Penulis, Visual yang merancang shot final), reveal lewat geser, lorong L1 dan gang L2b sebagai kedalaman. Visual: cek biaya 5 lukisan kosong / 10 kombinasi warna (bagian A) dan daftar benda (B). Suara: daftar bunyi bagian C, 20 jembatan suara. Sudah dicek: semua baris 1-141 punya shot. BELUM dicek: subagent draft 4, durasi tiap shot (isi setelah wav), keterbacaan di layar, beda pagi-gelap dan malam.

**12 Des 11:40, Penulis.** Untuk: **Visual** dan **Suara**. Butuh: Visual = cek biaya 5 lukisan / 10 kombinasi warna (`shot.md` bagian A), rig dan benda (bagian D), lalu pegang adegan; Suara = tabel daftar bunyi (`shot.md` bagian B, 20 jembatan antar-adegan di bawah tiap adegan) dan rekam narasi dari `naskah.md`. Berkas: `shot.md` DRAFT 3 (final), `naskah.md` BEKU 1-141, `tokoh.md`, `kasus.md`. Kapan dibutuhkan: sekarang. Sudah dicek: naskah 3 putaran subagent, lembar shot 2 putaran; semua baris 1-141 punya shot (skrip). BELUM dicek: durasi tiap shot (isi setelah wav narasi), keterbacaan siluet (Suryo bersembunyi di 14, tali Dirman di 9B), beda pagi-gelap dan malam di lukisan nyata, wujud Si Kecil tanpa wajah, suara dan seram sebenarnya. Catatan: dengung rendah hanya di 16; kelereng hijau satu benda sepanjang film; subuh = pagi-gelap (pita langit pucat + kabut, kokok ayam jauh hanya di 13B).

**12 Des 11:10, Penulis.** Untuk: **Visual** dan **Suara**. Butuh: Visual = cek biaya daftar latar (`shot.md` bagian A: 4 lukisan, 11 kombinasi warna; subuh dibuat pagi-gelap) lalu rig/latar/benda (bagian D); Suara = tabel daftar bunyi (`shot.md` bagian B). Berkas: `shot.md` DRAFT 1, `naskah.md` BEKU (1-141), `tokoh.md`. Kapan dibutuhkan: setelah cek lembar shot oleh subagent (sedang dijalankan Penulis); Visual boleh mulai menilai biaya latar sekarang. Sudah dicek: tiap baris 1-141 punya shot (dicocokkan Penulis). BELUM dicek: subagent lembar shot; denah antar-adegan; apakah persembunyian Suryo di adegan 14 terbaca di siluet.

**12 Des 10:40, Penulis.** Untuk: **Suara**. Butuh: halaman rekam dan daftar suara dari naskah beku. Berkas: `naskah.md` (BEKU, baris 1-141, ±1192 kata, ±13,7 menit, 11 suara), `tokoh.md` (warna suara dan logat; Mbah Joyo parau-berat, Si Kecil tipis, Si Kecil hanya hitung angka dan 1 baris), `kasus.md` (aturan hantu). Kapan dibutuhkan: sekarang (halaman rekam bisa dibuat sementara Penulis menulis `shot.md`). Sudah dicek: naskah dinilai subagent segar 3 putaran (`catatan_cek.md`); nomor urut 1-141 diverifikasi dengan skrip. BELUM dicek: suara, logat, seram sebenarnya; daftar bunyi dari `shot.md` menyusul. Catatan: kilas balik (baris 78-85) dan kelereng Si Kecil perlu bunyi khusus; tidak ada baris bisik.

**12 Des 08:40, Penulis.** Untuk: user. Butuh: persetujuan kerangka (lihat daftar di sesi Penulis). Berkas: `keputusan.md`, `kasus.md`, `peta.md`, `tokoh.md`. Sudah dicek: tiap petunjuk punya tanam dan bayar, urutan tahu-tidak tahu tiap tokoh, jumlah kata vs durasi. BELUM dicek: oleh subagent segar (baru untuk naskah), keberatan user.

## Visual

### Tempo dan potongan kamera (12 Des, sesudah render pertama)
- Potong kamera di dalam shot: `film/potong.ts` (id dan lama shot tetap, jadi suara dan SFX ikut).
- Jeda dipadatkan di `film/dasar.ts` (`susun`): film 17:46 -> 15:27. Momen hantu yang sunyi ada di `HENING`.
- Orang latar dibuang di adegan 2, 7, 9, 18; adegan lain dibuat jarang.
- BELUM: ditonton di Studio, render ulang, dan waktu bab di `youtube/unggah.md` (masih memakai render lama).

### Kontinuitas: satu panggung per adegan (12 Des)
- Posisi tokoh dan kerumunan dikunci di `src/episodes/horor/penglaris/film/blok.ts`; antar shot hanya kamera yang berubah.
- Pindah posisi hanya lewat `pindah` (tokoh berjalan di layar). Ubah posisi di `blok.ts`, bukan di `adegan-*.tsx` (x/y di sana ditimpa untuk adegan yang terdaftar).
- Sudah dicek: tsc lolos, lembar contoh per shot. Belum dicek: gerak jalan di Studio.

**12 Des, Visual: tampilan disetujui user ("cukup"), tahap berikutnya Suara.** Untuk: **Suara**.
- **Selesai:** latar pakai palet indigo ungu (pagi dan malam), sore oranye berbayang ungu; digelapkan, lampu bohlam remang dengan warna khusus di momen horor (`film/cahaya.tsx`); kerumunan pakai rig SVG berskala sama dengan tokoh (`film/kerumunan.tsx`); shot dekat latarnya buram; posisi tokoh disamakan di beberapa shot.
- **Sudah dicek:** tsc; beberapa frame contoh.
- **BELUM dicek:** semua shot setelah perubahan warna/cahaya (lembar `qc/` sudah basi); gerak apa pun dengan diputar. Cahaya obor adegan 15 masih samar (tertimpa lapisan gelap).
- **Untuk Suara:** belum ada halaman rekam maupun audio. `film/suara.tsx` masih kosong (milik Suara). Durasi asli per baris diisi di `VO` pada `film/dasar.ts` (nomor baris -> detik). Total sekarang masih taksiran (±16 mnt).
- **Belum di-commit.**

**12 Des (sesi rakit), Visual: semua adegan sudah dirakit, menunggu preview user.** Untuk: user, lalu Suara.
- **Selesai:** adegan 1-18 (termasuk 3B, 9B, 13B) sesuai `shot.md` draft 6; kamera bergerak di panorama; subtitle warna tanpa nama; logo. Upscale latar **sudah ada** (5091x2160, disalin ke `latar/`). Total sementara 16 mnt 7 dtk (durasi taksiran dari jumlah kata).
- **Berkas:** `src/episodes/horor/penglaris/film/`; aset `public/wengi/penglaris/` (dibuat ulang dengan `siapkan_aset.py`); lembar kontak `qc/lembar-00..11.png`. Studio: `Wengi-Penglaris-Film`, `Wengi-Penglaris-QC`.
- **Sudah dicek:** tsc; satu still tiap shot (bagian ke-60% durasi); frame pertama film di Studio.
- **BELUM dicek:** gerak (jalan, mulut, kamera, transisi) dengan diputar; awal dan akhir tiap shot; subtitle di tiap shot; match cut 15.9 ke 16.1; 40 detik pertama terhadap kata.
- **Revisi user:** tangan sisipan terpisah dihapus semua (1.4, 1.5, 4.4, 5.2, 5.6, 9B.3, 11.5, 13.7, 14.2, 18.2); sekarang tangan rig tokoh asli (`film/raih.ts`). Sudah dicek lewat still; gerak belum diputar. Lembar `qc/` untuk shot itu masih versi lama.
- **Untuk Suara:** `film/suara.tsx` masih kosong (milik Suara). Durasi asli per baris diisi di `VO` pada `film/dasar.ts` (nomor baris -> detik); panjang shot ikut otomatis.
- **Butuh keputusan:** sisipan tanda tangan (9.2) berupa uang bertuliskan "BANK INDONESIA 100", padahal dimintanya polos.
- **Dikirim ke:** user (belum ada pesan ke sesi lain).

**12 Des, Visual: rig tokoh berwarna jadi, menunggu penilaian user.** Untuk: user. Selesai: 10 tokoh (Karti, Rani, Suryo, Haji, Dirman, Mbok Yem, Hartono, Joyo, W1, W2) + Si Kecil siluet, ±25 mimik, pose kunci dari `shot.md`. Berkas: `src/episodes/horor/penglaris/` (`tokoh.tsx`, `wajah.tsx`, `gestur.ts`, `SiKecil.tsx`, `TokohLembar.tsx`); komposisi Studio `Wengi-Penglaris-Tokoh` dan `-Ekspresi`; lembar di `out/penglaris/rig/`. Sudah dicek: tsc dan dua still. BELUM dicek: gerak (kedip, jalan, mulut ikut suara), tampilan di latar asli, lapisan kerumunan, Si Kecil di bahu/dada Karti. Revisi user sudah masuk (noda pipi dihapus, rambut dan jenggot Haji hitam, leher di balik baju); user menyetujui commit. Langkah berikut: upscale latar, ukur posisi benda, rakit adegan.

**12 Des 14:20, Visual.** Untuk: user (lalu Penulis bila perlu). Hasil Flow Agent putaran 1 (28 gambar) disimpan di `latar-flannan/kandidat/`. Penilaian: gaya bagus dan konsisten. Master dipilih Visual: **L1 = kandidat "cadangan"** (ada brankas, petromaks, gembok gudang, rantai lapak 13; master yang diberi nama L1-A oleh Agent tidak memuat benda itu), **L3 = kandidat "cadangan"** (ada etalase dan tirai), L2 = L2-A, L2b = L2b-A, L4 = L4-A. Kurang: L1_kosong, L3_kosong, semua keadaan kedua (brankas buka, gudang celah, lapak 13 simpul, pintu buka, tirai sibak), keadaan pertama yang salah (brankas_tertutup tampil terbuka, pintu_depan tampil terbuka, pintu_rumah tampak tepi, tirai berbatang panjang), sisipan buku bertahun 1952. Prompt lanjutan: `latar-flannan/prompt-agent-lanjutan.txt`. BELUM dicek: hz dan letak benda (diukur setelah master final), resolusi 4K (master 1493-1584 px lebar; perlu upscale).

**12 Des 13:50, Visual. (diperbarui sesuai shot.md draft 6: kantor dan gudang dipindah, kartu L1-A diganti)** Untuk: user (Penulis dan Suara tahu). Butuh: user generate di Flow dari `latar-flannan/prompt-flow.html` (55 kartu; ATAU lebih cepat lewat Flow Agent: `latar-flannan/agent-flow.html`, 2 prompt per lokasi: 5 lokasi, tiap lokasi: gambar dengan benda -> latar kosong -> benda per keadaan di hijau; mulai L1-A dan kirim hasilnya untuk dinilai). Berkas: `out/penglaris/latar-flannan/prompt-flow.html`, `acuan-gaya-flannan.jpg`. Sudah dicek: daftar benda dan keadaan dicocokkan dengan `shot.md` draft 5 bagian A dan B. BELUM dicek: hasil gambar Flow, `hz` dan letak benda (diukur setelah gambar ada), rig berwarna (belum dibuat).

## Visual - 12 Des 14:45 (Flow sesi 1-2, hasil tersimpan)
- Berkas hasil Flow ada di `latar-flannan/kandidat_sesi1/` (18 JPG): master L1-A, L2-A, L2b-A, L3-A, L4-A; L1_kosong, L3_kosong (+cadangan); brankas (tertutup, buka_kosong, buka_isi), petromaks, depan_tiang, depan_karung, kerumunan_lapisan; dua berkas bernama acak ("Stall_wrapped_in_iron_chain" = lapak13_rantai, "Locked_wooden_doors_on_green" = gudang_pintu_rapat).
- BELUM dicek isi gambarnya (daftar wajib master, kebersihan kosong). Prompt: `prompt-sesi1.txt`, `prompt-sesi2.txt`, `prompt-sesi3.txt`. Sesi 3 baru sebagian jalan (blok A sebagian).
- Berikutnya: cek master vs daftar wajib, cek kosong vs master, lanjut blok sesi 3 yang belum ada (lapak13_simpul, gudang_pintu_celah, blok B, C, D), ukur posisi dari selisih piksel, upscale.

### Hasil cek isi (12 Des 14:55)
- MASTER SEMUA BAGUS dan memenuhi daftar wajib: L1-A_eab6ff47, L2-A_cf8fac58, L2b-A_a8fb4aa6, L3-A_e3a14ba5, L4-A_2ef01d72 (1584x672). Catatan kecil: L4 ada seulas asap tipis di pedupaan (nanti dihapus atau dibiarkan).
- L1_kosong_42c72417 dan L3_kosong_3d424494 BERSIH (hanya benda yang disebut hilang). Pakai ini. Cadangan tidak perlu.
- Benda (1024x1024 hijau): brankas_buka_kosong OK, brankas_buka_isi OK (3 rak), petromaks OK tapi kaca lampu bernuansa hijau (cek saat potong), depan_tiang OK, depan_karung OK, kerumunan_lapisan OK (berdiri melingkar penuh, bukan setengah lingkaran; masih bisa dipakai).
- SALAH: brankas_tertutup masih tampak TERBUKA berisi uang (diganti nama jadi SALAH_...). Perlu dibuat ulang dari acuan buka_kosong: tutup pintunya.
- Salah nama dari Agent: berkas lapak13 ternyata KEADAAN SIMPUL (rantai dua lapis, simpul besar, kelopak) -> diganti nama lapak13_simpul; lapak13_rantai (keadaan pertama) BELUM ada. Berkas pintu gudang tampak celah di daun kanan -> diganti nama gudang_pintu_celah; gudang_pintu_rapat BELUM ada.
- BELUM ada: brankas_tertutup (benar), lapak13_rantai, gudang_pintu_rapat, seluruh blok B (L3), C (selimut, pintu rumah), D (benda kecil, sisipan).

### Sesi 3 selesai (12 Des 15:10)
- Semua aset Flow lengkap dan sudah dicek mata. Daftar pilihan akhir + catatan: `latar-flannan/terpilih.md`. Hasil mentah: `kandidat_sesi1/`, `kandidat_sesi3/`.
- Catatan: tirai_sibak batang gorden kepanjangan (potong), petromaks kaca hijau, sisipan uang bertulisan BANK INDONESIA (putusan user), kerumunan melingkar penuh.
- Langkah Visual berikutnya: ukur posisi, potong hijau, upscale, warna waktu, rig tokoh.

## SERAH TERIMA VISUAL - 12 Des 15:05 (baca ini dulu di sesi baru)
**Untuk:** Visual (sesi baru). **Film:** Penglaris.
**Kalimat siap tempel:** "Visual: lanjutkan film Penglaris. Baca bagian paling bawah `out/penglaris/serah-terima.md` dan `out/penglaris/latar-flannan/terpilih.md`."

**Sudah selesai**
- Naskah beku (141 baris), `shot.md` draft 6 (136 shot, kamera dalam batas panorama, belum dicek subagent segar; tanya user dulu karena ini putaran ke-3+).
- Seluruh aset Flow dibuat dan dicek mata. Pilihan akhir tiap nama: `latar-flannan/terpilih.md`. Mentah: `kandidat_sesi1/`, `kandidat_sesi3/`. Prompt yang dipakai: `prompt-sesi1/2/3.txt`, `prompt-sesi3-perbaikan.txt`.
- User sedang UPSCALE x4 di Google Colab (Real-ESRGAN_x4plus) untuk 7 latar: L1-A, L1_kosong, L2-A, L2b-A, L3-A, L3_kosong, L4-A (1584x672 jadi 6336x2688). Hasil akan dikirim user ke chat. Bila nama berkas tetap, pasangkan langsung.

**Langkah berikutnya (urutan)**
1. Cek hasil upscale (tajam, bidang bersih, ukuran tepat x4, tidak di-crop).
2. Ukur posisi benda L1 dan L3 dari selisih piksel master vs kosong (ukur di versi 1584, skalakan x4). Benda hasil Flow bukan potongan master, jadi letak dan ukuran diukur dari selisih. Catat `hz` (garis tanah) tiap latar.
3. Potong latar hijau (`potong_hijau.py`; kelereng magenta), sisipan dan kotak kontak (benda_kecil_1 isi 16, benda_kecil_2 isi 9) dipotong per benda. Petromaks: kaca bernuansa hijau, periksa. Tirai_sibak: potong batang gorden jadi selebar tirai_tutup. Etalase: kaca samping tembus hijau, biarkan transparan.
4. Warna waktu (`warnai_waktu.py`: pagi, sore, magrib, malam, malam-gelap; subuh = pagi-gelap).
5. Rig tokoh BERWARNA (wajah dan mulut tampak) lewat skill `anthropic-skills:rig-humanoid-samping`; hanya Si Kecil siluet hitam, dua titik putih besar sebagai mata, tanpa mulut; Mbah Joyo rig berwarna. Daftar rig di `shot.md` bagian E.
6. Adegan Remotion di `src/episodes/horor/penglaris/`; preview dinilai user di Remotion Studio; render hanya di GitHub Actions setelah user setuju.

**Putusan user yang masih terbuka**
- `sisipan_tanda_tangan` bertulisan BANK INDONESIA 100 (diminta polos): boleh atau minta ulang?
- Skill Penulis: usulan aturan baru lewat `propose_skills` setelah lembar shot dinilai bagus (8 aturan kandidat ada di `catatan_cek.md`).
- `youtube/unggah.md` belum dibuat; teks thumbnail Panggilan Ketiga belum dijawab.

**Aturan user yang harus dijaga**
- Latar berlapis; hanya benda yang berubah, bergerak, atau berada di depan tokoh dipisah (benda statis tetap di lukisan).
- Rig berwarna kecuali Si Kecil. Kamera memanfaatkan panorama 2546x1080, zoom maksimum 4x (tidak pecah), batas tengah kamera 960/z sampai 2546-960/z, kecepatan pan <= 180 px/s dunia, zoom <= 0.15 z/s.
- Diskusi dulu sebelum mengubah berkas cerita. Jangan render MP4 preview. Jawab santai dan singkat.
