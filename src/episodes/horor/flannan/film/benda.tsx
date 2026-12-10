import React from "react";
import { TopiPet } from "../tokoh";

// Benda yang digambar kode (lihat shot.md "Benda close-up"). Koordinat dunia kecuali yang disebut "layar".
const H = "#080a14";
const H2 = "#141a2c";
const TEPI = "#4a5678";
const acak = (i: number) => Math.abs(Math.sin((i + 1) * 57.31) * 43758.5453) % 1;

// ---------- gerbang besi ----------
// x0..x1 = lebar celah, y = kaki gerbang; gerendel di sisi kiri
export const Gerbang: React.FC<{ x0: number; x1: number; y: number; tinggi?: number; buka?: number; kilau?: boolean }> = ({ x0, x1, y, tinggi = 270, buka = 0, kilau }) => {
  const l = (x1 - x0) * (1 - buka * 0.3);
  const n = 7;
  return (
    <g>
      {[0, 36, tinggi - 40].map((d, i) => (
        <rect key={i} x={x0} y={y - tinggi + d + 14} width={l} height={i === 2 ? 14 : 10} fill={H} />
      ))}
      {Array.from({ length: n + 1 }, (_, i) => {
        const x = x0 + (l * i) / n;
        const t = tinggi - (i === 0 || i === n ? 0 : 6);
        return (
          <g key={i}>
            <rect x={x - 4} y={y - t} width={8} height={t - 8} fill={H} />
            <path d={`M ${x - 7} ${y - t} L ${x} ${y - t - 20} L ${x + 7} ${y - t} Z`} fill={H} />
          </g>
        );
      })}
      {/* tepi terang: jeruji tetap terbaca di depan sosok yang hitam */}
      {kilau ? (
        <g fill="#6f7da6">
          {Array.from({ length: n + 1 }, (_, i) => (
            <rect key={i} x={x0 + (l * i) / n - 4} y={y - tinggi + (i === 0 || i === n ? 0 : 6)} width={2.6} height={tinggi - 14} />
          ))}
          {[0, 36, tinggi - 40].map((d, i) => (
            <rect key={d} x={x0} y={y - tinggi + d + 14} width={l} height={i === 2 ? 3 : 2.4} />
          ))}
        </g>
      ) : null}
      <rect x={x0 - 6} y={y - tinggi * 0.74} width={44} height={13} rx={3} fill={H} stroke={TEPI} strokeWidth={2} />
    </g>
  );
};

// layar: gerendel dekat. geser 0..1 = batang gerendel bergeser
export const GerendelDekat: React.FC<{ geser: number }> = ({ geser }) => (
  <g>
    {[500, 700, 900, 1100, 1300, 1500].map((x) => (
      <rect key={x} x={x - 26} y={-40} width={52} height={1160} fill={H} />
    ))}
    <rect x={300} y={300} width={1400} height={50} fill={H} />
    <rect x={300} y={760} width={1400} height={60} fill={H} />
    {/* tiang batu */}
    <path d="M -40 -40 L 360 -40 L 380 1120 L -40 1120 Z" fill={H2} />
    <rect x={318} y={430} width={100} height={170} rx={10} fill={H} stroke={TEPI} strokeWidth={4} />
    <g transform={`translate(${geser * 90} 0)`}>
      <rect x={350} y={490} width={560} height={52} rx={26} fill={H} stroke={TEPI} strokeWidth={4} />
      <rect x={640} y={420} width={42} height={90} rx={18} fill={H} stroke={TEPI} strokeWidth={4} />
    </g>
    {[500, 760].map((x) => (
      <rect key={x} x={x} y={468} width={44} height={96} rx={8} fill="none" stroke={H} strokeWidth={16} />
    ))}
  </g>
);

