# Serah-terima: Arisan Malam Jumat

Paling baru di ATAS. Format: Untuk / Butuh / Berkas / Kapan dibutuhkan / Sudah dicek / BELUM dicek.

## Suara

**16 Des, Suara: halaman rekam jadi.** Untuk: user.
- **Berkas:** `out/arisan-malam-jumat/suara/rekam.html` (11 blok) + `naskah-ai-studio-bersih-<blok>.txt`, dibuat `suara/buat_halaman_rekam.py` dari naskah beku.
- **Blok (koreksi user 16 Des: "narator ganti cewek yang muda", narator tidak dipecah; dialog tetap per tokoh):** NARATOR satu blok (perempuan muda pertengahan 20-an, voice Leda, 188 baris, ±1.800 kata), SEKAR, BAGAS, BU_RATMI, BU_DARSIH, BU_ENDANG, BU_YATI, WULAN. Berkas `AM_<BLOK>.wav`, 8 blok.
- **Sudah dicek:** skrip memastikan baris 1-233 masing-masing masuk tepat satu blok.
- **BELUM dicek:** nama voice AI Studio belum didengar; Bu Endang vs Bu Yati dibuat sangat beda di style, tetap perlu didengar user; narator satu blok ±14 menit mungkin terpotong di AI Studio (kalau terpotong, dipecah). Narasi Wulan dibiarkan sesuai naskah beku (user: "iya").
- **Berikutnya:** user merekam dan melampirkan wav; daftar bunyi (`shot.md`) menyusul: cek `public/audio/` lalu satu kali minta izin unduh.

## Visual

**16 Des, Visual: semua adegan 0-15 terakit + `Arisan-Film` utuh.** Untuk: user, Suara.
- **Berkas:** `src/episodes/horor/arisan/film/` (`adegan0_2.tsx`, `adegan3.tsx`, `adegan4_8.tsx`, `adegan9_15.tsx`, `Film.tsx`). Komposisi: `Arisan-Film` (utuh, jeda gelap 1 dtk antaradegan) + `Arisan-Adegan0` s.d. `Arisan-Adegan15` (termasuk `8B`).
- **Benda dekat baru:** foto pernikahan (Wulan pucat di samping Bagas), buku catatan arisan (sorot tanggal / "Wulan Sari" / tulisan Bu Ratmi / halaman robek), layar ponsel, foto lama warung, sobekan halaman, gelas dengan gulungan "Sekar Ayu".
- **Perbaikan rig:** kaki tokoh berbaring tidak lagi menjuntai ke lantai; tokoh di tangga memakai skala kaki tangga (dulu menyusut di anak tangga atas).
- **Sudah dicek:** `tsc`; lembar kontak tiap adegan di `out/arisan-malam-jumat/qc/kontak-Arisan-Adegan*.jpg`.
- **BELUM dicek:** gerak utuh dan suara (user di Studio); SFX/ambien/musik belum ada (Suara); baris 92 Sekar masih bilang "Tetangga" (perlu rekam ulang `AM_SEKAR_92.wav`).
- **Untuk Suara:** waktu tiap shot = panjang vo baris + jeda; adegan diam (13.1, 14.4, 15.17) memakai HENING di `waktu.ts`.

**16 Des, Visual: gaya Visual dikunci.** Untuk: user, Penulis, Suara.
- **Keputusan user (berurutan):** (1) siluet lebih bagus dari tokoh berwarna terang ("bagusan siluet"); (2) hantu harus satu gaya dengan manusia: rig samping yang sama, duduk di kursinya, bukan sosok tampak depan sendiri ("hantunya hadap sini sendiri mana ga dikursi lemah"); (3) semua tokoh dirampingkan ("terlalu gemuk ... kita rampingkan semua"); hasil disetujui: "iya sudah bener".
- **Gaya terkunci:** manusia = siluet hampir hitam (`redup` 0,93, tepi hangat tipis), ramping (`badan` x0,7, `kepala` x0,88, `tinggi` x1,05). Wulan = rig samping yang sama, putih pucat berpendar, duduk tegak menunduk ±28°, rambut lurus menutup wajah. Varian 2 (badan gelap, wajah pucat) DIGANTI karena tidak bisa terbaca di rig samping.
- **Komposisi acuan:** `UjiAMJ-LingkaranSiluet`, `UjiAMJ-WulanSiluet`. Rig tampak depan (`wulan.tsx`) tidak dipakai.
- **BELUM:** rambut Wulan masih bergaris, mata/alis ibu-ibu masih tampak, shot lebar masih ramai; gerak belum ada.

