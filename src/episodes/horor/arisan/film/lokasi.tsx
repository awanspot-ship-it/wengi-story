import React from "react";
import { Siluet } from "../rig";
import { C } from "../gestur";
import { skalaDi } from "../latar";
import { Dapur, KamarAtas, KamarRatmi, Waktu } from "../latar2";
import { JalanKompleks, Makam, Warung } from "../latar3";
import { Pemain, Sosok } from "./umum";

// Pembantu lokasi (Visual): latar + pemain diurut dari jauh ke dekat + benda; cahayaX = arah sumber cahaya untuk tepi siluet.
const urut = (pemain: Pemain[], t: number, cahayaX: number) =>
  [...pemain].sort((a, b) => a.y - b.y).map((d) => <Sosok key={d.id} d={d} t={t} cahayaX={cahayaX} />);
const Gelap: React.FC<{ op: number }> = ({ op }) => (op > 0 ? <rect x={-200} y={-200} width={3000} height={1500} fill="#020102" opacity={op} /> : null);

export const diL1 = (t: number, pemain: Pemain[], o: { w?: Waktu; benda?: React.ReactNode; terasEndang?: boolean; benderaBaru?: boolean; terasRatmi?: boolean; gelap?: number } = {}) => (
  <g>
    <JalanKompleks t={t} w={o.w ?? "sore"} terasEndang={o.terasEndang} benderaEndangBaru={o.benderaBaru} terasRatmi={o.terasRatmi} />
    {o.benda}
    {urut(pemain.filter((d) => !d.hantu), t, o.w === "sore" ? 1700 : 1880)}
    <Gelap op={o.gelap ?? 0} />
    {urut(pemain.filter((d) => d.hantu), t, 1880)}
  </g>
);
export const diL3 = (t: number, pemain: Pemain[], o: { pintuBuka?: number; jam?: string; laciBuka?: boolean; benda?: React.ReactNode; lampu?: number } = {}) => (
  <g><KamarAtas t={t} pintuBuka={o.pintuBuka} jam={o.jam} laciBuka={o.laciBuka} lampu={o.lampu} />{o.benda}{urut(pemain, t, 1605)}</g>
);
export const diL4 = (t: number, pemain: Pemain[], o: { lemariBuka?: boolean; kotakBuka?: boolean; gelasGuncang?: number; gelap?: boolean; benda?: React.ReactNode } = {}) => (
  <g><KamarRatmi t={t} lemariBuka={o.lemariBuka} kotakBuka={o.kotakBuka} gelasGuncang={o.gelasGuncang} gelap={o.gelap} />{o.benda}{urut(pemain, t, 1300)}</g>
);
export const diL5 = (t: number, pemain: Pemain[], o: { gulaJatuh?: number; benda?: React.ReactNode } = {}) => (
  <g><Warung t={t} gulaJatuh={o.gulaJatuh} />{o.benda}{urut(pemain, t, 1340)}</g>
);
export const diL6 = (t: number, pemain: Pemain[], o: { w?: Waktu; benda?: React.ReactNode } = {}) => (
  <g><Makam t={t} w={o.w ?? "pagi"} />{o.benda}{urut(pemain, t, 1273)}</g>
);
export const diL7 = (t: number, pemain: Pemain[], o: { w?: Waktu; coret?: number; pintuBuka?: number; benda?: React.ReactNode } = {}) => (
  <g><Dapur t={t} waktu={o.w ?? "pagi"} coret={o.coret} pintuBuka={o.pintuBuka} />{o.benda}{urut(pemain, t, 1200)}</g>
);

// motor tua + pengendara (Bagas) + pembonceng (Sekar) sebagai satu unit siluet. Proporsi: panjang motor ±1,1 x tinggi orang.
export const Motor: React.FC<{ x: number; y: number; t: number; jalan?: boolean; tepi?: string }> = ({ x, y, t, jalan = true, tepi = "#ff9a48" }) => {
  const s = skalaDi(y);
  const g = jalan ? Math.sin(t * 20) * 0.8 : 0;
  const isi = "#0a0405";
  const badan = (warna: string, dx = 0) => (
    <g fill={warna} transform={`translate(${dx} 0)`}>
      <circle cx={-125} cy={-44} r={44} /><circle cx={130} cy={-44} r={44} />
      <path d="M -150 -78 Q -150 -128 -100 -140 L 20 -150 L 60 -120 L 110 -112 L 150 -80 L 120 -60 L -120 -60 Z" />
      <path d="M -105 -150 L 40 -160 L 50 -146 L -110 -136 Z" />
      <path d="M 104 -116 L 120 -205 M 108 -205 L 150 -210" stroke={warna} strokeWidth={9} fill="none" strokeLinecap="round" />
      <ellipse cx={138} cy={-150} rx={18} ry={22} />
      <rect x={-175} y={-150} width={60} height={14} rx={4} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + g}) scale(${s})`}>
      {badan(tepi, -2.2)}{badan(isi)}
      <Siluet ciri={C.sekar} pose={{ duduk: 0.95, angkat: 64, condong: 4, tangan: [52, 40], tangan2: [44, 44], kaki: [-20, -70], kaki2: [-26, -70] }} x={-70} y={0} s={1} rimDari={-1} />
      <Siluet ciri={C.bagas} pose={{ duduk: 0.95, angkat: 64, condong: 12, tangan: [96, 46], tangan2: [90, 50], kaki: [40, -70], kaki2: [34, -70] }} x={10} y={0} s={1} rimDari={-1} />
    </g>
  );
};

export const KartuJudul: React.FC<{ t: number; teks: string }> = ({ t, teks }) => (
  <g opacity={Math.min(1, t / 0.6)}>
    <rect x={-200} y={-200} width={3000} height={1500} fill="#000" opacity={0.75} />
    <text x={1180} y={560} textAnchor="middle" fontFamily="Georgia, serif" fontSize={64} letterSpacing={10} fill="#f0dcc0">{teks}</text>
    <rect x={1080} y={590} width={200} height={3} fill="#c8241a" />
  </g>
);
