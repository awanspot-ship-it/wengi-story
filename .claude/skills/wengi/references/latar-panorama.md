# Latar panorama Flow + tokoh siluet (mode hibrida)

**Status:** dipakai penuh di film Flannan (8 Des), belum tayang. Tetap uji SATU adegan dulu, nilai bersama user, baru generate sisanya. User yang membuat gambar di Flow.

## Pembagian
- **Latar:** gambar Flow. **Tokoh dan lapis depan:** kode.
- **Siluet:** hitam, profil samping, satu aksen warna, rahang kecil mengikuti suara (`peran/visual.md`). Penanda pembicara = rahang + gestur (kepala, tangan, condong badan). Hantu boleh punya satu aksen warna dingin sebagai pembeda.

## Latar per lokasi (dibuat SESUDAH `shot.md`, hanya yang diminta shot)
| Jenis | Pakai untuk | Catatan |
|---|---|---|
| Tampak utama (drone panorama) | pembuka, pindah lokasi, penanda waktu | tanpa tokoh, atau hanya titik kecil |
| Tampak depan (panorama setinggi mata) | semua adegan | satu gambar dipotong jadi 4-6 shot |
| Interior, close-up | bila shot memintanya | benda kecil boleh digambar kode |
| Sudut balik | momen POV tertentu saja | siluet tidak butuh shot bolak-balik |

## Acuan gaya (pilihan user)
**Acuan gaya baku (pilihan user, 9 Des 2026): `references/acuan-gaya-desa.jpg`** (panorama desa malam: lukisan digital kaya, bambu, sawah berundak, rumah joglo berlampu, rumah warga berjendela amber, pohon kamboja, kabut). Lampirkan INI di prompt master gaya. Jangan memakai hasil film lain (mis. mercusuar Flannan, `out/flannan/.../acuan-gaya`) sebagai acuan: user menilai gaya itu jelek untuk film berikutnya. Hasil latar yang sudah disetujui di film yang SAMA boleh ditambahkan sebagai acuan kedua untuk menjaga keseragaman. `references/acuan-gaya-siluet.jpg` adalah versi lama yang lebih polos; jangan dipakai bila `acuan-gaya-desa.jpg` ada. Ciri yang dicari: 2D datar dan bersih, bentuk siluet sederhana, gradasi indigo malam, pita kabut terang di cakrawala, tanah depan gelap, satu aksen amber, bidang lapang. Di setiap prompt tulis lampiran itu "style reference only" (jangan tiru komposisi dan bendanya).
Ditolak user (Flannan): lukisan minyak/gouache berkuas, detail realistis, pernak-pernik ("ga cocok sama karakter kita").

## Alur di Flow
1. Satu prompt **master gaya** (melampirkan acuan), nilai dulu.
2. Prompt turunan **melampirkan master**.

Pelajaran dari percobaan user (8 Des):
- `follow strictly / closely` membuat Flow menyalin bentuk kaku sketsa. Pakai **"rough placement guide"**.
- Lampiran cenderung disalin komposisinya. Sudut balik: tulis tegas "do NOT reproduce its composition, camera turned 180 degrees", dan sebut bahwa kiri dan kanan tertukar.
- Masih menyalin: generate tanpa lampiran dulu, baru samakan gayanya.

## Sketsa tata letak (sebelum generate)
`scripts/garis_bantu.py` (asli dari user) membuat dua gambar di folder tempat dijalankan:
- `garis-bantu-perspektif.png`: panduan produksi (horizon, bingkai zoom, skala tokoh).
- `sketsa-tata-letak-flow.png`: lampiran Flow tanpa teks ("rough placement guide").

Jalankan dari `out/<slug>/latar/`. Isinya masih **desa Jawa** (ZONA dan bentuk sketsa tertulis di dalam skrip): untuk film lain, salin ke folder film lalu ubah salinannya.

## Resep prompt yang terbukti (dari user; menghasilkan panorama desa acuan). Pakai struktur ini
1. Satu kalimat soal lampiran: sketsa = "rough layout sketch" (horizon, posisi, ukuran zona); acuan = "style reference only".
2. `Ultra-wide panoramic master background for a silhouette shadow-play horror film.` + tempat, tahun, waktu, sudut kamera.
3. Isi **dari kiri ke kanan per zona** (far left / left-center / center / right-center / far right), tiap zona satu benda utama yang jelas.
4. `Behind the scene:` langit, benda jauh, bulan.
5. `Style: painted matte background, soft gouache-like brush texture, shadow-play feel with clear readable silhouettes. Strict limited palette: <3-4 warna> and warm amber only from <sumber>. A soft band of fog along the horizon. Clear depth layers. Foreground edges and corners fade into pure black.`
6. `Calm, still, eerie, dreamlike, quiet enough to fall asleep to.`
7. `Wide 21:9 panorama, highly detailed, sharp, no people, no characters, no animals, no text, no watermark, keep open empty ground in front of every zone for characters.`

