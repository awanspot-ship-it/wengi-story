# Lembar shot: Penglaris

Status: **DRAFT 5** (12 Des 2026), berdasar `naskah.md` BEKU baris 1-141. Memperbaiki 12 temuan cek draft 4 (skala vs zoom, kantor terbuka, lapisan, kamera, ekspresi, denah berkoordinat). Kolom Kamera = **usulan Penulis berkoordinat; Visual yang merancang final** dan mengukur `hz` sebenarnya dari lukisan. Belum dicek putaran berikutnya.
Waktu hanya pagi / sore / magrib / malam / malam-gelap (tidak ada siang). "Subuh" di naskah = **pagi-gelap** (pagi digelapkan + pita langit pucat + kabut tanah). Kolom durasi baru bisa diisi setelah wav narasi.

## Prinsip

1. **Latar = lapisan utuh KOSONG** (satu panorama per lokasi). Semua benda yang bergerak, dibuka-tutup, atau muncul di sebagian shot = **PNG latar hijau per keadaan**, ukuran dan posisi sama; tiap lapisan diberi cahaya sesuai waktu dari `warnai_waktu` (yang dipakai saja, bukan 5 waktu semua).
2. **Rig berwarna**, wajah dan mulut tampak. **Siluet hanya Si Kecil.** Mbah Joyo rig berwarna biasa.
3. **Kamera memakai panorama** (dunia 2546 x 1080, 21:9). **Zoom sampai 4x diuji tidak pecah.** Gerak punya alasan cerita: reveal, mengikuti jejak, jarak, perspektif depan-belakang.

**Skala acuan (Visual mengukur hz asli):** orang dewasa berdiri di kedalaman tengah ≈ **430 px** tinggi dunia (kaki y≈940, hz≈520); di barisan depan ≈ 520 px (kaki y≈1020); di lorong dalam ≈ 190 px (kaki y≈700). Jendela kamera pada zoom z = (1920/z) x (1080/z) px dunia. Tabel pemetaan ukuran ke zoom untuk tokoh kedalaman tengah:

| Ukuran shot | Tokoh mengisi bingkai | Zoom z |
|---|---|---|
| jauh | ±35-45% | 1,0-1,3 |
| badan penuh | ±70-80% | 1,8-2,2 |
| setengah badan | ±55-65% | 2,6-3,0 |
| wajah / benda / tangan | memenuhi | 3,5-4,0 |

Tokoh di barisan depan memakai z ±20% lebih kecil; di lorong dalam lebih besar. **Tulisan yang harus terbaca** (tanda tangan 9.2, buku hitam 14.2) = **PNG sisipan dekat** (aset terpisah berisi tulisan terbaca), bukan hasil zoom lukisan.
**Kecepatan kamera:** geser ≤ 180 px dunia per detik; zoom ≤ 0,15 z per detik; gerak lebih jauh daripada itu = cut atau lapisan lain, bukan geser.

**Transisi (satu aturan):** lokasi sama + waktu beda = fade; lokasi beda + waktu berdekatan = kabut atau benda depan; lokasi dan waktu beda = fade; kilas balik = kabut masuk/keluar + sepia; montase 17 = pengecualian (cut + jembatan suara). Dalam adegan = cut. Match cut: 1 (15.9 ke 16.1). "Lampu padam": 0. Tiap perpindahan adegan punya baris **Jembatan**.

**Pembukaan adegan divariasi** (tidak semua "lebar lalu geser"): maju dari detail, mundur dari detail, diam dengan parallax lapisan depan, atau bingkai bertingkat (depan besar, belakang kecil).

## A. Latar bersih (5 lukisan, 10 kombinasi warna)

Aturan: lukisan **tidak memuat** benda yang berubah, dibuka-tutup, atau muncul di sebagian shot (semua ada di bagian B). Yang tetap di lukisan hanya struktur tetap.

| Lokasi | Isi lukisan (kosong) + koordinat dunia (x) | Waktu | Adegan |
|---|---|---|---|
| **L1 Pasar Kliwon** | Los-los pasar beratap dari kiri ke kanan. **Kantor paguyuban = los terbuka tanpa dinding depan (x 120-720)**, hanya rangka kayu, lantai papan, tanpa tiang yang diikat, tanpa meja, tanpa brankas. Gudang beras (kiri belakang, x≈560, kaki y 700): hanya dinding dan bukaan pintu. **Lorong tengah memanjang ke belakang, titik hilang x≈1100.** Deretan petak lapak kosong (kanan: x 1400-2200, kedalaman tengah). Balai pasar beratap (kanan jauh, x 2250-2546). Langit | pagi-gelap, pagi, sore, malam, malam-gelap | 1, 2, 4, 7, 8, 9, 9B, 12, 13, 15, 16, 17.1, 18 |
| **L2 Rumah Karti (dalam)** | Dinding bambu bercelah, lantai tanah/papan, bukaan pintu (x 2300), kolong gelap (dasar dinding kiri, x 600), tanpa dipan/kasur/meja. Rumah cukup lebar: dipan kiri x 450-950, meja x 1270, dipan kanan x 1600-2100 | malam, pagi-gelap (hujan 17 = malam + overlay) | 3, 3B, 6, 10, 13 (inset), 17 |
| **L2b Gang belakang pasar** | Gang sempit memanjang ke belakang (titik hilang x≈600), dinding belakang lapak, tanah lembap, **undak di x 2150 tanpa pintu**, pita langit | pagi-gelap | 13B, 17.4a |
| **L3 Toko emas Haji** | Dinding belakang dengan rak kosong, bukaan pintu depan (x 2350), bukaan pintu samping (x 150), bukaan tirai (x 2000, belakang), lantai papan | sore | 5, 14 |
| **L4 Gubuk Mbah Joyo** | Dinding anyam bambu, lantai tanah, bukaan pintu, sudut tungku kosong (x 400) | sore (kilas balik: sepia) | 11 |

## B. Lapisan benda terpisah (latar hijau; tiap keadaan = satu PNG, ukuran dan posisi sama)

