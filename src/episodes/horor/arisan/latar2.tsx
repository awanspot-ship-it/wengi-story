import React from "react";
import { DH, DW, HZ, VPX } from "./latar";

// Latar Mode 2 lainnya (panorama 2546 x 1080, horizon dan titik hilang sama dengan L2). Denah di shot.md.
// Gaya: gelap ala Kidung, satu sumber cahaya per ruang, siluet; waktu: pagi / sore / malam / malamGelap.
export type Waktu = "pagi" | "sore" | "malam" | "malamGelap";

const Pendar: React.FC<{ id: string; x: number; y: number; r: number; warna: string; op: number }> = ({ id, x, y, r, warna, op }) => (
  <>
    <defs><radialGradient id={id}><stop offset="0" stopColor={warna} stopOpacity={op} /><stop offset="1" stopColor={warna} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </>
);
const Vinyet: React.FC<{ id: string; cx: number; cy: number; berat?: number }> = ({ id, cx, cy, berat = 0.92 }) => (
  <>
    <defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={1500}><stop offset="0.4" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={berat} /></radialGradient></defs>
    <rect x={0} y={0} width={DW} height={DH} fill={`url(#${id})`} />
  </>
);
// lantai dengan garis perspektif ke titik hilang
const Lantai: React.FC<{ y0: number; warna: string; garis?: number }> = ({ y0, warna, garis = 0.3 }) => (
  <g>
    <rect x={0} y={y0} width={DW} height={DH - y0} fill={warna} />
    {Array.from({ length: 23 }, (_, i) => {
      const bx = -1600 + i * 260;
      const ax = VPX + (bx - VPX) * ((y0 - HZ) / (DH - HZ));
      return <line key={i} x1={ax} y1={y0} x2={bx} y2={DH} stroke="#000" strokeOpacity={garis} strokeWidth={2} />;
    })}
  </g>
);
const Pintu: React.FC<{ x: number; y1: number; lebar?: number; tinggi?: number; buka?: number; cahaya?: string }> = ({ x, y1, lebar = 170, tinggi = 330, buka = 0, cahaya = "#ffcf8a" }) => (
  <g>
    <rect x={x - lebar / 2 - 14} y={y1 - tinggi - 14} width={lebar + 28} height={tinggi + 14} fill="#1a0c08" />
    {buka > 0 ? <rect x={x - lebar / 2} y={y1 - tinggi} width={lebar * buka} height={tinggi} fill={cahaya} opacity={0.35} /> : null}
    <rect x={x - lebar / 2 + lebar * buka} y={y1 - tinggi} width={lebar * (1 - buka)} height={tinggi} fill="#100604" />
    <circle cx={x + lebar / 2 - 18} cy={y1 - tinggi / 2} r={5} fill="#7a5a2a" opacity={buka < 0.9 ? 0.7 : 0} />
  </g>
);