Kata "gouache-like" boleh; yang membuat Flannan ditolak dulu adalah tanpa acuan, tanpa pembagian zona, dan penuh detail kecil realistis.

## Kerangka prompt
Kerangka awal, BUKAN prompt yang sudah diuji. Ganti isi `<...>`, dan catat di sini versi yang terbukti bagus.

Master:
```
Wide flat 2D illustrated background, 16:9, style reference only from the attached image (do NOT copy its composition or objects). <place>, <time of day>, <weather>. <art style and palette>. Camera: <aerial drone view / eye level>. Clear horizon line. Open walkable ground in the lower third. No people, no animals, no text.
```
Turunan:
```
Same art style, palette and lighting as the attached master image. New view: <place>, eye-level camera. The attached sketch is only a rough placement guide. Must be clearly visible: <key objects>. No people, no text.
```
Sudut balik:
```
Same art style as the attached image, but do NOT reproduce its composition: the camera is turned 180 degrees. What was on the left is now on the right. We now see <what is behind>. No people, no text.
```

## Upscale (tugas tim desain/Rig, SEBELUM latar dipasang)
```
python -I .claude/skills/wengi/scripts/upscale.py <gambar atau folder> --keluar public/wengi/<slug>/latar
```
- Bawaan tinggi 2160 (21:9 ±5100x2160). User cukup mengirim hasil Flow apa adanya; tim yang memperbesar. Lebih baik lagi kalau unduhannya versi terbesar.
- Real-ESRGAN lokal (`D:/projek/realesrgan/app`), satu proses sekali jalan; tutup Studio dulu.
- Sesudahnya bandingkan potongan zoom 2x sebelum dan sesudah. Kabut atau tekstur kuas jadi licin/pecah: coba `--foto`.

## Teknis
- Upscale panorama ke 4K. **Zoom biasa sampai 2x, tampak dekat sampai ±3,5x** (latar agak lembut, diterima user); supaya tajam di 1080p pada zoom 2x, tinggi gambar perlu ±2160 (21:9 = 5040x2160; 16:9 = 3840x2160). Lebih kecil dari itu akan agak lembut. Tampak dekat tetap di adegan yang sama, bukan gambar sisipan terpisah. Upscale tidak menambah detail asli, jadi cek ketajaman di zoom terbesar.
- Satu proses berat sekali jalan.

## Skala tokoh (WAJIB untuk Visual)
Pada panorama setinggi mata: **tinggi tokoh ≈ (posisi kaki − horizon) × 1,03** (piksel, y ke bawah), sehingga kepala orang dewasa berdiri jatuh di sekitar garis horizon. Anak, tokoh duduk, dan sosok sangat tinggi dikalikan sesuai tinggi aslinya.
**Tidak berlaku** untuk drone, sudut dari atas atau bawah, dan lantai yang menanjak (dermaga bertangga): ukur terhadap benda di gambar (pintu ±2 m).

Cek di gambar jadi, sebelum merakit:
```
python scripts/cek_skala.py latar.jpg --horizon 0.46 --kaki 0.25,0.80 0.60,0.92
```
Nilai di bawah 1 dibaca sebagai pecahan lebar/tinggi gambar, selain itu piksel. Hasil: `<nama>_garis.jpg` berisi garis horizon dan kotak tinggi tokoh di tiap titik kaki.

## Terbang drone dari satu panorama (disetujui 8 Des)
Untuk shot pembuka; shot tenang cukup zoom atau geser pelan. Tanpa video Flow.
- Pisahkan objek utama jadi PNG dan buat latar bersih (contoh: `out/flannan/drone/pisah.py`).
- Lapisan dengan kecepatan berbeda: langit hampir diam, cakrawala naik, laut meluncur, objek membesar makin cepat, kabut diterobos.
- Zoom saja tidak terasa terbang. Wajib: geser samping dan benda dekat (karang) yang melintas lebih cepat daripada objek utama.
- Contoh kode: `src/episodes/horor/flannan/Drone.tsx`.