| Benda | Keadaan | Posisi dunia | Dipakai di |
|---|---|---|---|
| **Brankas** (di dalam kantor terbuka L1) | tertutup terkunci / terbuka kosong / terbuka isi uang | L1 x≈400, kaki y 900 | 1.3, 13.1-13.3 (tertutup, lingkaran biji di lantai), 18.1 (baru, terbuka lalu menghitung) |
| **Meja kantor + buku kas** | polos / ada buku kas | L1 x≈550 | 4.2, 12 |
| **Tiang kantor** | polos / Dirman terikat tali (tangan di belakang) | L1 x≈230 | 9 |
| **Daun pintu gudang + gembok** | rapat + gembok tergantung terbuka / terbuka celah | L1 x≈560 (belakang) | 9B |
| **Lapak 13** (petak + rantai) | kosong tak berantai / berantai (adegan 2.3, 15) / dibuka (15.9) / simpul kain dan rantai tebal (17.1, 18) | L1 x≈2100, kedalaman tengah | 2.3, 15, 16, 17.1, 18.4 |
| **Lapak Karti** | sepi / ramai pembeli (2.3, kerumunan lapisan berwarna tanpa mulut) | L1 x≈1450 | 2.3, 4.5 |
| **Los jamu Yem** | meja + bakul + kaleng ada / kaleng terbalik kosong | **L1 x 1700-2000 (satu posisi tetap)** | 2.5, 7.1, 13 |
| **Lingkaran biji sawi** | tidak ada / tertabur melingkar di lantai kantor / sebagian dipindah | L1 lantai kantor x≈420 | 13.1-13.3 |
| **Terpal lapak** | menutup / dibuka | L1 | 1.1 |
| **Dipan Hartono + selimut** | kosong / Hartono berbaring (rig) | L2 x 450-950 | 3, 3B, 10, 17 |
| **Dipan Rani + selimut** | tertutup selimut / selimut terangkat / Karti berbaring (17) | L2 x 1600-2100 | 3, 6, 10, 17 |
| **Meja kecil + lampu teplok** | menyala redup / hampir habis (3B) / mati | L2 x≈1270 | 3, 3B, 6, 10, 17 |
| **Daun pintu rumah Karti** | tertutup / terbuka dari dalam | L2b x≈2150 | 13B.4, 17.4a |
| **Etalase kayu tinggi** | satu keadaan (menutup orang jongkok) | L3 x≈380 | 14 |
| **Meja Haji + lembaran + buku hitam** | buku di tempat / buku hilang (lembaran bergeser) / buku tertutup | L3 x≈1500 | 5, 14 |
| **Daun pintu depan toko** | tertutup / terbuka | L3 x 2350 | 5.1, 14.4, 14.6 |
| **Pintu samping + tirai** | tertutup / terbuka sedikit; tirai tertutup / tersibak | L3 x 150 dan 2000 | 5.1, 14 |
| **Tikar + tungku + dupa** | tikar kosong / Joyo duduk (rig) | L4 | 11 |
| **Kelereng hijau** | tunggal, bergulir (satu aset, seluruh film) | dunia | 1.1, 1.5, 3, 6, 10, 13, 15, 16, 17, 18 |
| **Amplop upah (cokelat tebal)** dan **amplop cicilan (kain diikat)** | tampak beda | tangan | 4.1, 5.2, 8.4, 9.2 |
| **Sisipan tulisan (PNG dekat)** | lembar uang dengan tanda tangan terbaca (9.2); buku hitam baris "K. dua lembar bertanda" (14.2) | tangan | 9.2, 14.2 |
| **Buku hitam Haji** | tertutup / terbuka / jatuh terbuka di tanah (16.8) | tangan, meja, tanah | 5, 14, 15.7, 16.8 |
| **Lain-lain kecil** | tasbih, kantong biji sawi, mangkuk susu, mangkuk-sendok, gelas, nasi bungkus daun, bakul, gulungan uang + kain, kain basah, lentera kecil Karti, obor, kentongan, tongkat Karti, karung | tangan atau lantai | sesuai shot |
| **Kode (bukan Flow)** | telapak kaki kecil basah (jejak muncul satu per satu), bayangan Si Kecil di dinding, kabut tanah, hujan, cahaya (petromaks, teplok, obor, lentera) | | seluruh film |

## C. Daftar bunyi (untuk Suara; diturunkan dari kolom "Suara" dan "Jembatan")

| Bunyi | Adegan (shot) | Catatan |
|---|---|---|
| Ambien subuh: jangkrik, petromaks mendesis | 1 (**tanpa angin, tanpa ayam**), 3B (angin pelan boleh), 13B (angin + **kokok ayam jauh**) | pagi-gelap |
| Ambien pasar pagi | 2, 4, 7, 9, 17.1, 18 | agak sepi (krismon) |
| Ambien pasar sore | 12, 5.1 | |
| Ambien pasar malam | 8, 13, 15, 16 | |
| Ambien dalam rumah malam (teplok, angin celah) | 3, 6, 10, 17 | |
| Ambien gubuk (api tungku, dupa, angin) | 11 | |
| Ambien gudang (angin celah, karung) | 9B | |
| Kunci brankas diputar sampai selesai, pintu terbuka | 1.3 | |
| Kelereng menggelinding (lantai kayu / tanah / batu) | **1.1 (satu bunyi jauh, bunyi pertama film)**, 1.5, 3.1, 6.1, 10.3, 10.6, 11.2, 13.7, 15.9, 16, 17.5a, 18.4 | **bunyi inti film** |
| Kelereng dikocok di telapak | 13.6 | |
| Telapak kaki kecil basah (tap basah) | 1.6, 3.4, 6.2, 8.2, 13B.1-2, 16.3, 17.2 | dari kode jejak |
| Si Kecil menghitung "satu dua tiga" | 3.4, 13.3, 17.2 | tipis |
| Uang ditepuk | 3.3, 18.2 | |
| Kain ditarik / diperas | 3.5, 3B.2, 14.3 | |
| Halaman buku / kertas | 4.2, 9.2, 12.3, 14.2, 15.7 | |
| Amplop di kayu | 5.2 | |
| Timbangan kecil | 5.1, 5.6 | |
| Tasbih digeser | 2.4, 5.5, 9.6, 12.2, 12.4, 14, 15.3, 15.8 | |
| Ketukan jari di kayu | 5.6 | |
| Karung | 2.2, 9B, 12.5 | |
| Biji sawi bergemerisik di telapak (4.4); dituang, tik tik (13.1-13.3) | 4.4, 13 | tabur pertama 13.1 |
| Kentongan tiga ketukan, jeda | 8.1 (pelan), 8.5 (Suryo memukul) | satu pola |
| Obor berderak | 8, 15, 16 | |
| Tali / tiang berderit | 9.1, 9B, 15.6 | |
| Daun nasi bungkus | 9B.3 | |
| Dipan berderit, selimut ditarik | 10.2, 10.4 | |
| Napas rendah di dinding (bukan dengung) | 10.1, 10.7 | |
| Bunyi parau Hartono (satu kali) | 10.5 | |
| Pintu kayu berderit | 13B.4 (dibuka dari dalam), 14.4-14.5 | |
| Gelas diletakkan | 14.4 | |
| **Dengung rendah panjang** | **16.1-16.2 saja** | satu kali di film |
| Sendok dan mangkuk | 17.4, 17.8 | |
| Batuk lemah | 17.2, 17.6 | |
| Hujan malam | 17.7, 17.8 | overlay |
| Napas tokoh (tertahan, bergetar, berat) | 9.4, 9B.5, 13.2, 13.4, 14.10, 15.10, 17.3 | tanpa bisik |
| Langkah (tanah, kayu, kerumunan) | seluruh adegan | per lantai |

Tidak ada musik melodi; bila dipakai, tunggal rendah, ditentukan Suara.

## D. Lembar shot per adegan