// ---------- L3 kamar Sekar-Bagas (atas) ----------
export const L3_KASUR = { x0: 900, x1: 1500, y: 820, alas: 0.16 };
export const L3_LACI = { x: 1900, y: 820 };
export const KamarAtas: React.FC<{ t: number; pintuBuka?: number; lampu?: number; jam?: string; laciBuka?: boolean; pagi?: boolean }> = ({ t, pintuBuka = 0, lampu = 1, jam, laciBuka }) => {
  const k = lampu * (0.96 + 0.04 * Math.sin(t * 3));
  return (
    <g>
      <rect x={0} y={0} width={DW} height={DH} fill="#0d0a10" />
      <defs><radialGradient id="l3-dinding" gradientUnits="userSpaceOnUse" cx={1600} cy={520} r={1100}><stop offset="0" stopColor="#7a3a1a" /><stop offset="0.35" stopColor="#2a1210" /><stop offset="1" stopColor="#08060a" /></radialGradient></defs>
      <rect x={0} y={0} width={DW} height={640} fill="url(#l3-dinding)" opacity={0.3 + 0.7 * k} />
      {/* jendela ke halaman: lampu jalan di luar */}
      <rect x={2150} y={300} width={200} height={230} fill="#1a2234" />
      <Pendar id="l3-jalan" x={2300} y={420} r={160} warna="#ffd890" op={0.35} />
      <path d="M 2150 415 L 2350 415 M 2250 300 L 2250 530" stroke="#0a0608" strokeWidth={10} />
      <rect x={2140} y={290} width={220} height={250} fill="none" stroke="#120808" strokeWidth={12} />
      <Pintu x={300} y1={640} buka={pintuBuka} cahaya="#3a2a3a" />
      {jam ? <g><circle cx={700} cy={300} r={34} fill="#140a08" stroke="#3a2214" strokeWidth={4} /><text x={700} y={308} textAnchor="middle" fontFamily="monospace" fontSize={20} fill="#c8a070">{jam}</text></g> : null}
      <Lantai y0={640} warna="#120a08" />
      {/* kasur */}
      <rect x={L3_KASUR.x0} y={L3_KASUR.y - 120} width={L3_KASUR.x1 - L3_KASUR.x0} height={120} fill="#1a0e0a" />
      <rect x={L3_KASUR.x0 - 20} y={L3_KASUR.y - 300} width={30} height={300} fill="#140806" />
      <rect x={L3_KASUR.x0} y={L3_KASUR.y - 140} width={L3_KASUR.x1 - L3_KASUR.x0} height={24} rx={10} fill="#241410" />
      {/* lemari berlaci */}
      <rect x={1800} y={500} width={200} height={320} fill="#160a08" />
      {[0, 1, 2].map((i) => <rect key={i} x={1812} y={520 + i * 98} width={176} height={86} fill={i === 2 && laciBuka ? "#2a1610" : "#1e0e0a"} transform={i === 2 && laciBuka ? "translate(-26 6)" : ""} />)}
      {/* lampu meja */}
      <rect x={1575} y={700} width={60} height={120} fill="#140806" />
      <path d="M 1585 650 L 1625 650 L 1640 700 L 1570 700 Z" fill="#3a1a0a" />
      <Pendar id="l3-lampu" x={1605} y={680} r={420} warna="#ffbf5a" op={0.4 * k} />
      <Vinyet id="l3-v" cx={1400} cy={600} />
    </g>
  );
};

// ---------- L4 kamar Bu Ratmi ----------
export const L4_LEMARI = { x0: 600, x1: 900, y: 820 };
export const KamarRatmi: React.FC<{ t: number; lemariBuka?: boolean; kotakBuka?: boolean; gelasGuncang?: number; gelap?: boolean }> = ({ t, lemariBuka, kotakBuka, gelasGuncang = 0, gelap }) => {
  const g = gelasGuncang ? Math.sin(t * 40) * 5 * gelasGuncang : 0;
  return (
    <g>
      <rect x={0} y={0} width={DW} height={DH} fill="#0c0608" />
      <defs><radialGradient id="l4-d" gradientUnits="userSpaceOnUse" cx={1300} cy={420} r={1200}><stop offset="0" stopColor={gelap ? "#3a1410" : "#6a2414"} /><stop offset="0.5" stopColor="#1e0a0a" /><stop offset="1" stopColor="#060304" /></radialGradient></defs>
      <rect x={0} y={0} width={DW} height={640} fill="url(#l4-d)" />
      <Pintu x={2250} y1={640} buka={0} />
      <Lantai y0={640} warna="#100806" />
      {/* meja rias + cermin */}
      <rect x={330} y={700} width={160} height={120} fill="#160a08" /><ellipse cx={410} cy={600} rx={60} ry={80} fill="#1e1620" stroke="#2a160e" strokeWidth={8} />
      {/* lemari jati: rak atas gelas, rak tengah kotak */}
      <rect x={L4_LEMARI.x0} y={360} width={300} height={460} fill="#1a0c08" />
      {lemariBuka ? (
        <g>
          <rect x={L4_LEMARI.x0 + 12} y={372} width={276} height={436} fill="#0a0404" />
          <rect x={L4_LEMARI.x0 + 12} y={500} width={276} height={8} fill="#2a1610" /><rect x={L4_LEMARI.x0 + 12} y={640} width={276} height={8} fill="#2a1610" />
          <g transform={`translate(${750 + g} 496) rotate(${g})`}><path d="M -22 0 L -26 -60 L 26 -60 L 22 0 Z" fill="#c9e0e6" opacity={0.3} /><path d="M -30 -60 C -24 -74 24 -74 30 -60 L 34 -50 L -34 -50 Z" fill="#2f5a3a" /></g>
          <rect x={700} y={600} width={100} height={40} fill="#3a2010" />
          {kotakBuka ? <rect x={700} y={572} width={100} height={10} fill="#4a2a14" transform="rotate(-25 700 600)" /> : <rect x={700} y={592} width={100} height={10} fill="#4a2a14" />}
        </g>
      ) : (
        <g><rect x={L4_LEMARI.x0 + 12} y={372} width={134} height={436} fill="#1e0e0a" /><rect x={L4_LEMARI.x0 + 154} y={372} width={134} height={436} fill="#1e0e0a" /><circle cx={L4_LEMARI.x0 + 150} cy={590} r={5} fill="#7a5a2a" /></g>
      )}
      {/* ranjang */}
      <rect x={1200} y={700} width={600} height={120} fill="#1a0c0a" /><rect x={1180} y={540} width={30} height={280} fill="#140806" /><rect x={1200} y={690} width={600} height={22} rx={10} fill="#2a1410" />
      <Pendar id="l4-lampu" x={1300} y={420} r={600} warna="#ff9a50" op={gelap ? 0.12 : 0.25} />
      <Vinyet id="l4-v" cx={1100} cy={600} />
    </g>
  );
};

