import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EfekFilm } from "../../../characters/siluet/latar";
import { Kam, jepitKam, transformKam } from "../flannan/benda";
import { Nama, Orang, Pose, TOKOH, Titik, mulutDi } from "./tokoh";
import { Waktu } from "./waktu";

export const KAKI = 915;
export const S = 1.1;
export const API_X = 1180;

export type Ctx = { id: string; T: number; k: number; d: number; u: number; frame: number; w: Waktu; mulut: (nama: Nama) => number };
export type Shot = React.FC<{ c: Ctx }>;

export const halus = (u: number) => {
  const k = Math.max(0, Math.min(1, u));
  return k * k * (3 - 2 * k);
};
export const ke = (t: number, a: number, b: number) => halus((t - a) / (b - a));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const titik = (a: Titik, b: Titik, k: number): Titik => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const kam = (cx: number, cy: number, z: number): Kam => jepitKam({ cx, cy, z });
export const gerak = (a: Kam, b: Kam, u: number): Kam => kam(lerp(a.cx, b.cx, u), lerp(a.cy, b.cy, u), lerp(a.z, b.z, u));
// 0..1 selama baris diucapkan
export const bicara = (c: Ctx, no: number) => ke(c.T, c.w.baris[no].a - 0.3, c.w.baris[no].a + 0.1) * (1 - ke(c.T, c.w.baris[no].b, c.w.baris[no].b + 0.4));
export const mulai = (c: Ctx, no: number, geser = 0, lama = 0.6) => ke(c.T, c.w.baris[no].a + geser, c.w.baris[no].a + geser + lama);

// Bimo berkepala polos sepanjang film; kupluk merah baru dipakai di 10.6 (setelah baris 105 dan jeda), lalu tetap dipakai
export const kuplukBimoDi = (c: Ctx): number => {
  const [ad, no] = c.id.split(".").map(Number);
  if (ad > 10 || (ad === 10 && no >= 7)) return 1;
  if (ad < 10 || no < 6) return 0;
  const b = c.w.baris[105]?.b ?? 0;
  return c.T > b + 2.6 ? 1 : 0;
};
export const merahBimo = kuplukBimoDi;

// Dimas memudar saat dihapus dari ingatan (opasitas + tepi lembut, bukan desaturasi); pulih di 8.2 saat Tarno menariknya
export const opasitasDimas = (c: Ctx): number => {
  const [ad, no] = c.id.split(".").map(Number);
  if (ad <= 3 || ad >= 9) return 1;
  if (ad === 4) return no === 4 ? lerp(1, 0.85, halus(c.u)) : no === 5 ? 0.85 : 1;
  if (ad === 5) return 0.65;
  if (ad === 6) return no <= 3 ? 0.5 : 0.35;
  if (ad === 7) return 0.35;
  if (no === 1) return 0.35;
  const a = c.w.baris[88]?.a ?? 0;
  return lerp(0.35, 1, ke(c.T, a + 0.6, a + 3.6));
};

// ---------- suasana ----------
export type Suasana = "ingatan" | "ingatanSore" | "magrib" | "malam" | "tengah" | "fajar" | "pagi" | "dini" | "subuh" | "beranda" | "gerbangIngat";
type Atur = { latar: string; saring: string; isi: string; rim?: string; vinyet: number; tepi?: string; besar?: number; ox?: number; warna: number };
const A = "A_pos_tiga";
export const SUASANA: Record<Suasana, Atur> = {
  ingatan: { warna: 0, latar: "C_hutan_pinus", saring: "saturate(0.92) brightness(1.04)", isi: "#141826", rim: "#dfe4f2", vinyet: 0.4 },
  ingatanSore: { warna: 0, latar: "C_hutan_pinus", saring: "sepia(0.55) saturate(1.25) brightness(0.92) contrast(0.95)", isi: "#1d1a22", rim: "#ffcf8e", vinyet: 0.45, tepi: "#e8b87a" },
  magrib: { warna: 0, latar: A, saring: "brightness(1.3) sepia(0.42) saturate(1.35)", isi: "#0c0b12", rim: "#f0a870", vinyet: 0.5 },
  malam: { warna: 0, latar: A, saring: "brightness(0.92) saturate(1.05)", isi: "#070810", rim: "#8ea4d4", vinyet: 0.62 },
  tengah: { warna: 0, latar: A, saring: "brightness(0.8) saturate(0.9)", isi: "#05060c", rim: "#8ea4d4", vinyet: 0.68 },
  fajar: { warna: 0, latar: A, saring: "brightness(1.65) saturate(0.62)", isi: "#0d101a", rim: "#d6def0", vinyet: 0.4 },
  gerbangIngat: { warna: 0, latar: "B_gerbang", saring: "saturate(0.92) brightness(1.04)", isi: "#141826", rim: "#dfe4f2", vinyet: 0.4 },
  pagi: { warna: 0, latar: "B_gerbang", saring: "saturate(0.9)", isi: "#0d101a", rim: "#d6def0", vinyet: 0.35 },
  dini: { warna: 0, latar: "D_punggungan", besar: 1.2, ox: -200, saring: "brightness(1.12)", isi: "#05060c", rim: "#8ea4d4", vinyet: 0.65 },
  subuh: { warna: 0, latar: "D_punggungan", besar: 1.2, ox: -200, saring: "brightness(1.55) saturate(0.8)", isi: "#090b14", rim: "#cfd8ee", vinyet: 0.45 },
  beranda: { warna: 0, latar: "E_beranda", saring: "brightness(1.05)", isi: "#08090f", rim: "#f0b766", vinyet: 0.6 },
};