Kolom: **Shot | Baris | Ukuran | Isi visual (lapisan) | Posisi | Kamera (x dunia a→b, zoom p→q) | Transisi | Suara | Wajah / ekspresi (rig berwarna)**

Penutur tanpa rig individu: **W1 dan W2 = dua warga rig sederhana bermulut** (laki-laki dan perempuan); sisa kerumunan = lapisan berwarna tanpa mulut. Baris WARGA diucapkan W1/W2 atau dari luar bingkai.

### ADEGAN 1: L1 pagi-gelap (subuh), Suryo (pembuka)
Denah L1: kantor terbuka kiri (brankas x 400, tertutup), lorong dalam titik hilang x 1100, petromaks di rangka kantor x 700, lapak berterpal di kanan. Suryo masuk dari kiri-tengah (x 900).

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 1.1 | 1 | jauh | Pasar gelap, terpal menutup lapak; **petromaks berayun padahal tak ada angin**; Suryo kecil di lorong berjalan ke kantor; tiang depan gelap lewat (parallax) | Suryo x 900 -> 650 (kedalaman tengah) | **maju dari lorong: x 1100 -> 800, z1,0 -> 1,2** (detik pertama hampir hitam, lalu terang petromaks) | langsung buka | ambien subuh naik, **satu bunyi kelereng jauh** | narator |
| 1.2 | 2 | badan penuh | Suryo di rangka kantor menepuk buku kas di saku kemeja, puas | Suryo x 600 | diam, x 560, z1,9 | cut | langkah di papan | mata tenang, dagu terangkat |
| 1.3 | 3-4 | badan penuh | Suryo memutar kunci brankas **tertutup -> terbuka kosong** (ganti keadaan); kepala menoleh ke tangan | depan brankas x 400 | diam, x 430, z2,1 | cut | kunci selesai, pintu terbuka | alis naik, mulut terbuka kecil "Lho" |
| 1.4 | 5 | benda | Tangan meraba engsel dan lubang kunci utuh | brankas | maju z2,4 -> 3,6 pada x 420 | cut | hening pendek | narator |
| 1.5 | 6 | benda | Kelereng hijau bergulir dari bawah brankas ke ujung sepatu; tangan memungut | lantai x 440 | diam, z3,2 | cut | kelereng | kening berkerut (terlihat dari sisi) |
| 1.6 | 7 | badan penuh | Telapak basah muncul satu-satu ke lorong dalam dan lenyap di kabut; Suryo mengikuti dengan petromaks (mengecil ke kedalaman) | x 500 -> 1000 | **geser x 520 -> 1050 (≤180 px/s), z2,0 -> 1,4** | cut | tap basah berhenti | narator |

Jembatan 1 -> 2: tap basah menjauh; ambien pasar pagi naik di akhir 1.6.

### ADEGAN 2: L1 pagi, kerumunan menuduh Dirman
Denah: kantor kiri (brankas terbuka kosong), kerumunan x 500-1100, Dirman x 1300 (depan), Haji datang dari kiri x 100, lapak Karti ramai x 1450, lapak 13 berantai x 2100, los Yem x 1700-2000.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 2.1 | 8-9 | setengah badan | **Mulai dari detail:** tangan W1 menunjuk ke kanan, W2 menoleh; lalu mundur memperlihatkan kerumunan | W1 x 900 | **mundur z2,8 -> 1,2, x 900 -> 1000** | fade dari 1 | ramai pasar | W1: alis menukik, mulut terbuka marah |
| 2.2 | 10-12 | setengah badan | Dirman menurunkan karung, tangan terbuka, mundur; tangan W1 menunjuk dari tepi bingkai (baris 11) | Dirman x 1300 | maju z2,0 -> 2,6, x 1300 | cut | karung | Dirman: alis menukik, mulut keras, mata melebar |
| 2.3 | 13-14 | jauh | W1 dan W2 berbisik di depan; **di belakang lapak Karti ramai pembeli (baris 13)**; lalu lapak 13 berantai (baris 14) | W1/W2 x 1250; lapak Karti x 1450; lapak 13 x 2100 | **geser x 1300 -> 1900, z1,0** (≈600 px dalam 6 detik) | cut | bisik warga | W1: iba, W2: pelan |
| 2.4 | 15-16 | badan penuh | Suryo menenangkan; Haji datang dari kiri, tasbih bergerak, berhenti di samping Suryo | Suryo x 760; Haji x 100 -> 900 | diam, x 820, z1,8 | cut | tasbih | Suryo: telapak terangkat, rahang tegas; Haji: senyum tipis, mata tenang |
| 2.5 | 17 | setengah badan | Yem di los jamu memandang kantor, tangan ke dagu | Yem x 1850 | diam, x 1850, z2,6 | cut | ambien | dahi berkerut, mulut menggumam |
| 2.6 | 18 | badan penuh | Suryo menangkup tangan ke Haji; Haji mengangguk | x 820 | diam, z1,8 | cut | ambien turun | Suryo: lega, bahu turun; Haji: tenang |

Jembatan 2 -> 3: ambien pasar turun; kelereng dari kolong masuk 1 detik sebelum 3.1.

### ADEGAN 3: L2 malam, Karti dan Si Kecil
Denah L2: dipan Hartono x 450-950, kolong x 600, meja + teplok x 1270, dipan Rani x 1600-2100, pintu x 2300.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 3.1 | (jeda 3) | benda | **Mulai dari bunyi:** gelap kolong dengan kilap kelereng; mundur memperlihatkan rumah | kolong x 600 | **mundur z3,5 -> 1,1, x 600 -> 1270** (±12 detik) | fade | kelereng bergulir pelan | - |
| 3.2 | 19 | badan penuh | Karti duduk di tepi dipan Hartono, menunggu napas Rani, lalu menunduk ke kolong | Karti x 900 | diam, x 820, z1,9 | cut | napas Rani | mata cekung, rahang kaku |
| 3.3 | 20-21 | setengah badan | Karti membungkuk ke kolong; tumpukan uang dan bayangan kecil | x 640 | **turun mengikuti pandangan: z2,4 -> 2,9, y turun** | cut | uang ditepuk | mata melebar, tangan menutup mulut |
| 3.4 | 22 | benda | **Si Kecil (siluet)** menghitung dengan jari di dinding kolong | x 600 | diam z3,5 | cut | hitungan tipis, tap basah | - |
| 3.5 | 23 | badan penuh | Karti menutup uang dengan kain, menoleh ke Hartono yang menatapnya | Karti x 800; Hartono x 700 | diam, x 780, z1,8 | cut | kain ditarik | mata basah, bibir gemetar |
| 3.6 | 24-25 | jauh | Karti berdiri di tengah menggenggam uang berkain, memandang pintu; bayangan di kolong tetap | Karti x 1270 | **mundur x 1270, z1,6 -> 1,1** | cut | angin, kelereng | narator, lalu bahu turun |

Jembatan 3 -> 3B: kelereng berhenti di akhir 3.6; jangkrik pagi naik.

