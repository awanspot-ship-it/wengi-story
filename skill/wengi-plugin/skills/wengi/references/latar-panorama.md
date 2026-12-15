# Latar panorama: Mode 1 Flow dan Mode 2 kode

**Keputusan user 15 Des:** dua mode visual, satu fondasi. Pilihan per film di `keputusan.md`.
| | Mode 1 Flow | Mode 2 kode penuh |
|---|---|---|
| Latar | lukisan Flow, satu per lokasi (bagian "Pembagian" ke bawah) | digambar kode berlapis, seperti Kidung; contoh uji `src/episodes/horor/uji-kidung-penglaris/` (`UjiKP-*`) |
| Tokoh, cahaya, kabut, benda berubah | kode | kode |
| Cocok untuk | lokasi butuh tekstur (laut, pasar, hutan lebat) | rumah, kamar, desa malam, gudang; paling cepat dibuat banyak framing |

**Fondasi bersama (wajib di kedua mode):**
- Satu lokasi = satu panorama 2546x1080 dengan **garis bantu perspektif** (`scripts/garis_bantu.py`: horizon, titik hilang, zona, bingkai zoom, skala tokoh). Mode 2 menggambar lapisannya langsung di atas garis itu; Mode 1 memakai garis itu untuk prompt dan cek skala.
- Skala tokoh = (kaki − hz) × 1,03 (bagian "Skala tokoh"). Tiga lapis: belakang lambat, tengah tokoh, depan gelap.
- Satu panorama melayani banyak framing (lebar, berdua, dekat, sisipan benda di denah yang sama). Gaya narator butuh ±15-20 shot per menit: framing dipotong dari panorama, bukan gambar baru.

**Palet gelap ala Kidung (berlaku kedua mode, 15 Des):**
- Data Studio: Kidung (gelap pekat, merah tembaga/oranye, malam biru tua, siluet hitam) CTR 3,4%, ditonton 48,7%. Film indigo-abu/terang Desember CTR 0,8-1,7%.
- Latar lebih gelap dari versi Flannan: langit dan dinding hampir hitam, satu warna dominan per adegan (tembaga/amber, merah darah, biru tua). Warna waktu tetap dipakai, tetapi diturunkan ke versi gelap.
- **Tokoh berwarna digelapkan:** rig berwarna tetap, warna diredam kuat ke arah siluet (`redup` lebih tinggi dari Kebun Cemara), terbaca lewat cahaya tepi dan satu aksen.
- Cahaya hanya dari sumber di cerita (lentera, api, layar, bulan). **Hantu = titik paling terang** di layar (putih pucat atau biru pucat).
- Cek di lembar kontak: kecil di ukuran thumbnail, tokoh masih terbaca dari tepinya.

# Mode 1: lukisan Flow + tokoh kode

**Status (10 Des 2026, Kebun Cemara):** gaya bawaan Mode 1 = **lukisan Flannan + warna waktu buatan** (sejak 15 Des: digelapkan, lihat palet di atas). Gaya wayang (9 Des) dan monokrom realistis sudah dicoba lalu ditinggalkan user. Uji SATU latar master dulu, nilai bersama user, baru generate sisanya. User yang membuat gambar di Flow.

## Pembagian
- **Latar:** gambar Flow, SATU gambar per lokasi (bukan per waktu).
- **Warna waktu:** skrip `scripts/warnai_waktu.py` (abu gambar dipetakan ke palet). Bulan, matahari, semua lampu: kode.
- **Barang yang bergerak/dipakai tokoh:** gambar Flow yang dipotong dari latar hijau (bagian "Barang dari Flow").
- **Tokoh, kabut tanah, cahaya, benda yang muncul/berubah bentuk:** kode.

## Gaya Flannan (bawaan)
Acuan: `references/acuan-gaya-flannan.jpg` (desa Jawa malam dari film Flannan). Ciri: lukisan matte, sapuan kuas gouache lembut, siluet jelas, detail sedang, kabut berlapis, palet indigo-abu. Sudut tepi gelap.

### Warna waktu: bukan natural (keputusan user 10 Des)
**Tidak ada adegan siang.** Tiap waktu punya satu warna buatan:
| Waktu | Rasa | Dipakai untuk |
|---|---|---|
| pagi | hijau-toska pucat, dingin | sesudah kejadian, polisi, penggalian |
| sore | jingga tembaga | datang, pembuka, jalan raya |
| magrib | merah darah-magenta | menjelang kejadian (Harjo datang lagi) |
| malam | indigo (versi "A") | malam biasa, kamar, rumah |
| malam-gelap | indigo lebih pekat (versi "B") | titik kejut dan puncak (kebun adegan 5 & 8) |
`python -I scripts/warnai_waktu.py latar.jpg L3_magrib.jpg magrib`. Malam pertama terlalu terang (kesan senja biru): user minta lebih gelap, lalu memilih A untuk umum + B untuk puncak. Versi lebih gelap lagi menenggelamkan siluet di tanah gelap.
Penulis menulis waktu per adegan dengan empat pilihan ini; lokasi sama + waktu beda = gambar yang sama.