export const Dunia: React.FC<{
  c: Ctx;
  k: Kam;
  suasana: Suasana;
  children?: React.ReactNode;
  layar?: React.ReactNode;
  saring?: string;
  geser?: number; // latar digeser mendatar (adegan jalan di hutan)
}> = ({ c, k, suasana, children, layar, saring, geser = 0 }) => {
  const a = SUASANA[suasana];
  return (
    <AbsoluteFill style={{ background: "#05060c" }}>
      <Img
        src={staticFile(`wengi/hitungan-kelima/latar/${a.latar}.jpg`)}
        style={{ position: "absolute", left: 0, top: 0, width: 2520 * (a.besar ?? 1), height: 1080 * (a.besar ?? 1), maxWidth: "none", objectFit: "cover", transformOrigin: "0 0", filter: saring ?? a.saring, transform: `translate(${960 - (k.cx + geser - (a.ox ?? 0)) * k.z}px, ${540 - k.cy * k.z}px) scale(${k.z})` }}
      />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={transformKam(k)}>
          {a.latar === A ? <Angkat kuat={suasana === "tengah" ? 0.3 : 0.42} /> : null}
          {children}
        </g>
        <defs>
          <radialGradient id={`tepi-${suasana}`} cx="50%" cy="48%" r="72%">
            <stop offset="0.55" stopColor={a.tepi ?? "#000"} stopOpacity={0} />
            <stop offset="1" stopColor={a.tepi ?? "#000"} stopOpacity={a.vinyet} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill={`url(#tepi-${suasana})`} />
        {layar}
        <EfekFilm frame={c.frame} />
      </svg>
    </AbsoluteFill>
  );
};

// tanah diterangkan sedikit supaya kaki siluet terbaca
const Angkat: React.FC<{ kuat: number }> = ({ kuat }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs>
      <linearGradient id="angkatTanah" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a4666" stopOpacity={0} />
        <stop offset="0.35" stopColor="#3a4666" stopOpacity={kuat} />
        <stop offset="1" stopColor="#3a4666" stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={0} y={700} width={2520} height={380} fill="url(#angkatTanah)" />
  </g>
);

// ---------- tokoh ----------
export const O: React.FC<{
  c: Ctx;
  s_: Suasana;
  nama: Nama;
  x: number;
  y?: number;
  s?: number;
  arah?: 1 | -1;
  pose?: Pose;
  no?: number;
  isi?: string;
  api?: boolean; // cahaya tepi amber dari api unggun
  rim?: string;
  uap?: boolean;
  tua?: boolean;
  tanpaAlas?: boolean;
  merah?: number;
}> = ({ c, s_, nama, x, y = KAKI, s = S, arah = 1, pose, no, isi, api, rim, uap, tua, tanpaAlas, merah }) => {
  const a = SUASANA[s_];
  const sk = s * TOKOH[nama].tinggi;
  const alas = (pose?.duduk ?? 0) > 0.8 && !tua && !tanpaAlas;
  const od = nama === "dimas" ? opasitasDimas(c) : 1;
  return (
    <g opacity={od} style={od < 0.99 ? { filter: `blur(${((1 - od) * 4.5).toFixed(2)}px)` } : undefined}>
      <ellipse cx={x} cy={y + 8} rx={54 * s} ry={9 * s} fill="#02030a" opacity={0.3} />
      {alas ? (
        <g transform={`translate(${x - arah * 12 * sk} ${y})`}>
          <path d={`M ${-34 * sk} ${-72 * sk} L ${34 * sk} ${-72 * sk} L ${38 * sk} 8 L ${-38 * sk} 8 Z`} fill="#171210" />
          <ellipse cx={0} cy={-72 * sk} rx={34 * sk} ry={8 * sk} fill="#3a2c22" />
        </g>
      ) : null}
      <Orang nama={nama} pose={pose} x={x} y={y} s={s} arah={arah} t={c.T} mulut={c.mulut(nama)} isi={isi ?? a.isi} rim={rim ?? (api ? "#ff9d45" : a.rim)} rimDari={api ? (x < API_X ? 1 : -1) : -1} tua={tua} warna={a.warna} merah={nama === "bimo" ? merah ?? merahBimo(c) : 1} />
      {uap && nama !== "bimo" ? <Uap di={mulutDi(nama, pose ?? {}, x, y, s, arah)} arah={arah} t={c.T} fase={nama.charCodeAt(0) * 0.37} /> : null}
    </g>
  );
};

// uap napas: hembusan berkala dari mulut (Bimo tidak punya)
export const Uap: React.FC<{ di: Titik; arah: 1 | -1; t: number; fase?: number; kuat?: number }> = ({ di, arah, t, fase = 0, kuat = 1 }) => {
  const u = ((t + fase) % 2.1) / 2.1;
  return (
    <g>
      <defs>
        <radialGradient id="fUap" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#eef2fa" stopOpacity={0.95} />
          <stop offset="1" stopColor="#eef2fa" stopOpacity={0} />
        </radialGradient>
      </defs>
      {[0, 0.09, 0.18, 0.28].map((d, i) => {
        const v = u - d;
        if (v < 0 || v > 0.6) return null;
        const w = v / 0.6;
        return <ellipse key={i} cx={di[0] + arah * (6 + w * 46)} cy={di[1] - w * 16 - i} rx={6 + w * 17} ry={5 + w * 12} fill="url(#fUap)" opacity={Math.min(1, w * 5) * (1 - w) * 0.75 * kuat} />;
      })}
    </g>
  );
};