// layar: tangan siluet datang dari kiri, ujung jari di (0,0)
export const Tangan: React.FC<{ x: number; y: number; s?: number; putar?: number; isi?: string }> = ({ x, y, s = 1, putar = 0, isi = "#04050c" }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar}) scale(${s})`}>
    <path d="M -900 -10 L -330 -62 C -280 -90 -220 -120 -170 -118 L -40 -92 C -6 -86 8 -62 -4 -50 C -30 -42 -80 -56 -120 -52 L 6 -38 C 30 -30 28 -4 4 -4 L -130 -14 L -12 6 C 14 14 8 40 -18 38 L -140 22 L -56 40 C -34 50 -40 70 -64 68 C -140 62 -200 70 -240 78 C -280 90 -300 100 -340 110 L -900 190 Z" fill={isi} stroke={TEPI} strokeWidth={3} />
  </g>
);

// ---------- jam dinding ----------
// ayun = sudut bandul (derajat); jarum tetap kecuali diberi menit lain
export const Jam: React.FC<{ x: number; y: number; r: number; ayun: number; menit?: number }> = ({ x, y, r, ayun, menit = 35 }) => {
  const jam = 8 * 30 + menit * 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <path d="M -78 60 L -62 330 L 0 356 L 62 330 L 78 60 Z" fill={H} stroke={TEPI} strokeWidth={4} />
      <rect x={-44} y={125} width={88} height={170} rx={10} fill="#1d2438" />
      <g transform={`translate(0 92) rotate(${ayun})`}>
        <rect x={-4} y={0} width={8} height={158} fill="#8d95ac" />
        <circle cy={168} r={27} fill="#aeb6cc" />
      </g>
      <circle r={118} fill={H} stroke={TEPI} strokeWidth={4} />
      <circle r={98} fill="#b9c1d4" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={-3} y={-90} width={6} height={i % 3 === 0 ? 20 : 11} fill={H} transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-5} y={-52} width={10} height={62} rx={5} fill={H} transform={`rotate(${jam})`} />
      <rect x={-3.5} y={-78} width={7} height={90} rx={3.5} fill={H} transform={`rotate(${menit * 6})`} />
      <circle r={9} fill={H} />
    </g>
  );
};

// ---------- jas hujan tergantung + dua kait kosong ----------
export const JasDanKait: React.FC<{ x: number; y: number; s?: number; ayun?: number }> = ({ x, y, s = 1, ayun = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-16} width={340} height={20} rx={4} fill={H} />
    {[-110, 0, 110].map((hx) => (
      <path key={hx} d={`M ${hx} 0 L ${hx} 22 C ${hx} 36 ${hx + 18} 36 ${hx + 18} 20`} stroke={H} strokeWidth={9} fill="none" strokeLinecap="round" />
    ))}
    <g transform={`translate(-102 28) rotate(${ayun})`}>
      <path d="M -10 0 C -44 4 -58 40 -62 92 L -74 290 L -46 296 L -36 130 L -40 330 L 42 334 L 38 130 L 50 292 L 76 286 L 58 86 C 52 34 36 4 8 0 Z" fill="#0b0e1c" />
      <path d="M -6 4 C -20 30 20 30 6 4" fill="#1a2138" />
      <path d="M 0 26 L 2 326" stroke={TEPI} strokeWidth={3} />
    </g>
  </g>
);

// ---------- tiang bendera kosong (layar) ----------
export const TiangBendera: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M 0 1080 L 0 960 C 400 880 700 930 960 900 C 1300 870 1600 960 1920 930 L 1920 1080 Z" fill={H} />
    <rect x={948} y={110} width={24} height={820} fill={H} />
    <circle cx={960} cy={106} r={22} fill={H} />
    {/* tali kosong dipukul angin */}
    <path d={`M 972 130 Q ${1040 + Math.sin(t * 3.1) * 46} ${480 + Math.sin(t * 2.2) * 20} 976 850`} stroke={H} strokeWidth={5} fill="none" />
    <path d="M 890 930 L 948 760 M 1030 930 L 972 760" stroke={H} strokeWidth={14} />
  </g>
);

// ---------- roket tanda ----------
export const Roket: React.FC<{ k: number; x: number; y0: number; y1: number }> = ({ k, x, y0, y1 }) => {
  const naik = Math.min(1, k / 1.5);
  const e = 1 - (1 - naik) * (1 - naik);
  const px = x + e * 60;
  const py = y0 + (y1 - y0) * e;
  const pecah = k - 1.5;
  return (
    <g>
      <path d={`M ${x} ${y0} Q ${x + 6} ${(y0 + py) / 2} ${px} ${py}`} stroke="#e8e6ee" strokeWidth={7} fill="none" opacity={0.55 * Math.max(0, 1 - Math.max(0, k - 1.5) / 3.5)} />
      {pecah < 0 ? <circle cx={px} cy={py} r={7} fill="#ffd9a0" /> : null}
      {pecah >= 0 && pecah < 2.4 ? (
        <g opacity={Math.max(0, 1 - pecah / 2.4)}>
          <circle cx={px} cy={py} r={70 + pecah * 30} fill="#ffcf8a" opacity={0.18} />
          {Array.from({ length: 22 }, (_, i) => {
            const q = (i / 22) * Math.PI * 2 + acak(i);
            const r = (60 + acak(i + 4) * 70) * (1 - Math.exp(-pecah * 3));
            return <circle key={i} cx={px + Math.cos(q) * r} cy={py + Math.sin(q) * r + pecah * pecah * 18} r={4.5} fill="#ffb868" />;
          })}
        </g>
      ) : null}
    </g>
  );
};

// ---------- geladak Hesperus (dunia 2520x1080, lantai kaki y=950) ----------
export const KAKI_KAPAL = 950;
export const Geladak: React.FC<{ lapis: "belakang" | "depan" }> = ({ lapis }) =>
  lapis === "belakang" ? (
    <g>
      {/* tiang kapal + tali temali */}
      <rect x={236} y={-60} width={34} height={940} fill={H} />
      <path d="M 252 40 L 30 800 M 252 40 L 620 820 M 252 200 L 520 820" stroke={H} strokeWidth={5} fill="none" />
      <rect x={140} y={150} width={230} height={14} fill={H} />
      {/* pagar lambung */}
      <rect x={-60} y={716} width={2640} height={24} rx={8} fill={H} />
      {Array.from({ length: 19 }, (_, i) => (
        <rect key={i} x={i * 142 - 10} y={736} width={16} height={130} fill={H} />
      ))}
      <rect x={-60} y={850} width={2640} height={120} fill="#10152a" />
      <rect x={-60} y={850} width={2640} height={7} fill={TEPI} />
    </g>
  ) : (
    <g>
      <rect x={-60} y={KAKI_KAPAL + 4} width={2640} height={200} fill="#0c1020" />
      {[975, 1006, 1046].map((y) => (
        <rect key={y} x={-60} y={y} width={2640} height={3} fill="#222b46" />
      ))}
    </g>
  );

// ---------- pelampung tersangkut di birai tebing ----------
export const Pelampung: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.9) * 9}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={58} stroke="#0a0c16" strokeWidth={6} />
    <circle cy={100} r={40} fill="none" stroke="#c3cbdd" strokeWidth={22} />
    <circle cy={100} r={40} fill="none" stroke="#5a3a3c" strokeWidth={22} strokeDasharray="31 31.8" />
    <path d={`M -34 126 Q -52 ${170 + Math.sin(t * 3) * 10} -22 200`} stroke="#0a0c16" strokeWidth={4} fill="none" />
  </g>
);

// ---------- pagar besi terpelintir (mengisi celah pagar L7: x 1625..1855) ----------
export const PagarBengkok: React.FC = () => (
  <g stroke="#0c0d16" strokeWidth={12} fill="none" strokeLinecap="round">
    <path d="M 1622 622 C 1680 628 1690 700 1740 724 C 1800 750 1786 830 1846 858" />
    <path d="M 1622 728 C 1670 742 1676 800 1716 818 C 1752 832 1758 790 1796 786" />
    <path d="M 1700 866 C 1688 810 1728 770 1700 726" strokeWidth={10} />
    <path d="M 1760 872 C 1790 850 1826 872 1850 846" strokeWidth={9} />
  </g>
);

// ---------- papan batu tulis (layar), tulisan sengaja tak terbaca ----------
export const PapanTulis: React.FC<{ usap: number }> = ({ usap }) => (
  <g transform="translate(960 540) rotate(-4)">
    <rect x={-430} y={-350} width={860} height={700} rx={18} fill={H} />
    <rect x={-390} y={-310} width={780} height={620} rx={6} fill="#323a50" />
    {Array.from({ length: 9 }, (_, i) => {
      const y = -250 + i * 56;
      const n = i < 6 ? 7 : i < 7 ? 3 : 0;
      let x = -340;
      return (
        <g key={i} stroke="#c6cde0" strokeWidth={5} fill="none" opacity={0.7 - i * 0.04}>
          {Array.from({ length: n }, (_, j) => {
            const l = 42 + acak(i * 11 + j) * 56;
            const d = `M ${x} ${y} q ${l * 0.25} ${-16 - acak(j + i) * 14} ${l * 0.5} 0 t ${l * 0.5} 0`;
            x += l + 20;
            return <path key={j} d={d} />;
          })}
        </g>
      );
    })}
    <Tangan x={-130 + usap * 230} y={190} s={0.8} putar={-18} />
  </g>
);

// ---------- cangkir teh di meja (dunia) ----------
export const Cangkir: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -22 -34 L 22 -34 L 16 0 L -16 0 Z" fill={H} />
    <path d="M 20 -28 C 40 -28 38 -8 18 -10" stroke={H} strokeWidth={7} fill="none" />
    <rect x={-22} y={-36} width={44} height={4} fill="#c9d2e6" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-10 + i * 10} -42 q ${10 * Math.sin(t * 1.6 + i)} -22 0 -42 t 0 -42`} stroke="#d6dde8" strokeWidth={4} fill="none" opacity={0.22} />
    ))}
  </g>
);

