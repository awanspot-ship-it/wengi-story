# Volume dan berkas

## Rumus
Volume Remotion `v` ≈ `10^((target - LUFS_berkas)/20)`. VO efektif ≈ -22,7 LUFS. Target: hujan ≈ -38 LUFS, ambien lain ≈ -37, SFX biasa ≈ -32, hantaman jumpscare ≈ -25. Berkas -10 LUFS (hujan lama) butuh volume ≈ 0.04; berkas -20 LUFS butuh ≈ 0.25 untuk SFX biasa. Setelah user menonton dan bilang "masih keras", kecilkan lagi (kali 0,6) alih-alih berdebat.

## Berkas asli yang bisa dipakai (public/)
- Hujan: `horor/tali/hujan.wav` (18 dtk, -10 LUFS, jangan di-loop; jadikan berkas panjang). Jam detak `horor/tali/jam.wav` (-27), angin `horor/angin-lembut.wav` (-24), `horor/drone.wav`, `horor/dengung.wav`.
- Pintu/benda: `horor/tali/{ketuk,ketok-asli,bantingan,kayu-berat,lantai-derit,gedebuk,seret,padam,korek,lompat-tanah,atap-hantam}.wav`, `yang-mengetuk/dragon-studio-door-opening-454242.mp3`.
- Jumpscare: `horor/jumpscare.wav` (rakitan CC0), `horor/tali/telinga.wav` (dengung), `horor/sting.wav`.
- Hewan: `horor/tali/{ayam,anjing,serigala}.wav`.
- Musik CC0 di `horor/musik/*.ogg` (`LISENSI.txt`): `hantu-nada-rendah` (drone, cocok menuju klimaks), `kebenaran-tersembunyi` (sedih-lega, penutup), `lorong-mencekam`, `tanah-mati`, `misteri-horor`, `suspense-horor`, `loteng-langkah`, `kekacauan-pikiran`, `intro-terkutuk`, `teror-musik`, `gua-erangan`, `pembuka-thriller`. **Hindari `tegang-suspense`** (terdengar seperti snare) dan `piano-seram` (Pixabay, Content ID; sudah dibuang dari proyek ini).
- Sintetis lama yang dilarang dipakai ulang: `wengi/sinden/sfx/*`, `wengi/kang/sfx/*` (tidak ada lagi), sebagian `kidung/*`.

## Musik
Maksimal dua momen. Contoh Kang: M1 drone dari "Sari mengerti" sampai tepat sebelum klimaks (mati total), M2 lembut dari simpul dilepas sampai akhir. Volume ≈ 0.26-0.3 dengan ducking `redam(T)` di bawah VO. FreePD kadang kena klaim Content ID palsu; ajukan sanggahan bila ada.

## Mengukur
`python scripts/ukur_lufs.py berkas1.wav berkas2.wav ...` mencetak LUFS terintegrasi dan puncak; gunakan sebelum menulis volume.
