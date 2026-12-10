import React from "react";
import { H, RumahSiluet, TANAH, W } from "../../../characters/siluet/latar";
import { Siluet, SiluetPose, SiluetSpec } from "../../../characters/siluet/Siluet";
import { C } from "./ruang";
import { ke, lerp } from "../sinden/dunia";

export { H, RumahSiluet, TANAH, W };
export type P = { T: number; t: number; f: number };

// ---------- tokoh manusia (siluet gelap kehijauan) ----------
export const IS = "#030504";
export const SARI: SiluetSpec = { rambut: "kuncir", rok: true, tinggi: 0.9, badan: 0.95, warna: IS };
export const SARI_TALI: SiluetSpec = { ...SARI, detail: { gelang: C.tali } };
export const DITO: SiluetSpec = { rambut: "pendek", tinggi: 0.5, badan: 0.72, warna: IS };
export const KARTO: SiluetSpec = { rambut: "peci", sarung: true, bungkuk: 26, tinggi: 0.86, badan: 1.0, warna: IS };
export const PELAYAT: SiluetSpec[] = [
  { rambut: "peci", sarung: true, badan: 1.05, warna: IS },
  { rambut: "kerudung", rok: true, tinggi: 0.9, warna: IS },
  { rambut: "pendek", badan: 1.1, warna: IS },
  { rambut: "kerudung", rok: true, tinggi: 0.86, warna: IS },
  { rambut: "peci", sarung: true, warna: IS },
];
export const KANG_MANUSIA: SiluetSpec = { rambut: "helm", jaket: true, badan: 1.05, warna: IS };

export const Orang: React.FC<{ spec: SiluetSpec; x: number; y?: number; s?: number; arah?: 1 | -1; t: number; pose?: SiluetPose; rot?: number }> = ({ spec, x, y = TANAH + 6, s = 1, arah = 1, t, pose, rot = 0 }) => (
  <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>
    <Siluet spec={spec} x={x} y={y} s={s} arah={arah} hidup={t} pose={pose} />
  </g>
);

// Dito berbaring / tokoh berbaring di ranjang (diputar -90 derajat).
export const Berbaring: React.FC<{ spec: SiluetSpec; x: number; y: number; s?: number; t: number; arah?: 1 | -1 }> = ({ spec, x, y, s = 1, t, arah = 1 }) => (
  <g transform={`rotate(${-90 * arah} ${x} ${y})`}>
    <Siluet spec={spec} x={x} y={y} s={s} hidup={t} pose={{ kepala: 4 }} />
  </g>
);

export const Sandal: React.FC<{ x: number; y?: number; s?: number; lumpur?: number }> = ({ x, y = TANAH + 40, s = 1, lumpur = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 70].map((dx, i) => (
      <g key={i} transform={`translate(${dx} ${i * 6})`}>
        <ellipse cx={0} cy={0} rx={52} ry={15} fill="#2c4a58" />
        <ellipse cx={0} cy={-4} rx={48} ry={11} fill="#3b6275" />
        <path d="M -8 -6 L 14 -16 L 22 -4 Z" fill="#1c2f38" />
        <ellipse cx={-6} cy={-3} rx={42 * lumpur} ry={8 * lumpur} fill="#2e2016" opacity={0.85} />
        {[-24, 10, 30].map((px, k) => <ellipse key={k} cx={px} cy={4} rx={6} ry={3} fill="#2e2016" />)}
      </g>
    ))}
  </g>
);

