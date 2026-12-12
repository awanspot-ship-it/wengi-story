# Lembar shot: Penglaris

Status: **DRAFT 6** (12 Des 2026), berdasar `naskah.md` BEKU baris 1-141. Memperbaiki 15 temuan cek draft 5 (4 patah: kamera di luar panorama, skala gudang 9B, bingkai 4.1, tumpukan posisi 15-16). Kolom Kamera = **usulan Penulis berkoordinat; Visual yang merancang final** dan mengukur `hz` sebenarnya dari lukisan. Belum dicek putaran berikutnya.
Waktu hanya pagi / sore / magrib / malam / malam-gelap (tidak ada siang). "Subuh" di naskah = **pagi-gelap** (pagi digelapkan + pita langit pucat + kabut tanah). Kolom durasi baru bisa diisi setelah wav narasi.

## Prinsip

1. **Latar = lapisan utuh KOSONG** (satu panorama per lokasi). Semua benda yang bergerak, dibuka-tutup, atau muncul di sebagian shot = **PNG latar hijau per keadaan**, ukuran dan posisi sama; cahayanya sesuai waktu lewat `warnai_waktu` (hanya waktu yang dipakai).
2. **Rig berwarna**, wajah dan mulut tampak. **Siluet hanya Si Kecil** (badan hitam kecil botak, **dua titik putih besar sebagai mata, tanpa mulut**). Mbah Joyo rig berwarna biasa.
3. **Kamera memakai panorama** (dunia 2546 x 1080, 21:9). **Zoom sampai 4x diuji tidak pecah.** Gerak punya alasan cerita: reveal, mengikuti jejak, jarak, perspektif depan-belakang.

**Batas kamera (WAJIB, dihitung):** jendela pada zoom z = (1920/z) x (1080/z) px dunia. Titik tengah x sah = **960/z sampai 2546 - 960/z**. Semua x di bawah sudah dicek masuk rentang ini.

| z | 1,0 | 1,2 | 1,4 | 1,6 | 1,8 | 2,0 | 2,4 | 2,8 | 3,2 | 3,6 | 4,0 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| x min | 960 | 800 | 686 | 600 | 533 | 480 | 400 | 343 | 300 | 267 | 240 |
| x maks | 1586 | 1746 | 1860 | 1946 | 2013 | 2066 | 2146 | 2203 | 2246 | 2279 | 2306 |

**Skala acuan (Visual mengukur hz asli):** orang dewasa berdiri di kedalaman tengah ≈ **430 px** tinggi dunia (kaki y≈940); barisan depan ≈ 520 px (kaki y≈1020); lorong dalam ≈ 190 px (kaki y≈700). Pemetaan ukuran ke zoom untuk tokoh kedalaman tengah:

| Ukuran shot | Tokoh mengisi bingkai | Zoom z |
|---|---|---|
| jauh | ±35-45% | 1,0-1,3 |
| badan penuh | ±70-80% | 1,6-2,2 |
| setengah badan | ±55-65% | 2,6-3,0 |
| wajah / benda / tangan | memenuhi | 3,2-4,0 |

Tokoh barisan depan memakai z ±20% lebih kecil; tokoh di lorong dalam tidak dipakai untuk setengah badan. Label ukuran di kolom Ukuran sudah dicocokkan tabel ini. **Tulisan yang harus terbaca** (tanda tangan 9.2, buku hitam 14.2) = **PNG sisipan dekat**.
**Kecepatan kamera:** geser ≤ 180 px dunia per detik; zoom ≤ 0,15 z per detik; yang lebih jauh = cut. Bila durasi baris (setelah wav) lebih pendek daripada durasi yang dibutuhkan, **kurangi jarak atau zoom**, jangan percepat.

**Transisi (satu aturan):** lokasi sama + waktu beda = fade; lokasi beda + waktu berdekatan = **kabut atau benda depan**; lokasi dan waktu beda = fade; kilas balik = kabut masuk/keluar + sepia; montase 17 = cut + jembatan suara. Dalam adegan = cut. Match cut: 1 (15.9 ke 16.1). "Lampu padam": 0. Tiap perpindahan adegan punya baris **Jembatan**.

**Pembukaan adegan divariasi** (jatah: pembuka mundur 1x di adegan 2 dan 3B tidak dipakai; geser lebar hanya 13B dan 15; 14 pembuka diam parallax). Tidak ada layar hitam di awal film.

## A. Latar bersih (5 lukisan, 10 kombinasi warna)

Aturan: lukisan **tidak memuat** benda yang berubah, dibuka-tutup, atau muncul di sebagian shot (semuanya di bagian B). Yang tetap hanya struktur.

| Lokasi | Isi lukisan (kosong) + koordinat dunia (x) | Waktu | Adegan |
|---|---|---|---|
| **L1 Pasar Kliwon** | Dari kiri ke kanan: **gudang beras (dinding x 100-420, bukaan pintu kosong x 200-340, kedalaman tengah kaki y 900)**; **kantor paguyuban = los terbuka tanpa dinding depan (x 480-1080, kaki y 940)**: rangka kayu, atap, lantai papan, kosong; petak lapak kecil kosong di x 1130-1260 (tempat terpal); **lorong membuka ke belakang dengan titik hilang x≈1330**; tanah terbuka depan x 1150-1500; deretan petak lapak kosong x 1500-2000; **balai pasar beratap di latar jauh x 2100-2546** (benches); langit | pagi-gelap, pagi, sore, malam, malam-gelap | 1, 2, 4, 7, 8, 9, 9B, 12, 13, 15, 16, 17.1, 18 |
| **L2 Rumah Karti (dalam)** | Dinding bambu bercelah, lantai tanah/papan, **bukaan pintu x 2300 TANPA daun (selalu terbuka)**, kolong gelap kiri (dasar dinding x 600); kosong tanpa dipan, meja, selimut. Tata: dipan kiri x 450-950, meja x 1270, dipan kanan x 1600-2100 | malam, pagi-gelap (hujan 17 = malam + overlay) | 3, 3B, 6, 10, 13 (inset), 17 |
| **L2b Gang belakang pasar** | Gang sempit memanjang ke belakang (titik hilang x≈600), dinding belakang lapak, tanah lembap, **undak x 2150 tanpa pintu**, pita langit | pagi-gelap | 13B, 17.4a |
| **L3 Toko emas Haji** | Dinding belakang dengan rak kosong, bukaan pintu depan (x 2350), pintu samping (x 150), bukaan tirai (x 2000), lantai papan | sore | 5, 14 |
| **L4 Gubuk Mbah Joyo** | Dinding anyam bambu, lantai tanah, bukaan pintu, sudut tungku kosong (x 400) | sore (kilas balik: sepia) | 11 |

**Denah L1 (acuan semua adegan L1):** gudang x 270 | kantor x 480-1080 (tiang depan-kiri x 520, brankas x 760, meja x 940, lingkaran biji lantai x 760) | terpal x 1130-1260 | lorong titik hilang x 1330 | los jamu Yem x 1400 (satu posisi tetap, kanan depan) | lapak Karti x 1650 | lapak 13 x 1900 (kedalaman tengah) | balai latar jauh x 2100-2546, orang berkumpul di depannya x 1900-2200.

## B. Lapisan benda terpisah (latar hijau; tiap keadaan = satu PNG, ukuran dan posisi sama)

