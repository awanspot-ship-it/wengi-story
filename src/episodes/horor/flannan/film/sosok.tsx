import React from "react";

// Sosok: sangat tinggi, jas dan topi oilskin, bawah topi kosong, lentera pucat di tangan kiri. Tidak berjalan.
// Titik asal = di antara kaki, menghadap kiri. Tinggi ±430 pada s = 1.
const GELAP = "#05060e";
const KILAT = "#2b3550";

const acak = (i: number) => Math.abs(Math.sin((i + 3) * 91.7) * 43758.5453) % 1;

export const Tetes: React.FC<{ t: number; x: number; y: number; jatuh: number; n?: number; lebar?: number; r?: number }> = ({ t, x, y, jatuh, n = 5, lebar = 70, r = 2.4 }) => (
  <g fill="#bcd8ee">
    {Array.from({ length: n }, (_, i) => {
      const u = (t * (0.75 + acak(i) * 0.35) + acak(i + 11)) % 1;
      const jt = u * u;
      return <ellipse key={i} cx={x + (acak(i + 5) - 0.5) * lebar} cy={y + jt * jatuh} rx={r} ry={r * (1.4 + u * 2.4)} opacity={u < 0.08 ? u * 10 : 0.85 * (1 - u * 0.5)} />;
    })}
  </g>
);

export const Lentera: React.FC<{ nyala: number; s?: number }> = ({ nyala, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <defs>
      <radialGradient id="sLentera" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#cfeaff" stopOpacity={0.8} />
        <stop offset="0.3" stopColor="#7fc4f0" stopOpacity={0.28} />
        <stop offset="1" stopColor="#7fc4f0" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cy={18} r={90} fill="url(#sLentera)" opacity={nyala} />
    <path d="M -9 0 C -9 -14 9 -14 9 0" stroke={GELAP} strokeWidth={3} fill="none" />
    <rect x={-14} y={0} width={28} height={7} fill={GELAP} />
    <rect x={-10} y={7} width={20} height={24} fill="#e6f7ff" opacity={0.2 + 0.8 * nyala} />
    <rect x={-1.5} y={7} width={3} height={24} fill={GELAP} />
    <rect x={-14} y={31} width={28} height={7} fill={GELAP} />
  </g>
);

export const Sosok: React.FC<{ x: number; y: number; s?: number; t: number; miring?: number; nyala?: number; tetes?: boolean; o?: number }> = ({ x, y, s = 1, t, miring = 0, nyala = 1, tetes = true, o = 1 }) => {
  const ayun = Math.sin(t * 0.9) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {/* kaki bot */}
      <path d="M -34 -70 L -12 -70 L -12 0 L -52 0 L -52 -8 L -34 -14 Z M 6 -70 L 30 -70 L 28 0 L -6 0 L -6 -8 L 6 -14 Z" fill={GELAP} />
      {/* jas oilskin panjang */}
      <path d="M -30 -318 C -44 -300 -46 -240 -48 -180 L -62 -56 C -30 -46 22 -46 52 -58 L 42 -200 C 40 -266 36 -306 26 -320 C 8 -334 -14 -332 -30 -318 Z" fill={GELAP} />
      <path d="M -30 -316 C -40 -250 -42 -150 -52 -62" stroke={KILAT} strokeWidth={3.5} fill="none" />
      <path d="M -6 -310 L -14 -56" stroke={KILAT} strokeWidth={2} fill="none" opacity={0.6} />
      {/* lengan kanan lurus ke bawah */}
      <path d="M 18 -306 C 38 -290 42 -220 38 -150 L 26 -148 L 20 -240 Z" fill={GELAP} />
      {/* lengan kiri memegang lentera ke depan */}
      <path d="M -22 -304 C -44 -286 -52 -244 -80 -196 L -68 -188 C -48 -222 -28 -240 -12 -272 Z" fill={GELAP} />
      <circle cx={-76} cy={-190} r={9} fill={GELAP} />
      <g transform={`translate(-77 -182) rotate(${ayun})`}>
        <Lentera nyala={nyala} />
      </g>
      {/* kepala: topi sou'wester, di bawahnya kosong */}
      <g transform={`translate(-4 -352) rotate(${-miring} 4 30)`}>
        <ellipse cx={-6} cy={10} rx={25} ry={30} fill="#000" />
        <path d="M -42 -4 C -36 -52 32 -56 40 -8 C 52 4 62 20 66 40 C 44 24 24 12 4 4 C -14 -2 -30 -4 -50 6 Z" fill={GELAP} />
        <path d="M -42 -6 C -30 -44 24 -48 36 -12" stroke={KILAT} strokeWidth={3} fill="none" />
        <path d="M 26 4 C 30 24 22 36 8 40 L 34 42 L 44 18 Z" fill={GELAP} />
        {tetes ? <Tetes t={t} x={-38} y={4} jatuh={90} n={2} lebar={14} /> : null}
      </g>
      {tetes ? <Tetes t={t + 3} x={-8} y={-130} jatuh={128} n={6} lebar={96} /> : null}
    </g>
  );
};
