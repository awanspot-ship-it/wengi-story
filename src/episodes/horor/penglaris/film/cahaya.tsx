// Sumber cahaya tiap lokasi dan waktu (koordinat dunia). Digambar "screen" di atas latar dan tokoh.
import React from "react";
import { Benda } from "./efek";
import { Lokasi, Waktu } from "./dasar";

export type Lampu = {
  x: number; y: number; r: number; warna: string; a: number;
  api?: boolean; // berkedip
  lentera?: number; // tinggi gantung: gambar lentera di titik ini (lebar)
  matahari?: boolean; // hanya cahaya, tidak menentukan arah garis tepi tokoh
};

const AMBER = "#ff9d3c";
const teplok = (a: number): Lampu => ({ x: 1272, y: 488, r: 520, warna: AMBER, a, api: true });
const pasar = (a: number): Lampu[] => [
  { x: 882, y: 430, r: 340, warna: AMBER, a, api: true }, // petromaks kantor (sudah ada di lukisan)
  { x: 1852, y: 608, r: 260, warna: "#ff8a35", a: a * 0.7, api: true, lentera: 30 },
];

export const SUMBER: Partial<Record<`${Lokasi}_${Waktu}`, Lampu[]>> = {
  L1_pagi: [...pasar(0.34)],
  L1_pagigelap: [...pasar(0.6)],
  L1_sore: [{ x: 1383, y: 462, r: 700, warna: "#ff7a2e", a: 0.55, matahari: true }, ...pasar(0.3)],
  L1_malam: [{ x: 620, y: 110, r: 620, warna: "#7c5cff", a: 0.22, matahari: true }, ...pasar(0.62)],
  L1_malamgelap: [{ x: 620, y: 110, r: 600, warna: "#6c48e0", a: 0.16, matahari: true }, { x: 882, y: 430, r: 340, warna: AMBER, a: 0.4, api: true }],
  L2_malam: [teplok(0.62), { x: 2360, y: 520, r: 430, warna: "#8260ff", a: 0.34, matahari: true }],
  L2_pagigelap: [teplok(0.45)],
  L2b_pagigelap: [
    { x: 2030, y: 520, r: 380, warna: AMBER, a: 0.55, api: true, lentera: 40 },
  ],
  L3_sore: [
    { x: 2320, y: 360, r: 620, warna: "#ffa04a", a: 0.42, matahari: true },
    { x: 1795, y: 552, r: 420, warna: AMBER, a: 0.5, api: true, lentera: 40 },
    { x: 330, y: 420, r: 380, warna: "#d8622a", a: 0.25, matahari: true },
  ],
  L4_sore: [
    { x: 515, y: 690, r: 560, warna: "#ff6a1e", a: 0.6, api: true },
    { x: 2168, y: 300, r: 520, warna: "#ffb36a", a: 0.38, matahari: true },
  ],
  L4_sepia: [{ x: 2168, y: 300, r: 640, warna: "#ffd9a0", a: 0.4, matahari: true }],
};

const kedip = (l: Lampu, t: number, i: number) => (l.api ? 1 + Math.sin(t * 11 + i * 2) * 0.05 + Math.sin(t * 6.3 + i) * 0.05 : 1);

// jari-jari dipersempit supaya cahaya hanya kolam kecil, sisanya gelap
export const sumber = (lok: Lokasi, waktu: Waktu) =>
  (SUMBER[`${lok}_${waktu}`] ?? []).map((l) => (l.matahari ? { ...l, r: l.r * 0.55, a: l.a * 0.8 } : { ...l, r: l.r * 0.52 }));

// lentera gantung dan titik nyala, digambar di belakang tokoh
export const Lentera: React.FC<{ lampu: Lampu[] }> = ({ lampu }) => (
  <>
    {lampu.filter((l) => l.lentera).map((l, i) => (
      <Benda key={i} n="lentera" x={l.x} y={l.y + l.lentera! * 1.1} l={l.lentera!} gelap={1.2} />
    ))}
    {lampu.filter((l) => l.api).map((l, i) => (
      <circle key={`n${i}`} cx={l.x} cy={l.y} r={5} fill={l.warna} opacity={0.9} />
    ))}
  </>
);

export const Sinar: React.FC<{ lampu: Lampu[]; t: number; id: string }> = ({ lampu, t, id }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {lampu.map((l, i) => {
      const k = kedip(l, t, i);
      const n = `sinar-${id}-${i}`;
      return (
        <g key={i}>
          <radialGradient id={n}>
            <stop offset="0%" stopColor={l.warna} stopOpacity={Math.min(1, l.a * k)} />
            <stop offset="35%" stopColor={l.warna} stopOpacity={l.a * k * 0.5} />
            <stop offset="100%" stopColor={l.warna} stopOpacity={0} />
          </radialGradient>
          <ellipse cx={l.x} cy={l.y} rx={l.r * k} ry={l.r * (l.matahari ? 0.6 : 0.85) * k} fill={`url(#${n})`} />
        </g>
      );
    })}
  </g>
);