// layar: cangkir dilihat dekat, diputar kedua tangan
export const CangkirDekat: React.FC<{ t: number; putar: number }> = ({ t, putar }) => (
  <g>
    <rect x={0} y={800} width={1920} height={280} fill={H} />
    <rect x={0} y={800} width={1920} height={6} fill={TEPI} />
    <path d="M 760 440 L 1160 440 L 1100 800 L 820 800 Z" fill="#0a0c18" stroke={TEPI} strokeWidth={5} />
    <ellipse cx={960} cy={440} rx={200} ry={42} fill="#2a2030" stroke="#c9d2e6" strokeWidth={9} />
    <path d={`M ${1120 + Math.cos(putar) * 40} 500 C ${1250 + Math.cos(putar) * 70} 500 ${1250 + Math.cos(putar) * 70} 690 1100 680`} stroke="#0a0c18" strokeWidth={36} fill="none" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${860 + i * 66} 420 q ${54 * Math.sin(t * 1.3 + i)} -90 0 -180 t 0 -180`} stroke="#d6dde8" strokeWidth={16} fill="none" opacity={0.13} />
    ))}
    <Tangan x={870 + Math.sin(putar) * 18} y={640} s={0.95} />
  </g>
);

// ---------- perahu kecil + lentera di dermaga barat (dunia L4) ----------
export const Perahu: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.1) * 3}) rotate(${Math.sin(t * 0.8) * 2})`}>
    <path d="M -62 -8 L 62 -10 C 50 14 30 22 0 22 C -34 22 -52 10 -62 -8 Z" fill="#05060e" />
    <rect x={-3} y={-52} width={5} height={44} fill="#05060e" />
  </g>
);

