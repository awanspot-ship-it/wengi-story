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

const Pepohonan: React.FC<{ y0: number; fill: string; tinggi: number; langkah: number; geser: number }> = ({ y0, fill, tinggi, langkah, geser }) => {
  const pts: string[] = [`${-40},${y0 + 60}`];
  for (let x = -40; x < W + 80; x += langkah) {
    const i = Math.round(x / langkah) + geser;
    pts.push(`${x},${y0 - tinggi * (0.35 + 0.65 * acak(i))}`);
    pts.push(`${x + langkah * 0.5},${y0 - tinggi * (0.15 + 0.4 * acak(i + 99))}`);
  }
  pts.push(`${W + 80},${y0 + 60}`);
  return <polygon points={pts.join(" ")} fill={fill} />;
};

const Kios: React.FC<{ x: number; y: number; w: number; h: number; fill: string; nyala?: boolean; atap?: number }> = ({ x, y, w, h, fill, nyala, atap = 18 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={fill} />
    <polygon points={`${x - 10},${y + 2} ${x + w / 2},${y - atap} ${x + w + 10},${y + 2}`} fill={fill} />
    {nyala ? <rect x={x + w * 0.3} y={y + h * 0.25} width={w * 0.22} height={h * 0.3} fill="#ffb766" opacity={0.75} /> : null}
  </g>
);

export const Pasar: React.FC<{ t: number; subuh?: number }> = ({ t, subuh = 0 }) => {
  const kedip = 0.92 + 0.08 * Math.sin(t * 13) * Math.sin(t * 5.3);
  const g = 1 - subuh * 0.35; // subuh lebih gelap
  return (
    <g>
      <defs>
        <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060a1c" />
          <stop offset="0.45" stopColor="#1a2146" />
          <stop offset="0.82" stopColor="#4a4a70" />
          <stop offset="1" stopColor="#b98a86" />
        </linearGradient>
        <linearGradient id="tanah" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262a3d" />
          <stop offset="0.5" stopColor="#12141f" />
          <stop offset="1" stopColor="#06070b" />
        </linearGradient>
        <radialGradient id="pendar" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff0c4" stopOpacity="0.95" />
          <stop offset="0.12" stopColor="#ffd08a" stopOpacity="0.62" />
          <stop offset="0.5" stopColor="#ff9a48" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ff9a48" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kabut" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9b8c8" stopOpacity="0" />
          <stop offset="0.6" stopColor="#c9b8c8" stopOpacity="0.28" />
          <stop offset="1" stopColor="#c9b8c8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tepiKiri" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="1" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* ---- LAPIS BELAKANG (paralaks pelan) ---- */}
      <rect x={0} y={0} width={W} height={HZ + 4} fill="url(#langit)" />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={acak(i + 5) * W} cy={acak(i + 40) * (HZ - 170)} r={0.8 + acak(i) * 1.1} fill="#dfe6ff" opacity={0.18 + 0.4 * acak(i + 9)} />
      ))}
      <Pepohonan y0={HZ + 8} fill="#141a33" tinggi={118} langkah={46} geser={3} />
      <Pepohonan y0={HZ + 18} fill="#0f1429" tinggi={76} langkah={34} geser={41} />
      {/* deret atap pasar jauh */}
      {[60, 210, 330, 1180, 1330, 1500, 1660, 1800].map((x, i) => (
        <Kios key={i} x={x} y={HZ - 6 - (i % 3) * 8} w={90 + (i % 4) * 22} h={52 + (i % 3) * 10} fill="#0c1022" nyala={i % 3 === 0} />
      ))}
      <rect x={0} y={HZ - 40} width={W} height={92} fill="url(#kabut)" />
      {/* ---- TANAH ---- */}
      <rect x={0} y={HZ} width={W} height={H - HZ} fill="url(#tanah)" />
      {/* garis perspektif lantai (conblock) menuju titik hilang */}
      {Array.from({ length: 17 }, (_, i) => -1800 + i * 300).map((bx) => (
        <line key={bx} x1={VPX} y1={HZ} x2={VPX + (bx - VPX) * 1.0} y2={H} stroke="#3a4060" strokeOpacity={0.16} strokeWidth={2} />
      ))}
      {[0.05, 0.12, 0.22, 0.36, 0.55, 0.8].map((u, i) => (
        <line key={i} x1={0} y1={HZ + (H - HZ) * u} x2={W} y2={HZ + (H - HZ) * u} stroke="#3a4060" strokeOpacity={0.12} strokeWidth={2} />
      ))}
      {/* ---- LAPIS TENGAH ---- */}
      {/* kantor paguyuban */}
      <g>
        <rect x={236} y={HZ - 40} width={560} height={330} fill={`rgb(${Math.round(32 * g)},${Math.round(39 * g)},${Math.round(68 * g)})`} />
        <polygon points={`210,${HZ - 36} 516,${HZ - 118} 822,${HZ - 36}`} fill="#10142a" />
        <rect x={210} y={HZ - 40} width={612} height={12} fill="#0a0d1d" />
        {/* pintu terbuka, cahaya hangat dari dalam */}
        <rect x={450} y={HZ + 56} width={124} height={234} fill="#1a0f0a" />
        <rect x={456} y={HZ + 62} width={112} height={222} fill="#ffb866" opacity={0.5 * kedip} />
        <polygon points={`456,${HZ + 62} 424,${HZ + 78} 424,${HZ + 290} 456,${HZ + 284}`} fill="#120a08" />
        {/* jendela berterali */}
        <rect x={632} y={HZ + 42} width={108} height={100} fill="#ffb866" opacity={0.42 * kedip} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={640 + i * 28} y={HZ + 42} width={4} height={100} fill="#0a0d1d" />)}
        <rect x={632} y={HZ + 90} width={108} height={4} fill="#0a0d1d" />
        <rect x={632} y={HZ + 142} width={108} height={8} fill="#0a0d1d" />
        {/* papan nama */}
        <rect x={398} y={HZ - 6} width={236} height={40} rx={3} fill="#0e1126" stroke="#3a3f5e" strokeWidth={2} />
        <text x={516} y={HZ + 22} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={22} letterSpacing={4} fill="#cdbf9a" opacity={0.85}>PAGUYUBAN PASAR</text>
        {/* undak teras */}
        <rect x={400} y={HZ + 286} width={220} height={14} fill="#161a2c" />
        <rect x={384} y={HZ + 298} width={252} height={14} fill="#10121f" />
      </g>
      {/* lapak tengah: tiang + terpal miring */}
      {[900, 1100, 1300, 1500, 1700].map((x, i) => {
        const tinggi = 232 - i * 8;
        return (
          <g key={i} opacity={0.96}>
            <rect x={x} y={HZ + 56} width={9} height={tinggi} fill="#0a0c18" />
            <rect x={x + 150} y={HZ + 56} width={9} height={tinggi} fill="#0a0c18" />
            <polygon points={`${x - 26},${HZ + 62} ${x + 175},${HZ + 30} ${x + 190},${HZ + 62}`} fill="#0b0e1d" />
            <rect x={x + 6} y={HZ + 150} width={150} height={10} fill="#0e1120" />
          </g>
        );
      })}
      {/* genangan memantulkan cahaya */}
      <ellipse cx={LAMPU.x} cy={812} rx={560} ry={110} fill="url(#pendar)" opacity={0.65 * kedip} />
      {/* ---- PETROMAKS ---- */}
      <rect x={LAMPU.x - 150} y={LAMPU.y - 52} width={300} height={10} fill="#0a0c18" />
      <line x1={LAMPU.x} y1={LAMPU.y - 44} x2={LAMPU.x} y2={LAMPU.y - 16} stroke="#05060c" strokeWidth={3} />
      <circle cx={LAMPU.x} cy={LAMPU.y + 6} r={430 * kedip} fill="url(#pendar)" opacity={0.85} />
      <rect x={LAMPU.x - 14} y={LAMPU.y - 18} width={28} height={10} fill="#0a0c18" />
      <ellipse cx={LAMPU.x} cy={LAMPU.y + 6} rx={14} ry={20} fill="#fff4cf" />
      <path d={`M ${LAMPU.x - 17} ${LAMPU.y + 26} L ${LAMPU.x + 17} ${LAMPU.y + 26} L ${LAMPU.x + 11} ${LAMPU.y + 34} L ${LAMPU.x - 11} ${LAMPU.y + 34} Z`} fill="#0a0c18" />
    </g>
  );
};

// ---- LAPIS DEPAN GELAP (di atas tokoh) ----
export const Depan: React.FC = () => (
  <g>
    <rect x={0} y={0} width={86} height={H} fill="#040508" />
    <rect x={86} y={0} width={6} height={H} fill="#ffb86622" />
    <rect x={0} y={0} width={W} height={46} fill="#030408" opacity={0.85} />
    <rect x={0} y={H - 120} width={W} height={120} fill="url(#bawahGelap)" />
    {/* tumpukan karung depan kanan */}
    <ellipse cx={1830} cy={H - 20} rx={190} ry={86} fill="#040508" />
    <ellipse cx={1740} cy={H - 66} rx={96} ry={50} fill="#040508" />
    <defs>
      <linearGradient id="bawahGelap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#030408" stopOpacity="0" />
        <stop offset="1" stopColor="#030408" stopOpacity="0.95" />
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
