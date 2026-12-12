# Suara: angka dan cara dari Flannan (8 Des 2026)

Volume baru diukur, belum dinilai telinga user. Jalur relatif ke `wengi-story`.

## Daftar SFX
- Dibuat di awal dari `shot.md` dan naskah, lalu SEKALI minta izin unduh (berkas, sumber, ukuran).
- Rekaman asli CC0 (BigSoundBank). Taruh di rak bersama `public/audio/` (lihat `rak-berkas.md`), sumber dicatat di `public/audio/SUMBER.md`; asli disimpan di `out/<film>/suara/unduhan-bsb/`.
- Di Flannan masih kosong: mesin kapal, putaran kunci jam, camar. Belum ada musik.

## Volume
- VO `VOL_VO` 0.65 (efektif ±-23 LUFS); gema diputar sama.
- Ambien ±-30 LUFS, per shot 0.05-0.8 (0.5 ≈ 13 dB di bawah narasi), tanpa loop, peralihan ±1,5 dtk; momen hening 0.05.
- Level SFX diatur saat dipotong (`out/<film>/suara/potong_sfx.py`), puncak dB: banting -7, roket pecah -6, roket tembak -11, derit -13, gerendel -14, langkah/tetes -16, jam -17; klakson RMS -22. Diputar 0.5-1.0.
- Berkas dengan satu hentakan keras: patokan puncak persentil 97-99 + pembatas lembut.
- SFX panjang: fade masuk 4 frame, keluar 12 frame.

## Gema (`out/flannan/suara/buat_gema.py`)
- VO tetap kering; gema = berkas pantulan saja (`vo/gema/NN.wav`) diputar bersama aslinya.
- Teriakan di tebing: pantulan 0,42 / 0,93 / 1,62 dtk (-12 / -18 / -25 dB), makin redup.
- Suara gaib: ruang pendek 1,5 dtk (-9 dB) + satu pantulan 0,24 dtk (-15 dB), agak gelap.
- Rekaman diganti = jalankan ulang.

## Sinkron
- Bunyi ditempel ke kata (`kataDi(no, awalan, cadangan)`), bukan detik tebakan.
- Rahang membaca keras-pelan wav: ganti rekaman = jalankan ulang `buat_kata.py` dan cek `mulut.ts`.
