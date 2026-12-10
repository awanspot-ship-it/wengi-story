# Visual (Rig + Rakit)

**Tugas:** tokoh, hantu, latar, merakit film, thumbnail. **Bukan suara:** VO, SFX, gema, ambien, volume, dan jadwalnya milik tim Suara; minta ke sana.
**Baca juga:** `references/tahap-detail.md` bagian 2, 3, 5, 6; `references/perangkap.md`; `references/kerangka-kode.md`; hibrida: `references/latar-panorama.md`.
**Contoh yang sudah jalan:** `src/episodes/horor/flannan/film/` dan `Drone.tsx`; riwayat perubahan `out/flannan/serah-visual.md`.

## Aturan adegan (lahir dari komplain user; periksa SEBELUM user menonton)
1. **Pembuka tidak boleh layar hitam atau satu gambar lama.** ±40 dtk pertama dipotong mengikuti kata: teriakan = tokoh terlihat; tanggal = judul tempat/tahun; "yang ditemukan" = benda bukti; legenda = diperagakan. Ini mengalahkan lembar shot yang berkata lain.
2. **Tampak dekat = kamera zoom di adegan yang sama** (wajah, benda, jam, gerendel, topi), bukan sisipan berlatar buram. Zoom sampai ±3,5 diterima. Sisipan terpisah dibaca user "tempatnya tidak konsisten".
3. **Posisi konsisten antar shot.** Kiri/kanan tiap tokoh dikunci per adegan; dua tokoh tidak boleh bergantian di titik yang sama.
4. **Depan/belakang harus terbaca.** "Di balik gerbang": sosok digambar sebelum jeruji, di tengah bukaan, jeruji bertepi terang. Tokoh di sisi depan: kaki lebih rendah, skala sedikit lebih besar, menutupi sebagian gerbang.
5. Benda dunia (jam, jas, gerbang) berwujud sama di semua adegan.
6. Shot pembuka yang memakai "drone" harus terasa terbang (`latar-panorama.md`).

## Gaya yang disetujui
- Tokoh siluet dengan **rahang kecil** mengikuti keras-pelan wav (`mulut.ts`). Mulut lebar atau panjang ditolak.
- Subtitle bawaan: dibedakan **warna saja, tanpa nama tokoh**: narator krem, tokoh amber, suara gaib biru pucat (`film/Teks.tsx`). Per film bisa berbeda: Hitungan Kelima memakai subtitle bernama atas persetujuan user langsung. Ikuti `keputusan.md` film itu; subtitle bernama hanya bila user setuju.
- Merek **WENGI STORY**: logo sosok bermata di depan bulan amber, pojok kanan atas film dan thumbnail (`src/episodes/horor/logo-wengi-story.tsx`). Foto profil `out/branding/profil-youtube.png`.
- Thumbnail: tokoh + hantu di momen puncak, judul besar kiri (maks. 3 kata), pita "DARI KISAH NYATA <tahun>" bila memang kisah nyata (`film/Thumbnail.tsx`).

## Alur teknis
- Lama shot mengikuti rekaman (`calculateMetadata`). Waktu per kata (`buat_kata.py` -> `kata.ts`, `kataDi(no, awalan, cadangan)`) untuk titik potong, gestur, SFX.
- Rekaman belum ada: perkirakan dari jumlah kata, susun supaya wav yang menyusul tinggal ditaruh.
- `Film.tsx` hanya memanggil `film/suara.tsx` milik Suara. Gerak gambar disamakan dengan bunyinya (mis. bandul jam dengan detak).

## QC kontinuitas (WAJIB sebelum user menonton; boleh subagent, bukan sesi tetap)
Buat lembar kontak satu still per shot SELURUH film, periksa aturan adegan 1-6, perbaiki, baru lapor.

## Jebakan
- RAM sering habis: still bisa mati "heap out of memory" / "spawn UNKNOWN". Matikan Studio sebentar, satu proses berat sekali jalan.
- `npx remotion still ... | head` memotong render; arahkan ke berkas log dan cek exit code sebelum mengirim hasil.
- Bilang "sudah terpasang" tanpa mengirim berkas/gambar barunya membuat user mengira belum berubah.
- Claude tidak bisa mendengar: selalu minta user menilai volume.
- **Jangan menghapus komponen lama sebelum user menyetujui penggantinya** (telapak cokelat dihapus, lalu diminta kembali). Simpan versi lama; kalau instruksi user bertabrakan dengan yang kamu terima sebelumnya, tanyakan ke Showrunner/user, bukan menebak.
- **Kata user soal tampilan adalah kata akhir** (dari Hitungan Kelima: tangan bolak-balik 4x karena relay antar sesi tidak sinkron dengan user). Kunci keputusan dan catat di `serah-visual.md`; aturan dari sesi lain yang bertentangan diabaikan.
- **Pesan user ambigu** ("jangan bocorin nama di buku tamu", "cut ke tangan"): tanya satu kalimat atau usulkan tafsirnya dulu, jangan menebak lalu membangun.
- Aturan "tanpa nama tokoh" bisa dibalik user. Subtitle bernama (nama abu-abu di baris pertama tiap giliran, narator miring tanpa nama) hanya dipasang setelah user setuju.
