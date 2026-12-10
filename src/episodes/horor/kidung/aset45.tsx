import React from "react";
import { Siluet } from "../../../characters/siluet/Siluet";
import type { SiluetSpec } from "../../../characters/siluet/Siluet";
import { MotorSiluet } from "../../../characters/siluet/Siluet";
import { H, TANAH, W } from "../../../characters/siluet/latar";
import { EMAS, KelirKidung, SIL } from "./aset";
import { RIZKI } from "./cerita1";

// Aset khusus Kidung Bagian 4 (kejar-kejaran) dan Bagian 5 (klimaks + ending): jalan malam, kebun jati, jembatan bambu,
// benang merah yang mengalir, gudang tenun, kain berwajah, api, makam. Dunia sama (palet marun-nila), lokasi baru.
export const PAMAN: SiluetSpec = { rambut: "pendek", badan: 1.05, sarung: true, warna: SIL };
export const USTAZ: SiluetSpec = { rambut: "peci", badan: 1.05, sarung: true, bungkuk: 8, warna: SIL };
export const KARTO: SiluetSpec = { rambut: "peci", badan: 1.1, sarung: true, bungkuk: 6, warna: SIL };
export const MERAH = "#b3141c";
export const MERAH_T = "#8a1218";

// ---------- benang merah yang mengalir (sungai benang) ----------
// n helai kurva bergelombang dari (x0,y0) ke (x1,y1); p = seberapa jauh sudah merayap (0..1); bergerak seperti aliran.
export const SungaiBenang: React.FC<{ t: number; x0: number; x1: number; y: number; p?: number; n?: number; tebal?: number; opa?: number }> = ({ t, x0, x1, y, p = 1, n = 14, tebal = 4, opa = 0.9 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const dy = (i - n / 2) * 7 + Math.sin(t * 2 + i) * 4;
      const xe = x0 + (x1 - x0) * p;
      const a = Math.sin(t * 3 + i * 0.7) * 20;
      return (
        <path key={i} d={`M ${x0} ${y + dy} C ${x0 + (xe - x0) * 0.3} ${y + dy + a} ${x0 + (xe - x0) * 0.7} ${y + dy - a} ${xe} ${y + dy + Math.sin(t + i) * 6}`} stroke={i % 3 ? MERAH : "#e0262e"} strokeWidth={tebal - (i % 2)} fill="none" strokeDasharray={`${40 + (i % 4) * 14} ${16 + (i % 3) * 8}`} strokeDashoffset={-t * (160 + i * 12) * Math.sign(x1 - x0 || 1)} opacity={opa} strokeLinecap="round" />
      );
    })}
  </g>
);

// ---------- jalan malam dan kebun jati ----------
// v = kecepatan gulir latar (px/dtk). Batang jati berulang (parallax dua lapis) di kiri dan kanan jalan.
export const KebunJati: React.FC<{ t: number; v: number; kabut?: boolean }> = ({ t, v, kabut = true }) => (
  <g>
    {[0, 1].map((lapis) => (
      <g key={lapis} opacity={lapis ? 1 : 0.6}>
        {Array.from({ length: 9 }, (_, i) => {
          const sp = lapis ? 330 : 240;
          const x = ((i * sp - t * v * (lapis ? 1 : 0.5)) % (sp * 9) + sp * 9) % (sp * 9) - 200;
          const h = (lapis ? 760 : 560) + (i % 3) * 40;
          return (
            <g key={i} transform={`translate(${x} ${TANAH - (lapis ? 0 : 20)})`}>
              <rect x={-16 - lapis * 6} y={-h} width={32 + lapis * 12} height={h} fill={lapis ? "#04030a" : "#0a0812"} />
              <path d={`M 0 ${-h * 0.62} L ${40 + (i % 3) * 20} ${-h * 0.78} M 0 ${-h * 0.45} L ${-46 - (i % 2) * 20} ${-h * 0.58}`} stroke={lapis ? "#04030a" : "#0a0812"} strokeWidth={9} fill="none" />
            </g>
          );
        })}
      </g>
    ))}
    {kabut ? <rect x={-400} y={TANAH - 120} width={W + 800} height={160} fill="#8a9ac8" opacity={0.08 + 0.03 * Math.sin(t)} /> : null}
  </g>
);