### ADEGAN 3B: L2 pagi-gelap (subuh), Karti dan Hartono

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 3B.1 | 26 | benda | **Mulai dari teplok hampir habis**, mundur ke Hartono berbaring, tangan kiri menggantung | teplok x 1270 -> Hartono x 700 | **mundur z3,5 -> 1,6, x 1270 -> 800** | fade | jangkrik pagi | narator |
| 3B.2 | 27-28 | setengah badan | Karti menyeka wajah Hartono dengan kain basah | x 900 | diam z2,6 | cut | kain diperas | bibir gemetar, mata basah |
| 3B.3 | 29 | setengah badan | Kepala Hartono turun ke kolong lalu naik ke Karti; Karti berpaling ke kanan | x 800 | maju z2,6 -> 3,2 | cut | napas berat | Hartono: tatap menghakimi; Karti: berpaling, rahang kaku |

Jembatan 3B -> 4: ambien pasar pagi naik di akhir 3B.3.

### ADEGAN 4: L1 pagi, amplop dan petunjuk
**Bingkai bertingkat (saran perspektif):** Karti besar di barisan depan, Suryo dan Yem kecil di belakang.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 4.1 | 30-32 | setengah badan | Karti menyelipkan amplop upah ke Dirman di sudut lorong; **di belakang, Suryo dan Yem kecil di kantor mengobrol (kedalaman)** | Karti x 1100 (depan, y 1020); Dirman x 1250; Suryo-Yem x 450 (belakang) | diam, x 1050, z1,9 | fade | ambien pasar | Karti: mata cepat, rahang rendah; Dirman: kening heran, mata curiga |
| 4.2 | 33 | badan penuh | Suryo menunjuk buku kas di meja kantor; Yem mendekat; tiga jari terangkat (tiga lembar) | Suryo x 560 | **geser dari Karti ke kantor: x 1050 -> 560 (≈500 px, 4 detik), z1,9** | cut | halaman | Suryo: runtut, alis datar |
| 4.3 | 34-35 | badan penuh | Yem menepuk lantai dan dahi; Suryo mengibas menolak | x 620 | diam, z1,9 | cut | ambien | Yem: mata yakin; Suryo: lelah, bahu turun |
| 4.4 | 36 | benda | Yem membuka kantong biji sawi, menunjukkan sejumput di telapak, jari menggambar lingkaran | tangan x 700 | diam, z3,8 | cut | biji bergemerisik | - |
| 4.5 | 37 | badan penuh | **Karti memanggul bakul dari kiri ke kanan di barisan depan, kepala menoleh ke kantor yang kecil di belakang, langkah melambat** | Karti x 700 -> 1300 | **diam x 900, z1,2; Karti keluar masuk bingkai** | cut | langkah | mata menyipit, bibir terkatup |

Jembatan 4 -> 5: ambien pasar turun; timbangan mulai di akhir 4.5.

### ADEGAN 5: L3 sore, Karti dan Haji
Denah L3: pintu samping x 150, etalase x 380, rak belakang x 1200, meja Haji x 1500, tirai x 2000, pintu depan x 2350.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 5.1 | - | jauh | Toko sore; **pintu samping, etalase, tirai terlihat jelas**; Haji menulis di buku hitam; Karti muncul di pintu depan; bakul melintas | Haji x 1500; Karti x 2350 | **mulai x 400 (pintu samping, etalase): geser ke kanan x 400 -> 1700, z1,1** (≈1300 px dalam 8 detik) | fade, bakul menutup bingkai | timbangan, ambien sore | - |
| 5.2 | - | benda | Karti menaruh amplop cicilan di meja, di samping buku hitam | meja x 1500 | diam, z3,2 | cut | amplop di kayu | - |
| 5.3 | 38 | setengah badan | Haji menutup buku hitam, tasbih di tangan | Haji x 1450 | maju z2,6 -> 2,9 | cut | buku menutup | senyum ramah, mata menyipit |
| 5.4 | 39 | setengah badan | Karti menunduk, tangan menyatu | Karti x 1850 | diam z2,6 | cut | tasbih | alis naik cemas, mata turun |
| 5.5 | 40-41 | badan penuh | Haji tertawa kecil; Karti mundur setengah langkah | Haji x 1450; Karti x 1900 | diam, x 1700, z1,8 | cut | tasbih | Haji: tawa licin; Karti: mata ragu |
| 5.6 | 42 | benda | Tangan Haji di atas buku hitam tertutup, jari mengetuk sekali | x 1500 | maju z3,0 -> 3,8 | cut | ketukan | - |

Jembatan 5 -> 6: tasbih menjauh; kelereng di lantai kayu mulai di akhir 5.6.

### ADEGAN 6: L2 malam, susu dan jejak

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 6.1 | 43 | benda | Mangkuk susu dan sebutir kelereng di lantai dekat kolong | x 640 | diam z3,4 | fade | kelereng diletakkan | narator |
| 6.2 | 44 | setengah badan | Karti berjongkok, tangan memohon ke kolong; bayangan mendekat mangkuk | x 700 | diam z2,6 | cut | tap basah | mata basah memohon, bibir bergetar |
| 6.3 | 45 | badan penuh | Rani duduk di dipan kanan menunjuk lantai; jejak basah tampak | Rani x 1800; jejak x 1300-1700 | **geser dari Karti ke Rani: x 800 -> 1800 (≈1000 px, 7 detik), z1,8** | cut | selimut | Rani: polos, dahi berkerut, mata bulat |
| 6.4 | 46-47 | badan penuh | Karti berdiri menutupi jejak dengan kaki; Rani melihat | Karti x 1500 | diam, x 1600, z1,6 | cut | kaki menggeser lantai | Karti: bohong cepat, mata menghindar; Rani: ragu |
| 6.5 | 48-49 | setengah badan | Karti mengelus kepala Rani; Rani menoleh ke dipan Hartono | x 1800 | maju z2,6 -> 3,0 | cut | napas Hartono | Karti: lembut, mata lelah; Rani: takut |

Jembatan 6 -> 7: napas Hartono dan jangkrik; ambien pasar pagi naik di akhir 6.5.

### ADEGAN 7: L1 pagi, uang Yem hilang

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 7.1 | 50 | setengah badan | Yem membuka kaleng di los jamu; **kaleng terbalik kosong**, tangan terangkat | Yem x 1850 | diam, z2,8 | fade | ambien pasar | mulut terbuka, mata melebar panik |
| 7.2 | 51 | jauh | W1 dan warga menoleh serempak ke Dirman yang berdiri sendiri di kiri | Dirman x 900; warga x 1300-1700 | **geser x 1850 -> 1100, z1,0** (±4 detik, ≈750 px: tahan ≤180 px/s, jadi ±4,2 detik) | cut | langkah warga | W1: mulut marah |
| 7.3 | 52-53 | badan penuh | Suryo mengangkat tangan; Dirman melangkah dari kiri ke depan Suryo | Suryo x 1000; Dirman x 800 -> 1150 | diam, x 1000, z1,8 | cut | ambien turun | Suryo: tegas; Dirman: rahang geram, dada tegak |

