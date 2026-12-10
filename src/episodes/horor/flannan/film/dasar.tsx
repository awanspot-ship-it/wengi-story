import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { EfekFilm } from "../../../../characters/siluet/latar";
import { Kam, jepitKam, KAKI, LEBAR, transformKam } from "../benda";
import { ke } from "../gestur";
import { Orang, Pose, Spek } from "../tokoh";
import { Film } from "./waktu";

// ---------- konteks satu shot ----------
export type Ctx = {
  T: number; // detik film
  frame: number;
  k: number; // detik sejak shot mulai
  d: number; // lama shot
  u: number; // 0..1 kemajuan shot
  w: Film["w"];
  mulut: (nama: string) => number; // bukaan rahang tokoh itu pada detik ini
};

// 0..1 selama sebuah baris diucapkan (naik sedikit sebelum, turun sesudah): dipakai gestur penutur
export const bicara = (c: Ctx, no: number, awal = 0.15, akhir = 0.35) => ke(c.T, c.w[no].a - awal, c.w[no].a - awal + 0.45) * (1 - ke(c.T, c.w[no].b + akhir - 0.45, c.w[no].b + akhir));
// 0..1 sesudah detik ke-`n` di dalam baris `no`
export const sejak = (c: Ctx, no: number, n = 0, lama = 0.7) => ke(c.T, c.w[no].a + n, c.w[no].a + n + lama);

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const kam = (cx: number, cy: number, z: number): Kam => jepitKam({ cx, cy, z });
export const gerak = (a: Kam, b: Kam, u: number): Kam => jepitKam({ cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), z: lerp(a.z, b.z, u) });

// ---------- latar ----------
// letak gambar di dunia (bawaan: penuh 2520x1080)
export type Letak = { x: number; y: number; w: number; h: number };
const PENUH: Letak = { x: 0, y: 0, w: LEBAR, h: 1080 };

export const Latar: React.FC<{ nama: string; k: Kam; saring?: string; letak?: Letak }> = ({ nama, k, saring, letak = PENUH }) => (
  <Img
    src={staticFile(`wengi/flannan/latar/${nama}.jpg`)}
    style={{ position: "absolute", left: letak.x, top: letak.y, width: letak.w, height: letak.h, maxWidth: "none", objectFit: "cover", filter: saring, transformOrigin: `${-letak.x}px ${-letak.y}px`, transform: `translate(${960 - k.cx * k.z}px, ${540 - k.cy * k.z}px) scale(${k.z})` }}
  />
);

// tanah/lantai gambar terlalu gelap untuk kaki siluet: diterangkan
export const Angkat: React.FC<{ dari?: number; kuat?: number; warna?: string }> = ({ dari = 780, kuat = 0.55, warna = "#3a4666" }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs>
      <linearGradient id="dAngkat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={warna} stopOpacity={0} />
        <stop offset="0.25" stopColor={warna} stopOpacity={kuat} />
        <stop offset="0.7" stopColor={warna} stopOpacity={kuat * 0.8} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={0} y={dari - 80} width={LEBAR} height={1080 - dari + 80} fill="url(#dAngkat)" />
  </g>
);

// Satu shot: latar + isi dunia (SVG, koordinat 2520x1080) + tepi gelap + butiran
export const Adegan: React.FC<{
  c: Ctx;
  k: Kam;
  latar?: string;
  saring?: string;
  letak?: Letak;
  warna?: { isi: string; campur: React.CSSProperties["mixBlendMode"]; o: number }; // pewarnaan waktu (sore/malam)
  children?: React.ReactNode;
  layar?: React.ReactNode; // SVG di koordinat layar, di atas dunia
  terang?: boolean; // adegan siang: tanpa tepi gelap tambahan
}> = ({ c, k, latar, saring, letak, warna, children, layar, terang }) => (
  <AbsoluteFill style={{ background: "#05060c" }}>
    {latar ? <Latar nama={latar} k={k} saring={saring} letak={letak} /> : null}
    {warna ? <AbsoluteFill style={{ background: warna.isi, mixBlendMode: warna.campur, opacity: warna.o }} /> : null}
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <g transform={transformKam(k)}>{children}</g>
      {layar}
      <defs>
        <radialGradient id="dVinyet" cx="50%" cy="46%" r="72%">
          <stop offset="0.55" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.66} />
        </radialGradient>
      </defs>
      {terang ? null : <rect width={1920} height={1080} fill="url(#dVinyet)" />}
      <EfekFilm frame={c.frame} />
    </svg>
  </AbsoluteFill>
);

// Sisipan benda / wajah dekat: latar diburamkan, gambar utama di koordinat layar
export const Dekat: React.FC<{ c: Ctx; latar: string; k: Kam; saring?: string; zoom?: number; children: React.ReactNode }> = ({ c, latar, k, saring = "", zoom = 0.04, children }) => (
  <AbsoluteFill style={{ background: "#05060c" }}>
    <Latar nama={latar} k={k} saring={`blur(9px) ${saring}`} />
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(960 540) scale(${1 + zoom * c.u}) translate(-960 -540)`}>{children}</g>
      <defs>
        <radialGradient id="dVinyet2" cx="50%" cy="46%" r="70%">
          <stop offset="0.45" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.78} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#dVinyet2)" />
      <EfekFilm frame={c.frame} />
    </svg>
  </AbsoluteFill>
);

// ---------- tokoh ----------
export const S = 1.3; // skala tokoh setinggi mata (kaki di y=885)
export const O: React.FC<{ c: Ctx; spek: Spek; pose?: Pose; x: number; y?: number; s?: number; arah?: 1 | -1; rim?: string; rimDari?: 1 | -1; asap?: boolean }> = ({ c, spek, pose, x, y = KAKI, s = S, arah = 1, rim, rimDari, asap }) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx={62 * s * spek.badan * 0.8} ry={9 * s} fill="#000" opacity={y > 700 ? 0.35 : 0} />
    <Orang spek={spek} pose={pose} x={x} y={y} s={s} arah={arah} t={c.T} rim={rim} rimDari={rimDari} asap={asap} mulut={c.mulut(spek.nama.toUpperCase())} />
  </g>
);

export const RIM_SIANG = "#aebbd6";
export const RIM_MALAM = "#8ea4d4";
export const RIM_AMBER = "#f0a650";
