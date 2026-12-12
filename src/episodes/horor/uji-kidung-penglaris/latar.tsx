import React from "react";

// Latar kode "Pasar Kliwon" gaya Kidung: gelap, tiga lapis (belakang pelan, tengah, depan gelap), satu sumber cahaya hangat (petromaks).
// Perspektif eksak: HZ = garis horizon, titik hilang (VPX, HZ). Skala tokoh = (kaki - HZ) * 1,03 / 330.
export const W = 1920;
export const H = 1080;
export const HZ = 470;
export const VPX = 960;
export const LAMPU = { x: 1010, y: 262 };

export const skalaDi = (kaki: number) => ((kaki - HZ) * 1.03) / 330;

// pseudo-acak tetap (agar still identik tiap render)
const acak = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

export const LANTAI = 716; // tepi atas lantai datar (2D)

const Papan: React.FC<{ x0: number; x1: number; y0: number; y1: number; lebar: number; dasar: string; garis: string; seed: number }> = ({ x0, x1, y0, y1, lebar, dasar, garis, seed }) => {
  const n = Math.ceil((x1 - x0) / lebar);
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={dasar} />
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={x0 + i * lebar} y={y0} width={lebar} height={y1 - y0} fill={i % 2 ? "#000" : "#fff"} opacity={0.035 + 0.05 * acak(i + seed)} />
          <rect x={x0 + i * lebar - 1.5} y={y0} width={3} height={y1 - y0} fill={garis} opacity={0.85} />
          {[0.18, 0.47, 0.76].map((r, k) => (
            <rect key={k} x={x0 + i * lebar + lebar * (0.25 + 0.4 * acak(i * 3 + k + seed))} y={y0 + (y1 - y0) * r} width={1.5} height={26 + 40 * acak(i + k)} fill={garis} opacity={0.35} />
          ))}
        </g>
      ))}
    </g>
  );
};

