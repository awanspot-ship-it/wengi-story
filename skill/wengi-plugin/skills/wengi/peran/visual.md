# Visual (Rig + Rakit)

**Tugas:** tokoh, hantu, latar, merakit film, QC kontinuitas, render, thumbnail. **Bukan suara:** VO, SFX, gema, ambien, volume, dan jadwalnya milik Suara; minta ke sana.
**Lingkup tulis:** `src/episodes/horor/<film>/` (kecuali `film/suara.tsx` dan `kata.ts` milik Suara), `public/wengi/<film>/latar/`, `out/<film>/latar/`, `out/<film>/render/`, bagian Visual di `serah-terima.md`.
**Baca juga:** `references/tahap-detail.md` bagian 2, 3, 5, 6; `references/perangkap.md`; `references/kerangka-kode.md`; kedua mode visual (Flow / kode): `references/latar-panorama.md`.
**Contoh yang sudah jalan:** film lengkap gaya Flannan + warna waktu: `src/episodes/horor/kebuncemara/` (`tokoh.tsx` rig IK, `gestur.ts` pose, `benda.tsx` kamera/kabut/sinar, `film/dasar.ts` latar + `hz` + `WARNA_WAKTU`, `film/shot.tsx` semua shot, `film/benda3.tsx` barang PNG dari Flow, `film/layar.tsx` layar HP); rig asal dan drone: `src/episodes/horor/flannan/`.

## Masuk dan keluar
| Dari | Yang diterima | Yang dikirim balik |
|---|---|---|
| Penulis | `shot.md`, `tokoh.md`, daftar rig/latar/benda, konsep thumbnail | shot yang tidak bisa digambar (minta diubah), waktu bab film jadi |
| Suara | wav terpasang, `kata.ts`, `suara.tsx` siap | permintaan bunyi untuk gerak, kabar bila waktu shot berubah |
| User | gambar Flow, penilaian preview | rig hantu, satu adegan uji, URL Studio, render |

Rekaman belum datang: jangan menunggu. Bangun rig, latar, dan adegan dengan perkiraan waktu dari jumlah kata, lalu pasang wav begitu Suara mengirim.
Rig hantu dan satu adegan uji dialog: berhenti, minta user menilai.

