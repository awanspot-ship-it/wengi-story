import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { GEMA, kataDi } from "./kata";
// JADWAL penuh (termasuk baris ulangan "19a@kail") hanya dibaca saat render, jadi impor melingkar dengan Film aman
import { JADWAL } from "./Film";

// Jadwal suara Kebun Cemara (milik sesi Suara). Film.tsx hanya memanggil <SuaraFilm>.
// VO: potongan per baris (out/kebun-cemara/suara/potong_vo.py, loudnorm -19 LUFS), diputar VOL_VO.
// Gema (buat_gema.py) = pantulan saja, diputar bersama VO kering.
// Ambien + SFX dari tabel S01-S37 shot.md; berkas di public/audio (sumber: public/audio/SUMBER.md).
// Waktu bunyi ditempel ke kata rekaman (kataDi) atau ke angka gerak di shot.tsx (disebut di komentar);
// bila Visual mengubah angka gerak itu, angka di sini ikut diubah.
// Volume belum dinilai telinga: ambien ±-37 LUFS efektif (VO ±-23), SFX ±-32. "Masih keras" = kali 0,6.
export const FPS = 30;
export const VOL_VO = 0.65;
const VO = "wengi/kebun-cemara/vo/";
const A = "audio/";

export type JadwalSuara = { id: string; a: number; b: number; baris: Record<string, { a: number; b: number }> }[];

type Sfx = { src: string; t: number; vol: number; dari?: number; lama?: number };
// pudar: lama pudar keluar (dtk, bawaan 1,5); redup: [mulai, selesai, faktor] dalam waktu film
type Amb = { src: string; a: number; b: number; vol: number; dari: number; pudar?: number; redup?: [number, number, number][] };
type Vo = { no: string; t: number };

// ---- berkas (LUFS terukur 10 Des) ----
const ANGIN = A + "ambien/angin/angin-semak.mp3"; // S01, -30
const KAMAR = A + "ambien/angin/angin-dalam.mp3"; // S02, -30
const JANGKRIK = A + "ambien/malam/jangkrik-malam.mp3"; // S03, -30
const BURUNG = A + "ambien/pagi/burung-pagi.mp3"; // S04, -30
const AYAM = A + "sfx/hewan/ayam-kokok.wav"; // S04, -20
const BUS = A + "sfx/kendaraan/bus-halte.wav"; // S05, -30 (bagian bus mendekat ±28 dtk)
const MOTOR = A + "sfx/kendaraan/motor.wav"; // S06, -22
const MOTOR_PERGI = A + "sfx/kendaraan/motor-pergi-kanan.wav"; // S06 turunan stereo (buat_motor_pergi.py), -19,5
const LANGKAH_ASPAL = A + "sfx/langkah/langkah.wav"; // sepatu di batu, -35 (dipakai untuk aspal)
const KERIKIL = A + "sfx/langkah/langkah-kerikil.wav"; // S07, -45
const PAPAN = A + "sfx/langkah/langkah-papan.wav"; // S08, -36
const LUMPUR = A + "sfx/langkah/langkah-lumpur.wav"; // S29, -37
const TASBIH = A + "sfx/benda/tasbih-klik.wav"; // S09 (sintetik, disetujui user 9 Des)
const TASBIH_GESER = A + "sfx/benda/tasbih-geser.wav";
const AMPLOP = A + "sfx/kertas/kertas-tarik.wav"; // S10
const KETIK = A + "sfx/benda/layar-ketik.wav"; // S11 (sintetik)
const KETUK_LAYAR = A + "sfx/benda/layar-ketuk.wav"; // S11 (sintetik)
const GETAR = A + "sfx/benda/hp-getar.wav"; // S12, -21; dengung 0,25-1,75 dtk dan 5,25-6,75 dtk
const KASUR = A + "sfx/kain/kasur-derit.wav"; // S14 (sintetik)
const SELIMUT = A + "sfx/kain/selimut.wav"; // S14 (sintetik)
const PINTU = A + "sfx/pintu/pintu-derit.wav"; // S15
const BANGKU = A + "sfx/benda/kursi-bambu-derit.wav"; // S16
const GELAS = A + "sfx/benda/gelas-seng-letak.wav"; // S17
const TEGUK = A + "sfx/air/teguk.wav"; // S17, teguk di ±5,8 dtk
const KLIK = A + "sfx/benda/sakelar-klik.wav"; // S18, S28, S37 (klik pertama di 0 dtk)
const SEKOP = A + "sfx/tanah/sekop-gali.wav"; // S19, S31, hantaman di ±1,25 dtk
const TIKAR = A + "sfx/tanah/tikar-diseret.wav"; // S20 (sintetik)
const TIMBUN = A + "sfx/tanah/timbun.wav"; // S21
const NAPAS = A + "sfx/napas/napas.wav"; // S22, S26
const LENTERA = A + "sfx/benda/gagang-derit.wav"; // S23
const KETUK = A + "sfx/pintu/ketuk-kaca.wav"; // S24, satu ketukan 0,15-0,33 dtk
const RITSLETING = A + "sfx/kain/ritsleting.wav"; // S25
const LIPAT = A + "sfx/kain/baju-lipat.wav"; // S25 (sintetik)
const NADA = A + "sfx/telepon/nada-sambung.wav"; // S27, -13 (keras)
const HT = A + "sfx/radio/ht.wav"; // S30
const PETI = A + "sfx/pintu/kunci-peti.wav"; // S32
const UANG = A + "sfx/kertas/kertas-kusut.wav"; // S33
const TANDU = A + "sfx/kain/kain-tandu.wav"; // S34 (sintetik)
const PADAM = A + "sfx/benda/layar-padam.wav"; // S35 (sintetik)
const LACI = A + "sfx/benda/laci-tutup.wav"; // S36

