import React from "react";
import { Lampu, SILUET } from "../tokoh";
import { Cahaya } from "./panggung";
import { halus } from "./dasar";

const G = "#05060c";
const MERAH = "#e0262b";

export const Gelang: React.FC<{ x: number; y: number; r?: number; manik?: number }> = ({ x, y, r = 14, manik = 3.6 }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={x + Math.cos((i / 12) * 6.283) * r} cy={y + Math.sin((i / 12) * 6.283) * r * 0.45} r={manik} fill={MERAH} />
    ))}
  </g>
);

// lampu teplok di meja
export const Teplok: React.FC<{ x: number; y: number; s?: number; t: number; nyala?: number; r?: number }> = ({ x, y, s = 1.6, t, nyala = 1, r = 330 }) => (
  <g>
    <Cahaya x={x} y={y - 55} r={r} a={nyala} t={t} />
    <g transform={`translate(${x} ${y - 8 * s}) scale(${s})`}>
      <Lampu isi={G} nyala={nyala} />
    </g>
  </g>
);

export const TasMeja: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1.7 }) => (
  <g transform={`translate(${x} ${y - 44 * s}) scale(${s})`}>
    <path d="M -10 8 C -10 -6 10 -6 10 8" stroke={G} strokeWidth={4} fill="none" />
    <path d="M -25 10 C -20 4 20 4 25 10 L 29 40 C 14 46 -14 46 -29 40 Z" fill={G} />
    <path d="M -23 14 L 23 14" stroke="#c9a547" strokeWidth={3} />
    <rect x={-4} y={11} width={8} height={9} rx={1.5} fill="#c9a547" />
  </g>
);

// daun pintu rumah bidan (lukisan latarnya terbuka; ini yang menutup). buka 0 = rapat, 1 = terbuka
export const Pintu: React.FC<{ buka?: number; palang?: number; warna?: string }> = ({ buka = 0, palang = 1, warna = "#0d1022" }) => {
  const lebar = 286 * (1 - halus(buka));
  if (lebar < 6) return null;
  return (
    <g>
      <path d={`M 1698 255 L ${1698 + lebar} 255 L ${1698 + lebar} 803 L 1698 803 Z`} fill={warna} />
      {[0.25, 0.5, 0.75].map((f) => (
        <path key={f} d={`M ${1698 + lebar * f} 262 L ${1698 + lebar * f} 796`} stroke="#000" strokeWidth={3} opacity={0.6} />
      ))}
      <rect x={1698} y={330} width={lebar} height={16} fill="#000" opacity={0.5} />
      <rect x={1698} y={700} width={lebar} height={16} fill="#000" opacity={0.5} />
      {buka === 0 ? <rect x={1682} y={540 - (1 - palang) * 120} width={318} height={24} rx={6} fill="#2a1c16" stroke="#000" strokeWidth={3} /> : null}
    </g>
  );
};

export const Selimut: React.FC<{ x: number; y: number; lebar?: number; naik?: number }> = ({ x, y, lebar = 190, naik = 0 }) => (
  <path d={`M ${x} ${y} C ${x + lebar * 0.25} ${y - 40 - naik * 34} ${x + lebar * 0.7} ${y - 30 - naik * 10} ${x + lebar} ${y - 4} L ${x + lebar - 8} ${y + 22} L ${x + 6} ${y + 24} Z`} fill="#1b2038" stroke="#3a4470" strokeWidth={2.5} />
);

// kelambu dipan: kain tipis menggantung di sisi kiri dipan
export const KelambuDipan: React.FC<{ t: number; geser?: number; a?: number }> = ({ t, geser = 0, a = 0.3 }) => (
  <g>
    <path d="M 110 330 L 820 318" stroke="#05060c" strokeWidth={9} />
    {Array.from({ length: 7 }, (_, i) => {
      const x = 120 + i * 62 * (1 - geser * 0.55);
      const g = Math.sin(t * 0.9 + i) * 6;
      return <path key={i} d={`M ${x} 326 C ${x - 14 + g} 500 ${x - 20 - g} 660 ${x - 26 + g} 800 L ${x + 40 + g} 806 C ${x + 52} 640 ${x + 40 + g} 480 ${x + 52} 324 Z`} fill="#aab4da" opacity={a * (i % 2 ? 0.75 : 1)} />;
    })}
  </g>
);