**16 Des, Visual: latar ruang tamu (Mode 2) + rig, hantu Wulan disetujui.** Untuk: user, Penulis.
- **Keputusan user:** wujud Wulan = **varian 2** (badan gelap, wajah dan tangan pucat; user: "Varian 2"). Rig manusia profil untuk Wulan ditolak ("wujud wulan kaya gitu kamu tanya lanjut?"): hantu memakai rig khusus tampak depan (`src/episodes/horor/arisan/wulan.tsx`, varian bawaan `gelap`).
- **Berkas:** `src/episodes/horor/arisan/` (`latar.tsx` ruang tamu panorama 2546x1080, `tokoh.tsx`/`wajah.tsx` salinan rig Penglaris + rambut tokoh baru, `wulan.tsx`, `Uji.tsx` komposisi `UjiAMJ-*`).
- **Sudah dicek:** `tsc`; still `UjiAMJ-Panorama`, `-Lingkaran`, `-Wulan`, `-WulanLembar`, `-WulanDekat`.
- **BELUM dicek:** gerak (patah-patah, kepala berputar ke Sekar), kursi ketiga belas tertutup badan Wulan, ibu-ibu masih satu bentuk, latar lain (L1, L3-L6) belum dibuat.
- **Butuh dari Penulis:** `shot.md` (framing per kalimat) sebelum adegan dirakit.

## Penulis

**16 Des, Penulis: `shot.md` jadi.** Untuk: **Visual** dan **Suara**.
- **Butuh (Visual):** rakit adegan dari `shot.md` (234 shot, satu kalimat satu shot). Bangun latar L1, L3-L7 (Mode 2 kode, panorama + garis bantu), tambah pintu depan x 470-640 dan jam dinding di L2, rig dan pose di daftar akhir `shot.md`, gaya siluet ramping yang dikunci user.
- **Butuh (Suara):** tabel daftar bunyi di awal `shot.md` (25 jenis; bunyi kunci = gemerisik gulungan di gelas kaca).
- **Berkas:** `shot.md`, `naskah.md` (beku), `tokoh.md`, `kasus.md`.
- **Sudah dicek:** skrip: semua baris 1-233 tercakup, semua x/y/zoom kamera dalam batas; subagent: 1 patah (posisi malam ketujuh) sudah diperbaiki.
- **BELUM dicek:** 32 temuan lemah di `catatan_cek.md` bagian "Lembar shot, putaran 1" baru sebagian dibereskan (18 shot >7 dtk, runtun shot mirip 6.7-6.9 dan 8.5-8.9); waktu nyata baru dari rekaman. **Keputusan user belum ada:** narasi Wulan "kebaya hijau, kepala rebah ke bahu" vs visual siluet putih menunduk.

**16 Des, Penulis: naskah beku, silakan buat halaman rekam.** Untuk: **Suara**.
- **Butuh:** halaman rekam + naskah AI Studio per suara dari naskah beku (233 baris). Gaya tutur **narator** (format 15 Des): narator ±88% kata, target **±120-130 kata/menit** (`peran/suara.md` bagian "Kecepatan narator"). Narator baku, tenang menekan, tanpa bisikan.
- **Berkas:** `out/arisan-malam-jumat/naskah.md` (beku), `tokoh.md` (warna suara: Sekar, Bagas, Bu Ratmi, Bu Darsih, Bu Endang, Bu Yati, Wulan), `keputusan.md`.
- **Suara:** 8 suara: NARATOR, SEKAR, BAGAS, BU RATMI, BU DARSIH, BU ENDANG, BU YATI, WULAN (hanya 3 baris). **Bu Yati dan Bu Endang harus jelas beda** (catatan cek: mirip di teks): Yati tua serak lugas, Endang paruh baya gemetar.
- **Kapan dibutuhkan:** sekarang; halaman rekam bisa dibuat sambil Penulis menulis `shot.md`. Daftar bunyi menyusul bersama `shot.md`.
- **Sudah dicek:** 2 putaran cek subagent (`catatan_cek.md`); hitungan kata 2.037; dialog terpanjang 10 kata.
- **BELUM dicek:** perbaikan ekor sesudah putaran 2 belum dicek ulang subagent; durasi nyata baru diketahui dari rekaman.
- **Catatan bunyi awal (rinci di `shot.md`):** gemerisik kertas di gelas kaca (bunyi kunci film, dipakai berulang), gelang emas berdenting, bunyi tulang/leher bergeser (Wulan), sirene jauh, tepuk tangan pelan, gelas teh pecah, ketukan pintu tiga kali.