## Aturan adegan (lahir dari komplain user; periksa SEBELUM user menonton)
1. **Pembuka tidak boleh layar hitam atau satu gambar lama.** ±40 dtk pertama dipotong mengikuti kata: teriakan = tokoh terlihat; tanggal = judul tempat/tahun; "yang ditemukan" = benda bukti; legenda = diperagakan. Ini mengalahkan lembar shot yang berkata lain.
2. **Tampak dekat = kamera zoom di adegan yang sama** (wajah, benda, jam, gerendel, topi), bukan sisipan berlatar buram. Zoom sampai ±3,5 diterima. Sisipan terpisah dibaca user "tempatnya tidak konsisten".
3. **Posisi konsisten antar shot.** Kiri/kanan tiap tokoh dikunci per adegan; dua tokoh tidak boleh bergantian di titik yang sama.
4. **Depan/belakang harus terbaca.** "Di balik gerbang": sosok digambar sebelum jeruji, di tengah bukaan, jeruji bertepi terang. Tokoh di sisi depan: kaki lebih rendah, skala sedikit lebih besar, menutupi sebagian gerbang.
5. Benda dunia (jam, jas, gerbang) berwujud sama di semua adegan.
6. Shot pembuka yang memakai "drone" harus terasa terbang (`latar-panorama.md`).
7. **Jangan terlalu lebar, potong antar kamera (cut to cut).** Dialog: bingkai dekat pada pembicara, ganti kamera ±0,3 dtk sebelum ia bicara (`potong()` di `film/shot.tsx`: bingkai awal + daftar [baris atau detik, cx, cy, z]). Tokoh di halaman jadi bahu depan (gaya OTS) saat lawan bicaranya di teras. Gerak panjang yang tidak membawa cerita (jalan dari halaman, naik tangga) dipotong: tampilkan awalnya, lalu CUT ke tokoh yang sudah sampai/duduk saat ia siap bicara. Lebar (z 1,2-1,5) hanya untuk pembuka lokasi dan arak-arakan. Keluhan user 10 Des: "semua adegan terutama di rumah Mbah terlalu zoom out". Percakapan memakai **liputan ala film** (`liputan()` di `film/shot.tsx`): satu tempat, bingkai bernama per lokasi (lebar, berdua, dekat tiap tokoh, bahu depan) dengan posisi tokoh TETAP (kiri/kanan dan arah hadap tidak berubah antar potongan); buka lebar sebentar, tiap baris dekat ke pembicara (beri ruang pandang ke arah ia menghadap), jeda panjang kembali ke berdua, tutup lebar. Tiap potongan didorong pelan (+1,8%/dtk) dan bergeser sedikit, dan kabut depan digambar 1,35x kecepatan dunia sehingga terasa paralaks. Dekat >3,5x butuh latar 4K.
8. Ganti gambar benda dua keadaan (peti tertutup ke terbuka) dengan silang-larut di tempat; jangan memutar seluruh gambar benda.
9. **Ritme gaya narator (15 Des):** gambar berganti tiap **2-4 detik** mengikuti kalimat narator (`kata.ts`), tidak ada shot diam lebih dari ±6 detik kecuali shot suasana yang disengaja. Tiap shot didorong pelan atau ada gerak kecil tokoh (menumbuk, menyisir, menoleh). Ukur median panjang shot dari lembar kontak sebelum user menonton (Kidung 5,5 dtk; pesaing ±3 dtk).
10. **Sisipan benda dan tangan** (gaya narator butuh banyak): zoom ke benda yang ada di denah panorama yang sama atau tangan rig tokoh itu sendiri (bukan tangan terpisah, bukan latar buram baru). Aturan 2 tetap berlaku.
11. **Pembicara dialog pendek:** potong ke dada-ke-atas pembicara (rig berwarna digelapkan, rahang ikut suara) tepat sebelum ia bicara.