export const Koper: React.FC<{ x: number; y: number; s?: number; buka?: number }> = ({ x, y, s = 1, buka = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${-104 * buka} -42 -34)`}>
      <rect x={-42} y={-46} width={84} height={13} rx={4} fill={G} stroke="#8d6a3c" strokeWidth={2.5} />
    </g>
    <rect x={-42} y={-34} width={84} height={34} rx={5} fill={G} stroke="#8d6a3c" strokeWidth={2.5} />
    {buka > 0.5 ? <path d="M -30 -34 C -20 -48 -6 -40 4 -46 C 18 -42 24 -44 32 -34 Z" fill="#c9c4b4" opacity={0.8} /> : null}
    <rect x={-9} y={-22} width={18} height={7} rx={2} fill="#c9a547" />
  </g>
);

export const Tungku: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    <Cahaya x={x} y={y - 55} r={300} t={t} warna="#ff9a3c" />
    <path d={`M ${x - 120} ${y} L ${x - 108} ${y - 112} L ${x + 108} ${y - 112} L ${x + 120} ${y} Z`} fill={G} stroke="#5b3a28" strokeWidth={4} />
    <path d={`M ${x - 52} ${y - 8} L ${x - 48} ${y - 56} C ${x - 20} ${y - 84} ${x + 20} ${y - 84} ${x + 48} ${y - 56} L ${x + 52} ${y - 8} Z`} fill="#1c0904" />
    {[-26, 0, 24].map((dx, i) => {
      const h = 34 + Math.sin(t * 9 + i * 2.1) * 9;
      return <path key={dx} d={`M ${x + dx - 14} ${y - 10} C ${x + dx - 10} ${y - 10 - h * 0.6} ${x + dx} ${y - 10 - h * 0.5} ${x + dx + 2} ${y - 10 - h} C ${x + dx + 8} ${y - 10 - h * 0.5} ${x + dx + 18} ${y - 24} ${x + dx + 14} ${y - 10} Z`} fill={i === 1 ? "#ffd27a" : "#ff7a2c"} />;
    })}
    {/* periuk */}
    <path d={`M ${x - 58} ${y - 112} C ${x - 78} ${y - 178} ${x - 40} ${y - 196} ${x - 30} ${y - 196} L ${x + 30} ${y - 196} C ${x + 40} ${y - 196} ${x + 78} ${y - 178} ${x + 58} ${y - 112} Z`} fill={G} stroke="#5b3a28" strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => {
      const f = (t * 0.35 + i / 4) % 1;
      return <ellipse key={i} cx={x + Math.sin(f * 7 + i) * 18} cy={y - 205 - f * 190} rx={12 + f * 36} ry={10 + f * 22} fill="#e8efe4" opacity={0.2 * (1 - f)} />;
    })}
    {/* kayu bakar */}
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${x - 250 + i * 14} ${y - i * 16} l 120 -4`} stroke="#241810" strokeWidth={15} strokeLinecap="round" />
    ))}
  </g>
);

export const Lubang: React.FC<{ x: number; y: number; isi?: number }> = ({ x, y }) => (
  <g>
    <ellipse cx={x} cy={y} rx={170} ry={30} fill="#010104" />
    <path d={`M ${x + 90} ${y + 16} C ${x + 120} ${y - 30} ${x + 180} ${y - 34} ${x + 232} ${y + 18} Z`} fill="#070914" />
  </g>
);

export const Gundukan: React.FC<{ x: number; y: number; lebar: number }> = ({ x, y, lebar }) => (
  <g>
    <path d={`M ${x - lebar / 2} ${y} C ${x - lebar / 3} ${y - lebar * 0.28} ${x + lebar / 3} ${y - lebar * 0.28} ${x + lebar / 2} ${y} Z`} fill="#10170f" stroke="#8fa890" strokeWidth={2.5} />
    <path d={`M ${x - lebar / 2 - 12} ${y - 6} v -54 a 11 11 0 0 1 22 0 v 54 z`} fill="#0a0f0c" stroke="#8fa890" strokeWidth={2} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={x - lebar / 4 + i * (lebar / 10)} cy={y - 18 - Math.sin(i * 1.4) * 8} r={5} fill={i % 2 ? "#f1ead8" : "#d9a6b2"} />
    ))}
  </g>
);

// ===== tampak dekat (ruang layar) =====
const Redupkan: React.FC<{ a?: number }> = ({ a = 0.72 }) => <rect width={1920} height={1080} fill="#02030a" opacity={a} />;

