---
name: wengi
description: Membuat film horor WENGI STORY (landscape 1920x1080, 5-9 menit, satu narator, dunia 2D SVG berlapis, hantu dengan rig khusus per cerita) dari naskah sampai film siap preview di Remotion Studio, termasuk seluruh urusan suaranya (volume, hujan, SFX, musik, jumpscare). Gunakan setiap kali user minta cerita atau film horor WENGI baru, melanjutkan atau merevisi film WENGI, mengirim wav narasi untuk dibangun jadi film, menambah jumpscare, memilih musik, atau bilang SFX/hujan/musik terlalu keras atau mengganggu, walaupun tidak menyebut kata "skill".
---

# WENGI

Film dibuat dengan kode (SVG + Remotion) dalam tahap tetap. Tiap tahap berhenti menunggu persetujuan user, karena kesalahan di naskah atau rig mahal diperbaiki setelah 24 adegan dibangun. Preferensi user: bahasa Indonesia santai, jangan ubah berkas saat user baru berdiskusi, render MP4 hanya setelah user preview dan setuju, hemat token (grep, sedikit still).

## Kalau user minta ide cerita
Jangan langsung menyodorkan daftar judul. Sodorkan dulu **10 tipe kisah horor** ini, lalu minta user memilih satu atau dua tipe, baru buat 5 ide untuk tipe itu:
1. Makhluk khas daerah (kuyang, leak, kuntilanak, wewe gombel, genderuwo, suanggi)
2. Pantangan dilanggar
3. Tempat berpenghuni (rumah kosong, sumur, jembatan, hutan, gunung, kos)
4. Pesugihan dan perjanjian (tuyul, babi ngepet, nyi blorong, tumbal)
5. Santet dan ilmu hitam (kiriman, guna-guna, pelet)
6. Dosa lama dan dendam
7. Manusia lebih menakutkan (fitnah, massa, hantu sebagai akibat)
8. Perantara dan ritual (dukun, sinden, dalang, tukang urut, penjaga kuburan)
9. Peristiwa lintas batas (hilang, jumlah orang bertambah, suara dari telepon mati)
10. Mitos kota dan viral (lonceng kamar kosong, tangga berubah, lift jam 3 pagi)

Setelah tipe dipilih, tanyakan **durasi** yang diinginkan (tidak dikunci 5-9 menit), lalu langsung buat idenya. Yang menentukan hanya satu: ceritanya bagus dan seram.

## Tahap
Tahap boleh digabung kalau user sudah jelas arahnya. Berhenti menunggu persetujuan hanya di tiga titik: naskah, rig hantu, dan preview.
1. **Ide dan naskah** → `out/<slug>/naskah-rekam.txt`, `peta-ketegangan.md` (singkat). `references/tahap-detail.md` bagian 1. Bentuk cerita bebas (lihat Prinsip cerita).
2. **Rig hantu khusus cerita** + lembar 8-10 pose → bagian 2.
3. **Tabel adegan** (sekitar 20-24 adegan, tiga lapis, jumpscare, hening, musik) → bagian 3. Naskah AI Studio untuk direkam user → `references/gaya-ai-studio.md`.
4. **Bangun film dari wav** (percepat, transkrip, selaraskan, kode adegan, `Film.tsx`) → bagian 5 dan `references/kerangka-kode.md`; skrip di `scripts/`. Lalu cek `npx tsc --noEmit` dan 6-10 still kecil dari satu bundle.
5. **Preview** (`npm run dev`, port 3002). Render MP4, thumbnail, dan `meta.md` hanya bila user setuju.

## Baca sesuai kebutuhan
- Sebelum menulis adegan pertama: `references/perangkap.md` (kesalahan nyata dari Sinden dan Kang).
- Menyusun audio atau saat user bilang suara terlalu keras: aturan inti di bawah, lalu `references/volume-dan-berkas.md`.
- Menulis naskah bergaya "cerita orang" (narator ketiga, kisah nyata tutur): `references/gaya-cerita-orang.md`.
- Hanya kalau user memang minta jumpscare: `references/jumpscare.md`.