export const JalanTanah: React.FC<{ t: number; v: number }> = ({ t, v }) => (
  <g>
    <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#0a0810" />
    <rect x={-400} y={TANAH + 30} width={W + 800} height={150} fill="#16121c" />
    {Array.from({ length: 16 }, (_, i) => ((i * 190 - t * v * 1.4) % 3040 + 3040) % 3040 - 300).map((x, i) => <rect key={i} x={x} y={TANAH + 90 + (i % 3) * 22} width={90} height={5} fill="#2a2434" opacity={0.7} />)}
  </g>
);

// Motor tua dengan tiga penumpang: Paman Fajar (setir), Rizki (tengah), Ustaz Ahmad (belakang). Lampu depan membuat kerucut cahaya.
export const MotorBertiga: React.FC<{ x: number; y?: number; s?: number; t: number; lampu?: number; getar?: number; tanpaRizki?: boolean; putar?: number }> = ({ x, y = TANAH, s = 1, t, lampu = 1, getar = 1, tanpaRizki = false, putar }) => {
  const g = Math.sin(t * 38) * 1.4 * getar;
  return (
    <g transform={`translate(${x} ${y + g}) scale(${s})`}>
      {lampu > 0 ? (
        <>
          <defs>
            <linearGradient id="kerucutMotor" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff2c8" stopOpacity={0.5} />
              <stop offset="1" stopColor="#fff2c8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon points="104,-104 900,-250 900,70 104,-86" fill="url(#kerucutMotor)" opacity={lampu} />
        </>
      ) : null}
      <MotorSiluet x={0} y={0} s={1} putar={putar ?? t * 900} />
      {/* penumpang duduk di jok: pinggul tepat di jok (y = -100), y asal = -100 + 150 * skala * tinggi (pola sama dengan Ojek Terakhir) */}
      <Siluet spec={USTAZ} x={-86} y={-100 + 150 * 0.86} s={0.86} pose={{ duduk: true, condong: 8, kepala: 12, lenganL: [20, 20], lenganR: [20, 20] }} />
      {tanpaRizki ? null : <Siluet spec={RIZKI} x={-34} y={-100 + 150 * 0.84 * 0.84} s={0.84} pose={{ duduk: true, condong: 18, kepala: 6, lenganL: [64, 20], lenganR: [64, 20] }} />}
      <Siluet spec={PAMAN} x={22} y={-100 + 150 * 0.9} s={0.9} pose={{ duduk: true, condong: 14, kepala: 4, lenganL: [64, 30], lenganR: [64, 30] }} />
    </g>
  );
};

// ---------- jembatan bambu di atas sungai ----------
export const Jembatan: React.FC<{ t: number; patah?: number; x?: number }> = ({ t, patah = 0, x = 960 }) => (
  <g>
    <rect x={-400} y={TANAH - 6} width={W + 800} height={H} fill="#06060e" />
    <rect x={-400} y={TANAH + 30} width={W + 800} height={H} fill="#0c1228" />
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={100 + i * 220 + Math.sin(t + i) * 12} cy={TANAH + 70 + (i % 3) * 30} rx={70} ry={5} fill="#7a8ab8" opacity={0.2} />)}
    <g transform={`translate(${x} 0)`}>
      {[-640, -320, 0, 320, 640].map((px) => <rect key={px} x={px - 8} y={TANAH - 8} width={16} height={130} fill="#0a0610" />)}
      {Array.from({ length: 22 }, (_, i) => {
        const px = -680 + i * 62;
        const jatuh = Math.abs(px) < 120 ? patah : 0;
        return <rect key={i} x={px} y={TANAH - 14 + jatuh * (60 + (i % 3) * 30)} width={56} height={9} fill="#160c10" transform={`rotate(${jatuh * (20 - (i % 4) * 12)} ${px + 28} ${TANAH - 10})`} opacity={1 - 0.4 * jatuh} />;
      })}
      <path d={`M -700 ${TANAH - 170} L 700 ${TANAH - 170}`} stroke="#0a0610" strokeWidth={9} />
      {[-640, -320, 0, 320, 640].map((px) => <line key={px} x1={px} y1={TANAH - 170} x2={px} y2={TANAH - 12} stroke="#0a0610" strokeWidth={7} />)}
    </g>
  </g>
);