// lengan dekat dengan bekas jari hitam; naik 0..1 = dari pergelangan sampai siku
export const LenganDekat: React.FC<{ naik?: number; anak?: boolean; kain?: string; gelang?: number; telapak?: boolean }> = ({ naik = 0, anak = false, kain = "#1c3f44", gelang = 0 }) => {
  const kulit = "#8a5c42";
  const s = anak ? 0.82 : 1;
  return (
    <g>
      <Redupkan />
      <g transform={`translate(960 520) scale(${s}) rotate(-8)`}>
        <path d="M -900 -120 L -430 -112 L -430 138 L -900 190 Z" fill={kain} />
        <path d="M -440 -108 C -200 -96 80 -70 240 -62 C 300 -92 360 -108 430 -100 C 480 -96 500 -76 500 -62 L 640 -86 C 668 -90 672 -62 648 -54 L 520 -28 L 690 -30 C 716 -30 716 0 690 2 L 522 6 L 668 30 C 692 36 684 62 660 58 L 505 42 L 600 76 C 622 86 610 108 588 102 C 520 84 470 92 420 100 C 340 112 280 82 240 66 C 60 82 -200 118 -440 132 Z" fill={kulit} />
        <path d="M -440 60 C -150 76 80 40 240 40 L 240 66 C 60 82 -200 118 -440 132 Z" fill="#000" opacity={0.25} />
        {/* lima jari hitam melingkari pergelangan, lalu merambat ke siku */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${200 - i * 6} ${-62 + i * 31} C ${150 - i * 10} ${-66 + i * 31} ${100 - i * 14} ${-50 + i * 28} ${92 - i * 8} ${-46 + i * 27}`} stroke="#09070b" strokeWidth={22} strokeLinecap="round" fill="none" />
        ))}
        <path d="M 208 -66 C 232 -20 232 20 208 70" stroke="#09070b" strokeWidth={34} strokeLinecap="round" fill="none" />
        {naik > 0 ? (
          <g stroke="#0b080d" fill="none" strokeLinecap="round">
            <path d={`M 190 -4 C 100 ${-16} ${200 - 380 * naik} -30 ${190 - 590 * naik} -10`} strokeWidth={54} opacity={0.92} />
            <path d={`M 150 30 C 40 50 ${180 - 400 * naik} 40 ${170 - 560 * naik} 58`} strokeWidth={30} opacity={0.85} />
            {Array.from({ length: Math.round(naik * 9) }, (_, i) => (
              <path key={i} d={`M ${120 - i * 62} ${i % 2 ? -22 : 20} l -34 ${i % 2 ? -44 : 46} l -26 ${i % 2 ? -8 : 10}`} strokeWidth={7} />
            ))}
          </g>
        ) : null}
        {gelang > 0 ? <g opacity={gelang}><Gelang x={470} y={0} r={46} manik={13} /></g> : null}
      </g>
    </g>
  );
};

// lengan bersih (adegan 10)
export const LenganBersih: React.FC = () => (
  <g>
    <Redupkan a={0.6} />
    {[{ y: 380, s: 1, kain: "#2b4d4f" }, { y: 700, s: 0.72, kain: "#dedbd0" }].map((l) => (
      <g key={l.y} transform={`translate(960 ${l.y}) scale(${l.s})`}>
        <path d="M -900 -110 L -430 -104 L -430 130 L -900 180 Z" fill={l.kain} />
        <path d="M -440 -100 C -200 -88 80 -66 240 -60 C 330 -96 420 -104 500 -66 L 650 -74 C 676 -76 676 -48 652 -44 L 530 -26 L 680 -22 C 706 -20 704 8 680 8 L 530 10 L 650 34 C 674 42 664 66 642 60 L 500 44 C 430 98 340 104 240 62 C 60 78 -200 110 -440 124 Z" fill="#a47254" />
      </g>
    ))}
  </g>
);

// tanah galian dari atas: tulang besar, tulang sangat kecil, gelang
export const GaliDekat: React.FC<{ singkap: number }> = ({ singkap }) => (
  <g>
    <rect width={1920} height={1080} fill="#07070d" />
    <ellipse cx={960} cy={540} rx={760} ry={420} fill="#2b2430" />
    {Array.from({ length: 60 }, (_, i) => (
      <ellipse key={i} cx={260 + ((i * 397) % 1400)} cy={170 + ((i * 211) % 740)} rx={8 + (i % 5) * 5} ry={6 + (i % 3) * 4} fill="#40353e" />
    ))}
    {/* kain lapuk */}
    <path d="M 380 360 C 620 250 1080 300 1450 380 C 1560 520 1500 700 1360 760 C 1000 830 620 800 430 700 C 330 590 330 450 380 360 Z" fill="#7a6c56" />
    <path d={`M 440 400 C 700 330 1100 350 1400 430 C 1450 560 1380 690 1260 720 C 960 770 620 740 480 660 Z`} fill="#1f1820" opacity={singkap} />
    <g opacity={singkap} stroke="#e8dfc4" strokeLinecap="round" fill="none">
      <path d="M 560 520 L 940 560" strokeWidth={30} />
      <circle cx={560} cy={520} r={24} fill="#e8dfc4" />
      <circle cx={945} cy={560} r={26} fill="#e8dfc4" />
      <path d="M 620 600 L 900 640" strokeWidth={22} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${960 + i * 34} ${566 + i * 6} l 66 ${-16 + i * 11}`} strokeWidth={9} />
      ))}
      {/* tulang yang sangat kecil */}
      <path d="M 1170 480 L 1280 500 M 1190 520 L 1264 540 M 1206 456 q 40 -16 70 8" strokeWidth={10} />
      <circle cx={1150} cy={474} r={30} fill="#e8dfc4" stroke="none" />
    </g>
    <g opacity={singkap}>
      <Gelang x={962} y={564} r={52} manik={13} />
    </g>
  </g>
);

// dua gelang berdampingan: dari saku dan dari tanah
export const DuaGelang: React.FC<{ dekat: number }> = ({ dekat }) => (
  <g>
    <Redupkan a={0.55} />
    {[-1, 1].map((sisi) => (
      <g key={sisi} transform={`translate(${960 + sisi * (330 - 140 * dekat)} 520)`}>
        <path d="M -130 70 C -100 10 100 10 130 70 C 100 150 -100 150 -130 70 Z" fill={sisi < 0 ? "#a47254" : "#6a5a48"} />
        <Gelang x={0} y={30} r={104} manik={25} />
      </g>
    ))}
  </g>
);

export const Siluet = SILUET;