| Benda | Keadaan | Posisi dunia | Dipakai di |
|---|---|---|---|
| **Brankas** | tertutup terkunci / terbuka kosong / terbuka isi uang (baru, 18) | L1 x 760, kaki y 940 | 1.3-1.5, 13, 18.1 |
| **Meja kantor** | polos / ada buku kas | L1 x 940 | 4.2, 12.3 |
| **Tiang kantor** | polos (Dirman rig diikat di depannya) | L1 x 520 | 9 |
| **Daun pintu gudang + gembok + rantai pendek** | rapat gembok terkunci / celah sejengkal (rantai pendek menahan, gembok tetap terkunci) | L1 x 270, kaki y 900 | 9B |
| **Interior gudang gelap** | satu keadaan (lapisan di balik bukaan) berisi karung; Dirman rig duduk terikat di dalamnya | L1 x 200-340 | 9B.1-9B.6 |
| **Lapak 13** | kosong tanpa rantai / berantai (2.3, 15) / rantai dibuka (16.7) / simpul kain + rantai tebal (17.1, 18) | L1 x 1900 | 2.3, 15, 16, 17.1, 18 |
| **Lapak Karti** | sepi (13, 4.5) / ramai pembeli (2.3) | L1 x 1650 | 2.3, 4.5, 13 |
| **Los jamu Yem** | meja + bakul + kaleng / kaleng terbalik kosong | **L1 x 1400 (satu posisi)** | 2.5, 7.1 |
| **Terpal lapak** | menutup / dibuka | L1 x 1130-1260 | 1.1 |
| **Petromaks gantung** (bandul PNG; cahaya kode) | tergantung di rangka kantor x 900; ayunan dari kode | L1 x 900 | 1.1, 1.2 |
| **Lapisan depan gelap (parallax)** | tiang lapak depan / tumpukan karung / kain tergantung (3 PNG) | tepi bawah-kiri-kanan L1 | 1.1, 8.1, 9.1 |
| **Lingkaran biji sawi** | tidak ada / tertabur (13.1) / sebagian dipindah (13.3-13.5) | L1 lantai kantor x 760 | 13 |
| **Lentera kecil + bungkusan** | tangan Suryo (1.6), tangan Karti (9B.1) | tangan | 1.6, 9B |
| **Dipan kiri + selimut** | kosong / Hartono berbaring (rig) | L2 x 450-950 | 3, 3B, 10, 17 |
| **Dipan kanan + selimut (kolong gelap di bawah x 1850)** | selimut rata / selimut terangkat (10.2) / Karti berbaring (17) | L2 x 1600-2100 | 3, 6, 10, 17 |
| **Meja kecil + teplok** | satu keadaan; nyala dari kode (menyala redup / hampir habis 3B.1-3B.2 / mati) | L2 x 1270 | 3, 3B, 6, 10, 17 |
| **Daun pintu rumah Karti** | tertutup / terbuka dari dalam | L2b x 2150 | 13B.4, 17.4a |
| **Etalase kayu tinggi** | satu keadaan (menutup orang jongkok) | L3 x 380 | 14 |
| **Meja Haji + lembaran + timbangan kecil** | lembaran di tempat / lembaran bergeser (setelah 14.3); **tanpa buku** (buku = lapisan sendiri) | L3 x 1500 | 5, 14 |
| **Buku hitam Haji** | tertutup di meja / terbuka di meja / di tangan (Suryo 14.3-15.7, Haji 15.8-16.7) / jatuh terbuka di tanah (16.7-16.8) | meja x 1500, tangan, tanah x 1500 | 5, 14, 15, 16 |
| **Daun pintu depan toko** | tertutup / terbuka | L3 x 2350 | 5.1, 14.4, 14.6 |
| **Pintu samping + tirai** | pintu tertutup / terbuka sedikit; tirai tertutup / tersibak | L3 x 150 dan 2000 | 5.1, 14 |
| **Tikar + tungku + dupa** | tikar kosong / Joyo duduk (rig) | L4 | 11 |
| **Kelereng hijau** | tunggal, bergulir (satu aset, seluruh film) | dunia | 1.1, 1.5, 3.1, 3.6, 6.1, 10, 11.5, 13.6-13.7, 15.9, 16, 17.5a, 18.4 |
| **Amplop upah (cokelat tebal)** dan **amplop cicilan (kain diikat)** | tampak beda | tangan | 4.1, 5.2, 8.4, 9.2 |
| **Sisipan tulisan (PNG dekat)** | lembar uang dengan tanda tangan terbaca (9.2); buku hitam baris "K. dua lembar bertanda" (14.2) | tangan | 9.2, 14.2 |
| **Dirman: varian rig** | tangan terikat di belakang di tiang (9) / duduk terikat di gudang (9B) / terikat ke depan dituntun (15.1-15.6) / dilepas, tali jatuh (16.6) | rig | sesuai shot |
| **Lain-lain kecil** | tasbih, kantong biji sawi, mangkuk susu, mangkuk-sendok, gelas, nasi bungkus daun, bakul, gulungan uang + kain, kain basah, obor, kentongan, tongkat Karti, karung | tangan atau lantai | sesuai shot |
| **Kode (bukan Flow)** | telapak kaki kecil basah (jejak muncul satu per satu), bayangan Si Kecil, kabut tanah, hujan, cahaya (petromaks, teplok, obor, lentera) | | seluruh film |

## C. Daftar bunyi (untuk Suara; diturunkan dari kolom "Suara" tiap shot dan "Jembatan")

| Bunyi | Adegan (shot) | Catatan |
|---|---|---|
| Ambien subuh: jangkrik, petromaks mendesis | 1 (**tanpa angin, tanpa ayam**), 3B (angin pelan boleh), 13B (angin + **kokok ayam jauh**) | pagi-gelap |
| Ambien pasar pagi | 2, 4, 7, 9, 17.1, 18 | agak sepi (krismon) |
| Ambien pasar sore | 12, 9B (redup) | |
| Ambien pasar malam | 8, 13, 15, 16 | |
| Ambien dalam rumah malam (teplok, angin celah) | 3, 6, 10, 17 | |
| Ambien gubuk (api tungku, dupa, angin) | 11 | |
| Ambien gudang (angin celah, karung) | 9B | |
| Kunci brankas diputar sampai selesai, pintu terbuka | 1.3 | |
| Kelereng menggelinding (lantai kayu / tanah / batu) | **1.1 (satu bunyi jauh, bunyi pertama film)**, 1.5, 3.1, 3.6, 6.1, 10.3, 10.6, 11.2, 11.5, 13.7, 15.9, 16.4, 17.5a, 18.4 | **bunyi inti film** |
| Kelereng dikocok di telapak | 13.6 | |
| Telapak kaki kecil basah (tap basah) | 1.6, 3.4, 6.2, 8.2, 13B.1-2, 16.3, 17.2 | dari kode jejak |
| Si Kecil menghitung "satu dua tiga" | 3.4, 13.3, 17.2 | tipis |
| Uang ditepuk | 3.3, 18.2 | |
| Kain ditarik / diperas | 3.5, 3B.2, 14.3 | |
| Selimut ditarik | 6.3, 10.2, 10.4 | |
| Halaman buku / kertas | 4.2, 5.3 (buku menutup), 9.2, 12.3, 14.2, 14.3, 15.7 | |
| Amplop di kayu / diselipkan | 4.1, 5.2, 8.4 | |
| Timbangan kecil | 5.1 | |
| Tasbih digeser | 2.4, 5.3, 5.4, 9.6, 12.2, 12.4, 14.1, 14.7, 14.9, 15.3, 15.8 | |
| Ketukan jari di kayu | 5.6 | |
| Bisik warga | 2.3 | |
| Karung | 2.2, 9B, 12.5 | |
| Biji sawi bergemerisik di telapak (4.4); dituang, tik tik (13.1); tik biji (13.3, 13.5) | 4.4, 13 | tabur pertama 13.1 |
| Kentongan tiga ketukan, jeda | 8.1 (pelan), 8.5 (Suryo memukul) | satu pola |
| Obor berderak | 8.3, 8.5, 15, 16 | |
| Tali / tiang berderit, tali tegang | 9.1, 9.3, 9B, 15.6 | |
| Daun nasi bungkus | 9B.3 | |
| Dipan berderit | 10.4 | |
| Napas rendah di dinding (bukan dengung) | 10.1, 10.7 | |
| Bunyi parau Hartono (satu kali) | 10.5 | |
| Pintu kayu berderit | 13B.4 (dibuka dari dalam), 14.4, 14.5 (pintu samping), 14.6 | |
| Gelas diletakkan | 14.4 | |
| **Dengung rendah panjang** | **16.1-16.2 saja** | satu kali di film |
| Sendok dan mangkuk | 17.4, 17.8 | |
| Batuk lemah | 17.2, 17.6 | |
| Hujan malam | 17.7, 17.8 | overlay |
| Napas tokoh (tertahan, bergetar, berat) | 3.2, 3B.3, 6.5, 9.4, 9B.5, 13.2, 13.4, 14.8, 17.3 | tanpa bisik |
| Hening disengaja / angin tipis | 14.10 (hening), 15.10 (angin), 13B.6 (hening) | |
| Langkah (tanah, kayu, kerumunan) | seluruh adegan | per lantai |

