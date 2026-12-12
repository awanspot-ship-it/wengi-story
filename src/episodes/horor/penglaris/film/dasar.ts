import React from "react";
import { Pose, Spek } from "../tokoh";
import { Mimik } from "../wajah";
import { BARIS } from "./naskah";

export const FPS = 30;
export const LEBAR = 2546; // dunia 21:9
export const TINGGI = 1080;

// Rekaman belum ada: lama baris diperkirakan dari jumlah kata. Setelah wav dipotong, isi VO di sini (detik).
export const VO: Record<number, number> = {};
export const lamaBaris = (n: number) => VO[n] ?? BARIS[n][1].split(/\s+/).length * (BARIS[n][0] === "NARATOR" ? 0.45 : 0.4) + 0.5;

export type Lokasi = "L1" | "L2" | "L2b" | "L3" | "L4";
export type Waktu = "pagigelap" | "pagi" | "sore" | "malam" | "malamgelap" | "sepia";
export const HORIZON: Record<Lokasi, number> = { L1: 500, L2: 450, L2b: 495, L3: 470, L4: 430 };
/** skala rig dari posisi kaki (tinggi orang ≈ (kaki - horizon) × 1,03) */
export const skala = (lok: Lokasi, y: number) => Math.max(0.12, (y - HORIZON[lok]) / 320);

export type Kam = [number, number, number]; // pusat x, pusat y, zoom
/** bidikan orang dari posisi kakinya */
export const bidik = (lok: Lokasi, x: number, y: number, jenis: "jauh" | "penuh" | "setengah" | "wajah", s?: number): Kam => {
  const H = 330 * (s ?? skala(lok, y));
  const [isi, naik] = { jauh: [0.45, 0.5], penuh: [0.76, 0.48], setengah: [1.2, 0.74], wajah: [2.2, 0.86] }[jenis];
  return [x, y - H * naik, Math.max(1, Math.min(4, (1080 * isi) / H))];
};

export type Jalur<T> = T | [number, T][]; // nilai tetap, atau keyframe [bagian shot 0..1, nilai]
export type Aktor = {
  siapa: Spek; x: Jalur<number>; y: Jalur<number>; s?: number; arah?: Jalur<1 | -1>;
  pose?: Pose | [number, Pose][]; mimik?: Mimik | [number, Mimik][];
  baris?: number[]; // baris naskah yang diucapkan (mulut bergerak)
  tanpaBayang?: boolean;
};

export type Konteks = { lok?: Lokasi; t: number; p: number; dur: number; lama: (n: number) => number; mulai: (n: number) => number };
export type Efek = (k: Konteks) => React.ReactNode;
/** benda berurut kedalaman: dasar = garis kaki, digambar di depan tokoh yang kakinya lebih tinggi */
export type Lapis = { dasar: number; gambar: Efek; jauh?: boolean }; // jauh: ikut buram di shot dekat

export type Keadaan = {
  brankas?: "awal" | "kosong" | "isi"; gudang?: "awal" | "celah"; petromaks?: "awal" | "ayun";
  lapak13?: "awal" | "simpul"; pdepan?: "awal" | "buka"; psamping?: "awal" | "celah"; tirai?: "awal" | "sibak";
  rumah?: "buka" | "tutup"; etalase?: "awal"; bukuHilang?: boolean;
};

export type Shot = {
  id: string; baris?: number[]; min?: number; awal?: number; // awal = hening sebelum baris pertama
  kam: Kam | [Kam, Kam];
  aktor?: Aktor[]; lapis?: Lapis[];
  belakang?: Efek; depan?: Efek; layar?: Efek; // layar = koordinat layar 1920x1080
  keadaan?: Keadaan; waktu?: Waktu; lokasi?: Lokasi;
  masuk?: "fade" | "kabut" | "potong";
  sepia?: boolean;
  blur?: boolean; // paksa buram / tajam; bawaan: buram bila dekat dan ada tokoh
};
export type Adegan = { no: string; lokasi: Lokasi; waktu: Waktu; keadaan?: Keadaan; shots: Shot[] };

export type ShotJadi = Shot & {
  lokasi: Lokasi; waktu: Waktu; keadaan: Keadaan; dur: number; frame: number;
  jadwal: Record<number, [number, number]>; keluarFade: boolean;
};

const mulus = (a: number) => a * a * (3 - 2 * a);
export const antara = (a: number, b: number, f: number) => a + (b - a) * f;

export const kameraDi = (kam: Shot["kam"], p: number, t: number): Kam => {
  const gerak = Array.isArray(kam[0]);
  const [a, b] = gerak ? (kam as [Kam, Kam]) : [kam as Kam, kam as Kam];
  const f = mulus(p);
  // shot diam tetap bernapas: dorong sangat pelan
  const z = Math.max(1, Math.min(4, antara(a[2], b[2], f) * (gerak ? 1 : 1 + Math.min(0.05, t * 0.008))));
  return [
    Math.max(960 / z, Math.min(LEBAR - 960 / z, antara(a[0], b[0], f))),
    Math.max(540 / z, Math.min(TINGGI - 540 / z, antara(a[1], b[1], f))),
    z,
  ];
};

export const susun = (daftar: Adegan[]): ShotJadi[] => {
  const hasil: ShotJadi[] = [];
  for (const a of daftar) {
    for (const s of a.shots) {
      let t = s.awal ?? 0.35;
      const jadwal: Record<number, [number, number]> = {};
      for (const n of s.baris ?? []) {
        jadwal[n] = [t, t + lamaBaris(n)];
        t += lamaBaris(n) + 0.25;
      }
      // kecepatan kamera: geser <= 180 px/dtk, zoom <= 0,15 z/dtk
      let gerak = 0;
      if (Array.isArray(s.kam[0])) {
        const [p, q] = (s.kam as [Kam, Kam]).map((k) => kameraDi(k, 0, 0));
        gerak = Math.max(Math.hypot(q[0] - p[0], q[1] - p[1]) / 180, Math.abs(q[2] - p[2]) / 0.15);
      }
      const dur = Math.max(s.min ?? 3, t + 0.3, gerak);
      hasil.push({ ...s, lokasi: s.lokasi ?? a.lokasi, waktu: s.waktu ?? a.waktu, keadaan: { ...a.keadaan, ...s.keadaan }, dur, frame: Math.round(dur * FPS), jadwal, keluarFade: false });
    }
  }
  hasil.forEach((s, i) => { s.keluarFade = hasil[i + 1]?.masuk === "fade" || i === hasil.length - 1; });
  return hasil;
};
