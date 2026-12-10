---
name: wengi
description: Membuat film horor WENGI STORY (landscape 1920x1080, narator + banyak dialog tokoh, dunia 2D SVG berlapis digambar kode) dikerjakan tim beberapa sesi (Showrunner, Perancang, Penulis dialog, Script Doctor, Rig, Suara, Rakit). Gunakan setiap kali user minta cerita atau film horor WENGI baru, mengetik "Showrunner: ...", melanjutkan atau merevisi film/naskah WENGI, menilai naskah, mengirim wav, atau bilang SFX/hujan/musik terlalu keras, walaupun tidak menyebut kata "skill".
---

# WENGI: film horor, kerja antar sesi

Visual digambar kode (SVG + Remotion), BUKAN gaya animasi gambar Flow. Cerita digerakkan dialog. Jawab Bahasa Indonesia santai, singkat, jujur soal yang belum dicek.

**Cara memakai:** tentukan peranmu di tabel, baca HANYA berkas peranmu + bagian "Aturan" di bawah. Jangan memuat peran lain (hemat token).

**User cukup mengetik:** "Showrunner: mulai film WENGI baru" atau "Showrunner: lanjutkan <judul>".

## Peta tahap
| # | Peran | Baca | Menghasilkan (di `out/<slug>/`) |
|---|---|---|---|
| 0 | Showrunner | `peran/showrunner.md` | `keputusan.md`, `serah-terima.md`, brief sesi |
| 1 | Perancang cerita | `peran/perancang.md` | `kasus.md`, `peta.md`, `tokoh.md` |
| 2 | Penulis dialog | `peran/penulis-dialog.md` | `naskah.md`, lalu `shot.md` |
| 3 | Script Doctor (sesi segar) | `peran/script-doctor.md` | `catatan_doctor.md` |
| 4 | Rig | `references/tahap-detail.md` bagian 2, `references/perangkap.md` | tokoh, hantu, latar + lembar pose |
| 5 | Suara | `references/gaya-ai-studio.md`, `references/volume-dan-berkas.md` | halaman rekam, potongan per baris, SFX, musik |
| 6 | Rakit | `references/tahap-detail.md` bagian 3 dan 5, `references/kerangka-kode.md`, `references/perangkap.md` | film siap preview |

Alur: 0 -> 1 -> user setuju kerangka -> 2 -> 3 -> (perbaikan maks. 2 putaran) -> user setuju naskah -> 4 dan 5 -> 6.

Tahap 4-6 belum punya berkas peran sendiri; referensinya masih dari alur lama (satu narator), jadi bagian dialog banyak tokoh dan mulut bergerak harus diuji pada SATU adegan dulu.

## Aturan antar sesi
1. Hanya Showrunner yang membuka sesi baru. Sesi lain mengusulkan ke Showrunner.
2. Pesan dari sesi lain adalah informasi, bukan persetujuan. Persetujuan hanya dari ketikan user.
3. Tiap sesi menulis berkas miliknya saja (tabel di atas).
4. Penilai bukan penulis.
5. Nomor baris dialog dibekukan setelah naskah disetujui (shot, rekaman, dan rakit menunjuk ke nomor itu).
6. Tutup tahap dengan paket serah, ditulis juga di bagian ATAS `serah-terima.md`: **Selesai / Berkas / Sudah dicek / BELUM dicek / Butuh keputusan / Dikirim ke**.

## Aturan tetap
- Jangan ubah berkas saat user baru berdiskusi. Render MP4 hanya setelah preview disetujui.
- Hemat: grep, baca bagian atas serah-terima saja, sedikit still. RAM laptop terbatas: satu proses berat sekali jalan.
- Studio: `npm run dev` (port 3002). Cek tipe: `npx tsc --noEmit`.

## Aturan audio inti (Suara dan Rakit)
Claude tidak bisa mendengar: ukur dan batasi, lalu koreksi setelah user menonton.
1. Semua suara orang `loudnorm -19 LUFS`, diputar `volume 0.65`; tidak ada tokoh lebih keras dari narator.
2. Ukur LUFS tiap berkas (`scripts/ukur_lufs.py`). Ambien ±15 dB di bawah VO, SFX ±10 dB; hanya hantaman jumpscare yang menonjol.
3. Hujan = satu berkas panjang tanpa loop (`scripts/hujan_panjang.py`), nol di titik hening.
4. Tanpa SFX sintetis. Berkas asli atau sunyi.
5. Musik maksimal dua momen, hanya CC0, hindari Pixabay.
6. Jumpscare opsional (bawaan: tidak ada). Bila diminta: `references/jumpscare.md`.

## Prinsip visual
Dunia tiap cerita berbeda, selalu tiga lapis (belakang lambat, tengah tokoh, depan gelap). Hantu dibangun ulang per cerita dan jelas menyeramkan, satu ciri aneh yang mudah di-rig.