Tidak ada musik melodi; bila dipakai, tunggal rendah, ditentukan Suara.

## D. Lembar shot per adegan

Kolom: **Shot | Baris | Ukuran | Isi visual (lapisan) | Posisi | Kamera (x dunia a→b, zoom p→q) | Transisi | Suara | Wajah / ekspresi (rig berwarna)**

Penutur tanpa rig individu: **W1 dan W2 = dua warga rig sederhana bermulut** (laki-laki, perempuan); sisa kerumunan = lapisan berwarna tanpa mulut. Baris WARGA diucapkan W1/W2 atau dari luar bingkai.

### ADEGAN 1: L1 pagi-gelap (subuh), Suryo (pembuka)
Denah: kantor terbuka x 480-1080 (brankas tertutup x 760); petromaks gantung x 900 sudah menyala redup sejak detik pertama; lorong dalam titik hilang x 1330; Suryo datang dari lorong.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 1.1 | 1 | jauh | Pasar gelap, **petromaks redup berayun padahal tak ada angin**; terpal menutup lapak; Suryo kecil berjalan dari lorong ke kantor; tiang depan gelap lewat (parallax) | Suryo x 1250 -> 980 (kedalaman tengah) | **maju dari lorong: x 1300 -> 1100, z1,0 -> 1,25 (±8 dtk)** | langsung buka | ambien subuh, **satu bunyi kelereng jauh** | narator |
| 1.2 | 2 | badan penuh | Suryo di rangka kantor menepuk buku kas di saku kemeja, puas | Suryo x 960 | diam, x 960, z1,8 | cut | langkah di papan | dagu terangkat, mulut tertutup, sudut bibir naik tipis |
| 1.3 | 3-4 | badan penuh | Suryo memutar kunci brankas **tertutup -> terbuka kosong**; kepala menoleh ke tangan | depan brankas x 800 | diam, x 780, z2,1 | cut | kunci selesai, pintu terbuka | alis naik, mulut terbuka membulat kecil, mata melebar |
| 1.4 | 5 | benda | Tangan meraba engsel dan lubang kunci utuh | brankas x 760 | maju x 760, z2,4 -> 3,0 (≥5 dtk) | cut | hening pendek | narator |
| 1.5 | 6 | benda | Kelereng hijau bergulir dari bawah brankas ke ujung sepatu; tangan memungut | lantai x 790 | diam, x 790, z3,2 | cut | kelereng | kening berkerut, mata menyipit ke kelereng |
| 1.6 | 7 | badan penuh | Telapak basah muncul satu-satu ke lorong dan lenyap di kabut; Suryo mengikuti dengan **lentera kecil** (mengecil ke kedalaman) | x 780 -> 1250 | **geser x 780 -> 1250 (470 px, ±4 dtk), z2,0 -> 1,4** | cut | tap basah berhenti | narator |

Jembatan 1 -> 2: tap basah menjauh; ambien pasar pagi naik di akhir 1.6.

### ADEGAN 2: L1 pagi, kerumunan menuduh Dirman
Denah: kantor kiri (brankas terbuka kosong), kerumunan x 1250-1700, Dirman x 1500 (depan), Haji datang dari kiri x 560, los jamu Yem x 1400, lapak Karti x 1650 (ramai), lapak 13 x 1900 (berantai).

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 2.1 | 8-9 | setengah badan | **Mulai dari detail:** tangan W1 menunjuk ke kanan, W2 menoleh; lalu mundur memperlihatkan kerumunan | W1 x 1300 | **mundur x 1300 -> 1250, z2,8 -> 1,2 (≥11 dtk) lalu cut** | fade dari 1 | ramai pasar | W1: alis menukik tajam, mulut terbuka lebar, telunjuk kaku |
| 2.2 | 10-12 | setengah badan | Dirman menurunkan karung, tangan terbuka, mundur; tangan W1 menunjuk dari tepi bingkai (baris 11) | Dirman x 1500 | diam, x 1500, z2,6 | cut | karung | Dirman: alis menukik, mata melebar, rahang maju, dada membusung |
| 2.3 | 13-14 | jauh | W1 dan W2 berbisik di depan; **di belakang lapak Karti ramai pembeli (13)**; lalu lapak 13 berantai (14) | W1/W2 x 1250; lapak Karti x 1650; lapak 13 x 1900 | **geser x 1000 -> 1586, z1,0 (586 px, ±6 dtk)** | cut | bisik warga | W1: alis naik di tengah, bibir mengerut; W2: kepala miring, dagu turun |
| 2.4 | 15-16 | badan penuh | Suryo menenangkan, telapak terangkat; Haji datang dari kiri, tasbih bergerak, berhenti di samping Suryo | Suryo x 1100; Haji x 560 -> 1000 | diam, x 900, z1,6 | cut | tasbih | Suryo: telapak terangkat, alis datar, rahang tegas; Haji: mulut tertutup, senyum tipis, mata setengah tertutup tenang |
| 2.5 | 17 | setengah badan | Yem di los jamu memandang kantor, tangan ke dagu | Yem x 1400 | diam, x 1400, z2,6 | cut | ambien | mata menyipit ke kiri, alis bertaut, mulut bergerak tanpa suara |
| 2.6 | 18 | badan penuh | Suryo menangkup tangan ke Haji; Haji mengangguk | Suryo x 1100; Haji x 1000 | diam, x 1050, z1,8 | cut | ambien turun | Suryo: bahu turun, mata terpejam sebentar, hembus napas; Haji: dagu naik-turun satu kali |

Jembatan 2 -> 3: ambien pasar turun; kelereng dari kolong masuk 1 detik sebelum 3.1.

### ADEGAN 3: L2 malam, Karti dan Si Kecil
Denah L2: dipan Hartono x 450-950, kolong x 600, meja + teplok x 1270, dipan Rani x 1600-2100, bukaan pintu x 2300.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 3.1 | (jeda 3) | benda | **Mulai dari bunyi:** gelap kolong dengan kilap kelereng; mundur memperlihatkan rumah | kolong x 600 | **mundur x 600 -> 1270, z3,0 -> 1,3 (±12 dtk)** | fade | kelereng bergulir pelan | - |
| 3.2 | 19 | badan penuh | Karti duduk di tepi dipan Hartono, menunggu napas Rani, lalu menunduk ke kolong | Karti x 900 | diam, x 820, z1,9 | cut | napas Rani | mata cekung menatap dipan kanan, dagu turun pelan, rahang kaku |
| 3.3 | 20-21 | setengah badan | Karti membungkuk ke kolong; tumpukan uang dan bayangan kecil | x 640 | **turun mengikuti pandangan: x 640, z2,4 -> 2,9 (y turun)** | cut | uang ditepuk | mata melebar, tangan menutup mulut |
| 3.4 | 22 | benda | **Si Kecil (siluet)** menghitung dengan jari di dinding kolong | x 600 | diam, x 600, z3,5 | cut | hitungan tipis, tap basah | - |
| 3.5 | 23 | badan penuh | Karti menutup uang dengan kain, menoleh ke Hartono yang menatapnya | Karti x 800; Hartono x 700 | diam, x 780, z1,8 | cut | kain ditarik | mata basah, bibir gemetar, kepala berputar ke dipan |
| 3.6 | 24-25 | jauh | Karti berdiri di tengah menggenggam uang berkain, memandang pintu; bayangan di kolong tetap | Karti x 1270 | **mundur x 1270, z1,6 -> 1,1 (≥4 dtk)** | cut | angin, kelereng | narator, lalu bahu turun |

Jembatan 3 -> 3B: kelereng berhenti di akhir 3.6; jangkrik pagi naik.

### ADEGAN 3B: L2 pagi-gelap (subuh), Karti dan Hartono

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 3B.1 | 26 | jauh | **Pembuka diam (parallax):** pita langit pucat di bukaan pintu; teplok hampir habis di meja; Hartono berbaring, tangan kiri menggantung; lapisan depan bergeser tipis | meja x 1270; Hartono x 700 | **diam x 1000, z1,6; hanya lapisan depan bergeser** | fade | jangkrik pagi | narator |
| 3B.2 | 27-28 | setengah badan | Karti menyeka wajah Hartono dengan kain basah | x 900 | diam, x 900, z2,6 | cut | kain diperas | bibir gemetar, mata basah, alis naik di tengah |
| 3B.3 | 29 | setengah badan | Kepala Hartono turun ke kolong lalu naik ke Karti; Karti berpaling ke kanan | x 800 | maju x 800, z2,6 -> 3,0 (≥3 dtk) | cut | napas berat | Hartono: mata terbuka lebar menatap lurus; Karti: kepala berpaling, rahang kaku |