### Wajib dari kode
- **Kabut tanah** (`KabutTanah`), warnanya ikut waktu (`WARNA_WAKTU[w].kabut`), kekuatan dikurangi (gambar Flannan sudah berkabut).
- **Semua cahaya** (lentera, lampu teras/meja, layar HP, senter, bulan): gambar Flow tanpa lampu menyala, tanpa bulan/matahari.
- **Benda yang muncul/berubah** (bibit, lubang yang ditutup, buntalan, uang beterbangan, bayangan di balik kelambu, selimut): kode.

### Pohon lokal
Cemara lereng Jawa Tengah = **cemara gunung (Casuarina junghuhniana, daun menjuntai)**, bukan cemara Eropa lancip. Selalu tulis di prompt.
Kampung = **desa masa kini** (bata diplester, genteng/seng, pagar besi); rumah kayu tua hanya bila cerita memintanya, dan sebut "the ONLY old wooden house".

## Alur di Flow
1. **Master dulu** (lokasi paling penting), lampiran 1: `acuan-gaya-flannan.jpg` ("style reference only ... do NOT copy its village"). Nilai bersama user.
2. Lokasi lain: lampiran 1 = **hasil master** sebagai acuan gaya. **Tanpa sketsa** (keputusan user 10 Des: prompt saja cukup, hasil lebih bebas dan bagus). Visual mengukur ulang posisi dari hasil (`grid_dunia.py`).
3. Sketsa hanya bila komposisi kacau (tidak ada tanah kosong, pintu/jendela/kasur salah tempat). Interior yang dipakai banyak adegan paling mungkin butuh.
4. Unduh **4K** untuk latar (kamera zoom 1,2-2,6x; 2K hanya tajam tanpa zoom). Barang di latar hijau cukup ukuran biasa.
5. Prompt dikumpulkan di satu HTML (kartu per gambar: lampiran, nama simpan, catatan, tombol salin) di `out/<film>/latar-flannan/prompt-flow.html`.

## Resep prompt (TERBUKTI di Kebun Cemara)
```
The attached image is a style reference only: copy its brush texture, palette and contrast; do NOT copy its village, buildings, trees or mountain.

Ultra-wide panoramic background for a silhouette shadow-play horror film. <tempat>, eye-level camera, arranged from left to right:
far left: ...;
left-center and center: ... with a low pale fog bank lying on it;
right-center and far right: ....
Behind the scene: misty layered hills and a pale hazy sky, lightest near the horizon.

Style: painted matte background, soft gouache-like brush texture, shadow-play feel with clear readable silhouettes, exactly the look of the style reference. Strict limited palette: deep indigo, blue-black and misty grey-blue, no warm colors. Soft even light from a hazy sky: NO moon, NO sun, NO stars, no visible light source, no lit lamps, no lanterns, no glowing windows. Soft bands of fog. The areas behind the open ground are clearly lighter than black, so solid black human silhouettes read against them. Clear depth layers: far, middle, near. Medium detail, big simple shapes, not busy. Foreground edges and corners fade into black. Village houses are present-day Javanese village houses (plastered brick, clay tile or zinc roofs, iron fences); the only old wooden house is the one named in the prompt. The pine trees are Javanese mountain casuarina (cemara gunung, Casuarina junghuhniana): slender trunks with soft drooping needle clusters, NOT Christmas-tree firs.
Calm, still, eerie, dreamlike, quiet enough to fall asleep to.
Wide 21:9 panorama, no frame, no border, highly detailed, sharp, no people, no characters, no animals, no birds, no vehicles, no text, no watermark, keep open empty ground in front for characters.
```
Interior: "seen straight on from the side like a shadow puppet stage"; dinding belakang terang dari jendela supaya siluet terbaca.

