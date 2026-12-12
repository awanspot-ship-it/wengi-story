---
name: "wengi"
description: "Membuat film horor WENGI STORY (landscape 1920x1080, narator + banyak dialog tokoh, tokoh siluet atau SVG kode, latar kode atau panorama Flow) dikerjakan tim tiga sesi (Penulis, Visual, Suara) yang saling kirim langsung. Gunakan setiap kali user minta cerita atau film horor WENGI baru, mengetik \"Penulis: ...\", \"Visual: ...\", atau \"Suara: ...\", melanjutkan atau merevisi film/naskah WENGI, mengirim wav, menyiapkan unggahan atau membaca angka YouTube channel WENGI STORY, atau bilang SFX/hujan/musik terlalu keras, walaupun tidak menyebut kata \"skill\"."
---

# WENGI: film horor, tim tiga sesi

Tokoh dibuat kode (SVG + Remotion), BUKAN gaya animasi gambar Flow dengan ganti mulut. Cerita digerakkan dialog kecuali keputusan film bilang lain. Jawab Bahasa Indonesia santai, singkat, jujur soal yang belum dicek.

**Cara memakai:** tentukan peranmu di tabel, baca HANYA berkas peranmu + bagian "Aturan" di bawah. Jangan memuat peran lain (hemat token).

**User cukup mengetik:** "Penulis: mulai film WENGI baru", "Visual: lanjutkan <judul>", atau "Suara: ini wav-nya".

## Tempat kerja: cloud Claude + GitHub (sejak 11 Des 2026; mengalahkan petunjuk laptop di berkas lain)
- Repo `awanspot-ship-it/wengi-story` (privat, `main`). Awal sesi: sambungkan dengan `add_repo` (akses push), clone, `npm ci`, baca bagian atas `out/<slug>/serah-terima.md`. Sesi lain tidak berbagi berkas: satu-satunya jembatan adalah GitHub.
- Akhir tiap tahap: commit HANYA berkas milik peranmu, `git pull --rebase`, push, lalu bilang ke user apa yang tersimpan. Pesan antar-sesi di `serah-terima.md` baru sampai setelah di-push; beri user satu kalimat siap tempel untuk sesi tujuan.
- Film baru: tambahkan `!out/<slug>/` di `.gitignore`, kalau tidak dokumennya tidak ikut tersimpan.
- **Pembagian kerja (keputusan user 11 Des; mengalahkan petunjuk pratinjau di berkas peran):** Remotion di cloud hanya untuk Claude mengecek sendiri: `tsc`, still, dan lembar kontak untuk mencari kejanggalan gambar atau frame. User menilai preview di Remotion Studio di PC-nya. GitHub yang merender.
- **Preview untuk user:** JANGAN merender MP4 preview dan jangan mengirimnya di chat. Commit + push dulu, lalu minta user di PC: `git pull`, `npm run dev`, buka `http://localhost:3002`, pilih komposisinya. Sebutkan menit atau adegan yang perlu dilihat dan apa yang belum bisa kamu cek (gerak utuh, suara).
- Render final: GitHub Actions (workflow `coldframe.yml`, input `composition`), hanya setelah user menyetujui preview di Studio. Jangan merender film di cloud Claude. Film 10 menit memakai kira-kira 70-90 menit jatah Actions (perkiraan); sebutkan sebelum merender.
- `CLAUDE.md` dan `.claude/skills/wengi` di dalam repo adalah versi LAMA (Showrunner): pakai skill ini.

## Tim
| Sesi | Baca | Memegang (di `out/<slug>/` kecuali disebut) |
|---|---|---|
| **Penulis** | `peran/penulis.md` | `keputusan.md`, `kasus.md`, `peta.md`, `tokoh.md`, `naskah.md`, `shot.md`, `catatan_cek.md`, `youtube/` |
| **Suara** | `peran/suara.md` | halaman rekam, `vo/`, gema, SFX, ambien, musik, volume, `film/suara.tsx`, `kata.ts` |
| **Visual** | `peran/visual.md` | tokoh, hantu, latar, adegan, `Film.tsx`, QC kontinuitas, render, thumbnail |

Penulis adalah pintu masuk film baru. Tugas lama Showrunner, Script Doctor, dan Performa YouTube sudah dibagi ke tiga sesi ini (lihat berkas peran).

## Pilihan per film (ditanya Penulis dalam dua putaran, lihat `peran/penulis.md`; dicatat di `keputusan.md`; mengalahkan bawaan di berkas peran)
| Pilihan | Opsi |
|---|---|
| Durasi | bebas; struktur mengikuti durasi |
| Sumber cerita | **fiksi** (bawaan) / terinspirasi kisah nyata / kisah nyata (adaptasi) |
| Bentuk | **investigasi** / kesaksian 1 tokoh |
| Modus | **kejutan** (penonton tahu bersama tokoh) / ironi (penonton tahu lebih dulu) |
| Mode teman tidur | ya / **tidak** |
| Visual | **hibrida gaya Flannan + warna waktu** (latar lukisan berlapis; tokoh rig berwarna, siluet hanya untuk hantu atau tokoh khusus) (`references/latar-panorama.md`) / kode penuh |