// ---------- sorotan dekat di ruang layar: pergelangan tangan bertali ----------
// lilit 0..3 = jumlah lilitan; simpul 0..3 = simpul yang sudah terbuka; jatuh 0..1 = tali meluncur lepas; luka = cincin merah tipis.
export const Pergelangan: React.FC<{ cx: number; cy: number; s?: number; lilit?: number; simpul?: number; jatuh?: number; hangat?: number; pucat?: number; pegang?: number; o?: number; denyut?: number; tegang?: number }> = ({
  cx, cy, s = 1, lilit = 3, simpul = 0, jatuh = 0, hangat = 0, pucat = 0, pegang = 0, o = 1, denyut = 0, tegang = 0,
}) => {
  const lepas = simpul >= 3;
  const lilitTampil = lepas ? 0 : Math.min(3, lilit) - Math.min(simpul, 2.999) * 0.2;
  return (
    <g opacity={o} transform={`translate(${cx} ${cy}) scale(${s})`}>
      <rect x={-960} y={-540} width={1920} height={1080} fill="#020403" opacity={0.0} />
      <defs>
        <linearGradient id="kulitGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c2c22" />
          <stop offset="0.5" stopColor="#24180f" />
          <stop offset="1" stopColor="#0d0805" />
        </linearGradient>
        <radialGradient id="hangatGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity={0.75} />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity={0} />
        </radialGradient>
      </defs>
      {hangat > 0 ? <circle cx={-60} cy={0} r={300 + Math.sin(denyut) * 18} fill="url(#hangatGlow)" opacity={hangat} /> : null}
      {/* lengan bawah dan telapak */}
      <path d="M -900 -110 C -500 -120 -260 -84 -120 -78 L 120 -78 L 120 78 L -120 78 C -260 86 -500 120 -900 130 Z" fill="url(#kulitGrad)" />
      <path d="M -900 -110 C -500 -120 -260 -84 -120 -78 L 120 -78" stroke="#6b4c38" strokeWidth={4} fill="none" opacity={0.7} />
      <path d={`M 110 -86 C 220 -110 300 -90 ${330 - pegang * 40} -50 C 372 -20 ${368 - pegang * 60} 40 330 66 C 280 100 190 96 110 88 Z`} fill="url(#kulitGrad)" />
      {[-60, -22, 14, 48].map((fy, i) => (
        <path key={i} d={`M 300 ${fy} C ${350 - pegang * 70} ${fy - 6} ${420 - pegang * 120} ${fy + 4 - pegang * 10} ${440 - pegang * 150} ${fy + 14 + pegang * 18}`} stroke="#24180f" strokeWidth={30 - i * 2} strokeLinecap="round" fill="none" />
      ))}
      {pucat > 0 ? <path d="M -120 -78 L 120 -78 L 120 78 L -120 78 Z" fill="#d9d2c4" opacity={0.0} /> : null}
      {/* lilitan tali kafan */}
      {Array.from({ length: 3 }, (_, i) => {
        const hadir = Math.max(0, Math.min(1, lilitTampil - i));
        if (hadir <= 0.02) return null;
        const x = -70 + i * 44;
        return (
          <g key={i} opacity={hadir}>
            <path d={`M ${x} -84 C ${x + 24} -40 ${x + 24} 40 ${x} 90`} stroke="#000" strokeWidth={22} fill="none" opacity={0.4} />
            <path d={`M ${x} -84 C ${x + 24} -40 ${x + 24} 40 ${x} 90`} stroke={C.tali} strokeWidth={16} fill="none" />
            <path d={`M ${x} -84 C ${x + 24} -40 ${x + 24} 40 ${x} 90`} stroke="#f2e6bf" strokeWidth={2} fill="none" strokeDasharray="8 10" opacity={0.6} />
          </g>
        );
      })}
      {/* simpul mati + ekor tali */}
      {lilitTampil > 0.5 ? (
        <g opacity={1 - simpul / 3 * 0.0}>
          <circle cx={30 + (tegang ? -10 : 0)} cy={-34} r={20 - simpul * 4} fill={C.tali} stroke="#4a3d22" strokeWidth={2} />
          <path d={`M 34 -30 C 90 -10 ${140 + jatuh * 60} ${40 + jatuh * 120} ${180 + jatuh * 120} ${120 + jatuh * 320}`} stroke={C.tali} strokeWidth={13} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {lepas && jatuh > 0 ? <path d={`M -40 -40 C 20 20 ${120 + jatuh * 80} ${60 + jatuh * 200} ${200} ${200 + jatuh * 360}`} stroke={C.tali} strokeWidth={13} fill="none" strokeLinecap="round" opacity={1 - jatuh * 0.2} /> : null}
    </g>
  );
};

// Teks kecil penanda (PANTANGAN, dll.) di ruang layar.
export const Penanda: React.FC<{ teks: string; sub?: string; o: number; y?: number }> = ({ teks, sub, o, y = 210 }) => (
  <g opacity={o}>
    <text x={960} y={y} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={30} letterSpacing={18} fill="#d8c9a0">{teks}</text>
    <rect x={900} y={y + 18} width={120} height={4} fill="#b3141c" />
    {sub ? <text x={960} y={y + 70} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={500} fontSize={34} fill="#efe6cf">{sub}</text> : null}
  </g>
);

export { ke, lerp };
