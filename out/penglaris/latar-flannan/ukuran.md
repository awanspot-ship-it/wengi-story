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