const susun = (jw: JadwalSuara) => {
  const S = (id: string) => jw.find((j) => j.id === id) ?? { a: 0, b: 0 };
  const B = (no: string) => {
    const j = jw.find((x) => x.baris[no]);
    return j ? { a: j.a + j.baris[no].a, b: j.a + j.baris[no].b } : { a: 0, b: 0 };
  };
  const K = (no: string, awalan: string, cadangan: number) => B(no).a + kataDi(no, awalan, cadangan);
  const amb: Amb[] = [];
  const sfx: Sfx[] = [];
  const vo: Vo[] = [];
  const s = (src: string, t: number, vol: number, dari?: number, lama?: number) => sfx.push({ src, t, vol, dari, lama });
  const getar = (t: number, vol = 0.35, lama = 1.5) => s(GETAR, t, vol, 0.25, lama);
  const langkah = (src: string, t: number, lama: number, vol: number, dari = 0) => s(src, t, vol, dari, lama);
  const sekop = (t: number, vol: number) => s(SEKOP, t - 0.1, vol, 1.15, 0.7); // hantaman jatuh di t

  // ---------- KAIL PEMBUKA 0.1 (ulangan 19a, 19b dari adegan 4.6) ----------
  {
    const k = JADWAL[0];
    const kail = (no: string) => ({ a: k.a + k.baris[`${no}@kail`].a, b: k.a + k.baris[`${no}@kail`].b });
    vo.push({ no: "19a", t: kail("19a").a }, { no: "19b", t: kail("19b").a });
    s(GELAS, kail("19a").a + 1.2, 1); // gelas disodorkan (sodor 19a..+1,2)
    s(TEGUK, kail("19b").b + 0.1, 1, 5.75, 1.3); // minum (19b.b+0,1..+1,1)
    s(KLIK, S("0.1").b - 1.25, 0.9, 0, 0.15); // lampu padam (nyala turun d-1,3..d-1,15), lalu hitam sunyi
    amb.push({ src: JANGKRIK, a: S("0.1").a, b: S("0.1").b - 1.1, vol: 0.3, dari: 230, pudar: 0.3 });
  }

  // ---------- AMBIEN ----------
  // S01 angin gunung: adegan 1-2 siang/senja; ikut 4.1-4.5 (sore teras, tidak ada di tabel: pelan)
  amb.push({ src: ANGIN, a: S("1.2").a, b: S("2.5").b, vol: 0.45, dari: 0 });
  amb.push({ src: ANGIN, a: S("4.1").a, b: S("4.5").b, vol: 0.3, dari: 95 });
  // S02 kamar malam
  amb.push({ src: KAMAR, a: S("2.6").a, b: S("2.7").b, vol: 0.35, dari: 0 });
  amb.push({ src: KAMAR, a: S("3.1").a, b: S("3.6").b, vol: 0.35, dari: 20 });
  amb.push({ src: KAMAR, a: S("5.1").a, b: S("5.1").b, vol: 0.3, dari: 60 });
  // 6.6: kamar mengecil menjelang ketukan (ketuk mulai t=9 di shot.tsx)
  amb.push({ src: KAMAR, a: S("6.1").a, b: S("6.6").b, vol: 0.35, dari: 5, redup: [[S("6.6").a + 7.5, S("6.6").a + 15, 0.25]] });
  amb.push({ src: KAMAR, a: S("7.5").a, b: S("7.6").b, vol: 0.35, dari: 70 });
  // S03 jangkrik: berhenti total saat Mbah menoleh (5.5, toleh 0.4 dtk), kembali pelan di 5.6
  amb.push({ src: JANGKRIK, a: S("4.6").a, b: S("4.7").b, vol: 0.4, dari: 0 });
  amb.push({
    src: JANGKRIK, a: S("5.2").a, b: S("5.6").b, vol: 0.45, dari: 40,
    redup: [[S("5.5").a + 0.4, S("5.6").a + 2.5, 0], [S("5.6").a + 2.5, S("5.6").b, 0.5]],
  });
  amb.push({ src: JANGKRIK, a: S("8.1").a, b: S("8.12").b, vol: 0.45, dari: 120 });
  // S01 + S04 pagi: teras rumah Bayu (adegan 7 pagi) dan adegan 9; sunyi sesudah layar padam
  amb.push({ src: BURUNG, a: S("7.1").a, b: S("7.4").b, vol: 0.35, dari: 10 });
  amb.push({ src: ANGIN, a: S("7.1").a, b: S("7.4").b, vol: 0.25, dari: 30 });
  amb.push({ src: BURUNG, a: S("9.1").a, b: S("9.10").a + 1.4, vol: 0.35, dari: 90, redup: [[S("9.8").a, S("9.10").a + 1.4, 0.45]] });
  amb.push({ src: ANGIN, a: S("9.1").a, b: S("9.10").a + 1.4, vol: 0.3, dari: 76, redup: [[S("9.8").a, S("9.10").a + 1.4, 0.45]] });
  s(AYAM, S("7.1").a + 1.2, 0.07);
  s(AYAM, S("9.1").a + 2.0, 0.06);

  // ---------- ADEGAN 1 ----------
  s(KETIK, S("1.2").a + 0.8, 1, 0, 2.2); // gulir Facebook
  s(BUS, S("1.3").a, 0.85, 28, S("1.3").b - S("1.3").a); // bus berhenti 0-2,2 dtk
  langkah(KERIKIL, S("1.3").a + 3.2, 2.8, 1); // Bayu berjalan 3,2-6,0
  langkah(LANGKAH_ASPAL, S("1.3").a + 3.0, 3.0, 0.5, 6); // Harjo turun bus, berjalan ke kiri 3,0-6,0 (lebih jauh)

  // ---------- ADEGAN 2 (urutan 2.1 -> 2.3 -> 2.2) ----------
  s(MOTOR, S("2.1").a, 0.22, 1, S("2.1").b - S("2.1").a); // motor langsam menunggu di jalan raya
  langkah(LANGKAH_ASPAL, S("2.1").a + 1.0, 2.4, 0.8, 2); // Harjo ke motor 1,0-3,4
  s(SELIMUT, S("2.1").a + 3.4, 0.6); // naik jok (kain, badan motor bergoyang)
  s(MOTOR, S("2.1").a + 3.4, 0.18, 6.5, 0.8); // mesin terayun sedikit saat jok diduduki
  s(MOTOR_PERGI, S("2.3").a, 0.25); // berangkat, melaju, menjauh ke kanan (keluar ±5,3 dtk)
  s(KETIK, S("2.2").a + 0.6, 1, 0.3, 2); // catatan nama kesembilan
  langkah(KERIKIL, S("2.4").a, 1.8, 1, 4); // Bayu masuk halaman 0-1,8
  s(TASBIH, S("2.4").a + 2.3, 0.7);
  s(AMPLOP, B("8").a + 0.8, 1); // amplop disodorkan (sodor 8.a+0.4..1.2)
  s(TASBIH, B("8").b + 0.5, 0.7);
  s(TASBIH, S("2.5").a + 0.2, 0.6);
  s(TASBIH, B("9a").b + 0.4, 0.7);
  s(KETUK_LAYAR, B("9b").a + 2.6, 1); // hapus komentar (shot 2.6: hapus 9b.a+2.6)
  s(LACI, S("2.7").a + 2.45, 0.8); // laci menutup 2,2-2,7
  s(KLIK, S("2.7").a + 3.4, 0.8, 0, 0.15); // lampu meja padam 3,4

  // ---------- ADEGAN 3 ----------
  getar(S("3.1").a + 0.05, 0.35, 1.55); // HP bergetar 0-3,2
  getar(S("3.1").a + 1.65, 0.35, 1.55);
  s(KASUR, S("3.1").a + 3.0, 0.9); // Bayu bangun 3,0
  s(SELIMUT, S("3.1").a + 3.2, 0.9);
  getar(S("3.2").a + 0.45, 0.3, 0.5); // pesan arwah (kilas 0,5)
  s(KETIK, B("13").a, 1, 0, 2.4); // membalas
  getar(S("3.4").a + 0.85, 0.3, 0.5); // pesan arwah (kilas 0,9)
  s(KETUK_LAYAR, S("3.6").a + 0.5, 1); // mematikan layar
  s(SELIMUT, S("3.6").a + 1.6, 0.7);

  // ---------- ADEGAN 4 ----------
  langkah(KERIKIL, S("4.1").a, 2.2, 1, 8); // Harjo di halaman 0-2,2, lalu potong ke sudah duduk
  s(BANGKU, S("4.1").a + 2.4, 0.9); // duduk 2,2-2,7
  langkah(PAPAN, B("16").a - 0.8, 0.8, 0.8, 2); // Mbah keluar pintu
  s(TASBIH, B("16").b + 0.3, 0.6);
  s(TASBIH, B("17").b + 0.5, 0.6);
  s(TASBIH, B("19").b + 0.2, 0.6);
  langkah(PAPAN, S("4.5").a + 1.6, 1, 0.8, 4); // Mbah masuk 1,6-2,6
  s(BANGKU, S("4.5").a + 2.15, 0.8); // Harjo berdiri
  langkah(PAPAN, S("4.5").a + 2.3, 2.1, 0.8, 1); // Harjo menuju pintu 2,2-4,4
  s(PINTU, S("4.5").a + 4.2, 0.7);
  s(GELAS, B("19a").a + 1.2, 1); // gelas disodorkan (sodor 19a.a..+1,2)
  s(TEGUK, B("19c").a + 0.25, 1, 5.75, 1.3); // minum (19c.a..+1,2)
  s(KLIK, S("4.6").b - 1.0, 0.9, 0, 0.15); // lampu kamar padam (nyala turun d-1,0)
  langkah(KERIKIL, S("4.7").a + 0.8, 2.2, 1, 12); // Bayu pulang 0,8-3,0
  langkah(KERIKIL, S("4.7").a + 4.6, 2.9, 0.8, 15); // 4,6-7,5

  // ---------- ADEGAN 5 ----------
  s(KASUR, S("5.1").a + 0.8, 0.7);
  { // "Lalu terdengar bunyi itu": cangkul jauh dan teratur sampai akhir 5.2
    const mulai = K("21", "bunyi", 4.85) + 0.6;
    for (let t = mulai; t < S("5.2").b - 0.3; t += 1.85) sekop(t, t < S("5.1").b ? 0.35 : 0.5);
  }
  langkah(KERIKIL, S("5.2").a + 0.1, S("5.2").b - S("5.2").a - 0.7, 0.8, 3); // Bayu mendekat
  s(LENTERA, S("5.3").a + 0.4, 0.35, 2, 3);
  for (let t = S("5.3").a + 0.2; t < S("5.3").b - 1.8; t += 2.9) s(TIKAR, t, 1, 0, Math.min(3, S("5.3").b - 1.8 - t));
  sekop(S("5.4").a + 0.92, 0.8); // cangkul turun di 0,92 dan 2,77 (sin 3,4t)
  sekop(S("5.4").a + 2.77, 0.8);
  s(TIMBUN, S("5.4").a + 3.3, 0.9, 10, 1.6); // menimbun, menancap bibit 3,3-4,9
  s(LENTERA, S("5.5").a + 0.4, 0.45, 6, 1.2); // menoleh, jangkrik berhenti
  s(NAPAS, S("5.6").a + 0.3, 0.35, 22, 3); // napas tertahan
  s(TASBIH, K("24", "satu", 4.84) + 0.75, 0.75); // "Tasbih itu berbunyi satu kali"
  for (let t = K("24", "bekerja", 7.44) + 0.7; t < S("5.6").b - 0.2; t += 1.85) sekop(t, 0.6);

  // ---------- ADEGAN 6 ----------
  // HP tergeletak di MEJA kayu (6.1, 6.5): getar.wav memang direkam di meja kayu; dibuat lebih keras dari 3.1 (kasur)
  for (let t = S("6.1").a + 0.1; t < S("6.1").b - 0.2; t += 1.5) getar(t, 0.45, Math.min(1.5, S("6.1").b - t));
  getar(B("26").a - 0.05, 0.42, 0.6); // tiga pesan (shot 6.2: 26.a, 27.a, 27.b-0,4)
  getar(B("27").a - 0.05, 0.42, 0.6);
  getar(B("27").b - 0.45, 0.42, 0.6);
  getar(S("6.4").a + 0.35, 0.42, 0.6); // pesan (kilas 0,3)
  s(KASUR, S("6.5").a + 0.2, 0.8); // bangkit 0,2-1,4
  getar(B("28b").a - 0.1, 0.45, 0.6);
  s(KETIK, S("6.6").a + 0.5, 1, 0, 3); // menggulir catatan nama 0,5-4
  for (let i = 0; i < 9; i++) s(KETUK, S("6.6").a + 9 + i * 0.55, 0.7, 0.15, 0.2); // ketukan jendela (shot 6.6: 9 + i*0,55)

  // ---------- ADEGAN 7 ----------
  s(PINTU, S("7.1").a + 0.1, 0.6); // pintu rumah Bayu
  langkah(KERIKIL, S("7.1").a, 2.6, 1, 6); // Mbah datang 0-2,6
  s(TASBIH_GESER, S("7.1").a + 0.4, 0.6); // tasbih lalu berhenti
  s(NAPAS, S("7.1").a + 2.6, 0.35, 40, 1.8); // mengendus 2,6-3
  getar(S("7.5").a + 0.25, 0.3, 0.6); // pesan Wawan
  s(PINTU, S("7.5").a + 0.05, 0.4); // pintu kamar ditutup
  s(LIPAT, S("7.6").a + 0.6, 0.9); // berkemas
  s(LIPAT, S("7.6").a + 2.4, 0.8);
  s(RITSLETING, K("34b", "resleting", 6.05) + 0.2, 0.9);
  getar(B("34b").a + 5.5, 0.35, 1.4); // getar satu kali (shot 7.6: 34b.a + 5,5)

  // ---------- ADEGAN 8 ----------
  s(KLIK, S("8.1").a + 0.3, 0.8, 0, 0.15); // senter menyala 0,3
  langkah(KERIKIL, S("8.1").a + 0.2, S("8.1").b - S("8.1").a - 1.2, 0.8, 9);
  for (const m of [1.0, 5.0, 9.0, 10.5, 12.0, 13.5, 15.0, 16.5, 18.0]) getar(S("8.2").a + m - 0.05, 0.38, 0.6); // shot 8.2: muncul
  s(NAPAS, S("8.4").a + 0.2, 0.3, 50, 1.2); // tersentak
  s(LENTERA, S("8.6").a + 0.3, 0.35, 0, S("8.6").b - S("8.6").a - 0.5);
  langkah(KERIKIL, S("8.6").a + 0.3, S("8.6").b - S("8.6").a - 0.6, 0.7, 16);
  s(TASBIH, K("36a", "bersama", 3.77) - 0.6, 0.7); // "bunyi tasbih yang ia kenal"
  s(TASBIH, B("36a").b + 0.4, 0.6);
  s(TASBIH, S("8.7").a + 0.3, 0.6);
  s(LENTERA, S("8.7").a + 0.2, 0.3, 9, 2);
  s(NAPAS, S("8.8").a + 0.2, 0.35, 60, Math.max(0.5, B("36d").b - 0.6 - S("8.8").a - 0.2)); // mengendus
  langkah(KERIKIL, B("36d").b - 0.6, S("8.8").b - B("36d").b + 0.4, 0.7, 2); // mundur
  s(KLIK, B("36e").b - 1.2, 0.8, 0, 0.15); // senter mati (36e.b-1,2)
  s(KETUK_LAYAR, S("8.10").a + 0.1, 1); // menekan nomor Wawan
  s(NADA, S("8.10").a + 0.4, 0.08, 0, S("8.11").b - S("8.10").a - 0.4); // nada sambung di bawah suara Harjo
  s(KLIK, S("8.12").a + 0.1, 0.6, 0, 0.15); // tersambung

  // ---------- ADEGAN 9 ----------
  for (const [d, v] of [[0, 1], [2.5, 0.8], [5, 0.7]]) langkah(LUMPUR, S("9.1").a + 0.4 + d * 0.1, 4.1, v, d);
  s(HT, S("9.1").a + 1, 0.25, 0, S("9.2").b - S("9.1").a - 1);
  for (const t of [0.49, 2.45, 4.41]) sekop(S("9.3").a + t, 0.7); // cangkul polisi (sin 3,2t)
  s(PETI, S("9.5").a + 0.3, 0.5, 0.5, 1.4); // kunci dibuka, tutup naik 0,6-1,4
  s(UANG, S("9.5").a + 1.3, 0.8); // uang mainan 1,2-3,5
  s(TANDU, S("9.5").a + 3.0, 0.9); // tandu dan polisi masuk 3,0
  langkah(LUMPUR, S("9.5").a + 3.0, S("9.5").b - S("9.5").a - 3, 0.8, 0);
  s(HT, S("9.5").a + 0.5, 0.2, 12, S("9.5").b - S("9.5").a - 0.5);
  langkah(KERIKIL, S("9.6").a + 0.3, S("9.6").b - S("9.6").a - 0.3, 0.9, 5); // Mbah digiring
  langkah(LUMPUR, S("9.7").a + 0.3, S("9.7").b - S("9.7").a - 0.3, 0.7, 4); // Bayu dibawa
  s(PADAM, S("9.10").a + 1.2, 1); // layar HP Wawan padam, lalu sunyi
  // 9.11 ekor penutup: sesudah hening, pagi sangat pelan, habis tepat di akhir film
  {
    const a = Math.max(S("9.10").a + 2.6, S("9.11").a);
    const b = S("9.11").b;
    amb.push({ src: BURUNG, a, b, vol: 0.14, dari: 170, pudar: b - a - 1.5 });
    amb.push({ src: ANGIN, a, b, vol: 0.1, dari: 150, pudar: b - a - 1.5 });
  }
  return { amb, sfx, vo };
};