// Seberapa pekat gelapnya tiap waktu (0 = tidak digelapkan). Angka ini pengatur utama suasana remang.
export const GELAP: Record<Waktu, number> = { pagi: 0.55, sore: 0.52, pagigelap: 0.52, malam: 0.5, malamgelap: 0.28, sepia: 0.4 };

// Lapisan gelap di atas latar dan tokoh, berlubang di sekitar sumber cahaya.
export const Gelap: React.FC<{ lampu: Lampu[]; waktu: Waktu; t: number; id: string }> = ({ lampu, waktu, t, id }) => (
  <g>
    <mask id={`gelap-${id}`} maskUnits="userSpaceOnUse" x={0} y={0} width={2546} height={1080}>
      <rect width={2546} height={1080} fill="#fff" />
      {lampu.map((l, i) => {
        const k = kedip(l, t, i);
        const n = `lubang-${id}-${i}`;
        const buka = l.matahari ? 0.45 : 0.85;
        return (
          <g key={i}>
            <radialGradient id={n}>
              <stop offset="0%" stopColor="#000" stopOpacity={buka} />
              <stop offset="45%" stopColor="#000" stopOpacity={buka * 0.55} />
              <stop offset="100%" stopColor="#000" stopOpacity={0} />
            </radialGradient>
            <ellipse cx={l.x} cy={l.y + (l.matahari ? 0 : 120)} rx={l.r * k} ry={l.r * (l.matahari ? 0.6 : 1) * k} fill={`url(#${n})`} />
          </g>
        );
      })}
    </mask>
    <rect width={2546} height={1080} fill="#0d0524" opacity={GELAP[waktu]} mask={`url(#gelap-${id})`} />
  </g>
);

// Shot dekat yang lampunya di luar layar: beri pendar dari sisi layar, searah lampu terdekat.
export const pendarDekat = (lampu: Lampu[], [cx, cy, z]: [number, number, number]): Lampu[] => {
  const lebar = 960 / z;
  const api = lampu.filter((l) => !l.matahari);
  if (z < 2 || !api.length || api.some((l) => Math.abs(l.x - cx) < lebar * 1.15)) return lampu;
  const l = api.reduce((a, b) => (Math.abs(b.x - cx) < Math.abs(a.x - cx) ? b : a));
  const sisi = l.x > cx ? 1 : -1;
  return [...lampu, { x: cx + sisi * lebar * 0.9, y: cy - 180 / z, r: lebar * 0.95, warna: l.warna, a: Math.min(0.38, l.a) }];
};

const BOHLAM = "#ffb257"; // lampu biasa

// Warna suasana tiap adegan: [warna lampu, warna langit/kabut]. Ganti di sini.
const SUASANA: Record<string, [string, string]> = {
  "1": [BOHLAM, "#d0213c"],
  "2": [BOHLAM, "#6a3cff"],
  "3": [BOHLAM, "#c01e3a"],
  "3B": [BOHLAM, "#2fbf8a"],
  "4": [BOHLAM, "#3a5cff"],
  "5": [BOHLAM, "#7a2cff"],
  "6": ["#35d07a", "#7a2cff"],
  "7": [BOHLAM, "#6a3cff"],
  "8": [BOHLAM, "#2f6bff"],
  "9": [BOHLAM, "#8a2cff"],
  "9B": ["#ff2620", "#6a1cc0"],
  "10": [BOHLAM, "#5a38d0"],
  "11": ["#ff5a1e", "#9a2cff"],
  "12": ["#ff6a30", "#b0204a"],
  "13": [BOHLAM, "#2fcf7a"],
  "13B": [BOHLAM, "#7a4cff"],
  "14": [BOHLAM, "#7a2cff"],
  "15": ["#ff3a1c", "#5a2cd0"],
  "16": ["#e8462c", "#7a30e0"],
  "17": [BOHLAM, "#9a5cd8"], // lega, paling hangat
  "18": [BOHLAM, "#d0213c"],
};

export const suasana = (lampu: Lampu[], id: string, waktu: Waktu): Lampu[] => {
  const warna = SUASANA[id.split(".")[0]];
  if (!warna || waktu === "sepia") return lampu; // kenangan tetap sepia
  const [lamp, langit] = warna;
  return [
    ...lampu.map((l) => (l.matahari ? { ...l, warna: langit, a: Math.min(0.75, l.a * 1.35) } : { ...l, warna: lamp })),
  ];
};

// redup = seberapa jauh warna tokoh ditarik ke warna bayangan waktu itu (nada)
export const TERANG: Record<Waktu, { redup: number; rim: string; bayang: number; nada: string }> = {
  pagi: { redup: 0.34, rim: "#d8b8d0", bayang: 0.45, nada: "#1a0e34" },
  sore: { redup: 0.32, rim: "#e8904a", bayang: 0.45, nada: "#260c1c" },
  pagigelap: { redup: 0.44, rim: "#b09ad8", bayang: 0.4, nada: "#140a2c" },
  malam: { redup: 0.46, rim: "#a08cd8", bayang: 0.45, nada: "#12082a" },
  malamgelap: { redup: 0.5, rim: "#e8904a", bayang: 0.5, nada: "#0e0624" },
  sepia: { redup: 0.26, rim: "#d8b078", bayang: 0.35, nada: "#20140a" },
};