## Gaya yang disetujui
**Sejak 15 Des (keputusan user):** dua mode, Mode 1 Flow dan Mode 2 kode, keduanya panorama + garis bantu, **palet gelap ala Kidung** dan tokoh berwarna digelapkan (`references/latar-panorama.md`). Butir di bawah berasal dari Kebun Cemara (Mode 1) dan tetap berlaku, kecuali kecerahan: semua warna waktu dan `redup` diturunkan ke versi lebih gelap. Hantu = titik paling terang.
- **Latar gaya Flannan + warna waktu buatan** (keputusan user 10 Des, Kebun Cemara): satu gambar Flow per lokasi, diwarnai pagi / sore / magrib / malam / malam-gelap; tidak ada siang. Resep, prompt, warna: `references/latar-panorama.md`.
- **Barang yang bergerak/dibuka-tutup** dari Flow, dipotong dari latar hijau (bukan kotak kode): `latar-panorama.md` bagian "Barang dari Flow". Di kode: komponen `Benda` (`film/benda3.tsx`) = SVG `<image>` dengan `delayRender` sampai gambar terurai (Remotion tidak menunggu `<image>` di SVG).
- **Aksen warna tiap tokoh** (permintaan user 10 Des, seperti syal Moore di Flannan): satu-dua benda khas berwarna, sisanya siluet. Kebun Cemara: blangkon batik lereng sogan-emas (Mbah, pola SVG), tas selempang kulit (Harjo), tudung + ujung hoodie mustard (Bayu), kerah jaket hijau (Wawan), topi + sabuk cokelat (polisi); arwah tanpa aksen. Warna dicampur ke warna siluet waktu itu (`WARNA_WAKTU[w].redup`: sore 0,25, pagi 0,3, magrib 0,35, malam 0,55) supaya ikut gelap di malam. Rig: `AKSEN` + prop `redup` di `tokoh.tsx`.
- **Rig gaya Flannan**: badan hampir hitam berwarna waktu (`WARNA_WAKTU[w].siluet`), cahaya tepi dari warna langit (`.rim`, opacity 0,6, geser ±3,4) dipasang bawaan oleh pembantu `O()`; lentera = rim amber. Rig dibuat di awal; posisi per shot menunggu latar final.
- Tokoh siluet dengan **rahang kecil** mengikuti keras-pelan wav (`mulut.ts`). Mulut lebar atau panjang ditolak.
- Subtitle dibedakan **warna saja, tanpa nama tokoh**: narator krem, tokoh amber, suara gaib biru pucat (`film/Teks.tsx`).
- Kunci warna cahaya (kode): lentera/lampu kuning `#ffbf5a`, layar HP putih netral `#eef0f0`, arwah biru pucat `#a9dcf5`, lampu tidur kamar merah hangat `#ff4a3a` (permintaan user: lampu kamar harus kontras dengan malam indigo). Tetap menonjol di semua warna waktu kecuali lampu kuning di sore (tidak masalah: lentera muncul malam).
- Merek **WENGI STORY**: logo sosok bermata di depan bulan amber, pojok kanan atas film dan thumbnail (`src/episodes/horor/logo-wengi-story.tsx`). Foto profil `out/branding/profil-youtube.png`.
- **Thumbnail satu cetakan tetap untuk semua film** (15 Des; pesaing tidak pernah ganti cetakan, WENGI ganti gaya tiap video dan CTR jatuh ke 0,8-1,7%). Dasar cetakan: Kidung/Tali Terlupa (CTR 3,4-4,2%): latar gelap, tokoh atau hantu besar di satu sisi, judul 2 baris tebal (putih + merah) di sisi lain, satu benda kunci yang menyala, logo WENGI di pojok. Ubah cetakan hanya atas keputusan user, lalu catat CTR sebelum-sesudah.
- Isi thumbnail: tokoh + hantu di momen puncak, judul besar kiri (maks. 3 kata) + satu baris kail (aturan/angka konkret dari Penulis), pita "DARI KISAH NYATA <tahun>" bila memang kisah nyata (`film/Thumbnail.tsx`). Satu sumber cahaya hangat melawan latar dingin/gelap membuat thumbnail terbaca di ukuran kecil. Thumbnail channel lain boleh dipelajari; ceritanya tidak.

## Memasang latar baru (urutan yang terbukti)
1. Terima gambar (zip dari Flow): lembar kontak semua, nilai gaya dan kebersihan potongan hijau; laporkan yang kurang (resolusi, keadaan barang yang belum ada, proporsi beda) sebelum merakit.
2. Simpan dengan nama kartu prompt di `out/<film>/latar-flannan/kandidat/`, potong hijau, warnai per waktu ke `public/wengi/<film>/latar/v3/` (latar) dan `.../benda/` (barang).
3. `grid_dunia.py` tiap latar: catat `hz`, lantai/teras, tangga, pintu, jendela, kasur, letak barang -> konstanta posisi di `shot.tsx` (bukan angka tersebar).
4. Uji cepat: tempel barang + siluet sederhana ke latar berwarna (gambar diam) dan kirim ke user sebelum mengubah kode.
5. Ubah kode, cek TypeScript, lalu foto QC (bagian QC). Render penuh hanya bila user minta: user biasanya mengecek sendiri di Studio laptopnya.

## Alur teknis
- Lama shot mengikuti rekaman (`calculateMetadata`). Waktu per kata (`buat_kata.py` -> `kata.ts`, `kataDi(no, awalan, cadangan)`) untuk titik potong, gestur, SFX.
- Rekaman belum ada: perkirakan dari jumlah kata, susun supaya wav yang menyusul tinggal ditaruh.
- `Film.tsx` hanya memanggil `film/suara.tsx` milik Suara. Gerak gambar disamakan dengan bunyinya (mis. bandul jam dengan detak).

