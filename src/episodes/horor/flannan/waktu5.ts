import { getStaticFiles, staticFile } from "remotion";
import { kataDi } from "./film/kata";

// Baris adegan 5 (nomor dikunci, lihat out/flannan/naskah.md). jedaAwal/jeda = (jeda N) di naskah.
export type Baris = { no: number; siapa: "NARATOR" | "MOORE" | "LAMONT"; teks: string; jeda?: number; jedaAwal?: number };
export const NASKAH: Baris[] = [
  { no: 45, siapa: "NARATOR", teks: "Malam itu lampu menyala lagi. Hangatnya sampai ke tengkuk, dan untuk pertama kali sejak siang, bahu Moore turun.", jeda: 2 },
  { no: 46, siapa: "LAMONT", teks: "Tadi kau tidak melepas topi, Nak." },
  { no: 47, siapa: "MOORE", teks: "Haruskah?" },
  { no: 48, siapa: "LAMONT", teks: "Lepas topi, putar searah matahari. Nenekku cerewet soal itu." },
  { no: 49, siapa: "MOORE", teks: "Nenekmu pernah ke sini?" },
  { no: 50, siapa: "LAMONT", teks: "Tidak. Dia takut pada Pemburu Ketujuh.", jeda: 1 },
  { no: 51, siapa: "MOORE", teks: "Siapa itu?" },
  { no: 52, siapa: "LAMONT", teks: "Kalau malam ada yang memanggilmu, jangan dijawab.", jedaAwal: 1 },
  { no: 53, siapa: "MOORE", teks: "Kau percaya itu, Lamont?" },
  { no: 54, siapa: "LAMONT", teks: "Aku percaya aku mengantuk." },
  { no: 55, siapa: "MOORE", teks: "Tidurlah. Lampu harus ada yang jaga." },
  { no: 56, siapa: "NARATOR", teks: "Lewat tengah malam, ada yang mengusik sudut matanya. Setitik cahaya di laut barat. Pucat, kebiruan. Ombak naik turun, cahaya itu tidak.", jeda: 2 },
  { no: 57, siapa: "MOORE", teks: "Perahu? Siapa yang berlayar dalam laut begini?", jeda: 2 },
];

export type Suara = { durasi: number; berkas?: string };
export type Waktu = { a: number; b: number; berkas?: string };

// potongan suara final = public/wengi/flannan/vo/NN.wav
export const cariSuara = (no: number) => {
  const ada = getStaticFiles().map((f) => f.name.replace(/\\/g, "/"));
  return [`wengi/flannan/vo/${no}.wav`].find((n) => ada.includes(n));
};

const panjangBerkas = (berkas: string) =>
  new Promise<number>((ok, gagal) => {
    const a = new Audio();
    a.preload = "metadata";
    a.onloadedmetadata = () => ok(a.duration);
    a.onerror = () => gagal(new Error(`Tidak bisa membaca ${berkas}`));
    a.src = staticFile(berkas);
  });

// sementara: perkiraan dari jumlah kata (±2,2 kata per detik)
const perkiraan = (b: Baris) => 0.45 + b.teks.split(/\s+/).length / 2.2; // hanya bila berkas suara tidak ada

export const ukurSuara = () =>
  Promise.all(
    NASKAH.map(async (b): Promise<Suara> => {
      const berkas = cariSuara(b.no);
      return berkas ? { durasi: await panjangBerkas(berkas), berkas } : { durasi: perkiraan(b) };
    }),
  );

export const SUARA_SEMENTARA: Suara[] = [{ durasi: 11.89 }, { durasi: 2.14 }, { durasi: 0.9 }, { durasi: 4.75 }, { durasi: 1.34 }, { durasi: 3.06 }, { durasi: 0.81 }, { durasi: 3.02 }, { durasi: 1.52 }, { durasi: 1.79 }, { durasi: 3.0 }, { durasi: 15.46 }, { durasi: 4.38 }]; // panjang rekaman 45-57

// detik di dalam potongan suara (diukur dari jeda rekaman), dipakai gestur dan pergantian subtitle
export const KATA = {
  bahuTurun: kataDi(45, "bahu", 7.8), // 45 "bahu Moore turun"
  putarMulai: kataDi(48, "putar", 1.55), // 48 "putar searah matahari"
  putarSelesai: kataDi(48, "putar", 1.55) + 1.6,
  mengusik: kataDi(56, "mengusik", 1.9), // 56 "ada yang mengusik"
  setitik: kataDi(56, "seti", 3.8), // 56 "Setitik cahaya"
};

export const T1 = 5; // lama shot 5.1 (L1, lampu menyala)

// susun garis waktu adegan dari panjang tiap potongan
export const susun = (suara: Suara[]) => {
  const w: Record<number, Waktu> = {};
  let t = T1 + 0.9;
  NASKAH.forEach((b, i) => {
    t += b.jedaAwal ?? 0;
    w[b.no] = { a: t, b: t + suara[i].durasi, berkas: suara[i].berkas };
    t += suara[i].durasi + (b.jeda ?? (suara[i].durasi < 1.2 ? 0.75 : 0.4)); // baris sangat pendek: beri waktu gesturnya
    if (b.no === 54) t += 0.9; // Lamont menguap dulu sebelum Moore menjawab
    if (b.no === 55) t += 2.4; // Lamont turun tangga
  });
  const total = t + 1;
  const shot = {
    s1: 0,
    s2: T1,
    s3: w[46].a - 0.25,
    s4: w[50].a - 0.25,
    s5: w[51].a - 0.25,
    s6: w[53].a - 0.25,
    s7: w[56].a - 0.5,
    s8: w[57].a - 0.3,
    akhir: total,
  };
  return { w, shot, total };
};
export type Garis = ReturnType<typeof susun>;