Jembatan 3B -> 4: **kabut tanah naik menutup bingkai** (benda depan); ambien pasar pagi naik di akhir 3B.3.

### ADEGAN 4: L1 pagi, amplop dan petunjuk
**Bingkai bertingkat:** Karti besar di barisan depan x 1250 (kaki y 1020), Dirman x 1400, Suryo dan Yem kecil di belakang di kantor x 900.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 4.1 | 30-32 | badan penuh (depan) | Karti menyelipkan amplop upah ke Dirman di sudut lorong; **di belakang Suryo dan Yem mengobrol di kantor** | Karti x 1250 (depan, y 1020); Dirman x 1400; Suryo-Yem x 900 | diam, x 1050, z1,5 (jendela 410-1690) | **kabut** dari 3B | amplop, ambien pasar | Karti: mata melirik ke kantor, kepala merunduk, mulut bergerak cepat; Dirman: alis naik, kening berkerut, mata ke amplop |
| 4.2 | 33 | badan penuh | Suryo menunjuk buku kas di meja kantor; Yem mendekat; tiga jari terangkat | Suryo x 920 | **geser dari Karti ke kantor x 1150 -> 920, z1,9 (230 px, ±3 dtk)** | cut | halaman | Suryo: telunjuk ke buku, alis datar, mata ke Yem, tiga jari |
| 4.3 | 34-35 | badan penuh | Yem menepuk lantai dan dahi; Suryo mengibas menolak | x 940 | diam, x 940, z1,9 | cut | ambien | Yem: mata terbuka lebar, dagu terangkat, tangan menepuk dahi; Suryo: bahu turun, tangan mengibas, mata menutup sebentar |
| 4.4 | 36 | benda | Yem membuka kantong biji sawi, menunjukkan sejumput di telapak, jari menggambar lingkaran | tangan x 960 | diam, x 960, z3,6 | cut | biji bergemerisik | - |
| 4.5 | 37 | jauh | **Karti memanggul bakul dari kiri ke kanan di barisan depan, kepala menoleh ke kantor yang kecil di belakang, langkah melambat** | Karti x 700 -> 1500 | diam, x 1100, z1,2 (Karti keluar-masuk bingkai) | cut | langkah | mata menyipit ke kantor, bibir terkatup rapat |

Jembatan 4 -> 5: ambien pasar turun; timbangan mulai di akhir 4.5.

### ADEGAN 5: L3 sore, Karti dan Haji
Denah L3: pintu samping x 150, etalase x 380, rak belakang x 1200, meja Haji x 1500, tirai x 2000, pintu depan x 2350.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 5.1 | - | jauh | Toko sore; **pintu samping, etalase, tirai terlihat jelas**; Haji menulis di buku hitam; Karti muncul di pintu depan; bakul melintas | Haji x 1500; Karti x 2350 | **geser x 900 -> 1673, z1,1 (773 px, ±8 dtk)** | fade | timbangan, ambien sore | - |
| 5.2 | - | benda | Karti menaruh amplop cicilan di meja, di samping buku hitam | meja x 1500 | diam, x 1500, z3,2 | cut | amplop di kayu | - |
| 5.3 | 38 | setengah badan | Haji menutup buku hitam, tasbih di tangan | Haji x 1450 | diam, x 1450, z2,8 | cut | buku menutup, tasbih | mulut tersenyum lebar, mata melengkung, kepala miring ramah |
| 5.4 | 39 | setengah badan | Karti menunduk, tangan menyatu | Karti x 1850 | diam, x 1850, z2,6 | cut | tasbih, napas | alis naik cemas di tengah, mata turun ke lantai, jari saling meremas |
| 5.5 | 40-41 | badan penuh | Haji tertawa kecil; Karti mundur setengah langkah | Haji x 1450; Karti x 1900 | diam, x 1700, z1,8 | cut | tasbih | Haji: mulut tertutup tersenyum, mata menyipit, kepala miring; Karti: mata ragu ke tasbih, tubuh condong mundur |
| 5.6 | 42 | benda | Tangan Haji di atas buku hitam tertutup, jari mengetuk sekali | x 1500 | maju x 1500, z3,0 -> 3,6 (≥4 dtk) | cut | ketukan jari | - |

Jembatan 5 -> 6: tasbih menjauh; kelereng di lantai kayu mulai di akhir 5.6.

### ADEGAN 6: L2 malam, susu dan jejak

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 6.1 | 43 | benda | Mangkuk susu dan sebutir kelereng di lantai dekat kolong | x 640 | diam, x 640, z3,4 | fade | kelereng diletakkan | narator |
| 6.2 | 44 | setengah badan | Karti berjongkok, tangan menelungkup di lantai ke arah kolong; bayangan mendekat mangkuk | x 700 | diam, x 700, z2,6 | cut | tap basah | alis naik bertaut, mata basah menatap kolong, bibir bergetar, dagu turun |
| 6.3 | 45 | badan penuh | Rani duduk di dipan kanan menunjuk lantai; jejak basah tampak | Rani x 1800; jejak x 1300-1700 | **geser dari Karti ke Rani: x 800 -> 1800 (1000 px, ±7 dtk), z1,8** | cut | selimut ditarik | mata bulat membesar, alis naik tinggi, telunjuk lurus ke lantai, mulut membuka |
| 6.4 | 46-47 | badan penuh | Karti berdiri menutupi jejak dengan kaki; Rani melihat | Karti x 1500 | diam, x 1600, z1,6 | cut | kaki menggeser lantai | Karti: mata melirik ke jejak, kaki menggeser, mulut tersenyum kaku; Rani: kepala miring, alis bertaut |
| 6.5 | 48-49 | setengah badan | Karti mengelus kepala Rani; Rani menoleh ke dipan Hartono | x 1800 | diam, x 1800, z2,8 | cut | napas Hartono, napas | Karti: mata terpejam sebentar, senyum tipis lelah; Rani: alis naik, mata melirik ke kiri, bibir terkatup |

Jembatan 6 -> 7: napas Hartono dan jangkrik; ambien pasar pagi naik di akhir 6.5.

### ADEGAN 7: L1 pagi, uang Yem hilang

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 7.1 | 50 | setengah badan | Yem membuka kaleng di los jamu; **kaleng terbalik kosong**, tangan terangkat | Yem x 1400 | diam, x 1400, z2,8 | fade | ambien pasar | mulut terbuka lebar, mata melebar, kedua tangan terangkat |
| 7.2 | 51 | jauh | W1 dan warga menoleh serempak ke Dirman yang berdiri sendiri di depan kantor | Dirman x 1000; warga x 1300-1650 | **geser x 1586 -> 1100, z1,0 (486 px, ±5 dtk)** | cut | langkah warga | W1: mulut terbuka lebar, alis menukik, telunjuk ke Dirman |
| 7.3 | 52-53 | badan penuh | Suryo mengangkat tangan; Dirman melangkah dari kiri ke depan Suryo | Suryo x 1250; Dirman x 1050 -> 1350 | diam, x 1250, z1,8 | cut | ambien turun | Suryo: telapak terangkat, alis datar; Dirman: rahang mengeras, mata menyipit marah, dada membusung |

Jembatan 7 -> 8: ambien pasar turun; kentongan jauh satu ketuk di akhir 7.3.