export const Koin: React.FC<{ x: number; y: number; terlilit?: number; t: number }> = ({ x, y, terlilit = 0, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={16} ry={9} fill={EMAS} opacity={0.9 - 0.4 * terlilit} />
    <ellipse cx={0} cy={-2} rx={10} ry={5} fill="#ffe7a8" opacity={0.7 * (1 - terlilit)} />
    {terlilit > 0 ? <path d={`M -18 4 C -6 ${-14 + Math.sin(t * 6 + x) * 4} 8 ${12} 20 -4`} stroke={MERAH} strokeWidth={5} fill="none" opacity={terlilit} /> : null}
  </g>
);

export const Tas: React.FC<{ x: number; y: number; s?: number; buka?: number }> = ({ x, y, s = 1, buka = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 L -42 -44 L 42 -44 L 50 0 Z" fill="#2a160c" stroke="#0a0504" strokeWidth={3} />
    <path d="M -22 -44 C -22 -72 22 -72 22 -44" fill="none" stroke="#0a0504" strokeWidth={6} />
    {buka > 0 ? <ellipse cx={0} cy={-44} rx={42} ry={8} fill={EMAS} opacity={buka} /> : null}
  </g>
);

// ---------- gudang tenun dari dalam ----------
export const DindingGudang: React.FC<{ t: number; merah?: number }> = ({ t, merah = 1 }) => (
  <g>
    <KelirKidung nada="gudang" cx={0.4} cy={0.4} kedip={0.4 + 0.4 * Math.sin(t * 7) * merah} />
    {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => <rect key={px} x={px} y={-300} width={4} height={TANAH + 300} fill="#0a0406" opacity={0.6} />)}
    <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#0a0305" />
  </g>
);

// Kursi kayu tua (sandaran tegak berjeruji, dudukan papan, empat kaki) untuk tokoh yang duduk terikat; y = titik asal siluet duduk (pinggul di y - 150*s).
export const KursiKayu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const duduk = y - 150 * s + 10 * s;
  const kaki = duduk + 108 * s;
  return (
    <g stroke="#06040a" strokeWidth={3 * s}>
      <rect x={x - 80 * s} y={duduk - 280 * s} width={14 * s} height={284 * s} fill="#3a2214" />
      <rect x={x - 80 * s} y={duduk - 292 * s} width={26 * s} height={16 * s} fill="#4a2c1a" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 70 * s} y={duduk - 250 * s + i * 52 * s} width={8 * s} height={46 * s} fill="#3a2214" />)}
      <rect x={x - 82 * s} y={duduk} width={168 * s} height={16 * s} fill="#4a2c1a" />
      {[-70, 60].map((dx) => <rect key={dx} x={x + dx * s} y={duduk + 16 * s} width={14 * s} height={kaki - duduk} fill="#3a2214" />)}
      <rect x={x - 70 * s} y={duduk + 70 * s} width={140 * s} height={8 * s} fill="#3a2214" />
    </g>
  );
};