// ---------- L7 dapur dan ruang makan ----------
export const L7_MEJA = { x0: 900, x1: 1500, y: 800 };
export const Dapur: React.FC<{ t: number; waktu?: Waktu; coret?: number; pintuBuka?: number }> = ({ waktu = "pagi", coret = 0, pintuBuka = 0 }) => {
  const pagi = waktu === "pagi";
  return (
    <g>
      <rect x={0} y={0} width={DW} height={DH} fill={pagi ? "#1a1c1c" : "#0a0808"} />
      <defs><radialGradient id={`l7-d-${waktu}`} gradientUnits="userSpaceOnUse" cx={1200} cy={380} r={1200}><stop offset="0" stopColor={pagi ? "#7a7a6a" : "#5a2414"} /><stop offset="0.5" stopColor={pagi ? "#2a2c28" : "#1a0a08"} /><stop offset="1" stopColor="#060606" /></radialGradient></defs>
      <rect x={0} y={0} width={DW} height={640} fill={`url(#l7-d-${waktu})`} />
      {/* jendela dapur */}
      <rect x={1050} y={240} width={300} height={200} fill={pagi ? "#9aa49a" : "#141a2a"} opacity={0.8} /><path d="M 1200 240 L 1200 440 M 1050 340 L 1350 340" stroke="#0e0a08" strokeWidth={10} />
      {/* kalender */}
      <rect x={1650} y={300} width={110} height={150} fill="#d8d0c0" opacity={pagi ? 0.75 : 0.45} />
      <rect x={1650} y={300} width={110} height={28} fill="#7a1a14" opacity={0.8} />
      {Array.from({ length: 30 }, (_, i) => {
        const cx = 1662 + (i % 7) * 14.5, cy = 345 + Math.floor(i / 7) * 22;
        return <g key={i}>{i < coret ? <path d={`M ${cx - 4} ${cy - 4} L ${cx + 4} ${cy + 4}`} stroke="#2a1a1a" strokeWidth={2} /> : null}{i === 29 ? <circle cx={cx} cy={cy} r={8} fill="none" stroke="#c8241a" strokeWidth={3} /> : null}</g>;
      })}
      <Pintu x={2200} y1={640} buka={pintuBuka} cahaya="#1a2234" />
      {/* kompor */}
      <rect x={200} y={600} width={260} height={220} fill="#141010" /><rect x={230} y={580} width={80} height={20} fill="#0a0808" /><rect x={350} y={580} width={80} height={20} fill="#0a0808" />
      <Lantai y0={640} warna={pagi ? "#1a1a18" : "#0e0806"} />
      {/* meja makan + kursi */}
      <rect x={L7_MEJA.x0} y={L7_MEJA.y - 150} width={L7_MEJA.x1 - L7_MEJA.x0} height={18} fill="#2a1a10" />
      <rect x={L7_MEJA.x0 + 20} y={L7_MEJA.y - 132} width={16} height={132} fill="#1a0c08" /><rect x={L7_MEJA.x1 - 36} y={L7_MEJA.y - 132} width={16} height={132} fill="#1a0c08" />
      <Pendar id={`l7-l-${waktu}`} x={1200} y={340} r={700} warna={pagi ? "#e8e8d0" : "#ffaa60"} op={pagi ? 0.2 : 0.18} />
      <Vinyet id={`l7-v-${waktu}`} cx={1200} cy={600} berat={0.85} />
    </g>
  );
};