### ADEGAN 8: L1 malam, ronda

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 8.1 | 54 | jauh | Lorong kosong, dua tokoh kecil berobor berjalan ke dalam; tiang depan gelap lewat | Suryo x 1250; Dirman x 1300 (kedalaman) | **maju ke dalam lorong: x 1330, z1,0 -> 1,5 (≥4 dtk)** | fade | kentongan pelan | narator |
| 8.2 | 55 | setengah badan | Dirman menoleh ke dinding kanan; bayangan Si Kecil melintas lalu hilang | Dirman x 1350 | diam, x 1350, z2,6 | cut | tap basah | mata melebar, bibir bergetar, bahu naik |
| 8.3 | 56 | setengah badan | Suryo menyorotkan obor ke dinding kosong | Suryo x 1250 | diam, x 1250, z2,6 | cut | obor | mata menyipit mengikuti sinar, alis turun |
| 8.4 | 57-58 | badan penuh | Suryo menyorot saku Dirman; amplop menyembul; Dirman mengangkat tangan, mundur | Suryo x 1250; Dirman x 1350 | **maju x 1300, z1,8 -> 2,2 (≥3 dtk)** | cut | amplop | Suryo: alis turun, mata dingin lurus; Dirman: mata membelalak, mulut terbuka, kedua tangan terangkat |
| 8.5 | 59 | jauh | Suryo memukul kentongan tiga ketukan; warga berobor mengepung dari titik hilang lorong | Suryo x 1250; warga dari x 1330 | **mundur x 1330, z1,6 -> 1,0 (≥4 dtk)** | cut | kentongan, obor | W1: mulut terbuka lebar, tangan menunjuk |

Jembatan 8 -> 9: kentongan berhenti setelah ketukan ketiga; tali berderit di akhir 8.5.

### ADEGAN 9: L1 pagi, Dirman diikat
Denah: tiang kantor x 520 (Dirman diikat, tangan di belakang), warga melingkar x 600-1000, Karti di tepi kanan x 1150, Haji masuk dari kiri.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 9.1 | - | jauh | **Diam dengan parallax:** Dirman terikat di tiang kantor, warga melingkar; Karti di tepi kanan menunduk; lapisan depan (karung) gelap bergeser tipis | tiang x 520; Karti x 1150 | **diam, x 800, z1,2; hanya lapisan depan bergeser** | fade | tali berderit | - |
| 9.2 | 60 | benda | **Sisipan dekat:** tangan Suryo membuka amplop; lembar uang bertanda tangan terbaca | PNG sisipan | diam, z3,8 | cut | kertas | - |
| 9.3 | 61 | setengah badan | Dirman di tiang, tubuh condong ke Karti | x 520 | maju x 520, z2,6 -> 3,0 (≥3 dtk) | cut | tali tegang | alis naik bertaut, mata putus asa, mulut terbuka lebar |
| 9.4 | 62 | setengah badan | Karti menelan, tangan ke leher, menggeleng kecil | x 1150 | maju x 1150, z2,6 -> 3,0 (≥3 dtk) | cut | napas tertahan | mata menghindar ke tanah, bibir gemetar, leher bergerak menelan |
| 9.5 | 63 | jauh | W1, W2 dan warga serentak menunjuk Dirman | x 800 | diam, x 800, z1,2 | cut | ambien | W1: mulut terbuka lebar, alis menukik |
| 9.6 | 64-65 | badan penuh | Haji masuk dari kiri, tangan terangkat; Karti di belakang menunduk dalam | Haji x 700; Karti x 1150 | diam, x 900, z1,6 | cut | tasbih | Haji: dagu terangkat, telapak ke warga, mata menyapu kerumunan; Karti: dagu menempel dada, mata tertutup |

Jembatan 9 -> 9B: ambien pasar turun; angin gudang naik di akhir 9.6.

### ADEGAN 9B: L1 sore redup, gudang (kiri)
Denah: gudang di x 270 (kedalaman tengah, kaki y 900); pintu rapat **gembok TERKUNCI**, tertahan rantai pendek sehingga celah hanya sejengkal; Haji yang pegang kuncinya (baris 68). Dirman duduk terikat di interior gelap di balik celah.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 9B.1 | - | jauh | Pintu gudang rapat dengan **gembok terkunci**; Karti menyelinap dari lorong dengan bungkusan dan lentera kecil, mendekati pintu; pintu ditarik sejengkal, tertahan rantai | Karti x 900 -> 340 | **geser x 960 -> 540, z1,0 -> 1,8 (420 px, ±6 dtk)** | fade | angin gudang | - |
| 9B.2 | 66 | setengah badan | Dirman terikat di dalam, kepala terangkat di celah pintu | Dirman x 270 | diam, x 345, z2,8 | cut | tali | mata cekung terbuka lebar, alis naik bertaut, mulut terbuka |
| 9B.3 | 67 | benda | Nasi bungkus daun diletakkan di ambang lewat celah | x 290 | diam, x 300, z3,2 | cut | daun | - |
| 9B.4 | 68-69 | setengah badan | Dirman menunduk ke bungkusan, menoleh ke Karti | x 270 | diam, x 345, z2,8 | cut | ambien | alis turun, mata melirik bungkusan lalu ke Karti, mulut mengerut |
| 9B.5 | 70 | setengah badan | Karti memutar badan membelakangi, bahu bergetar | Karti x 370 | diam, x 400, z2,4 | cut | napas bergetar | (membelakangi) bahu naik-turun cepat, kepala tertunduk |
| 9B.6 | 71-72 | badan penuh | Dirman menatap punggung Karti; Karti berhenti di ambang tanpa menoleh | x 330 | **mundur x 440 -> 600, z2,2 -> 1,6 (≥4 dtk)** | cut | langkah berhenti | Dirman: kepala miring, mata basah, bibir terkatup rapat |

Jembatan 9B -> 10: langkah Karti berhenti; napas rendah di dinding mulai di akhir 9B.6.

### ADEGAN 10: L2 malam, Si Kecil menginginkan Rani

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 10.1 | 73 | jauh | **Diam lalu maju:** kamar gelap; bayangan Si Kecil di dinding mengembang ke dipan kanan; kolong kiri kosong | dinding x 1700 | **diam x 1400, z1,1 (4 dtk), lalu maju x 1400 -> 1750, z1,1 -> 1,5 (≥3 dtk)** | fade | napas rendah | narator |
| 10.2 | - | benda | Ujung selimut Rani terangkat sendiri | x 1750 | diam, x 1750, z3,4 | cut | selimut | - |
| 10.3 | - | benda | Kelereng bergulir ke kaki dipan Rani, berhenti | x 1650 | diam, x 1650, z3,4 | cut | kelereng | - |
| 10.4 | 74 | badan penuh | Karti melompat dari dipan Hartono, menyambar Rani, memeluk dan memutar badan menutupi | x 900 -> 1750 | **geser x 1000 -> 1700 (700 px, ±4,5 dtk), z1,6** | cut | dipan berderit, selimut ditarik | mata melebar, mulut terbuka tertahan, kedua lengan merengkuh |
| 10.5 | 75 | setengah badan | Hartono bahu terangkat dari bantal, tangan kiri gemetar terulur | x 700 | diam, x 700, z2,8 | cut | bunyi parau | mulut berusaha membuka, mata terbuka lebar mendesak ke arah kanan |
| 10.6 | 76 | badan penuh | Karti menggulirkan kelereng jauh-jauh ke bukaan pintu; bayangan menoleh | x 1750 -> 2150 | **geser x 1700 -> 1946, z1,6 (246 px, ±2,5 dtk; bukaan pintu x 2300 tetap di tepi kanan bingkai)** | cut | kelereng | mata melebar, napas cepat, lengan terayun melempar |
| 10.7 | 77 | benda | Bayangan berhenti dekat kelereng, kembali menghadap dipan kanan | x 2000 | **maju x 2000, z2,4 -> 3,0 (≥4 dtk)** | cut | napas rendah | narator |

Jembatan 10 -> 11: napas rendah turun; api tungku dan dupa naik di akhir 10.7.