## Barang dari Flow (teknik bus, disetujui 10 Des)
Barang yang **bergerak, dibuka-tutup, atau muncul di sebagian shot saja** (bus, motor, bangku, peti, meja berlaci) dibuat begini, jadi gayanya sama dengan latar:
1. Generate latar **dengan** barangnya (berdiri bebas, tidak menempel benda lain/tidak tertutup; kendaraan tepat dari samping).
2. **Edit** hasil itu: "remove <barang> completely ... change nothing else" -> latar bersih (dipakai sebagai latar).
3. Barang saja di **hijau #00FF00** (lampiran: hasil no. 1): "pure #00FF00 everywhere, no gradient, no floor, no shadow, no fog, no green light spilling on the object, crisp edges, fully opaque".
4. Dua keadaan (laci/peti tertutup dan terbuka): buat yang tertutup, lalu yang terbuka dengan lampiran **hasil yang tertutup** ("same size, same position in the frame") supaya proporsinya sama. Bandingkan lebar badan keduanya; yang badannya melar ditolak.
5. `python -I scripts/potong_hijau.py hijau.jpg barang.png`, lalu warnai per waktu: `warnai_waktu.py barang.png barang_sore.png sore --benda`.
6. Letak barang di dunia: bandingkan gambar dengan barang vs gambar bersih (selisih piksel) -> kotak barang -> x tengah, alas y, lebar.
Kendaraan yang ditumpangi tokoh: JANGAN dari Flow, gambar kode bersama penumpangnya (`peran/visual.md`, jebakan). Kendaraan lain: sebut model ("Honda Supra Fit, Indonesian underbone moped") dan **"side stand and center stand both folded up, riding position"**; Flow cenderung menurunkan standar. Kendaraan yang ditumpangi: tanpa orang (pengendara = rig).
Tetap kode: yang menyala (HP, lampu), yang menutupi badan pas (selimut), bayangan di balik kain.

# Berlaku kedua mode

## Skala tokoh (WAJIB untuk Visual)
Panorama setinggi mata: **tinggi tokoh ≈ (kaki − hz) × 1,03** (koordinat dunia). Tiap latar punya `hz` sendiri di `film/dasar.ts`. Tanpa sketsa, ukur `hz` dari benda yang tingginya diketahui (pintu ±2 m, halte, bus, kasur): orang dewasa ±0,85 tinggi pintu.
`python -I scripts/grid_dunia.py latar.jpg kisi.jpg` lalu baca: lantai/teras, tangga, pintu, jendela, kasur, jalan.
Tidak berlaku untuk drone: ukur terhadap benda (halte, rumah) lalu hitung ukuran tokoh/motor dari sana.

## Teknis
- Dunia 2546 x 1080 (21:9). Latar <2546 diperbesar ke ukuran itu; 4K dibiarkan (ukuran tampil diatur kode, jadi lebih tajam).
- Flow tidak memberi 4K: `python -I scripts/upscale.py <gambar> --keluar <folder>` di laptop (Real-ESRGAN lokal, `--foto` untuk daun halus). Di sandbox cloud torch tidak bisa diunduh.
- Zoom biasa 1,2-1,6x, tampak dekat sampai ±2,6x (drone ke rumah). Tampak dekat tetap di adegan yang sama.

## Terbang drone dari satu panorama
Kebun Cemara: cukup **zoom/geser pelan ke rumah** (keputusan user 9 Des), tanpa memisah rumah. Untuk terbang sungguhan: pisahkan objek utama jadi PNG + latar bersih, lapisan dengan kecepatan berbeda (`src/episodes/horor/flannan/Drone.tsx`).

# Mode 2: latar digambar kode (gaya Kidung)
- Contoh jalan: film Kidung (`src/episodes/horor/kidung/`) dan uji `uji-kidung-penglaris/latar.tsx` (latar kode gaya Kidung + rig Penglaris, opsi `latarKode`/`hangat` di panggung).
- Urutan: jalankan `garis_bantu.py` dengan horizon latar itu -> gambar lapis belakang (langit, bukit/atap jauh, bergerak lambat) -> lapis tengah (rumah/ruang, lantai mengikuti garis perspektif, `hz` dicatat di `film/dasar.ts`) -> lapis depan gelap (bingkai, ranting, tiang) -> kabut dan cahaya kode -> cek skala tokoh dengan `cek_skala.py`.
- Tekstur wajib: gradasi langit, butiran halus, kabut berlapis, tepi bayangan lembut. Bidang datar polos terlihat murahan.
- Benda yang di-zoom (sisipan) digambar lebih detail dari benda lain, karena dilihat sampai ±3,5x.
- Satu set lapisan dipakai ulang lintas waktu dengan mengganti warna (pagi/sore/magrib/malam), sama seperti warna waktu di Mode 1.

## Arsip: gaya yang ditinggalkan
- Wayang (siluet hitam tanpa detail, 9 Des): siang tidak seram, pewarnaan ulang ke siang gagal.
- Monokrom realistis + rig hitam (9 Des): tokoh terlihat seperti stiker; gradien di rig memperlihatkan sambungan (manekin).
- Latar digambar kode penuh: dulu ditolak ("mending gambar asli lebih detail"); dibuka lagi sebagai **Mode 2** atas keputusan user 15 Des. Pelajaran dari penolakan itu: latar kode wajib berlapis, bertekstur (gradasi, butiran, kabut), dan gelap ala Kidung, bukan bidang datar terang.