// Orang yang tubuhnya dililit benang merah (Pak Karto / Pak Darsono terikat di kursi tenun): rangka dari siluet duduk + garis benang diagonal.
export const Terlilit: React.FC<{ spec: SiluetSpec; x: number; y?: number; s?: number; t: number; lilit?: number; kepala?: number; hidup?: boolean }> = ({ spec, x, y = TANAH + 56, s = 1, t, lilit = 1, kepala = 14, hidup = false }) => (
  <g>
    <KursiKayu x={x} y={y} s={s} />
    <Siluet spec={spec} x={x} y={y} s={s} hidup={hidup ? t : undefined} pose={{ duduk: true, kepala, lenganL: [20, 20], lenganR: [20, 20] }} />
    {lilit > 0
      ? Array.from({ length: 12 }, (_, i) => {
          const yy = y - 250 * s + i * 22 * s;
          const l = Math.min(1, Math.max(0, lilit * 12 - i * 0.7));
          return <path key={i} d={`M ${x - 44 * s} ${yy} Q ${x} ${yy + 14 * s + Math.sin(t * 2 + i) * 3} ${x + 44 * s * l} ${yy - 8 * s}`} stroke={i % 2 ? MERAH : "#e0262e"} strokeWidth={4 * s} fill="none" opacity={0.85} />;
        })
      : null}
  </g>
);

// ---------- kain berwajah-wajah ----------
// jumlah = banyak wajah, pudar = berapa banyak yang sudah memudar (0..1), tertentu: indeks wajah yang disorot (mis. wajah ayah / ibu / Rizki separuh).
export const KainWajah: React.FC<{ x: number; y: number; s?: number; pudar?: number; sorot?: number[]; setengah?: number; t: number }> = ({ x, y, s = 1, pudar = 0, sorot = [], setengah = -1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-190} width={600} height={380} rx={10} fill="#d8cfb8" />
    <rect x={-300} y={-190} width={600} height={380} rx={10} fill="none" stroke="#8a7a58" strokeWidth={4} />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
      const idx = r * 9 + c;
      const cx = -250 + c * 62;
      const cy = -140 + r * 70;
      const kecil = idx === setengah;
      const buram = Math.min(1, Math.max(0, pudar * 1.6 - ((idx * 7) % 45) / 45 * 0.6));
      const sor = sorot.includes(idx);
      const o = sor ? 1 - Math.max(0, (pudar - 0.8) * 5) : 1 - buram;
      return (
        <g key={idx} transform={`translate(${cx} ${cy})`} opacity={Math.max(0, o)}>
          <ellipse cx={0} cy={0} rx={17} ry={22} fill={sor ? "#3a2018" : "#4a3a30"} />
          {kecil ? <rect x={-20} y={-24} width={20} height={48} fill="#d8cfb8" /> : null}
          <ellipse cx={-6} cy={-4} rx={3} ry={2} fill="#d8cfb8" />
          {kecil ? null : <ellipse cx={6} cy={-4} rx={3} ry={2} fill="#d8cfb8" />}
          <path d="M -6 9 Q 0 12 6 9" stroke="#d8cfb8" strokeWidth={2} fill="none" />
          {sor ? <circle cx={0} cy={0} r={34} fill="#ffe7a8" opacity={0.12 + 0.05 * Math.sin(t * 3)} /> : null}
        </g>
      );
    }))}
  </g>
);

// ---------- api ----------
export const Api: React.FC<{ x: number; y?: number; s?: number; t: number; kuat?: number; lebar?: number }> = ({ x, y = TANAH, s = 1, t, kuat = 1, lebar = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, kuat)}>
    <ellipse cx={0} cy={-120} rx={340 * lebar} ry={260} fill="#ff8a30" opacity={0.18 * kuat} />
    {Array.from({ length: 9 }, (_, i) => {
      const px = (i - 4) * 46 * lebar;
      const h = (150 + (i % 3) * 70 + Math.sin(t * 9 + i * 1.7) * 36) * kuat;
      return (
        <g key={i} transform={`translate(${px} 0)`}>
          <path d={`M -34 0 C -44 ${-h * 0.4} -16 ${-h * 0.7} 0 ${-h} C 16 ${-h * 0.7} 44 ${-h * 0.4} 34 0 Z`} fill="#ff6a20" opacity={0.9} />
          <path d={`M -18 0 C -24 ${-h * 0.35} -6 ${-h * 0.55} 0 ${-h * 0.74} C 6 ${-h * 0.55} 24 ${-h * 0.35} 18 0 Z`} fill="#ffc450" />
          <path d={`M -8 0 C -10 ${-h * 0.2} 0 ${-h * 0.34} 0 ${-h * 0.42} C 0 ${-h * 0.34} 10 ${-h * 0.2} 8 0 Z`} fill="#fff4cf" />
        </g>
      );
    })}
  </g>
);

