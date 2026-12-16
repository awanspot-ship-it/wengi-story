import React from "react";
import { AbsoluteFill } from "remotion";
import { Siluet } from "../rig";
import type { Ciri, Pose } from "../rig";
import { LAMPU, skalaDi } from "../latar";
import { NASKAH } from "./naskah";

// Bagian bersama film (Visual): pemain, kamera, subjudul, benda kecil.
export type Pemain = { id: string; c: Ciri; x: number; y: number; arah: 1 | -1; p: Pose; hantu?: boolean; s?: number }; // s: skala tetap (tangga, lantai atas)

// gaya terkunci 16 Des: manusia siluet hampir hitam + tepi hangat tipis; hantu putih pucat berpendar, rig sama
export const Sosok: React.FC<{ d: Pemain; t: number; cahayaX?: number }> = ({ d, t, cahayaX = LAMPU.x }) => {
  const s = d.s ?? skalaDi(d.y);
  const rimDari = (d.x < cahayaX ? 1 : -1) as 1 | -1;
  if (d.hantu) {
    const wulan = d.c.nama === "Wulan";
    return (
      <g>
        <defs>
          <radialGradient id={`pd-${d.id}`}><stop offset="0" stopColor="#bfe8d4" stopOpacity={0.34} /><stop offset="1" stopColor="#bfe8d4" stopOpacity={0} /></radialGradient>
        </defs>
        <ellipse cx={d.x} cy={d.y - 170 * s} rx={130 * s} ry={235 * s} fill={`url(#pd-${d.id})`} />
        <Siluet ciri={d.c} pose={d.p} x={d.x} y={d.y} s={s} arah={d.arah} t={t} isi="#e4efe9" rim="#ffffff" rimDari={rimDari} rimTebal={1.4}
          rambutJatuh={wulan ? 125 : 40} tutupWajah={wulan} kilauMata={wulan && (d.p.hadapKepala ?? 1) < 1} />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={d.x + 6} cy={d.y + 3} rx={60 * s} ry={9 * s} fill="#000" opacity={0.5} />
      <Siluet ciri={d.c} pose={d.p} x={d.x} y={d.y} s={s} arah={d.arah} t={t} rimDari={rimDari} />
    </g>
  );
};

// kamera: pusat dunia (cx, cy), zoom z; dijepit supaya bingkai tidak keluar panorama 2546 x 1080
export const Kamera: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) => {
  const x = Math.min(Math.max(cx, 960 / z), 2546 - 960 / z);
  const y = Math.min(Math.max(cy, 540 / z), 1080 - 540 / z);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(960 540) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

// subjudul dibedakan warna saja: narator krem, tokoh amber, hantu biru pucat
const WARNA: Record<string, string> = { NARATOR: "#efe3cf", WULAN: "#a9dcf5" };
export const Subjudul: React.FC<{ baris: number }> = ({ baris }) => {
  const [tokoh, teks] = NASKAH[String(baris)];
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 70, textAlign: "center", fontFamily: "Georgia, serif", fontSize: 44, lineHeight: 1.3,
      color: WARNA[tokoh] ?? "#ffbf5a", textShadow: "0 0 10px #000, 0 2px 4px #000" }}>{teks}</div>
  );
};

// gulungan kertas cokelat bertali (merah/putih)
export const Gulungan: React.FC<{ x: number; y: number; s: number; merah?: boolean; putar?: number }> = ({ x, y, s, merah = true, putar = -15 }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar}) scale(${s})`}>
    <rect x={-12} y={-4.5} width={24} height={9} rx={4} fill="#a8784a" />
    <rect x={-2} y={-5} width={3} height={10} fill={merah ? "#d63a2e" : "#e8e4da"} />
  </g>
);

// pangkuan pemain duduk (untuk benda di pangkuan)
export const pangkuan = (d: Pemain): [number, number] => {
  const s = skalaDi(d.y) * d.c.tinggi;
  return [d.x + d.arah * 45 * s, d.y - 96 * s];
};