export const Genangan: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 4 C -110 -16 -40 -22 20 -16 C 80 -22 130 -8 118 8 C 96 26 20 18 -20 24 C -70 28 -126 20 -120 4 Z" fill="#7d93bd" opacity={0.55} />
    <ellipse cx={-20} cy={0} rx={44} ry={7} fill="#c8dbf5" opacity={0.4} />
    {[0, 0.5].map((g) => {
      const u = (t * 0.5 + g) % 1;
      return <ellipse key={g} cx={30} cy={2} rx={10 + u * 60} ry={3 + u * 12} fill="none" stroke="#c8dbf5" strokeWidth={2} opacity={(1 - u) * 0.5} />;
    })}
  </g>
);

// layar: topi wol dipegang dua tangan
export const TopiDekat: React.FC<{ turun: number }> = ({ turun }) => (
  <g transform={`translate(0 ${-120 + turun * 150})`}>
    <g transform="translate(940 480) scale(8.5)">
      <TopiPet isi="#05060e" />
      <path d="M -27 -17 C -6 -24 12 -22 24 -19" stroke={TEPI} strokeWidth={1} fill="none" />
    </g>
    <Tangan x={800} y={420} s={0.9} putar={8} />
    <g transform="translate(1920 0) scale(-1 1)">
      <Tangan x={830} y={440} s={0.9} putar={6} />
    </g>
  </g>
);

// layar: sepatu bot dilihat dari atas di batu basah, berputar searah jarum jam
export const SepatuAtas: React.FC<{ putar: number; t: number }> = ({ putar, t }) => {
  const langkah = Math.sin(putar / 22);
  return (
    <g>
      <rect width={1920} height={1080} fill="#1b2236" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = (i % 4) * 520 - 80 + (Math.floor(i / 4) % 2) * 200;
        const y = Math.floor(i / 4) * 300 - 60;
        return <path key={i} d={`M ${x + 20} ${y + 16} L ${x + 490} ${y + 6} L ${x + 500} ${y + 270} L ${x + 14} ${y + 284} Z`} fill={acak(i) > 0.5 ? "#252e47" : "#202840"} />;
      })}
      <ellipse cx={1180} cy={700} rx={300} ry={150} fill="#6f86b4" opacity={0.22 + 0.04 * Math.sin(t * 2)} />
      <g transform={`translate(960 540) rotate(${putar})`}>
        {[-1, 1].map((sisi) => (
          <g key={sisi} transform={`translate(${sisi * 96} ${sisi * langkah * 34}) rotate(${sisi * 8})`}>
            <path d="M -62 120 C -78 20 -72 -110 -30 -160 C 0 -190 40 -176 56 -140 C 78 -80 70 30 60 120 C 40 170 -42 170 -62 120 Z" fill="#05060e" />
            <path d="M -46 -96 C -20 -120 20 -118 42 -92" stroke={TEPI} strokeWidth={5} fill="none" />
            <ellipse cx={-2} cy={92} rx={44} ry={52} fill="#0e1222" />
          </g>
        ))}
        <path d="M -250 200 C -140 40 -120 -40 -150 -240 L 150 -240 C 120 -40 140 40 250 200 Z" fill="#05060e" opacity={0.35} />
      </g>
    </g>
  );
};