Jembatan 7 -> 8: ambien pasar turun; kentongan jauh satu ketuk di akhir 7.3.

### ADEGAN 8: L1 malam, ronda

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 8.1 | 54 | jauh | Lorong kosong, dua tokoh kecil berobor berjalan ke dalam; tiang depan gelap lewat | Suryo x 1000; Dirman x 1050 (kedalaman) | **maju ke dalam lorong: x 1100, z1,0 -> 1,5** | fade | kentongan pelan | narator |
| 8.2 | 55 | setengah badan | Dirman menoleh ke dinding kanan; bayangan Si Kecil melintas lalu hilang | Dirman x 1250 | diam z2,6 | cut | tap basah | mata melebar, bibir bergetar |
| 8.3 | 56 | setengah badan | Suryo menyorotkan obor ke dinding kosong | Suryo x 1000 | diam z2,6 | cut | obor | mata menyipit waspada |
| 8.4 | 57-58 | badan penuh | Suryo menyorot saku Dirman; amplop menyembul; Dirman mengangkat tangan, mundur | Suryo x 1000; Dirman x 1250 | **maju x 1100, z1,8 -> 2,2** | cut | amplop | Suryo: alis dingin; Dirman: mata panik, mulut terbuka |
| 8.5 | 59 | jauh | Suryo memukul kentongan tiga ketukan; warga berobor mengepung dari belakang lorong | Suryo x 1000; warga dari titik hilang | **mundur z2,2 -> 1,0, x 1100 (kepungan dari lorong dalam)** | cut | kentongan | W1: mulut marah |

Jembatan 8 -> 9: kentongan berhenti setelah ketukan ketiga; tali berderit di akhir 8.5.

### ADEGAN 9: L1 pagi, Dirman diikat

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 9.1 | - | jauh | **Diam dengan parallax:** Dirman terikat di tiang kantor (tangan di belakang), warga melingkar; Karti di tepi kanan menunduk; lapisan depan (karung) gelap bergerak sedikit | tiang x 230; Karti x 1100 | **diam, x 700, z1,2; hanya lapisan depan bergeser** | fade | tali | - |
| 9.2 | 60 | benda | **Sisipan dekat:** tangan Suryo membuka amplop; lembar uang bertanda tangan terbaca | PNG sisipan | diam z3,8 | cut | kertas | - |
| 9.3 | 61 | setengah badan | Dirman di tiang, tubuh condong ke Karti | x 230 | maju z2,6 -> 3,0 | cut | tali tegang | mata putus asa, mulut terbuka |
| 9.4 | 62 | setengah badan | Karti menelan, tangan ke leher, menggeleng kecil | x 1100 | maju z2,6 -> 3,2 | cut | napas tertahan | mata menghindar, bibir gemetar |
| 9.5 | 63 | jauh | W1, W2 dan warga serentak menunjuk Dirman | x 700 | diam z1,2 | cut | ambien | mulut marah |
| 9.6 | 64-65 | badan penuh | Haji masuk dari kiri, tangan terangkat; Karti di belakang menunduk dalam | Haji x 500; Karti x 1100 | diam, x 800, z1,6 | cut | tasbih | Haji: dagu terangkat, mata berwibawa; Karti: tertunduk |

Jembatan 9 -> 9B: ambien pasar turun; angin gudang naik di akhir 9.6.

### ADEGAN 9B: L1 pintu gudang (belakang), sore redup

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 9B.1 | - | jauh | Pintu gudang rapat dengan **gembok tergantung terbuka (Haji lalai)**; Karti menyelinap dari kanan lorong dengan bungkusan dan lentera kecil; tali di pergelangan Dirman terbaca lewat celah | Karti x 1000 -> 580 (mengecil ke belakang) | **maju ke pintu gudang: x 1000 -> 590, z1,0 -> 2,0** (±6 detik) | fade | angin gudang | - |
| 9B.2 | 66 | setengah badan | Dirman terikat di dalam, kepala terangkat di celah pintu | Dirman x 565 | diam, z2,8 | cut | tali | mata cekung memohon, suara serak |
| 9B.3 | 67 | benda | Nasi bungkus daun diletakkan di ambang | x 580 | diam z3,5 | cut | daun | - |
| 9B.4 | 68-69 | setengah badan | Dirman menunduk ke bungkusan, menoleh ke Karti | x 565 | diam z2,8 | cut | ambien | mata bingung, lelah |
| 9B.5 | 70 | setengah badan | Karti memutar badan membelakangi, bahu bergetar | x 600 | diam z2,6 | cut | napas bergetar | (membelakangi) bahu bergetar |
| 9B.6 | 71-72 | badan penuh | Dirman menatap punggung Karti; Karti berhenti di ambang tanpa menoleh | x 580 | **mundur z2,2 -> 1,6** | cut | langkah berhenti | Dirman: mata lirih |

Jembatan 9B -> 10: langkah Karti berhenti; napas rendah di dinding mulai di akhir 9B.6.

### ADEGAN 10: L2 malam, Si Kecil menginginkan Rani

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 10.1 | 73 | jauh | **Diam lalu maju:** kamar gelap; bayangan Si Kecil di dinding mengembang ke dipan kanan; kolong kiri kosong | dinding x 1700 | **diam z1,1 (4 detik), lalu maju x 1500 -> 1800, z1,1 -> 1,5** | fade | napas rendah | narator |
| 10.2 | - | benda | Ujung selimut Rani terangkat sendiri | x 1750 | diam z3,4 | cut | selimut | - |
| 10.3 | - | benda | Kelereng bergulir ke kaki dipan Rani, berhenti | x 1650 | diam z3,4 | cut | kelereng | - |
| 10.4 | 74 | badan penuh | Karti melompat dari dipan Hartono, menyambar Rani, memeluk dan memutar badan menutupi | x 900 -> 1750 | **geser x 1000 -> 1700 (≈700 px, ±4 detik), z1,6** | cut | dipan | mata melebar histeris, mulut tertahan |
| 10.5 | 75 | setengah badan | Hartono bahu terangkat dari bantal, tangan kiri gemetar terulur | x 700 | diam, z2,8 | cut | bunyi parau | mulut berusaha membuka, mata mendesak |
| 10.6 | 76 | badan penuh | Karti menggulirkan kelereng jauh-jauh ke pintu; bayangan menoleh | x 1750 -> 2300 | **geser ke pintu: x 1700 -> 2100, z1,6** | cut | kelereng | mata panik |
| 10.7 | 77 | benda | Bayangan berhenti dekat kelereng, kembali menghadap dipan kanan | x 2000 | **maju z2,0 -> 3,0** | cut | napas rendah | narator |

Jembatan 10 -> 11: napas rendah turun; api tungku dan dupa naik di akhir 10.7.