### ADEGAN 11: L4 sore, Karti dan Mbah Joyo (Joyo rig berwarna)
Denah L4: tungku x 400, tanah sujud x 800, tikar Joyo x 1700.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 11.1 | 78 | jauh | Gubuk reyot, Karti bersujud, dupa; Joyo di tikar | Karti x 800; Joyo x 1700 | diam, x 1250, z1,1 (asap bergerak) | fade | api, dupa | narator |
| 11.2 | 79 | badan penuh | **Kilas balik (kabut masuk, sepia):** Karti berlutut Januari; Joyo menaruh kelereng di telapaknya; bayangan Si Kecil naik dari tanah | x 1250 | maju x 1250, z1,6 -> 1,9 (≥2 dtk) | kabut masuk | kelereng di telapak | Joyo: mata setengah terpejam, mulut bergerak pelan, tangan terulur; Karti: kepala menunduk, telapak terbuka |
| 11.3 | 80 | setengah badan | **Kabut keluar, sekarang:** Karti bersujud, dahi di tanah | x 800 | diam, x 800, z2,6 | kabut keluar | dupa | mata terpejam rapat, bibir bergetar, bahu naik-turun |
| 11.4 | 81-82 | setengah badan | Joyo duduk tegak, tangan di lutut; tungku menyala | x 1700 | diam, x 1700, z2,6 | cut | api | mata menyipit memandang jauh, mulut terbuka sedikit bicara, dagu terangkat |
| 11.5 | 83 | benda | (sisipan kilas balik) mangkuk susu dan kelereng di telapak Joyo | x 1700 | diam, x 1700, z3,6 | kabut masuk (sepia) | kelereng | - |
| 11.6 | 84-85 | badan penuh | Karti mengangkat wajah; Joyo menggeleng pelan | x 1250 | diam, x 1250, z1,8 | kabut keluar | angin | Karti: mata terbuka lebar ragu, alis bertaut; Joyo: kepala menggeleng pelan, mata dingin lurus |

Jembatan 11 -> 12: api tungku turun; ambien sore naik di akhir 11.6.

### ADEGAN 12: L1 balai pasar sore
Orang berkumpul di tanah depan balai (balai = latar jauh x 2100-2546): Haji x 2050, Suryo x 1900, W1 x 1950, Yem x 1900-2000, W2 x 2150.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 12.1 | - | jauh | Balai pasar sore, warga melingkar, Haji di tengah | x 1900-2150 | **geser dari kantor x 960 -> 1586, z1,0 (626 px, ±5 dtk)** | kabut dari 11 | ambien sore | - |
| 12.2 | 86 | badan penuh | Haji tangan terbuka, memutar tasbih | Haji x 2050 | diam, x 2000, z1,8 | cut | tasbih | mata teduh ke kerumunan, mulut terbuka pelan, telapak terbuka |
| 12.3 | 87 | setengah badan | Suryo gelisah dengan buku kas | Suryo x 1900 | diam, x 1900, z2,6 | cut | halaman | alis naik ragu, mata melirik ke Haji, jari meremas buku |
| 12.4 | 88 | badan penuh | Haji menepuk bahu W1; W1 mengangguk | Haji x 2050; W1 x 1950 | diam, x 2000, z1,8 | cut | tasbih | Haji: tangan di bahu, kepala miring, mulut membujuk; W1: dagu naik-turun |
| 12.5 | 89-90 | setengah badan | Yem berdiri dengan karung, bicara keras ke warga | Yem x 1900 | diam, x 1900, z2,6 | cut | karung | alis naik, mata melebar menyapu warga, mulut terbuka lebar, telunjuk terangkat |
| 12.5b | - | setengah badan | Reaksi: W2 menutup telinga | W2 x 2150 | diam, x 2100, z2,6 | cut | ambien | W2: alis menukik, mata terpejam, kedua tangan di telinga |
| 12.6 | 91 | setengah badan | Suryo menggenggam buku kas, tegak ke Haji | x 1900 | maju x 1900, z2,6 -> 3,0 (≥3 dtk) | cut | ambien turun | rahang tegas, mata lurus menantang, mulut tertutup rapat |

Jembatan 12 -> 13: ambien sore turun; tik biji mulai di akhir 12.6.

### ADEGAN 13: L1 malam + L2 malam (inset), jebakan biji sawi
**Bingkai bertingkat:** Suryo dan Yem gelap besar di depan (lapak Karti sepi x 1650); Si Kecil kecil terang di kantor belakang (x 760); jarak ±890 px.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 13.1 | - | jauh | Yem menabur biji sawi melingkar di lantai kantor, lalu bersembunyi bersama Suryo di lapak Karti | Yem x 760 -> 1650 | diam, x 1200, z1,3 (jendela 462-1938: kantor dan lapak tampak) | fade | biji dituang (tik) | - |
| 13.2 | 92 | setengah badan | Yem menempelkan telunjuk di bibir, menoleh ke kantor | Yem x 1620 | diam, x 1620, z2,6 | cut | napas | mata menyipit tegang ke kiri, telunjuk di bibir |
| 13.3 | 93 | jauh | **Suryo dan Yem sebagai bayangan gelap besar di kanan depan; Si Kecil (siluet kecil, dua titik putih) naik ke lantai kantor di belakang kiri dan mengambil biji satu-satu** | Si Kecil x 760; Suryo-Yem x 1620 | diam, x 1200, z1,3 | cut | tik biji, hitungan tipis | - |
| 13.4 | 94 | setengah badan | Suryo menarik napas, mencengkeram tepi lapak | x 1620 | maju x 1620, z2,6 -> 3,0 (≥3 dtk) | cut | napas | mata melebar, rahang turun, tangan kaku di tepi lapak |
| 13.5 | 95 | setengah badan | Yem memegang lengan Suryo, menggeleng pelan | x 1700 | diam, x 1700, z2,6 | cut | tik biji | mata tenang menatap ke kiri, kepala menggeleng pelan, tangan di lengan |
| 13.6 | 96-97 | badan penuh (inset L2) | Kabut ke rumah Karti: Karti di tepi dipan mengocok kelereng, menoleh ke bukaan pintu | Karti x 1500 | **diam lalu maju x 1500, z1,4 -> 2,4 (≥7 dtk)** | kabut | kelereng dikocok | mata gelisah ke pintu, bibir bergerak memanggil, tangan mengocok |
| 13.7 | - | benda | Kelereng berhenti di telapak Karti | x 1500 | diam, x 1500, z3,6 | cut | satu bunyi berhenti | - |

Jembatan 13 -> 13B: kelereng berhenti; angin subuh naik, kokok ayam jauh masuk.

### ADEGAN 13B: L2b gang belakang pasar, pagi-gelap

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 13B.1 | 98 | jauh | Gang berkabut, **pita langit pucat**, jejak basah menyala tipis; dua tokoh mengikuti | Suryo-Yem x 900 -> 1500 | **geser mengikuti jejak: x 800 -> 1746, z1,2 (946 px, ±9 dtk)** | fade | angin subuh, ayam jauh, tap basah | narator |
| 13B.2 | 98 | benda | Jejak berhenti di undak x 2150 | x 2100 | diam, x 2100, z3,2 | cut | tap basah berhenti | narator |
| 13B.3 | 99 | setengah badan | Yem berhenti, memegang lengan Suryo | x 1500 | diam, x 1500, z2,6 | cut | angin | alis naik cemas, mulut terbuka pelan, mata ke pintu |
| 13B.4 | 100 | badan penuh | **Pintu tertutup -> terbuka dari dalam**; Karti di ambang, tangan di kusen | x 2150 | maju x 1900, z1,6 -> 1,9 (≥2 dtk) | cut | pintu berderit | mata terbuka lebar sekejap, lalu mulut tersenyum dipaksakan, alis naik |
| 13B.5 | 101 | setengah badan | Suryo menunduk dan mengangkat satu tangan menyapa, mundur setengah langkah | x 1600 | diam, x 1600, z2,6 | cut | angin | mata menahan curiga, senyum kecil kaku, bahu mundur |
| 13B.6 | - | jauh | Tiga tokoh berhadapan di depan pintu; jejak mengering | x 1900 | **mundur x 1746, z1,8 -> 1,2 (≥4 dtk)** | cut | hening | - |

Jembatan 13B -> 14: angin turun; timbangan dan tasbih naik di akhir 13B.6.