// layar: sepatu bot menuruni anak tangga
export const TanggaTurun: React.FC<{ k: number }> = ({ k }) => {
  const kaki = (fase: number) => {
    const n = k * 1.1 + fase;
    const i = Math.floor(n / 2) * 2 + (fase ? 1 : 0);
    const f = Math.min(1, Math.max(0, ((n % 2) - 1) * 1.6));
    const j = i + f * 2;
    return { x: 520 + j * 190, y: 300 + j * 130 - Math.sin(f * Math.PI) * 90 };
  };
  return (
    <g>
      <rect width={1920} height={1080} fill="#10152a" />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <rect x={300 + i * 190} y={310 + i * 130} width={1920} height={130} fill={i % 2 ? "#1b2238" : "#212942"} />
          <rect x={300 + i * 190} y={310 + i * 130} width={1920} height={9} fill={TEPI} opacity={0.7} />
        </g>
      ))}
      {[1, 0].map((f) => {
        const p = kaki(f);
        return (
          <g key={f} transform={`translate(${p.x} ${p.y}) scale(5.2)`}>
            <path d="M -30 -150 L 2 -150 L 8 -46 L -14 -44 Z" fill={f ? "#0a0d1a" : "#04050c"} />
            <path d="M -17 -52 L 12 -54 L 13 -18 C 24 -16 40 -12 42 0 L 42 9 L -16 9 L -14 -14 Z" fill={f ? "#0a0d1a" : "#04050c"} stroke={TEPI} strokeWidth={0.9} />
            <path d="M -18 -52 L 13 -54 M -16 9 L 42 9" stroke={TEPI} strokeWidth={2} fill="none" />
          </g>
        );
      })}
    </g>
  );
};

// angin dan percikan (dunia)
export const Angin: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 40, o = 0.28 }) => (
  <g stroke="#dbe3f4" strokeWidth={2} strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const v = 700 + acak(i) * 900;
      const x = 2600 - ((t * v + acak(i + 3) * 2800) % 2800);
      const y = 120 + acak(i + 7) * 860 + Math.sin(t * 2 + i) * 14;
      return <line key={i} x1={x} y1={y} x2={x + 30 + acak(i + 9) * 80} y2={y - 6} opacity={o * (0.3 + acak(i + 1) * 0.7)} />;
    })}
  </g>
);

export const Burung: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g stroke="#2a3048" strokeWidth={4} fill="none" strokeLinecap="round">
    {[0, 1, 2].map((i) => {
      const bx = x + i * 90 + Math.sin(t * 0.4 + i) * 60 + t * 6;
      const by = y + i * 34 + Math.sin(t * 0.7 + i * 2) * 24;
      const s = Math.sin(t * 3 + i * 2) * 8;
      return <path key={i} d={`M ${bx - 18} ${by - s} Q ${bx - 8} ${by - 8} ${bx} ${by} Q ${bx + 8} ${by - 8} ${bx + 18} ${by - s}`} />;
    })}
  </g>
);

// layar: kabut penutup untuk transisi, o 0..1
export const KabutLayar: React.FC<{ o: number; t: number }> = ({ o, t }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="bKabut" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#8f9bbc" stopOpacity={1} />
        <stop offset="1" stopColor="#8f9bbc" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="#6f7ca0" opacity={o * o} />
    {Array.from({ length: 12 }, (_, i) => (
      <ellipse key={i} cx={((i % 4) * 600 + t * (60 + acak(i) * 80) + acak(i + 2) * 300) % 2400 - 240} cy={140 + Math.floor(i / 4) * 400 + acak(i + 5) * 120} rx={620} ry={300} fill="url(#bKabut)" opacity={o} />
    ))}
  </svg>
);