const redupDi = (r: Amb["redup"], T: number) => {
  let k = 1;
  for (const [a, b, v] of r ?? []) {
    const masuk = Math.min(1, Math.max(0, (T - a) / 0.4));
    const keluar = Math.min(1, Math.max(0, (b - T) / 0.4));
    k *= 1 - (1 - v) * Math.min(masuk, keluar);
  }
  return k;
};

export const SuaraFilm: React.FC<{ jadwal: JadwalSuara }> = ({ jadwal }) => {
  const { amb, sfx, vo } = React.useMemo(() => susun(jadwal), [jadwal]);
  const f = (t: number) => Math.round(t * FPS);
  return (
    <>
      {jadwal.flatMap((j) =>
        Object.entries(j.baris).map(([no, w]) => (
          <Sequence key={`vo${no}`} from={f(j.a + w.a)} layout="none" name={`VO ${no}`}>
            <Audio src={staticFile(`${VO}${no}.wav`)} volume={VOL_VO} />
            {GEMA.includes(no) ? <Audio src={staticFile(`${VO}gema/${no}.wav`)} volume={VOL_VO} /> : null}
          </Sequence>
        )),
      )}
      {vo.map((x) => (
        <Sequence key={`vok${x.no}`} from={f(x.t)} layout="none" name={`VO kail ${x.no}`}>
          <Audio src={staticFile(`${VO}${x.no}.wav`)} volume={VOL_VO} />
        </Sequence>
      ))}
      {amb.map((x, i) => {
        const n = f(x.b - x.a);
        const keluar = Math.max(1, f(x.pudar ?? 1.5));
        return n > 0 ? (
          <Sequence key={`amb${i}`} from={f(x.a)} durationInFrames={n} layout="none" name={`ambien ${x.src.split("/").pop()}`}>
            <Audio
              src={staticFile(x.src)}
              startFrom={f(x.dari)}
              volume={(fr) => x.vol * Math.max(0, Math.min(1, fr / 45, (n - fr) / keluar)) * redupDi(x.redup, x.a + fr / FPS)}
            />
          </Sequence>
        ) : null;
      })}
      {sfx.map((x, i) => {
        const n = x.lama ? Math.max(1, f(x.lama)) : undefined;
        return (
          <Sequence key={`sfx${i}`} from={Math.max(0, f(x.t))} durationInFrames={n} layout="none" name={`sfx ${x.src.split("/").pop()}`}>
            <Audio
              src={staticFile(x.src)}
              startFrom={f(x.dari ?? 0)}
              volume={(fr) => x.vol * (x.dari ? Math.min(1, fr / 4) : 1) * (n ? Math.min(1, (n - fr) / Math.min(12, n / 2)) : 1)}
            />
          </Sequence>
        );
      })}
    </>
  );
};
