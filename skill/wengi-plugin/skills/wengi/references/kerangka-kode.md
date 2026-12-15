# Kerangka kode film

Ikuti `src/episodes/horor/kang/` sebagai contoh lengkap (Sinden = versi siluet). Mode hibrida gaya Flannan: `src/episodes/horor/kebuncemara/` (latar `<Img>` ikut kamera lewat `GambarDunia`, lapis SVG di atasnya; `film/dasar.ts` = tabel latar {berkas, hz, waktu, kabutY} + `WARNA_WAKTU` + `skala()`; barang PNG lewat `Benda` di `film/benda3.tsx`; posisi tetap sebagai konstanta di atas `shot.tsx`).

## Berkas
- `kalimat.ts` (dibuat skrip): `[mulai, selesai, teks]` per kalimat, waktu ASLI VO.
- `waktu.ts`: `GAP_ASAL`/`GAP`/`fm()` (hening sisipan, `fm(t)=t+GAP` bila t ≥ GAP_ASAL), `BATAS[]` (batas adegan waktu film), `T_*` waktu jumpscare, `BISU_ASLI[]` (jendela kalimat pemicu, waktu asli) dan `BISU` (waktu film).
- `ruang.tsx`: set dunia (Dinding, LantaiRumah, JendelaHujan, Pintu, BolamGantung, RanjangBesi, LemariKaca, TaliLantai, LangitMalam, Tanah, Bambu, Pisang, HujanLayar, Kusen...). Semua elemen gambar dalam koordinat dunia 1920x1080, lantai di `TANAH`=860.
- `umum.tsx`: tokoh siluet (`SiluetSpec`), `Orang`, `Berbaring`, `Pergelangan` (sorotan dekat), `Penanda` (kartu teks).
- `adegan1..3.tsx`: tiap adegan `React.FC<{T,t,f}>` (T waktu film, t waktu lokal, f frame) mengembalikan `<Dunia frame kam belakang tengah depan cahaya gelap atas />`.
- `Film.tsx`: komposisi.

## Dunia (dari `sinden/dunia.tsx`)
`Dunia` menggambar tiga lapis dengan paralaks 0.35 / 1 / 1.8 terhadap kamera `{x,y,z,getar}`, `cahaya={x,y,r,o}` (vinyet gelap dengan lubang cahaya), `gelap` (lapisan hitam), `atas` (ruang layar, tidak ikut kamera: hujan, kilat, close-up, subtitle penanda). `kam.y` positif menggeser pandangan ke bawah (benda naik di layar).

## Film.tsx (urutan)
1. `ADEGAN = KOMP.map((K,i)=>[BATAS[i],BATAS[i+1],K])`, tiap adegan `<Sequence from durationInFrames><Panggung><Adegan/></Panggung></Sequence>`; `Adegan` membungkus `<g opacity>` (pudar masuk 0,4 dtk kecuali potong keras di hantaman).
2. `JudulPembuka` 4,4 dtk, `Subjudul` per kalimat (gabungkan kalimat pendek berdekatan: jarak < 0,9 dtk, panjang < 96 huruf, durasi < 7,5 dtk; buang kalimat di jendela BISU), `LogoPojok`.
3. VO: bila ada hening sisipan, dua `Audio`: bagian 1 `endAt={fr(GAP_ASAL)}` pada `Sequence from=0`; bagian 2 `startFrom={fr(GAP_ASAL)}` pada `Sequence from={fr(GAP_ASAL+GAP)}`. `volume={(x)=>VOL_VO*mutu(T)}` dengan `mutu` = 0 di jendela BISU. `VOL_VO=0.65` untuk VO -19 LUFS.
4. Musik lewat `Backsound` (pustaka CC0 `horor/musik`), ducking `redam(T)` di bawah kalimat. Maks. 2 potongan.
5. Ambien: hujan satu berkas panjang `Audio` dengan fungsi volume per bagian (nol di titik hening); jam/angin pelan.
6. SFX: daftar `[detik, berkas, volume, durasi]`, hanya berkas asli.
7. Kartu akhir `KartuTeks` setelah `AKHIR_ISI`.
Alat ukur: `--props='{"bisuVO":true}'`, `'{"bisuMusik":true}'`.

## Pola adegan yang terbukti
- Kamar: `Dinding` + `JendelaHujan` (belakang), `LantaiRumah` + perabot + tokoh (tengah), `BolamGantung` + pita hitam bawah (depan), `cahaya` di sekitar tokoh.
- Close-up pergelangan/tali: layar gelap di `atas` + `Pergelangan` (lilitan, simpul terbuka, tali jatuh).
- Jumpscare korek/lampu: `cahaya` radius kecil di sekitar nyala, hantu hanya terlihat di dalam lingkaran.
- Hantaman klimaks: hantu `s` 2,4→7,6 dalam 0,32 dtk, getar kamera, kilat putih 0,11 dtk, hitam, dengung.
