# Rak berkas (WAJIB semua sesi, sejak 8 Des 2026)

Permintaan user: semua aset rapi di proyek Remotion; SFX, ambien, dan musik di rak audio bersama.

```
public/
  audio/                  dipakai semua film
    sfx/<jenis>/          pintu, langkah, jam, air, kapal, api, hewan, benturan, dst
    ambien/<jenis>/       ombak, angin, hujan, malam, ruangan
    musik/                backsound
    SUMBER.md             tiap berkas: sumber, lisensi, tanggal
  wengi/<film>/           HANYA milik film itu
    latar/                latar terpasang
    vo/  vo/gema/         suara tokoh per baris
src/episodes/horor/<film>/    kode film; yang dipakai ulang naik ke src/episodes/horor/ atau src/shared/
out/<film>/               bahan kerja, tidak dipakai Remotion
  *.md                    keputusan, kasus, peta, tokoh, naskah, shot, catatan, serah-terima
  latar/                  prompt, sketsa, kandidat
  suara/                  rekaman mentah, unduhan asli, skrip, halaman rekam
  render/                 MP4 dan thumbnail
  youtube/                bahan unggah dan catatan performa
  arsip/                  hasil uji dan versi lama
```

## Aturan
1. Sebelum mengunduh bunyi, cek `public/audio/` dulu. Sudah ada = pakai ulang.
2. Nama berkas huruf kecil, tanpa spasi, menyebut isinya: `pintu-kayu-banting.wav`.
3. Bunyi baru langsung ditaruh di rak yang benar dan dicatat di `SUMBER.md`.
**Lampiran user di folder Download:** begitu dipakai, PINDAHKAN (bukan salin) ke rak yang benar sehingga tidak tertinggal di Download. Pastikan hasilnya ada di tujuan. Rekaman mentah ke `out/<film>/suara/rekaman/`, gambar ke `out/<film>/latar/`, dokumen ke `out/<film>/arsip/`. HANYA berkas yang user lampirkan atau sebut untuk proyek ini; berkas lain di Download jangan disentuh.

4. Tidak ada berkas kerja berserakan di akar proyek, di Download, atau uji coba tertinggal di `public/` (pindah ke `out/<film>/arsip/`; jangan hapus tanpa izin).
5. Pindah berkas = perbarui semua jalur di kode, lalu `npx tsc --noEmit` dan cek di Studio.
6. Jangan memindah apa pun saat render berjalan.
7. Film lama (Kidung, Sinden, Kang) tetap di jalur lamanya (`public/horor`, `public/wengi/sinden`, dst) sampai user minta dirapikan.