// ---------- makam ----------
export const Nisan: React.FC<{ x: number; s?: number; nama?: string }> = ({ x, s = 1, nama }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -34 0 L -34 -120 Q 0 -160 34 -120 L 34 0 Z" fill="#08060e" stroke="#2a2438" strokeWidth={3} />
    <rect x={-44} y={-12} width={88} height={12} fill="#08060e" />
    {nama ? <text x={0} y={-72} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={14} fill="#6a6478">{nama}</text> : null}
  </g>
);

export const Obor: React.FC<{ x: number; y?: number; t: number; s?: number }> = ({ x, y = TANAH, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-5} y={-170} width={10} height={170} fill="#1a0e0a" />
    <circle cx={0} cy={-196} r={120} fill="#ffb050" opacity={0.16 * (0.9 + 0.1 * Math.sin(t * 13))} />
    <path d={`M -14 -170 C -20 ${-200 + Math.sin(t * 9) * 4} -4 -226 0 -240 C 6 -226 20 ${-200 - Math.sin(t * 8) * 4} 14 -170 Z`} fill="#ff8a30" />
    <path d="M -7 -172 C -9 -194 0 -208 0 -218 C 0 -208 9 -194 7 -172 Z" fill="#ffe7a8" />
  </g>
);

// Tokoh telungkup di lantai: figur berdiri diputar 90 derajat searah jarum jam di titik kaki (x,y). Kepala di sisi KANAN (+x), kaki di kiri,
// lengan terangkat lurus ke depan (ke arah kepala). Tinggi badan di tanah: pivot y sebaiknya TANAH - 30. Titik tangan = x + ±366*s*tinggi.
export const Rebah: React.FC<{ spec: SiluetSpec; x: number; y: number; s?: number; kepala?: number; tangan?: [number, number]; sudut?: number }> = ({ spec, x, y, s = 1, kepala = -10, tangan = [165, 15], sudut = 90 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sudut}) translate(${-x} ${-y})`}>
    <Siluet spec={spec} x={x} y={y} s={s} pose={{ kepala, lenganL: tangan, lenganR: tangan }} />
  </g>
);

// Dua tangan saling menggenggam (close-up tarik-menarik): kiri milik Darsono (dari kiri), kanan milik Rizki (dari kanan); tegang = 0..1 menambah getar.
export const Genggam: React.FC<{ x: number; y: number; s?: number; tegang?: number; t: number; balik?: boolean }> = ({ x, y, s = 1, tegang = 1, t, balik = false }) => {
  const g = Math.sin(t * 34) * 3 * tegang;
  return (
    <g transform={`translate(${x + g} ${y + Math.cos(t * 29) * 2 * tegang}) scale(${balik ? -s : s} ${s})`}>
      <path d="M -330 40 L -120 -12 C -96 -22 -60 -30 -34 -22 L 30 -6 C 52 2 52 34 30 44 L -30 66 C -70 82 -110 80 -130 70 L -330 90 Z" fill={SIL} stroke="#3a3248" strokeWidth={3} />
      <path d="M 330 40 L 120 -12 C 96 -22 60 -30 34 -22 L -30 -6 C -52 2 -52 34 -30 44 L 30 66 C 70 82 110 80 130 70 L 330 90 Z" fill="#0e0a14" stroke="#4a4258" strokeWidth={3} />
      {[-16, 0, 16].map((d) => <path key={d} d={`M ${-30 + d} -2 q 4 ${22} -2 ${40}`} stroke="#4a4258" strokeWidth={3} fill="none" />)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-150 + i * 8} ${58 - i * 6} C ${-60} ${20 + i * 4} ${20} ${24 + i * 4} ${90 + i * 8} ${46 + i * 4}`} stroke={MERAH} strokeWidth={5} fill="none" opacity={0.9} />)}
    </g>
  );
};