export const Pasar: React.FC<{ t: number; subuh?: number }> = ({ t, subuh = 0 }) => {
  const kedip = 0.94 + 0.06 * Math.sin(t * 13) * Math.sin(t * 5.3);
  const g = 1 - subuh * 0.3;
  const lx = LAMPU.x;
  return (
    <g>
      <defs>
        <radialGradient id="kp-wall" cx={lx / W} cy={0.36} r={0.78}>
          <stop offset="0" stopColor="#ffd9a0" />
          <stop offset="0.28" stopColor="#c8581e" />
          <stop offset="0.62" stopColor="#6a1a14" />
          <stop offset="1" stopColor="#14060a" />
        </radialGradient>
        <radialGradient id="kp-lantai" cx={lx / W} cy={0} r={0.9}>
          <stop offset="0" stopColor="#7a3a1c" />
          <stop offset="0.5" stopColor="#2a0e0e" />
          <stop offset="1" stopColor="#0a0408" />
        </radialGradient>
      </defs>
      {/* langit tipis di atas dinding + atap joglo siluet */}
      <rect x={0} y={0} width={W} height={H} fill="#1a0a10" />
      <g opacity={g}>
        {/* dinding gebyok: papan vertikal tebal, garis tegas (nuansa Jawa) */}
        <rect x={0} y={90} width={W} height={LANTAI - 90} fill="url(#kp-wall)" />
        <g opacity={0.55}>
          <Papan x0={0} x1={W} y0={90} y1={LANTAI} lebar={96} dasar="transparent" garis="#1a0508" seed={4} />
        </g>
        {/* balok melintang atas & bawah */}
        <rect x={0} y={90} width={W} height={34} fill="#2a0c0c" />
        <rect x={0} y={124} width={W} height={5} fill="#c49a4a" opacity={0.55} />
        <rect x={0} y={LANTAI - 40} width={W} height={40} fill="#240a0c" />
        <rect x={0} y={LANTAI - 40} width={W} height={4} fill="#c49a4a" opacity={0.5} />
        {/* ukiran lung-lungan sederhana di balok atas */}
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M ${i * 84 + 12} 107 q 14 -14 28 0 q 14 14 28 0`} stroke="#c49a4a" strokeWidth={2.2} fill="none" opacity={0.45} />
        ))}
        {/* pintu kantor paguyuban (kiri-tengah) */}
        <g>
          <rect x={560} y={210} width={230} height={LANTAI - 210 - 40} fill="#12060a" />
          <rect x={548} y={198} width={254} height={14} fill="#3a1410" />
          <rect x={560} y={210} width={230} height={LANTAI - 250} fill="none" stroke="#c49a4a" strokeWidth={3} opacity={0.5} />
          <rect x={575} y={225} width={95} height={LANTAI - 280} fill="#5a1c14" opacity={0.55} />
          <rect x={680} y={225} width={95} height={LANTAI - 280} fill="#5a1c14" opacity={0.55} />
          <rect x={606} y={150} width={140} height={34} fill="#1c0a0c" stroke="#c49a4a" strokeOpacity={0.5} strokeWidth={2} />
        </g>
        {/* jendela berterali bercahaya (kanan) */}
        <g>
          <rect x={1260} y={230} width={230} height={250} fill="#ffcf7a" opacity={0.78 * kedip} />
          {[1, 2, 3, 4].map((k) => <rect key={k} x={1260 + k * 46 - 3} y={230} width={6} height={250} fill="#1a0508" />)}
          <rect x={1250} y={220} width={250} height={270} fill="none" stroke="#2a0c0c" strokeWidth={14} />
          <rect x={1250} y={490} width={250} height={14} fill="#2a0c0c" />
        </g>
        {/* tiang jati dengan umpak */}
        {[330, 1130, 1560].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={90} width={44} height={LANTAI - 90} fill="#2a0e0c" />
            <rect x={x - 22} y={90} width={5} height={LANTAI - 90} fill="#c49a4a" opacity={0.25} />
            <rect x={x - 34} y={LANTAI - 34} width={68} height={34} fill="#150608" />
          </g>
        ))}
      </g>
      {/* lantai ubin datar (tanpa garis konvergen) */}
      <rect x={0} y={LANTAI} width={W} height={H - LANTAI} fill="url(#kp-lantai)" />
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 20 }, (_, c) => (
          <rect key={`${r}-${c}`} x={c * 104 + (r % 2) * 52 - 40} y={LANTAI + 10 + r * 100} width={100} height={92} fill={(r + c) % 2 ? "#6a1218" : "#2a0c10"} opacity={0.2 * g} />
        ))
      )}
      <rect x={0} y={LANTAI} width={W} height={5} fill="#000" opacity={0.6} />
      {/* petromaks + pendar */}
      <circle cx={lx} cy={LAMPU.y} r={170 * kedip} fill="#ffcf8a" opacity={0.2} />
      <circle cx={lx} cy={LAMPU.y} r={70} fill="#ffe2a8" opacity={0.45 * kedip} />
      <line x1={lx} y1={0} x2={lx} y2={LAMPU.y - 36} stroke="#08040a" strokeWidth={4} />
      <rect x={lx - 16} y={LAMPU.y - 36} width={32} height={14} fill="#08040a" />
      <rect x={lx - 13} y={LAMPU.y - 22} width={26} height={44} fill="#fff1c8" opacity={0.95} />
      <rect x={lx - 16} y={LAMPU.y + 22} width={32} height={8} fill="#08040a" />
    </g>
  );
};

export const Depan: React.FC = () => (
  <g>
    <rect x={0} y={0} width={86} height={H} fill="#0a0406" />
    <rect x={86} y={0} width={6} height={H} fill="#ffb86622" />
    <rect x={0} y={0} width={W} height={46} fill="#080306" opacity={0.85} />
    <rect x={0} y={H - 120} width={W} height={120} fill="url(#bawahGelap)" />
    {/* tumpukan karung depan kanan */}
    <ellipse cx={1830} cy={H - 20} rx={190} ry={86} fill="#0a0406" />
    <ellipse cx={1740} cy={H - 66} rx={96} ry={50} fill="#0a0406" />
    <defs>
      <linearGradient id="bawahGelap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#080306" stopOpacity="0" />
        <stop offset="1" stopColor="#080306" stopOpacity="0.95" />
      </linearGradient>
      <radialGradient id="vinyet" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.62" />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={W} height={H} fill="url(#vinyet)" />
  </g>
);

// ---- garis bantu: horizon, titik hilang, kotak tinggi tokoh di tiap titik kaki ----
export const GarisBantu: React.FC<{ kaki: { x: number; y: number; tinggi?: number; nama?: string }[] }> = ({ kaki }) => (
  <g fontFamily="monospace" fontSize={20}>
    <line x1={0} y1={HZ} x2={W} y2={HZ} stroke="#00e5ff" strokeWidth={2} strokeDasharray="14 8" />
    <text x={100} y={HZ - 8} fill="#00e5ff">hz = {HZ}</text>
    <circle cx={VPX} cy={HZ} r={7} fill="#ff2d95" />
    {Array.from({ length: 9 }, (_, i) => -960 + i * 480).map((bx) => (
      <line key={bx} x1={VPX} y1={HZ} x2={VPX + bx * 2} y2={H} stroke="#ff2d95" strokeOpacity={0.35} strokeWidth={1.5} />
    ))}
    {kaki.map((k, i) => {
      const tinggi = (k.y - HZ) * 1.03 * (k.tinggi ?? 1);
      return (
        <g key={i}>
          <rect x={k.x - tinggi * 0.18} y={k.y - tinggi} width={tinggi * 0.36} height={tinggi} fill="none" stroke="#7CFF4A" strokeWidth={2} />
          <circle cx={k.x} cy={k.y} r={5} fill="#7CFF4A" />
          <text x={k.x + tinggi * 0.2} y={k.y - tinggi + 18} fill="#7CFF4A">{k.nama ?? ""} {Math.round(tinggi)}px</text>
        </g>
      );
    })}
  </g>
);