### ADEGAN 11: L4 sore, Karti dan Mbah Joyo (Joyo rig berwarna)
Denah L4: tungku x 400, tanah sujud x 800, tikar Joyo x 1700.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 11.1 | 78 | jauh | Gubuk reyot, Karti bersujud, dupa; Joyo di tikar | Karti x 800; Joyo x 1700 | diam, x 1250, z1,1 (asap bergerak) | fade | api, dupa | narator |
| 11.2 | 79 | badan penuh | **Kilas balik (kabut masuk, sepia):** Karti berlutut Januari; Joyo menaruh kelereng di telapaknya; bayangan Si Kecil naik dari tanah | x 1250 | maju z1,6 -> 2,0 | kabut masuk | kelereng di telapak | Joyo: mata tertutup setengah, mulut parau |
| 11.3 | 80 | setengah badan | **Kabut keluar, sekarang:** Karti bersujud, dahi di tanah | x 800 | diam z2,6 | kabut keluar | dupa | mata terpejam, bibir bergetar |
| 11.4 | 81-82 | setengah badan | Joyo duduk tegak, tangan di lutut; tungku menyala | x 1700 | diam z2,6 | cut | api | mata menyipit tenang, mulut parau |
| 11.5 | 83 | benda | (sisipan kilas balik) mangkuk susu dan kelereng di telapak Joyo | x 1700 | diam z3,6 | kabut masuk (sepia) | kelereng | - |
| 11.6 | 84-85 | badan penuh | Karti mengangkat wajah; Joyo menggeleng pelan | x 1250 | diam, z1,8 | kabut keluar | angin | Karti: mata ragu; Joyo: mata dingin |

Jembatan 11 -> 12: api tungku turun; ambien sore naik di akhir 11.6.

### ADEGAN 12: L1 balai pasar sore

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 12.1 | - | jauh | Balai pasar sore, warga melingkar, Haji di tengah | balai x 2350 | **mulai kantor x 500, geser ke balai x 500 -> 2250 (≈1750 px, ±10 detik: dibagi dua shot geser atau cut)** z1,0 | kabut | ambien sore | - |
| 12.2 | 86 | badan penuh | Haji tangan terbuka, memutar tasbih | Haji x 2350 | diam, x 2300, z1,8 | cut | tasbih | mata teduh, mulut membujuk |
| 12.3 | 87 | setengah badan | Suryo gelisah dengan buku kas | Suryo x 2100 | diam z2,6 | cut | halaman | alis ragu, mata menunduk |
| 12.4 | 88 | badan penuh | Haji menepuk bahu W1; W1 mengangguk | x 2350 | diam z1,8 | cut | tasbih | Haji: halus memaksa |
| 12.5 | 89-90 | badan penuh | Yem berdiri dengan karung; W2 menutup telinga | Yem x 2200 | diam z1,8 | cut | karung | Yem: mata tegas, mulut serak; W2: marah |
| 12.6 | 91 | setengah badan | Suryo menggenggam buku kas, tegak ke Haji | x 2100 | maju z2,6 -> 3,0 | cut | ambien turun | rahang tegas, mata tertekan |

Jembatan 12 -> 13: ambien sore turun; tik biji mulai di akhir 12.6.

### ADEGAN 13: L1 malam + L2 malam (inset), jebakan biji sawi
**Bingkai bertingkat:** Suryo dan Yem gelap besar di barisan depan (los jamu, x 1850), Si Kecil kecil terang di kantor belakang (x 420).

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 13.1 | - | jauh | Yem menabur biji sawi melingkar di lantai kantor (**lingkaran biji: keadaan tertabur**), lalu bersembunyi bersama Suryo di los jamu | Yem x 420 -> 1850 | diam, x 1100, z1,0 (jarak kantor-los jamu terlihat) | fade | biji dituang | - |
| 13.2 | 92 | setengah badan | Yem menempelkan telunjuk di bibir, menoleh ke kantor | Yem x 1850 | diam z2,6 | cut | napas | mata tegang |
| 13.3 | 93 | jauh | **Suryo dan Yem sebagai siluet gelap di depan kiri-kanan bingkai; Si Kecil (siluet kecil) naik ke lantai kantor di belakang, mengambil biji satu-satu** | Si Kecil x 420; Suryo-Yem x 1800 | **mundur diam z1,2, x 1100 (jarak jauh Suryo ke Si Kecil)** | cut | tik biji, hitungan tipis | - |
| 13.4 | 94 | setengah badan | Suryo menarik napas, mencengkeram tepi lapak | x 1800 | maju z2,6 -> 3,0 | cut | napas | mata melebar |
| 13.5 | 95 | setengah badan | Yem memegang lengan Suryo, menggeleng pelan | x 1850 | diam z2,6 | cut | tik biji | mata tenang |
| 13.6 | 96-97 | badan penuh (inset L2) | Kabut ke rumah Karti: Karti di tepi dipan mengocok kelereng, menoleh ke pintu | x 1500 | **mulai z1,4, maju ke tangan z1,4 -> 2,6** | kabut | kelereng dikocok | mata gelisah |
| 13.7 | - | benda | Kelereng berhenti di telapak Karti | x 1500 | diam z3,8 | cut | satu bunyi berhenti | - |

Jembatan 13 -> 13B: kelereng berhenti; angin subuh naik, kokok ayam jauh masuk.

### ADEGAN 13B: L2b gang belakang pasar, pagi-gelap

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 13B.1 | 98 | jauh | Gang berkabut, **pita langit pucat**, jejak basah menyala tipis; dua tokoh mengikuti | Suryo-Yem x 400 -> 1400 | **geser mengikuti jejak: x 500 -> 1600 (≈1100 px, ±8 detik), z1,2** | fade | angin subuh, ayam jauh, tap basah | narator |
| 13B.2 | 98 | benda | Jejak berhenti di undak x 2150 | x 2100 | diam z3,2 | cut | tap basah berhenti | narator |
| 13B.3 | 99 | setengah badan | Yem berhenti, memegang lengan Suryo | x 1500 | diam z2,6 | cut | angin | alis cemas |
| 13B.4 | 100 | badan penuh | **Pintu tertutup -> terbuka dari dalam**; Karti di ambang, tangan di kusen | x 2150 | maju z1,6 -> 2,0 | cut | pintu berderit | mata kaget, senyum dipaksakan |
| 13B.5 | 101 | setengah badan | Suryo menunduk dan mengangkat satu tangan menyapa, mundur setengah langkah | x 1600 | diam z2,6 | cut | angin | mata menahan curiga |
| 13B.6 | - | jauh | Tiga tokoh berhadapan di depan pintu; jejak mengering | x 1900 | **mundur z1,8 -> 1,1** | cut | hening | - |

Jembatan 13B -> 14: angin turun; timbangan dan tasbih naik di akhir 13B.6.

