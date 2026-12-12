# Ukuran posisi benda (Visual, 12 Des)
Metode: selisih master vs latar kosong (`alat/selisih_benda.py`), di 1584x672. Versi upscale (`upscale/*_4k.jpg`) = 5091x2160, faktor 3.214, rasio sama persis (tidak di-crop).

## L1 (selisih bersih, 0,7% piksel berubah: andal)
| Benda | x0-x1 | y0-y1 | ukuran | di 5091x2160 (x0,y0,x1,y1) |
|---|---|---|---|---|
| gudang_pintu (daun pintu + rantai kiri) | 91-251 | 243-433 | 160x190 | 292, 781, 807, 1392 |
| brankas | 460-516 | 295-385 | 56x90 | 1478, 948, 1658, 1237 |
| petromaks | 531-560 | 238-290 | 29x52 | 1707, 765, 1800, 932 |
| lapak13 (rantai/simpul) | 1208-1353 | 285-371 | 145x86 | 3883, 916, 4349, 1192 |

Catatan: kotak petromaks dan brankas bisa lebih lebar bila bayangan ikut; cek setelah potong hijau. `brankas` di master tampak tertutup, benda hijaunya (buka_kosong / buka_isi) dipasang di kotak yang sama.

## L3 (selisih berisik, 12% piksel berubah: Flow menggambar ulang cahaya dinding; kotak kasar)
| Benda | x0-x1 | y0-y1 | ukuran | di 5091x2160 (x0,y0,x1,y1) |
|---|---|---|---|---|
| pintu_samping (kiri) | 134-229 | 214-543 | 95x329 | 431, 688, 736, 1745 |
| etalase | 316-628 | 130-505 | 312x375 | 1016, 418, 2018, 1623 |
| tirai (pintu kanan-tengah) | 1124-1269 | 142-452 | 145x310 | 3613, 456, 4079, 1453 |
| pintu_depan (kanan) | 1392-1464 | 181-415 | 72x234 | 4474, 582, 4705, 1334 |

Dua potongan kecil lain (x1159-1272 y429-473, x1381-1409 y405-516) = bagian tirai/pintu, bukan benda terpisah. Ukur ulang dari benda hijau masing-masing bila perlu presisi.

## Belum
- `hz` (garis horizon) dan garis tanah tiap latar: belum diukur; butuh keputusan satu garis per lokasi (lihat `skala tokoh` di references/latar-panorama.md).
- L2, L2b, L4: tidak ada versi kosong, jadi benda dipasang manual dari benda hijau.

## Benda hijau sudah dipotong (12 Des)
`alat/potong_hijau.py` -> `public/wengi/penglaris/benda/*.png` (RGBA, terpangkas). 22 benda utama + kelereng (magenta) + `benda_kecil_1_*` (16 benda; 08a mangkuk susu, 08b keranjang dipisah manual) + `benda_kecil_2_01..09`. Urutan nomor = baris demi baris, kiri ke kanan; isi per nomor perlu dipetakan ke daftar `shot.md`.
Catatan: petromaks kaca masih bernuansa hijau (disengaja dibiarkan, tampak seperti kaca lampu minyak); etalase kaca samping tembus (wajar).

## hz dan garis tanah (dunia 2546x1080; dibaca dengan `grid_dunia.py`, 12 Des)
Rumus skill: tinggi tokoh = (kaki - hz) x 1,03. Titik hilang perspektif hanya terbaca jelas di L1 dan L2b; interior frontal (L2, L3, L4) tidak punya garis hilang tegas, jadi hz disarankan = kaki tokoh - 417, agar tokoh ±430 px sesuai tabel skala `shot.md`. Cek ulang bila skala tokoh terlihat janggal.

| Latar | hz | Titik hilang | Garis tanah tempat tokoh berdiri (kaki y) | Catatan posisi |
|---|---|---|---|---|
| L1 pasar | **490** | x≈1380, y≈495 (ujung lorong) | tanah depan 800-950; lantai los kantor ±735; lapak Karti ±690; lorong dalam 560-640 | tokoh kedalaman tengah di y≈900 tinggi ±420 |
| L2 rumah Karti | **450** (saran) | - | lantai depan 830-950; kaki dipan ±800 | pintu terbuka x 2300-2480 (tanpa daun); dipan kiri x 450-950, meja+teplok x 1270, dipan kanan x 1600-2100 |
| L2b gang | **445** | x≈1000, y≈445 | tanah 700-1000; undak x 2150-2200 y 850-900 | bukaan pintu kanan x 2060-2300, y 230-830 (lebih besar dari skala tokoh: perspektif dekat) |
| L3 toko Haji | **440** (saran) | - | lantai 800-950; kaki dinding belakang ±760; kaki meja ±830-870; kaki etalase ±780 | pintu samping x 150-370; etalase x 600-980; rak x 1050-1420; tirai x 1790-2030; pintu depan x 2250-2400 |
| L4 gubuk Joyo | **445** (saran) | - | lantai 780-920; tikar x 1500-2250 y 700-900; kaki tungku ±750 | tungku x 300-480; pintu kanan x 2210-2330 terbuka ke luar |
