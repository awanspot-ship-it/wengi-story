import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { Film } from "./waktu";

// Ambien dari rekaman asli CC0 (public/audio/SUMBER.md), berkas sudah ±-30 LUFS.
// Angka = volume per shot; narasi (volume 0.65) efektif ±-23 LUFS, jadi 0.5 ≈ 13 dB di bawahnya.
// Tiap rentang menyambung diputar dari bagian berkas yang berbeda, tanpa loop.
type Nama = "karang" | "tebing" | "angin-dalam" | "siulan";
const PANJANG: Record<Nama, number> = { karang: 348, tebing: 332, "angin-dalam": 112, siulan: 105 };
const AWAL: Record<Nama, number> = { karang: 36, tebing: 2, "angin-dalam": 1, siulan: 30 };

const LEVEL: Record<Nama, Record<string, number>> = {
  karang: {
    "1.2": 0.6, "1.3": 0.55, "1.4": 0.4,
    "2.1": 0.8, "2.2": 0.45, "2.3": 0.55, "2.4": 0.45, "2.5": 0.5, "2.6": 0.55, "2.7": 0.5,
    A5_1: 0.5,
    "7.1": 0.3, "7.2": 0.14,
    "9.1": 0.6, "9.2": 0.45, "9.3": 0.45, "9.4": 0.8, "9.5": 0.55,
  },
  tebing: {
    "1.1": 0.45,
    "3.1": 0.55, "3.2": 0.5, "3.3": 0.4, "3.4": 0.5,
    "4.1": 0.65, "4.2": 0.45, "4.3": 0.65, "4.4": 0.3, "4.5": 0.55, "4.6": 0.45,
    "7.13": 0.7, "7.14": 0.35,
    "8.1": 0.55, "8.2": 0.35, "8.3": 0.4, "8.4": 0.35, "8.5": 0.65,
  },
  "angin-dalam": {
    "3.5": 0.5, "3.6": 0.35, "3.7": 0.05, "3.8": 0.3, "3.9": 0.35, "3.10": 0.45, "3.11": 0.45, "3.12": 0.3, "3.13": 0.2,
    A5: 0.3,
    "6.1": 0.25, "6.2": 0.22,
  },
  siulan: {
    "1.1": 0.35, "1.4": 0.3,
    "7.1": 0.4, "7.3": 0.12,
    "7.11": 0.3, "7.12": 0.25, "7.13": 0.4,
  },
};

type Bagian = { id: string; a: number; b: number };

// A5 dipecah: shot 5.1 di luar (laut), sisanya di ruang lampu
const bagianFilm = (F: Film): Bagian[] =>
  F.shots.flatMap((s) => (s.id === "A5" ? [{ id: "A5_1", a: s.a, b: s.a + F.a5.G.shot.s2 }, { id: "A5", a: s.a + F.a5.G.shot.s2, b: s.b }] : [s]));

export const Ambien: React.FC<{ F: Film; fps: number }> = ({ F, fps }) => {
  const bagian = bagianFilm(F);
  return (
    <>
      {(Object.keys(LEVEL) as Nama[]).flatMap((nama) => {
        const level = (t: number) => LEVEL[nama][bagian.find((s) => t >= s.a && t < s.b)?.id ?? ""] ?? 0;
        // rentang shot berurutan yang memakai berkas ini
        const rentang: { a: number; b: number }[] = [];
        bagian.forEach((s) => {
          if (!LEVEL[nama][s.id]) return;
          const akhir = rentang[rentang.length - 1];
          if (akhir && s.a - akhir.b < 0.05) akhir.b = s.b;
          else rentang.push({ a: s.a, b: s.b });
        });
        let posisi = AWAL[nama];
        return rentang.map((r, i) => {
          const lama = r.b - r.a;
          if (posisi + lama > PANJANG[nama]) posisi = AWAL[nama];
          const mulai = posisi;
          posisi += lama + 3;
          const volume = (f: number) => {
            const t = r.a + f / fps;
            // rata-rata di sekitar t: perpindahan antar shot jadi landai
            let v = 0;
            for (let n = -3; n <= 3; n++) v += level(Math.max(r.a, Math.min(r.b - 0.01, t + n * 0.25)));
            const tepi = Math.max(0, Math.min(1, (t - r.a) / 1.2, (r.b - t) / 1.2));
            return (v / 7) * tepi;
          };
          return (
            <Sequence key={`${nama}${i}`} from={Math.round(r.a * fps)} durationInFrames={Math.max(1, Math.round(lama * fps))} name={`Ambien ${nama}`}>
              <Audio src={staticFile(`audio/ambien/${nama === "karang" || nama === "tebing" ? "ombak" : "angin"}/${nama}.mp3`)} startFrom={Math.round(mulai * fps)} volume={volume} />
            </Sequence>
          );
        });
      })}
    </>
  );
};
