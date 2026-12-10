import { getStaticFiles, staticFile } from "remotion";
import { NASKAH } from "./naskah";

// Garis waktu film. Lama shot mengikuti rekaman public/wengi/hitungan-kelima/vo/N.wav bila ada; bila belum, perkiraan.
export type Rentang = { a: number; b: number };
export type Waktu = { shot: Record<string, Rentang>; baris: Record<number, Rentang & { berkas?: string }>; total: number };
export type Suara = Record<number, { durasi: number; berkas: string }>;

const r = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// [shot, sunyi di awal, baris, ekor]
export const SUSUNAN: [string, number, number[], number][] = [
  ["0.1", 0.4, [1], 0], ["0.2", 0, [2], 0.3], ["0.3", 0.2, [5], 0.2], ["0.4", 0.2, [6], 0.3], ["0.5", 0.3, [7], 1.0],
  ["1.1", 1.0, [8], 0.9], ["1.2", 0.5, r(9, 12), 5.0], ["1.3", 3.8, [], 0], ["1.4", 0.8, [13, 14], 1.2], ["1.5", 1.0, [15], 1.8], ["1.6", 0.6, [16], 1.8],
  ["2.0", 5.5, [], 0.5], ["2.1", 0.8, [17, 18], 0.8], ["2.2", 0.3, [19, 20], 0.5], ["2.3", 0.3, [21], 0.6], ["2.4", 1.4, r(22, 27), 0], ["2.5", 0.3, [28], 0.6], ["2.6", 0.4, [29], 2.0],
  ["3.1", 2.6, [30], 1.0], ["3.2", 1.6, r(31, 33), 0.4], ["3.3", 1.0, [34], 1.2], ["3.4", 0.4, [35, 35.5, 36], 0.4], ["3.5", 0.3, [37, 38], 0.5], ["3.6", 0.4, [39], 0.6],
  ["4.1", 1.2, r(40, 42), 0.3], ["4.2", 0.2, [43, 44], 0.3], ["4.3", 0.3, r(45, 48), 0.5], ["4.4", 0.2, [49, 50], 0.4], ["4.5", 0.2, [51, 52], 0],
  ["5.1", 1.6, r(53, 55), 0.4], ["5.2", 0.8, [56, 57], 0.3], ["5.3", 0.2, [58], 0], ["5.4", 0.2, [59], 1.4], ["5.5", 0.6, r(60, 62), 0], ["5.6", 0.2, [63], 0],
  ["6.1", 2.4, r(64, 66), 0.4], ["6.2", 0.3, r(67, 69), 0.3], ["6.3", 0.2, [70, 71], 0.4], ["6.4", 0.8, [72, 73], 0.4], ["6.5", 0.3, [74, 75], 0], ["6.6", 0.3, [76], 3.0],
  ["7.1", 1.4, [77], 0.4], ["7.2", 0.3, [78, 79], 0.4], ["7.3", 0.4, [80], 0], ["7.4", 0.2, [81, 82], 0.4], ["7.5", 1.2, [83], 0], ["7.6", 0.4, [84, 85], 0],
  ["8.1", 1.6, [86, 87], 0.8], ["8.2", 1.8, r(88, 90), 0],
  ["9.1", 3.6, [91, 92], 0.6], ["9.2", 0.3, [93], 0], ["9.3", 0.2, r(94, 96), 0.2], ["9.4", 0.2, [97], 0.5], ["9.5", 1.4, [98], 0.8],
  ["10.1", 1.2, [99, 100], 0], ["10.2", 0.2, r(101, 103), 0], ["10.3", 7.0, [], 0], ["10.4", 0.4, [104], 0], ["10.5", 3.2, [], 0], ["10.6", 0.4, r(105, 107), 0], ["10.7", 0.3, [108, 109], 0.4], ["10.8", 0.2, [110], 0],
  ["11.1", 0.8, [111], 1.0], ["11.2", 0.6, [112], 0], ["11.3", 1.2, [113], 0],
  ["12.1", 2.0, [114, 115], 0.6], ["12.2", 0.4, [116], 0], ["12.3", 0.4, [117], 0], ["12.4", 0.4, [118], 4.0],
];

export const susun = (suara: Suara): Waktu => {
  const w: Waktu = { shot: {}, baris: {}, total: 0 };
  let t = 0;
  SUSUNAN.forEach(([id, awal, daftar, ekor]) => {
    const a = t;
    t += awal;
    daftar.forEach((no, i) => {
      const b = NASKAH[no];
      t += b.sebelum;
      const lama = suara[no]?.durasi ?? b.kira;
      w.baris[no] = { a: t, b: t + lama, berkas: suara[no]?.berkas };
      t += lama + b.sesudah + (i < daftar.length - 1 ? 0.4 : 0);
    });
    t += ekor;
    w.shot[id] = { a, b: t };
  });
  w.total = t;
  return w;
};

export const ukur = async (): Promise<Suara> => {
  const ada = getStaticFiles().map((f) => f.name.split(String.fromCharCode(92)).join("/"));
  const hasil: Suara = {};
  await Promise.all(
    Object.keys(NASKAH).map(async (n) => {
      const berkas = `wengi/hitungan-kelima/vo/${Number(n) === 35.5 ? "35a" : n}.wav`;
      if (!ada.includes(berkas)) return;
      const durasi = await new Promise<number>((ok, gagal) => {
        const a = new window.Audio();
        a.preload = "metadata";
        a.onloadedmetadata = () => ok(a.duration);
        a.onerror = () => gagal(new Error(`Tidak bisa membaca ${berkas}`));
        a.src = staticFile(berkas);
      });
      hasil[Number(n)] = { durasi, berkas };
    }),
  );
  return hasil;
};
