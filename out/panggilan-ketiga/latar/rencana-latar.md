# Rencana latar (Visual, 11 Des)

Dari 8 baris lokasi di `shot.md` jadi **6 lukisan Flow**. Satu lukisan per lokasi; waktu = pewarnaan.

| Kode | Lukisan | Adegan / shot | Waktu (warnai) | Gabungan dari |
|---|---|---|---|---|
| L5 (master) | halaman rumah kosong: depan di kiri, belimbing + tanah kosong di kanan | 2.1; 8, 9 | malam; malam-gelap | halaman depan + halaman belakang |
| L1 | rumah bidan, dalam | 1, 5, 7, 10.4-10.9 | magrib, malam | (sore tidak dipakai lagi bila adegan 6 pindah ke L2) |
| L2 | teras + halaman depan + jalan desa | 3.1, 4, 6 | pagi, sore | teras + jalan desa |
| L3 | rumah Warsi, dalam | 3.3-3.5 | pagi | |
| L4 | rumah kosong, dalam | 2.2-2.4 | malam | |
| L6 | pemakaman | 10.1-10.3 | pagi | |

## Keputusan yang mengubah naskah/shot (DISETUJUI user 11 Des)
- **Adegan 6 pindah dari dalam rumah bidan ke teras (L2):** Darmo di halaman, Sumirah di teras, dua koper di lantai teras. Dialog tidak berubah. Menghemat satu pewarnaan sore L1.
- Shot 3.1 (terbangun di kursi teras) memakai L2 langsung; kursi teras sudah ada di lukisan.

## Benda dan kode (tidak dari Flow)
- Dari kode: cahaya (teplok, lentera, lampu minyak), bayangan Laras di kelambu/kain jendela/gundukan, leher memanjang 3 tingkat, kelambu dipan, tangan basah, gundukan baru dan lubang galian di L5/L6, buah belimbing kuning (aksen), gelang manik, tas bidan, bantal, cangkul, golok, koper (SVG sederhana, boleh dari Flow bila user mau gaya lukisan).
- Dari Flow (opsional, hijau #00FF00): dua koper tertutup dan terbuka. Selebihnya tidak perlu.

## Skala dan posisi (setelah lukisan jadi)
`grid_dunia.py` tiap lukisan, catat `hz`, lantai, pintu, jendela, dipan, letak belimbing; tinggi tokoh ≈ (kaki - hz) x 1,03. Kiri/kanan dikunci menurut denah `shot.md`.

## Kendala sesi ini
Proyek Remotion (`src/episodes/horor/...`, rig `tokoh.tsx`, `film/dasar.ts`) tidak ada di container ini, jadi rig dan adegan belum bisa dibangun di sini. Yang sudah bisa: rencana latar, prompt Flow, dan semua dokumen. Rig hantu dan adegan uji menunggu proyek tersedia.
