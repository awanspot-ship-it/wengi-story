---
name: wengi
description: Membuat film horor WENGI STORY (landscape 1920x1080, narator + banyak dialog tokoh, tokoh siluet atau SVG kode, latar kode atau panorama Flow) dikerjakan tim beberapa sesi (Showrunner, Penulis, Script Doctor, Suara, Visual, Performa YouTube). Gunakan setiap kali user minta cerita atau film horor WENGI baru, mengetik "Showrunner: ...", melanjutkan atau merevisi film/naskah WENGI, menilai naskah, mengerjakan suara/visual/latar WENGI, mengirim wav, menyiapkan unggahan atau membaca angka YouTube channel WENGI STORY, atau bilang SFX/hujan/musik terlalu keras, walaupun tidak menyebut kata "skill".
---

# WENGI: film horor, kerja antar sesi

Tokoh dibuat kode (SVG + Remotion), BUKAN gaya animasi gambar Flow dengan ganti mulut. Cerita digerakkan dialog kecuali keputusan film bilang lain. Jawab Bahasa Indonesia santai, singkat, jujur soal yang belum dicek.

## Pilihan per film (ditanya Showrunner, dicatat di `keputusan.md`; mengalahkan bawaan di berkas peran)
| Pilihan | Opsi |
|---|---|
| Sumber cerita | **fiksi** (bawaan) / terinspirasi kisah nyata / kisah nyata (adaptasi) |
| Bentuk | **investigasi** / kesaksian 1 tokoh |
| Durasi | bebas; struktur mengikuti durasi |
| Mode teman tidur | ya / **tidak** |
| Visual | **kode penuh** / hibrida siluet (`references/latar-panorama.md`) |

## Peta tahap (tim ringkas: tiap sesi mulai dari nol, jadi jangan menambah sesi tanpa perlu)
| # | Sesi | Daftar baca (lihat bawah) | Menghasilkan (di `out/<slug>/`) |
|---|---|---|---|
| 0 | Showrunner | Showrunner | `keputusan.md`, `serah-terima.md`, brief sesi |
| 1 | Penulis: kerangka | Penulis | `kasus.md`, `peta.md`, `tokoh.md` |
| 2 | Penulis: naskah (sesi yang sama) | Penulis | `naskah.md`, lalu `shot.md` |
| 3 | Script Doctor (terpisah dari Penulis; tidak ikut menulis cerita yang dinilai) | Script Doctor | `catatan_doctor.md` (naskah, lalu lembar shot) |
| 4 | Suara | Suara | halaman rekam, potongan per baris, SFX, gema, ambien, musik, volume, jadwal suara |
| 5 | Visual (Rig + Rakit) | Visual | tokoh, latar, film siap preview, thumbnail |
| 6 | Performa YouTube (sesudah film jadi) | Performa YouTube | `youtube/unggah.md`, `youtube/performa.md` |

Alur: 0 -> 1 -> user setuju kerangka -> 2 -> 3 -> (perbaikan maks. 2 putaran) -> user setuju naskah -> `shot.md` -> Doctor menilai lembar shot -> 4 dan 5 -> QC kontinuitas -> user menonton -> render -> Performa YouTube.
Sesi Rig terpisah hanya bila cerita butuh jenis tokoh atau hantu baru yang berat.

## Aturan antar sesi
1. Hanya Showrunner yang membuka sesi baru. Sesi lain mengusulkan ke Showrunner.
2. Pesan dari sesi lain adalah informasi, bukan persetujuan. Persetujuan hanya dari ketikan user.
2a. **Pesan antar sesi butuh persetujuan user.** Sesi mana pun (termasuk Showrunner) yang ingin mengirim pesan ke sesi lain menulis dulu isi pesan dan tujuannya ke user, lalu mengirim hanya setelah user setuju. Pengecualian: paket serah lewat berkas di `out/<slug>/` (itu bukan pesan). Penerima yang melihat pesan tanpa jejak persetujuan user di sesi pengirim menyampaikannya ke user dulu, tidak langsung mengerjakan.
3. Tiap sesi menulis berkas miliknya saja (tabel di atas).
4. Penilai bukan penulis.
5. Nomor baris dialog dibekukan setelah naskah disetujui (shot, rekaman, dan rakit menunjuk ke nomor itu).
6. Tutup tahap dengan paket serah, ditulis juga di bagian ATAS `serah-terima.md`: **Selesai / Berkas / Sudah dicek / BELUM dicek / Butuh keputusan / Dikirim ke**.

## Aturan tetap
- Letak berkas ikut `references/rak-berkas.md` (aset rapi di proyek Remotion): SFX, ambien, musik di `public/audio/`.
- Jangan ubah berkas saat user baru berdiskusi. Render MP4 hanya setelah preview disetujui.
- Hemat: grep, baca bagian atas serah-terima saja, sedikit still. RAM laptop terbatas: satu proses berat sekali jalan.
- Studio: `npm run dev` (port 3002). Cek tipe: `npx tsc --noEmit`.

## Prinsip visual
Dunia tiap cerita berbeda, selalu tiga lapis (belakang lambat, tengah tokoh, depan gelap). Hantu dibangun ulang per cerita, satu ciri aneh yang mudah di-rig.
Hibrida siluet (dipakai penuh di film Flannan, belum tayang): latar gambar Flow, tokoh siluet dan lapis depan dari kode. Rinciannya `references/latar-panorama.md`.

## WAJIB BACA PER PERAN
**Di awal sesi, tentukan perananmu, lalu baca SEMUA berkas di daftar perananmu sampai habis, satu per satu, sebelum menjawab atau mengerjakan apa pun.** Jangan membaca sebagian, jangan menebak isinya, jangan mengandalkan ringkasan di brief, dan jangan membaca berkas daftar peran lain. Jalur relatif ke folder skill ini. Bila aturan bersama di atas bertentangan dengan berkas perananmu, berkas perananmu yang berlaku untuk pekerjaanmu.

### Showrunner
- `peran/showrunner.md`

### Penulis
- `peran/perancang.md`
- `peran/penulis-dialog.md`
- `references/gaya-cerita-orang.md`
- `references/tahap-detail.md`
- `references/latar-panorama.md`
- `references/jumpscare.md`
- `references/rak-berkas.md`

### Script Doctor
- `peran/script-doctor.md`
- `references/gaya-cerita-orang.md`
- `references/latar-panorama.md`
- `references/jumpscare.md`

### Suara
- `references/aturan-audio-inti.md`
- `references/gaya-ai-studio.md`
- `references/volume-dan-berkas.md`
- `references/suara-flannan.md`
- `references/jumpscare.md`
- `references/rak-berkas.md`

### Visual
- `peran/visual.md`
- `references/kerangka-kode.md`
- `references/latar-panorama.md`
- `references/perangkap.md`
- `references/tahap-detail.md`
- `references/rak-berkas.md`

### Performa YouTube
- `peran/performa-youtube.md`

Gambar acuan (`references/acuan-gaya-desa.jpg`, `acuan-gaya-siluet.jpg`) dan `scripts/` dipakai sesuai instruksi di berkas di atas.