## Aturan audio inti
User berulang kali menilai audio buatan terlalu keras atau jelek, dan Claude tidak bisa mendengar, jadi ukur dan batasi alih-alih mengandalkan perasaan; koreksi lagi setelah user menonton.
1. VO sudah `loudnorm -19 LUFS`, diputar `volume 0.65` (≈ -22,7 LUFS); semua suara lain relatif terhadap ini.
2. Ukur LUFS tiap berkas (`scripts/ukur_lufs.py`) sebelum memakainya. Ambien ±15 dB di bawah VO, SFX biasa ±10 dB di bawah, hanya hantaman jumpscare menonjol.
3. Hujan = satu berkas panjang tanpa sambungan (`scripts/hujan_panjang.py`), tingkat diatur per bagian, nol di titik hening. Loop pendek terdengar menyambung dan sangat mengganggu.
4. Jangan membuat SFX sintetis; user menolaknya ("mengganggu dan jelek"). Pakai berkas asli atau biarkan sunyi.
5. Musik maksimal dua momen, selebihnya SFX dan ambien; hanya CC0, hindari Pixabay.
6. Jumpscare tidak perlu. Default-nya tidak ada; cerita boleh murni bercerita dengan bumbu horor, seramnya dari suasana, bunyi, dan rasa bersalah. Pakai jumpscare hanya kalau user minta atau cerita jelas menuntut, tanpa aturan jumlah, jarak, atau jenis. Kalau ada, hantamannya tetap diukur LUFS-nya (aturan 2).

## Prinsip cerita
- Bentuk cerita bebas, tidak wajib ada pantangan. Pilihan: pantangan satu kalimat yang dilanggar tanpa sengaja, pengakuan narator yang menyembunyikan sesuatu, sudut pandang hantu, pengulangan malam, dosa lama, atau tempat nyata dengan kejadian bertingkat.
- Kalau memakai pantangan: cukup satu, sederhana, dan dilanggar karena refleks, bukan karena bodoh. Periksa konsistensinya sebelum merekam (user teliti soal logika).
- Ide terbaik berangkat dari benda, profesi, atau tempat nyata yang spesifik, dengan satu detail aneh sebagai tagline dan sisi tragedi pada hantunya. Daerah Nusantara dibuat beragam; hormati tradisi, jangan menunjuk satu suku untuk hal sensitif.
- Hantu dibangun ulang per cerita dan jelas menyeramkan, punya satu ciri aneh yang mudah di-rig. Minim eksposisi: petunjuk lewat visual, bukan dialog penjelasan. Akhir ditutup "KISAH INI FIKSI".

## Dialog dan banyak suara
- Film memakai **narator + dialog tokoh**. Narator tetap ada. Tiap tokoh punya suara sendiri dan **satu wav per tokoh** (narator juga satu wav), direkam user.
- Naskah rekam ditulis sebagai skenario: baris diberi label NARATOR / NAMA TOKOH dan catatan nada singkat. Satu berkas teks per suara, urutan baris diberi nomor supaya mudah diselaraskan ke adegan.
- Semua suara dinormalisasi sama (`loudnorm -19 LUFS`, diputar `volume 0.65`); tidak boleh ada tokoh lebih keras dari narator. Ukur tiap wav (`scripts/ukur_lufs.py`).
- Penyelarasan dilakukan per kalimat per suara. Tokoh yang sedang bicara ditandai di adegan (gerak kecil atau sorotan); bibir tidak disinkron karena gayanya siluet.
- Dialog singkat dan natural, bukan tempat menjelaskan alur. Detail teknis penyelarasan banyak wav mengikuti skrip di `scripts/`; sesuaikan skrip bila perlu, jangan mengubah aturan volume.

## Prinsip desain
- Dunia visual tiap cerita berbeda, selalu tiga lapis (belakang lambat, tengah tokoh, depan cepat dan gelap) agar ada kedalaman dan hantu bisa bersembunyi.
- Jumlah adegan mengikuti durasi dan cerita. Jumpscare opsional (boleh nol); yang penting ceritanya bagus dan terasa seram.