### ADEGAN 14: L3 sore, Suryo menguping
Haji keluar-masuk lewat tirai (x 2000); Suryo keluar lewat pintu depan (x 2350), masuk lewat pintu samping (x 150) jalan memutar di luar; Haji menghadap kanan saat Suryo jongkok di balik etalase (x 380).

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 14.1 | - | jauh | Suryo di depan meja Haji; Haji masuk lewat tirai | Suryo x 1450; Haji x 1900 -> 2050 | **mulai tirai x 2000, geser ke meja x 2000 -> 1500, z1,2** | fade | tasbih menjauh | - |
| 14.2 | 102 | benda | **Sisipan dekat:** tangan Suryo membuka buku hitam, jari menelusuri satu baris "K. dua lembar bertanda" (tulisan terbaca) | PNG sisipan | maju z3,0 -> 3,8 | cut | halaman | - |
| 14.3 | - | setengah badan | Suryo menyelipkan buku ke balik baju (**meja: buku hilang**), menggeser lembaran, menoleh ke tirai | x 1480 | diam z2,6 | cut | kain, kertas | mata gelisah |
| 14.4 | 103-104 | badan penuh | Haji keluar membawa gelas; Suryo menerima, pamit, ke pintu depan; Haji mengantar, menutup pintu, membawa gelas ke rak | Haji x 2000 -> 2350 -> 1200; Suryo x 1450 -> 2350 | **geser x 1800 -> 2300 lalu kembali x 2300 -> 1300 (jeda cut)** z1,6 | cut | gelas, pintu | Suryo: mata menyembunyikan; Haji: ramah |
| 14.5 | - | jauh | Haji membelakangi di rak (x 1200); **pintu samping terbuka sedikit (x 150)**; Suryo menyelinap, jongkok di balik etalase (hanya ujung kepala terlihat) | Haji x 1200; Suryo x 150 -> 380 | **geser x 1200 -> 400 (≈800 px, ±5 detik), z1,1** | cut | pintu samping pelan | - |
| 14.6 | 105 | setengah badan | Karti masuk dari kanan, tangan memohon; Haji berbalik ke kanan menghadap Karti, membelakangi etalase | Karti x 2350; Haji x 1300 | diam, x 1800, z1,6 | cut | pintu depan | Karti: mata tegas gemetar |
| 14.7 | 106 | setengah badan | Haji tangan di punggung, tasbih berhenti | Haji x 1500 | maju z2,6 -> 3,0 | cut | tasbih berhenti | mata datar, bibir tipis |
| 14.8 | 107 | setengah badan | Karti menutup mulut, mundur | Karti x 1900 | diam z2,6 | cut | napas | mata tak percaya |
| 14.9 | 108 | setengah badan | Haji mencondongkan badan ke Karti | Haji x 1700 | maju z2,6 -> 3,2 | cut | tasbih | mata dingin, suara pelan |
| 14.10 | 109 | benda | **Reveal:** ujung kepala Suryo di balik etalase, napas tertahan | etalase x 380 | **geser ke kiri x 1500 -> 450 (cut ke x 450 bila terlalu jauh), z2,6 -> 3,2** | cut | hening | narator |

Jembatan 14 -> 15: napas tertahan; obor berderak naik di akhir 14.10.

### ADEGAN 15: L1 malam-gelap, Jumat Kliwon
**Lapak 13 di kedalaman tengah (x 2100)**, bukan jauh di belakang, supaya klimaks tetap besar.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 15.1 | - | jauh | Obor di pasar gelap; warga menggiring Dirman (tangan terikat ke depan) menyusuri deretan lapak ke lapak 13 (berantai); Haji di depan | rombongan x 900 -> 2000 | **geser mengikuti rombongan x 1000 -> 2000 (≈1000 px, ±8 detik), z1,2** | fade | obor, langkah | - |
| 15.2 | 110 | badan penuh | Haji di depan lapak 13, menunjuk ke dalam | Haji x 2100 | diam, x 2100, z1,8 | cut | obor | mata memerintah, mulut tenang |
| 15.3 | 111-112 | setengah badan | Haji dekat Dirman, kepala ke telinganya; Dirman hampir mengangguk | x 2000 | maju z2,6 -> 3,2 | cut | tasbih | Haji: mulut licin; Dirman: mata goyah |
| 15.4 | 113 | badan penuh | Karti maju dari kanan, Rani memegang ujung kain; Karti menunjuk dirinya | Karti x 2350 -> 1900 | **diam x 1950, z1,6 (Karti masuk dari kanan bingkai)** | cut | langkah | mata basah, mulut terbata |
| 15.5 | 114 | jauh | W1, W2 dan warga serentak menoleh; Suryo maju dari kiri | x 1700 | diam z1,1 | cut | ambien | mulut menganga kaget |
| 15.5a | 115 | setengah badan | Suryo menghadap warga, tangan ke Yem lalu Dirman, menunduk | Suryo x 1500 | maju z2,6 -> 3,0 | cut | ambien | mata berat menyesal |
| 15.6 | 116 | setengah badan | Dirman mengangkat kepala menatap Karti | x 2000 | maju z2,6 -> 3,2 | cut | tali | mata patah, bibir bergetar |
| 15.7 | 117-118 | badan penuh | Suryo mengangkat buku hitam; Haji mundur | Suryo x 1500; Haji x 1900 | diam, x 1700, z1,6 | cut | halaman | Suryo: mata marah; Haji: mata terkejut |
| 15.8 | 119 | setengah badan | Haji menunjuk Suryo, tasbih bergoyang | x 1800 | diam z2,6 | cut | tasbih | mulut tinggi tersinggung |
| 15.9 | 120 | benda | Karti menggulirkan kelereng hijau ke tengah lingkaran | tangan x 1950 -> 2000 | **ikuti kelereng, turun ke tanah z2,0 -> 3,4** | cut | kelereng | - |
| 15.10 | 121 | setengah badan | Yem menutup mulut, mundur | x 2200 | diam z2,6 | cut | angin | mata takut |

Jembatan 15 -> 16: bunyi kelereng bergulir menyambung (match cut); dengung masuk di 16.1.

### ADEGAN 16: L1 malam-gelap, puncak
Si Kecil naik dari tanah di sekitar kelereng (satu asal); satu-satunya siluet tampil penuh.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 16.1 | - | jauh | Obor berkedip; kelereng berhenti; bayangan naik dari tanah | tengah lingkaran x 2000 | diam z3,4 -> 2,6 (lanjut 15.9) | match cut | dengung rendah | - |
| 16.2 | - | badan penuh | **Si Kecil (siluet) tampak pertama kali:** botak, mata besar tanpa kelopak (dua titik putih bila mahal) | x 2000 | **maju sangat pelan z1,8 -> 2,6 (≤0,1 z/s)** | cut | dengung panjang | - |
| 16.3 | 122 | setengah badan | Si Kecil menoleh ke Rani dan mengulurkan tangan; Rani mundur | Rani x 1950 | diam z2,6 | cut | tap basah | Rani: mata ketakutan |
| 16.4 | 123 | badan penuh | Karti merentangkan lengan menutupi Rani; Si Kecil menoleh ke Karti | Karti x 1900 | maju z1,8 -> 2,0 | cut | kelereng | mata memohon tegas |
| 16.5 | - | badan penuh | Si Kecil naik ke bahu Karti dan duduk (bayangan menempel) | x 1900 | diam z1,8 | cut | hening | kepala Karti tegak |
| 16.6 | 124-125 | jauh | Warga membuka ikatan Dirman, menyeret Haji; Karti berdiri tak bergerak | x 1900 | **mundur z1,8 -> 1,1** | cut | langkah, obor | narator |
| 16.7 | 126 | setengah badan | Haji diseret, tangan terangkat memohon | x 1500 | geser kiri x 1700 -> 1400, z2,2 | cut | langkah | mata panik |
| 16.8 | 127-128 | jauh | Rombongan membawa Haji menjauh ke dalam lorong; buku hitam jatuh terbuka, tangan Suryo memungutnya | x 1400 -> 1000 (mengecil ke kedalaman) | **diam x 1200, z1,0; rombongan mengecil ke lorong** | cut | langkah menjauh | W1: mulut marah |