### ADEGAN 14: L3 sore, Suryo menguping
Haji keluar-masuk lewat tirai (x 2000); Suryo keluar lewat pintu depan (x 2350), lalu masuk lewat pintu samping (x 150) setelah memutar di luar; Haji menghadap kanan saat Suryo jongkok di balik etalase (x 380).

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 14.1 | - | jauh | Suryo di depan meja Haji; Haji masuk lewat tirai | Suryo x 1450; Haji x 2000 | **diam parallax x 1500, z1,2 (jendela 700-2300: meja dan tirai tampak)** | fade | tasbih menjauh | - |
| 14.2 | 102 | benda | **Sisipan dekat:** tangan Suryo membuka buku hitam, jari menelusuri satu baris "K. dua lembar bertanda" (tulisan terbaca) | PNG sisipan | maju z3,0 -> 3,8 (≥6 dtk) | cut | halaman | - |
| 14.3 | - | setengah badan | Suryo menyelipkan buku ke balik baju (**meja: buku hilang**), menggeser lembaran, menoleh ke tirai | x 1480 | diam, x 1480, z2,6 | cut | kain, kertas | mata melirik ke tirai, alis naik, napas ditahan |
| 14.4 | 103-104 | badan penuh | Haji keluar membawa gelas; Suryo menerima, pamit, ke pintu depan; Haji mengantar, menutup pintu | Haji x 2000 -> 2350; Suryo x 1450 -> 2350 | diam, x 1900, z1,6 (jendela 1300-2500) | cut | gelas, pintu | Suryo: mata menghindar, kepala mengangguk cepat; Haji: senyum lebar, mata ramah |
| 14.5 | - | jauh | Haji membelakangi di rak (x 1200); **pintu samping terbuka sedikit (x 150)**; Suryo menyelinap, jongkok di balik etalase (hanya ujung kepala terlihat) | Haji x 1200; Suryo x 150 -> 380 | **cut ke x 873, z1,1 (jendela 0-1746), diam** | cut | pintu samping pelan | - |
| 14.6 | 105 | badan penuh | Karti masuk dari pintu depan, tangan memohon; Haji melangkah ke kanan, berbalik menghadap Karti, membelakangi etalase | Karti x 2300 -> 1950; Haji x 1700 | diam, x 1850, z1,6 | cut | pintu depan | Karti: telapak menyatu di depan dada, alis naik, mata berkaca tegas |
| 14.7 | 106 | setengah badan | Haji tangan di punggung, tasbih berhenti | Haji x 1700 | diam, x 1700, z2,8 | cut | tasbih berhenti | mata datar tak berkedip, bibir tipis rata |
| 14.8 | 107 | setengah badan | Karti menutup mulut, mundur | Karti x 1950 | diam, x 1950, z2,6 | cut | napas | mata melebar tak percaya, kedua tangan di mulut |
| 14.9 | 108 | setengah badan | Haji mencondongkan badan ke Karti | Haji x 1750 | diam, x 1750, z2,8 | cut | tasbih | mata dingin tanpa kedip, dagu turun, bibir nyaris tak bergerak |
| 14.10 | 109 | benda | **Reveal:** ujung kepala Suryo di balik etalase, napas tertahan | etalase x 380 | **cut ke x 450, z3,0, diam** | cut | hening | narator |

Jembatan 14 -> 15: napas tertahan; obor berderak naik di akhir 14.10.

### ADEGAN 15: L1 malam-gelap, Jumat Kliwon
**Denah (kedalaman tengah, jarak kecil dijaga):** lapak 13 + Haji x 1900; Dirman x 1850 (terikat ke depan, dituntun); lingkaran kelereng x 1650; Si Kecil muncul x 1650; Karti x 1580; Rani x 1500; W1 x 1350, W2 x 1400; Suryo x 1250; Yem x 2000.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 15.1 | - | jauh | Obor di pasar gelap; warga menggiring Dirman (tangan terikat ke depan) menyusuri lapak ke lapak 13 (berantai); Haji di depan | rombongan x 900 -> 1750 | **geser mengikuti rombongan x 1000 -> 1746, z1,2 (746 px, ±7 dtk)** | fade | obor, langkah | - |
| 15.2 | 110 | badan penuh | Haji di depan lapak 13, menunjuk ke dalam | Haji x 1900 | diam, x 1850, z1,8 | cut | obor | dagu terangkat, mata memerintah, telunjuk lurus ke lapak |
| 15.3 | 111-112 | setengah badan | Haji dekat Dirman, kepala ke telinganya; Dirman hampir mengangguk | Haji x 1900; Dirman x 1850 | diam, x 1880, z2,8 | cut | tasbih | Haji: bibir dekat telinga, mata menyipit; Dirman: mata turun, kepala miring ke bawah setengah angguk |
| 15.4a | 113 | badan penuh | Karti maju dari belakang kerumunan ke depan Haji, Rani memegang ujung kain Karti | Karti x 1350 -> 1580; Rani x 1500 | diam, x 1500, z1,6 (Karti masuk dari kiri) | cut | langkah | mata terbuka lebar, dagu terangkat, telapak menunjuk ke Dirman lalu ke dada |
| 15.4b | 113 | setengah badan | Karti mengaku, tangan di dada | Karti x 1580 | diam, x 1580, z2,6 | cut | napas | mata basah menatap Haji, bibir gemetar bicara, kepala terangkat |
| 15.5 | 114 | jauh | W1, W2 dan warga serentak menoleh ke Karti; Suryo maju dari kiri | warga x 1350-1450; Suryo x 1250 | diam, x 1400, z1,2 | cut | ambien | W1: mulut terbuka menganga, alis naik tinggi |
| 15.5a | 115 | setengah badan | Suryo menghadap warga, tangan ke Yem lalu Dirman, menunduk | Suryo x 1250 | diam, x 1250, z2,6 | cut | ambien | alis naik di tengah, mata berat menyapu warga, kepala menunduk di akhir |
| 15.6 | 116 | setengah badan | Dirman mengangkat kepala menatap Karti | Dirman x 1850 | maju x 1850, z2,6 -> 3,0 (≥3 dtk) | cut | tali | mata patah berkaca, bibir bergetar, kepala terangkat pelan |
| 15.7 | 117-118 | setengah badan | Suryo mengangkat buku hitam, bicara pada warga | Suryo x 1300 | diam, x 1300, z2,6 | cut | halaman | alis menukik, mata lurus ke warga, buku terangkat di tangan, rahang tegas |
| 15.7b | - | setengah badan | Haji tersentak, mundur setengah langkah | Haji x 1900 | diam, x 1900, z2,6 | cut | tasbih terhenti | mata melebar, mulut terbuka sedikit, dagu mundur |
| 15.8 | 119 | badan penuh | **Haji melangkah ke Suryo dan merebut buku;** Suryo menarik, tidak sempat | Haji x 1850 -> 1500; Suryo x 1300 | diam, x 1650, z1,8 | cut | tasbih, halaman | Haji: mata melotot, mulut terbuka tinggi (berteriak), tangan mencengkeram buku; Suryo: tangan kosong menggapai |
| 15.9 | 120 | benda | Karti menggulirkan kelereng hijau ke tengah lingkaran | tangan x 1580 -> 1650 | **ikuti kelereng, turun ke tanah x 1620, z2,6 -> 3,2 (≥4 dtk)** | cut | kelereng | - |
| 15.10 | 121 | setengah badan | Yem menutup mulut, mundur | Yem x 2000 | diam, x 2000, z2,6 | cut | angin tipis | mata melebar menatap tanah, kedua tangan menutup mulut |

Jembatan 15 -> 16: bunyi kelereng bergulir menyambung (match cut); dengung masuk di 16.1.

### ADEGAN 16: L1 malam-gelap, puncak
Si Kecil naik dari tanah di sekitar kelereng (x 1650); satu-satunya siluet tampil penuh. Denah: Rani x 1500, Karti x 1580, Si Kecil x 1650 (Karti **di antara** Rani dan Si Kecil).

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 16.1 | - | benda | Obor berkedip; kelereng berhenti; bayangan naik dari tanah | tengah lingkaran x 1650 | diam, x 1650, z3,2 | match cut | dengung rendah | - |
| 16.2 | - | badan penuh | **Si Kecil (siluet) tampak pertama kali:** botak, dua titik putih besar sebagai mata, tanpa mulut | x 1650 | **maju sangat pelan x 1650, z1,8 -> 2,4 (≤0,1 z/s, ≥6 dtk)** | cut | dengung panjang | - |
| 16.3 | 122 | setengah badan | Si Kecil menoleh ke Rani dan mengulurkan tangan; Rani mundur | Si Kecil x 1650; Rani x 1500 | diam, x 1580, z2,4 (jendela 1180-1980) | cut | tap basah | Rani: mata melebar, mulut terbuka berteriak, tubuh condong mundur |
| 16.4 | 123 | badan penuh | Karti merentangkan lengan menutupi Rani, **berdiri di antara Rani dan Si Kecil**; Si Kecil menoleh ke Karti | Karti x 1580 | maju x 1580, z1,8 -> 2,0 (≥2 dtk) | cut | kelereng | mata menatap Si Kecil, alis naik bertaut, kedua lengan terentang, dagu terangkat |
| 16.5 | - | badan penuh | Si Kecil naik ke bahu Karti dan duduk (bayangan menempel) | x 1600 | diam, x 1600, z1,8 | cut | hening | kepala Karti tegak, mata kosong ke depan |
| 16.6 | 124-125 | jauh | Warga membuka ikatan Dirman, menyeret Haji; Karti berdiri tak bergerak | x 1650 | **mundur x 1650, z1,8 -> 1,1 (≥5 dtk)** | cut | langkah, obor | narator |
| 16.7 | 126 | badan penuh | Haji diseret, tangan terangkat memohon; **buku hitam terlepas dari tangannya, jatuh terbuka di tanah** | Haji x 1700 -> 1400 | geser x 1700 -> 1400, z2,0 (300 px, ±3 dtk) | cut | langkah | mata melebar panik, mulut terbuka lebar, lengan terulur memohon |
| 16.8 | 127-128 | jauh | Rombongan membawa Haji menjauh ke dalam lorong; tangan Suryo memungut buku hitam di depan | x 1400 -> 1330 (mengecil ke kedalaman); buku x 1500 | **diam x 1300, z1,0; rombongan mengecil ke titik hilang** | cut | langkah menjauh | W1: mulut terbuka lebar marah |