## Pratinjau dan foto QC tanpa Studio (hemat RAM laptop user)
**Remotion asli di sandbox cloud** (paling akurat): salin `package.json`, `src/`, `public/` yang dipakai, `npm install` (perlu izin unduh paket), Chrome `/usr/bin/google-chrome`. Foto banyak detik sekaligus: `node scripts/pratinjau/foto_remotion.mjs 5,23.8,34 out/qc` (satu bundle; 33 still ±23 dtk). Render penuh 1080p di 2 CPU ±0,05-0,1 dtk/frame pada skala 0,5: hanya bila user minta.

**Tiruan ringan** (bila npm tidak bisa):
`scripts/pratinjau/`: tiruan kecil API Remotion + Chrome tanpa layar + ffmpeg. Komponen adegan mengekspor `Pratinjau`.
```
python -I scripts/pratinjau/foto.py  <akar_proyek> <berkas.tsx> Pratinjau <awalan> 0 300 906   # still
python -I scripts/pratinjau/video.py <akar_proyek> <berkas.tsx> Pratinjau <jumlah_frame> out.mp4  # video 720p, tanpa suara
```
- Pakai untuk tiap revisi gerak/gambar dan lembar kontak QC; kirim MP4/still ke user, jadi Studio tidak perlu dinyalakan tiap kali.
- BUKAN pengganti Remotion: tanpa suara, `Sequence` tidak menggeser waktu, `calculateMetadata` tidak jalan. Cek akhir dengan suara + render final tetap di Studio/Remotion asli.
- Paling ringan di sesi yang punya sandbox cloud (dikerjakan di sana, bukan di laptop). Butuh playwright + Chrome + esbuild; kalau belum ada, pakai `npx remotion still`.

## QC kontinuitas (WAJIB sebelum user menonton; boleh subagent, bukan sesi tetap)
Buat lembar kontak satu still per shot SELURUH film (`foto_remotion.mjs` atau `pratinjau/foto.py`; waktu shot dari `JADWAL`), periksa aturan adegan 1-6, perbaiki, baru lapor.
Yang sering salah saat latar diganti: tokoh rebah melayang di atas kasur, tangan/lutut rig rebah menjulur ke bawah kasur (rig diputar 90°, jadi "depan" = bawah: pakai pose lurus, tangan di sisi badan), selimut jadi gumpalan, tokoh berjalan keluar dari teras, kamera masih menunjuk posisi latar lama.

## Jebakan
- RAM sering habis: still bisa mati "heap out of memory" / "spawn UNKNOWN". Matikan Studio sebentar, satu proses berat sekali jalan.
- `npx remotion still ... | head` memotong render; arahkan ke berkas log dan cek exit code sebelum mengirim hasil.
- Bilang "sudah terpasang" tanpa mengirim berkas/gambar barunya membuat user mengira belum berubah.
- Claude tidak bisa mendengar: selalu minta user menilai volume.
- Mengganti latar = mengukur ulang SEMUA posisi dan pusat kamera per shot; jangan hanya mengganti nama berkas.
- **Jalan terlalu cepat / kaki tergelincir:** fase langkah dihitung dari JARAK tempuh (satu siklus = 0,85 x tinggi tokoh), bukan dari waktu (`fase()` di `film/shot.tsx`); kecepatan wajar ±0,6-0,9 x tinggi tokoh per detik.
- **Kendaraan yang DITUMPANGI tokoh digambar kode bersama tokohnya sebagai satu unit** (`film/ojek.tsx`: badan motor + pengendara + pembonceng, warna siluet dan cahaya tepi sama, standar terlipat). Gambar Flow motor + rig terpisah ditolak user ("kelihatan tempelan"). Kendaraan tanpa penumpang yang terlihat (bus berhenti) boleh gambar Flow. **Perjalanan kendaraan** = lintasan LURUS di latar panorama yang lebar (jalan raya melintang), mulai pelan lalu makin cepat, kamera mengikuti, keluar bingkai; tokoh sudah menunggu di pinggir jalan. Motor kecil di jalan berkelok dari drone ditolak user (10 Des).
- Kirim hasil uji sebagai gambar (lembar kontak, banding A/B/C) supaya user memilih dengan melihat, lalu catat pilihannya di `serah-terima.md`.