Jembatan 16 -> 17: dengung turun; ambien pasar pagi naik di akhir 16.8.

### ADEGAN 17: montase, beberapa bulan kemudian (pengecualian: cut)
Waktu per shot: 17.1 L1 pagi; 17.2, 17.3, 17.5, 17.5a, 17.6, 17.8 L2 malam; **17.4a L2b pagi-gelap (hari lain)**; **17.7 L2 malam + hujan**. L2: dipan Hartono x 450-950; Karti di dipan kanan x 1600-2100; Rani di tepi.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 17.1 | 129 | jauh | L1 pagi: lapak 13 simpul kain dan rantai; warga menutup lapak saat Karti lewat; **Karti bahu bungkuk, tongkat, bayangan Si Kecil menempel di bahunya** | lapak 13 x 2100; Karti x 1300 -> 1900 | **diam x 1700, z1,3; Karti masuk dari kiri bingkai** | fade | ambien pelan | narator |
| 17.2 | 130 | setengah badan | L2 malam: Karti di dipan, kurus, batuk; Si Kecil (siluet) duduk di dadanya menghitung napas | x 1800 | diam z2,6 | cut | tap basah, batuk, hitungan | narator |
| 17.3 | 131 | badan penuh | Karti berbaring, tangan terulur ke Rani | x 1850 | maju z1,8 -> 2,2 | cut | napas lemah | mata sayu, bibir lirih |
| 17.4a | - | jauh | L2b pagi-gelap: Dirman lewat di gang depan pintu rumah, kepala lurus, tidak masuk | x 600 -> 2000 | **diam x 1500, z1,2; Dirman melewati bingkai** | cut | langkah | - |
| 17.4 | 132-133 | badan penuh | Yem menyuapi Karti; Karti menggeleng | x 1800 | diam z1,8 | cut | sendok | Yem: mata teduh; Karti: pasrah |
| 17.5 | - | jauh | Hartono di dipan seberang menatap Karti, tangan kiri bergetar | Hartono x 700 | **geser dari dipan kanan ke kiri x 1800 -> 800 (cut jika >180 px/s), z1,4** | cut | hening | Hartono: tatap berduka |
| 17.5a | (jeda 4) | benda | Kelereng bergulir pelan di kolong; bayangan di dada Karti naik turun | kolong x 640; dada Karti x 1850 | diam z3,0 | cut | kelereng | - |
| 17.6 | 134-135 | badan penuh | Karti batuk, menghalangi Rani menjangkau kelereng di meja; Rani mundur | Karti x 1800; Rani x 1650; meja x 1270 | diam, x 1650, z1,6 | cut | batuk | Karti: mata parau lemah; Rani: mata menahan tangis |
| 17.7 | 136 | jauh | L2 malam + hujan di luar pintu; Karti terbaring, mata terbuka menatap kolong; bayangan di dada hilang | x 1800 | **maju sangat pelan z1,1 -> 1,6 ke arah kolong x 1800 -> 1500** | cut | hujan | narator |
| 17.8 | 137 | setengah badan | Rani menyuapi Hartono; kelereng di meja tak disentuh | Rani x 800 | diam z2,6 | cut | hujan, sendok | mata lelah, tak menoleh ke kelereng |

Jembatan 17 -> 18: hujan turun; ambien pasar pagi naik di akhir 17.8.

### ADEGAN 18: L1 pagi, ekor

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 18.1 | 138 | jauh | Pasar pagi ramai; brankas baru (terbuka) di kantor; Suryo membuka brankas, lembar uang di tangannya | Suryo x 430 | **diam z1,0 lalu maju z1,0 -> 1,6 ke kantor x 700 -> 480** | fade | ambien pagi | narator |
| 18.2 | - | benda | Tangan Suryo menghitung lembar uang | x 430 | diam z3,6 | cut | uang ditepuk | - |
| 18.3 | 139 | setengah badan | **Yem sudah berdiri di dekat kantor (cut dari los jamu), tangan terulur** | Yem x 650 | cut ke Yem x 650, z2,4 (tidak menempuh 2000 px) | cut | langkah, ambien turun | mata cemas, mulut pelan |
| 18.4 | 140 | benda | Kelereng hijau (baru) bergulir dari bawah lapak dan berhenti di ujung sepatu Suryo; jari Suryo berhenti | x 430 | ikuti kelereng, berhenti z3,6 | cut | satu bunyi, hening | - |
| 18.5 | 141 | jauh | Kantor dan pasar, ambien hilang; cahaya turun; baris terakhir narator | x 900 | **mundur lambat z1,6 -> 1,0** | fade ke hitam | hening | narator |

## E. Daftar untuk Visual

**Rig berwarna (wajah dan mulut tampak):** Karti, Rani, Pak Suryo, Haji Sulaiman, Dirman, Mbok Yem (±10 gestur di 8 adegan), Hartono (ringan: berbaring, kepala turun-naik, bahu terangkat, tangan terulur/gemetar), **Mbah Joyo (duduk, mulut tampak, bicara baris 79-85)**, **W1 dan W2 (warga rig sederhana bermulut)**, kerumunan (lapisan berwarna tanpa mulut, varian tangan menunjuk dan menutup telinga; kerumunan berobor = satu lapisan + 2-3 obor bergerak).
**Siluet:** hanya **Si Kecil** (kecil botak, mata besar tanpa kelopak atau dua titik putih; di bahu/dada Karti = bayangan menempel; **rig ringan** untuk menoleh dan mengulurkan tangan di 16.3).
**Pose penting:** Karti sujud, Karti merentangkan lengan, Karti bersandar tongkat dan bahu bungkuk, Suryo jongkok di balik etalase, Dirman diikat (kepala menunduk), Haji menggeser tasbih, Hartono bahu terangkat, Karti terbaring dengan bayangan di dada.
**Latar:** bagian A (kosong, kantor terbuka). **Benda:** bagian B (tiap keadaan satu PNG, termasuk sisipan tulisan). **Skala:** acuan di atas; Visual mengukur `hz`.
**Catatan produksi:** 11 suara tampil; tokoh baru tiap adegan paling banyak 2; 1 match cut; tidak ada "lampu padam"; durasi shot diisi setelah wav narasi.