Jembatan 16 -> 17: dengung turun; ambien pasar pagi naik di akhir 16.8.

### ADEGAN 17: montase, beberapa bulan kemudian (pengecualian: cut)
Waktu per shot: 17.1 L1 pagi; 17.2, 17.3, 17.4, 17.5, 17.5a, 17.6, 17.8 L2 malam; **17.4a L2b pagi-gelap (hari lain)**; **17.7 L2 malam + hujan**. L2: dipan kanan (kolong gelap x 1850) Karti; dipan kiri Hartono x 700; Rani di tepi.

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 17.1 | 129 | jauh | L1 pagi: lapak 13 simpul kain dan rantai tebal; warga menutup lapak saat Karti lewat; **Karti bahu bungkuk, tongkat, bayangan Si Kecil menempel di bahunya** | lapak 13 x 1900; Karti x 1300 -> 1700 | diam, x 1700, z1,3 (Karti masuk dari kiri) | fade | ambien pelan | narator |
| 17.2 | 130 | setengah badan | L2 malam: Karti di dipan, kurus, batuk; Si Kecil (siluet) duduk di dadanya menghitung napas | x 1800 | diam, x 1800, z2,6 | cut | tap basah, batuk, hitungan | narator |
| 17.3 | 131 | badan penuh | Karti berbaring, tangan terulur ke Rani | x 1850 | maju x 1850, z1,8 -> 2,1 (≥2 dtk) | cut | napas lemah | mata sayu menatap Rani, bibir bergerak pelan, tangan terulur gemetar |
| 17.4a | - | jauh | L2b pagi-gelap: Dirman lewat di gang depan pintu rumah, kepala lurus, tidak masuk | x 600 -> 2000 | diam, x 1500, z1,2 (Dirman melewati bingkai) | cut | langkah | - |
| 17.4 | 132-133 | badan penuh | Yem menyuapi Karti; Karti menggeleng | Yem x 1750; Karti x 1850 | diam, x 1800, z1,8 | cut | sendok | Yem: kepala miring, mata lembut, tangan menyodorkan sendok; Karti: kepala menggeleng pelan, mata terpejam |
| 17.5 | - | jauh | Hartono di dipan seberang menatap Karti, tangan kiri bergetar | Hartono x 700 | cut ke x 800, z1,4, diam | cut | hening | mata terbuka lebar basah, dahi berkerut, tangan kiri bergetar |
| 17.5a | (jeda 4) | benda | Kelereng bergulir pelan di kolong dipan kiri | kolong x 640 | diam, x 640, z3,0 | cut | kelereng | - |
| 17.6 | 134-135 | badan penuh | Karti batuk, menghalangi Rani menjangkau kelereng di meja; Rani mundur | Karti x 1800; Rani x 1650; meja x 1270 | diam, x 1550, z1,5 (jendela 910-2190) | cut | batuk | Karti: lengan terulur menghalangi, mata cekung tajam, bahu terguncang batuk; Rani: mata berkaca, alis bertaut, bibir tertekan |
| 17.7 | 136 | jauh | L2 malam + hujan di bukaan pintu; Karti terbaring, mata terbuka menatap kolong dipan; bayangan di dada hilang | Karti x 1850; kolong x 1850 | **maju pelan x 1650 -> 1850, z1,1 -> 1,6 (≥4 dtk)** | cut | hujan | narator |
| 17.8 | 137 | setengah badan | Rani menyuapi Hartono; kelereng di meja tak disentuh | Rani x 800 | diam, x 800, z2,6 | cut | hujan, sendok | mata lelah menatap Hartono, tak menoleh ke meja, bibir terkatup |

Jembatan 17 -> 18: hujan turun; ambien pasar pagi naik di akhir 17.8.

### ADEGAN 18: L1 pagi, ekor

| Shot | Baris | Ukuran | Isi visual | Posisi | Kamera | Transisi | Suara | Wajah |
|---|---|---|---|---|---|---|---|---|
| 18.1 | 138 | jauh | Pasar pagi ramai; brankas baru (terbuka) di kantor; Suryo membuka brankas, lembar uang di tangannya | Suryo x 800 | **diam z1,0 lalu maju x 960 -> 800, z1,0 -> 1,6 (≥5 dtk)** | fade | ambien pagi | narator |
| 18.2 | - | benda | Tangan Suryo menghitung lembar uang | x 800 | diam, x 800, z3,6 | cut | uang ditepuk | - |
| 18.3 | 139 | setengah badan | **Yem sudah berdiri di dekat kantor (cut dari los jamu), tangan terulur** | Yem x 1000 | cut ke x 1000, z2,4 | cut | langkah, ambien turun | alis bertaut cemas, mata ke uang, mulut terbuka pelan, tangan terulur |
| 18.4 | 140 | benda | Kelereng hijau (baru) bergulir dari bawah brankas baru (cermin 1.5) dan berhenti di ujung sepatu Suryo; jari Suryo berhenti | x 790 | diam, x 790, z3,6 | cut | satu bunyi, hening | - |
| 18.5 | 141 | jauh | Kantor dan pasar, ambien hilang; cahaya turun; baris terakhir narator | x 960 | **mundur lambat x 960, z1,6 -> 1,0 (≥5 dtk)** | fade ke hitam | hening | narator |

## E. Daftar untuk Visual

**Rig berwarna (wajah dan mulut tampak):** Karti, Rani, Pak Suryo, Haji Sulaiman, Dirman (**4 varian di bagian B**), Mbok Yem (±10 gestur di 8 adegan), Hartono (ringan: berbaring, kepala turun-naik, bahu terangkat, tangan terulur/gemetar), **Mbah Joyo (duduk, mulut tampak, bicara baris 79-85)**, **W1 dan W2 (warga rig sederhana bermulut)**, kerumunan (lapisan berwarna tanpa mulut, varian tangan menunjuk dan menutup telinga; berobor = satu lapisan + 2-3 obor bergerak).
**Siluet:** hanya **Si Kecil** (kecil botak, **dua titik putih besar sebagai mata, tanpa mulut**; di bahu/dada Karti = bayangan menempel; **rig ringan** untuk menoleh dan mengulurkan tangan di 16.3).
**Pose penting:** Karti sujud, Karti merentangkan lengan (16.4), Karti bersandar tongkat dan bahu bungkuk (17.1), Suryo jongkok di balik etalase (14.5), Dirman diikat (kepala menunduk), Haji menggeser tasbih dan merebut buku (15.8), Hartono bahu terangkat, Karti terbaring dengan bayangan di dada.
**Latar:** bagian A (kosong, kantor terbuka, denah L1 berkoordinat). **Benda:** bagian B (tiap keadaan satu PNG, termasuk sisipan tulisan). **Skala dan batas kamera:** tabel di atas; Visual mengukur `hz`.
**Catatan produksi:** 11 suara tampil; tokoh baru tiap adegan paling banyak 2; 1 match cut; tidak ada "lampu padam"; durasi shot diisi setelah wav narasi.