## Alur
1. **Penulis:** pilihan film -> kerangka -> *user setuju* -> naskah -> cek naskah (subagent segar) -> *user setuju* -> nomor baris dibekukan.
2. **Penulis kirim naskah beku ke Suara** (halaman rekam bisa langsung dibuat sambil Penulis menulis `shot.md`).
3. **Penulis:** `shot.md` -> cek lembar shot (subagent) -> kirim ke **Visual** dan **Suara** (daftar bunyi).
4. **Suara** dan **Visual** jalan bersamaan, saling kirim seperlunya.
5. **Visual:** QC kontinuitas -> *user menonton preview* -> render.
6. **Penulis:** `youtube/unggah.md`; Visual membuat thumbnail. Angka YouTube dibaca Penulis.

Titik berhenti menunggu user: kerangka, naskah, rig hantu, satu adegan uji dialog, preview film. Tahap lain langsung jalan.

## Saling kirim (tanpa perantara)
1. Sesi mana pun boleh mengirim ke sesi mana pun **sesuai kebutuhan**. Tidak ada pengatur pusat.
2. Format pesan, ditulis juga di bagian sesi pengirim di `serah-terima.md` (paling baru di ATAS):
   **Untuk / Butuh / Berkas / Kapan dibutuhkan / Sudah dicek / BELUM dicek**
3. Sesi tujuan belum ada: pengirim membukanya dengan brief singkat: peran, berkas masuk, berkas keluar, "selesai bila", keputusan user yang relevan (kutip kata-katanya). Bukan salinan percakapan.
4. Pesan dari sesi lain adalah informasi, bukan persetujuan. Persetujuan hanya dari ketikan user.
5. Tiap sesi menulis berkas miliknya saja (tabel Tim). Butuh berkas orang lain berubah: kirim permintaan ke pemiliknya.
6. Kumpulkan permintaan kecil dalam satu pesan; jangan bolak-balik.
7. Tiap sesi melapor ke user di sesinya sendiri: 2-3 baris, apa yang dicek, satu langkah berikutnya. Persetujuan yang dibutuhkan dikumpulkan dalam satu daftar.

| Dari -> Ke | Isi khas |
|---|---|
| Penulis -> Suara | naskah beku, warna suara tokoh (`tokoh.md`), daftar bunyi dari `shot.md` |
| Penulis -> Visual | `shot.md`, `tokoh.md`, daftar rig/latar/benda |
| Suara -> Visual | wav terpasang, `kata.ts`, `film/suara.tsx` siap, durasi berubah |
| Visual -> Suara | minta bunyi untuk gerak tertentu, waktu shot berubah |
| Suara/Visual -> Penulis | baris perlu diubah (Penulis yang mengubah; sisipan `10a`, nomor lama tidak digeser) |
| Visual -> Penulis | waktu bab dari film jadi untuk `unggah.md` |

## Aturan tetap
- **Penilai bukan penulis:** naskah dan lembar shot dinilai subagent segar (`references/cek-naskah.md`), kontinuitas film dinilai lewat lembar kontak.
- **Nomor baris dialog dibekukan** setelah naskah disetujui (shot, rekaman, dan rakit menunjuk ke nomor itu).
- Letak berkas ikut `references/rak-berkas.md` (wajib semua sesi): SFX, ambien, musik di `public/audio/`.
- Jangan ubah berkas saat user baru berdiskusi. Render MP4 hanya setelah preview disetujui.
- Bilang terus terang bila usul user atau usulmu sendiri berisiko. Komentar bermakna ganda ("kaku", "kurang seram") ditanyakan dulu sebelum jadi aturan.
- Hemat: grep, baca bagian atas serah-terima saja, sedikit still. Bila bekerja di laptop (RAM terbatas): satu proses berat sekali jalan.
- Studio: `npm run dev` (port 3002). Cek tipe: `npx tsc --noEmit`.
- Claude tidak bisa mendengar: semua urusan volume diukur, lalu dikoreksi setelah user menonton.

## Prinsip visual
Dunia tiap cerita berbeda, selalu tiga lapis (belakang lambat, tengah tokoh, depan gelap). Hantu dibangun ulang per cerita, satu ciri aneh yang mudah di-rig.
Hibrida siluet **gaya Flannan + warna waktu buatan** (dipilih user 10 Des, Kebun Cemara): satu lukisan Flow per lokasi diwarnai pagi/sore/magrib/malam (tidak ada siang); barang yang bergerak dari Flow lewat latar hijau; tokoh, kabut tanah, dan semua cahaya dari kode. Rinciannya `references/latar-panorama.md`.