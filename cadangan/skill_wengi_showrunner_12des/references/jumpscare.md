# Jumpscare

## Mengapa berhasil
Refleks kejut lebih kuat saat tegang; kontras (hening lalu serangan tajam) dan antisipasi menentukan. Web tidak memberi angka waktu yang andal; angka di bawah adalah resep kerja sendiri yang dipakai di Sinden dan Kang. Terlalu sering membuat penonton kebal, jadi variasikan jenis dan jarak.

## Jenis (pakai beragam, bukan hanya "hantu muncul")
| Jenis | Isi |
|---|---|
| False scare | sosok ternyata benda (sarung di jemuran), kecil, di awal |
| Suara termotivasi | pintu dibanting, benda jatuh; hening 2 dtk sebelum hantaman |
| Delayed scare | tokoh lega, 3 detik kemudian sosok muncul (cermin) |
| Perubahan cahaya | korek/lampu padam menampakkan wajah, lalu gelap |
| Lunge klimaks | wajah menerjang kamera, putih sekejap, gelap, dengung |
Lainnya: gerak janggal, slow reveal, false awakening, eskalasi (kejutan menaikkan ancaman).

## Tangga (film 7-9 menit)
5 kejadian, jarak 60-90 dtk, intensitas naik, hantaman terbesar di klimaks (±80% durasi), bukan di awal film atau awal bagian. Hitung waktunya dari jumlah kata naskah; bila dua kejadian terlalu dekat (< 60 dtk) tambahkan adegan penghubung.

## Resep hantaman (urutan)
hening digital 0,6-2 dtk (ambien dan hujan nol, VO bisu) → kedip gelap 3 frame → kilat putih ±0,1 dtk → wajah/hantaman + getar kamera → dengung telinga pelan (`horor/tali/telinga.wav`, volume ~0.06-0.12) → hening 2-3 dtk. Setelah klimaks tidak ada kejutan lagi.

## Kalimat pemicu
Kalimat aba-aba tepat sebelum hantaman ("Dan di belakangnya, di cermin lemari itu...") tetap ada di naskah dan direkam, tetapi dibisukan dari VO dan dihapus dari subtitle (`BISU_ASLI` di `waktu.ts`). Kalimat sesudah hantaman tetap terdengar.

## Hening sisipan
Untuk jeda panjang (mis. 4,8 dtk hanya hujan dan detak jam sebelum "Dan tiba-tiba..."), belah VO dengan dua `Audio` dan geser bagian kedua sebesar `GAP` (`fm()` di `waktu.ts`); jangan memotong berkas wav.
