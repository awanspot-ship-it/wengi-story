import React from "react";
import { WARNA } from "../tokoh";

// Benda kode Kebun Cemara (siluet, koordinat dunia). Semua bayangan hitam, cahaya hanya dari sumbernya.
const H = WARNA.siluet;

// bus (tampil sebagian, sisi pintu menghadap kamera). x = ujung kiri, y = garis roda, s = skala, pintu dibuka 0..1
// bus agak jauh di kabut: abu (bukan hitam) supaya siluet tokoh di depannya tetap terbaca
export const Bus: React.FC<{ x: number; y: number; s: number; panjang?: number; pintu?: number; isi?: string }> = ({ x, y, s, panjang = 2200, pintu = 0, isi = "#55585c" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 0 -300 L ${panjang} -300 C ${panjang + 30} -300 ${panjang + 40} -280 ${panjang + 40} -250 L ${panjang + 40} -40 L 0 -40 Z`} fill={isi} />
    {/* jendela: abu pucat (siang), tidak menyala */}
    {Array.from({ length: Math.floor(panjang / 190) }, (_, i) => (
      <rect key={i} x={60 + i * 190} y={-270} width={150} height={95} rx={8} fill="#8b8e91" opacity={0.8} />
    ))}
    {/* pintu di kanan-tengah */}
    <rect x={panjang * 0.62} y={-270} width={120} height={230} fill={pintu > 0 ? "#2a2c2f" : isi} />
    <rect x={panjang * 0.62 + 120 * pintu} y={-270} width={120 * (1 - pintu)} height={230} fill={isi} stroke="#3c3f42" strokeWidth={4} />
    {[0.12, 0.3, 0.75, 0.9].map((u, i) => (
      <circle key={i} cx={panjang * u} cy={-30} r={52} fill="#2a2c2f" />
    ))}
  </g>
);

// motor menghadap kanan; titik asal = di bawah jok. kanan = 1 (hadap kanan)
export const Motor: React.FC<{ x: number; y: number; s: number; arah?: 1 | -1 }> = ({ x, y, s, arah = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${arah * s} ${s})`}>
    <circle cx={-95} cy={-40} r={40} fill="none" stroke={H} strokeWidth={14} />
    <circle cx={105} cy={-40} r={40} fill="none" stroke={H} strokeWidth={14} />
    <path d="M -100 -40 L -40 -110 L 60 -110 L 105 -40 L 60 -60 L -40 -60 Z" fill={H} />
    <path d="M -70 -120 C -40 -138 40 -138 60 -120 L 50 -104 L -60 -104 Z" fill={H} />
    <path d="M 70 -110 L 95 -170 L 120 -172 L 118 -160 L 102 -158 L 85 -104 Z" fill={H} />
  </g>
);

// bangku kayu panjang (titik asal = tengah kaki depan)
export const Bangku: React.FC<{ x: number; y: number; s: number; lebar?: number }> = ({ x, y, s, lebar = 260 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-lebar / 2} y={-74} width={lebar} height={14} fill={H} />
    <rect x={-lebar / 2 + 10} y={-60} width={12} height={60} fill={H} />
    <rect x={lebar / 2 - 22} y={-60} width={12} height={60} fill={H} />
  </g>
);

// peti mahar berkunci; buka 0..1
export const Peti: React.FC<{ x: number; y: number; s: number; buka?: number }> = ({ x, y, s, buka = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-70} width={140} height={70} fill={H} />
    <g transform={`rotate(${-75 * buka} -70 -70)`}>
      <path d="M -74 -70 L 74 -70 L 70 -95 C 40 -110 -40 -110 -70 -95 Z" fill={H} />
    </g>
    {buka > 0 ? <rect x={-62} y={-66} width={124} height={8} fill="#3b3d40" /> : <rect x={-8} y={-60} width={16} height={18} fill="#3b3d40" />}
  </g>
);

// lembar "uang mainan" beterbangan dari peti (u = 0..1 sejak tutup dibuka)
export const UangMainan: React.FC<{ x: number; y: number; s: number; u: number }> = ({ x, y, s, u }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI - Math.PI;
      const r = 40 + u * (120 + (i % 5) * 40);
      const px = Math.cos(a) * r * 1.3;
      const py = -80 + Math.sin(a) * r * 0.6 + u * u * 160;
      return <rect key={i} x={px} y={py} width={34} height={16} fill="#d9dbd8" opacity={u > 0 ? 0.9 : 0} transform={`rotate(${i * 37 + u * 200} ${px + 17} ${py + 8})`} />;
    })}
  </g>
);

// meja kecil berlaci + lampu (kamar Bayu); laci 0..1 terbuka, nyala 0..1
export const MejaLampu: React.FC<{ x: number; y: number; s: number; laci?: number; nyala?: number }> = ({ x, y, s, laci = 0, nyala = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nyala > 0 ? (
      <g style={{ mixBlendMode: "screen" }}>
        <defs>
          <radialGradient id="mlCahaya">
            <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.55 * nyala} />
            <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={0} cy={-150} r={420} fill="url(#mlCahaya)" />
      </g>
    ) : null}
    <rect x={-70} y={-100} width={140} height={12} fill={H} />
    <rect x={-62} y={-88} width={124} height={88} fill={H} />
    <rect x={-58 + laci * 40} y={-80} width={116} height={34} fill={H} stroke="#25272a" strokeWidth={3} />
    {/* lampu meja */}
    <rect x={-6} y={-150} width={12} height={50} fill={H} />
    <path d="M -34 -150 L 34 -150 L 22 -190 L -22 -190 Z" fill={nyala > 0 ? "#ffcf7a" : H} opacity={nyala > 0 ? 0.6 + 0.4 * nyala : 1} />
  </g>
);

// jendela berkelambu (kamar ritual): lampu minyak di dalam + dua siluet (Mbah menyodorkan gelas, Harjo minum lalu terkulai)
export const JendelaKelambu: React.FC<{ x: number; y: number; w: number; h: number; nyala: number; sodor: number; minum: number; kulai: number; id: string }> = ({ x, y, w, h, nyala, sodor, minum, kulai, id }) => (
  <g>
    <defs>
      <clipPath id={`${id}k`}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <radialGradient id={`${id}l`}>
        <stop offset="0" stopColor="#ffc46a" stopOpacity={0.95} />
        <stop offset="0.6" stopColor="#d99a48" stopOpacity={0.55} />
        <stop offset="1" stopColor="#3a2a18" stopOpacity={0.2} />
      </radialGradient>
    </defs>
    <g clipPath={`url(#${id}k)`}>
      <rect x={x} y={y} width={w} height={h} fill="#0b0b0c" />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}l)`} opacity={nyala} />
      {/* Mbah (kanan) menyodorkan gelas */}
      <g transform={`translate(${x + w * 0.72} ${y + h})`}>
        <ellipse cx={0} cy={-h * 0.62} rx={w * 0.09} ry={w * 0.1} fill={H} />
        <ellipse cx={-w * 0.04} cy={-h * 0.69} rx={w * 0.07} ry={w * 0.045} fill={H} />
        <path d={`M ${-w * 0.16} 0 C ${-w * 0.17} ${-h * 0.35} ${-w * 0.1} ${-h * 0.5} 0 ${-h * 0.52} C ${w * 0.1} ${-h * 0.5} ${w * 0.17} ${-h * 0.35} ${w * 0.16} 0 Z`} fill={H} />
        <path d={`M ${-w * 0.08} ${-h * 0.36} L ${-w * (0.12 + 0.18 * sodor)} ${-h * (0.32 + 0.08 * sodor)}`} stroke={H} strokeWidth={w * 0.035} strokeLinecap="round" />
        <rect x={-w * (0.15 + 0.18 * sodor)} y={-h * (0.4 + 0.08 * sodor)} width={w * 0.04} height={h * 0.08} fill={H} opacity={1 - minum} />
      </g>
      {/* Harjo (kiri), kopiah, minum lalu kepala terkulai pelan */}
      <g transform={`translate(${x + w * 0.3} ${y + h})`}>
        <path d={`M ${-w * 0.15} 0 C ${-w * 0.16} ${-h * 0.33} ${-w * 0.1} ${-h * 0.48} 0 ${-h * 0.5} C ${w * 0.1} ${-h * 0.48} ${w * 0.16} ${-h * 0.33} ${w * 0.15} 0 Z`} fill={H} />
        <g transform={`rotate(${kulai * 28 - minum * 12} 0 ${-h * 0.5})`}>
          <ellipse cx={0} cy={-h * 0.6} rx={w * 0.085} ry={w * 0.095} fill={H} />
          <rect x={-w * 0.08} y={-h * 0.72} width={w * 0.16} height={h * 0.07} fill={H} />
        </g>
        <path d={`M ${w * 0.08} ${-h * 0.34} L ${w * (0.1 + 0.06 * minum)} ${-h * (0.34 + 0.18 * minum)}`} stroke={H} strokeWidth={w * 0.035} strokeLinecap="round" />
        <rect x={w * (0.08 + 0.06 * minum)} y={-h * (0.44 + 0.18 * minum)} width={w * 0.04} height={h * 0.08} fill={H} opacity={minum > 0 && kulai < 0.6 ? 1 : 0} />
      </g>
      {/* kelambu: kain tipis bergaris tegak */}
      <g opacity={0.35}>
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={x + (i / 13) * w} y1={y} x2={x + (i / 13) * w + Math.sin(i) * 4} y2={y + h} stroke="#e8e1d2" strokeWidth={1.2} />
        ))}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="#e8e1d2" opacity={0.08 * nyala} />
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={H} strokeWidth={w * 0.03} />
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={H} strokeWidth={w * 0.025} />
  </g>
);

// tandu berkain dibawa dua polisi (titik asal = tengah tandu)
export const Tandu: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-12} width={300} height={10} fill={H} />
    <path d="M -120 -12 C -100 -40 100 -44 125 -12 Z" fill="#cfd1cf" opacity={0.9} />
  </g>
);

// gundukan tanah (kebun adegan 8-9)
export const Gundukan: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -70 2 C -50 -14 -20 -20 0 -19 C 25 -20 55 -14 72 2 Z" fill={H} />
);

// selimut di kasur (kamar Bayu)
export const Selimut: React.FC<{ x: number; y: number; w: number; tinggi: number }> = ({ x, y, w, tinggi }) => (
  <path d={`M ${x} ${y} C ${x + w * 0.2} ${y - tinggi} ${x + w * 0.7} ${y - tinggi * 1.1} ${x + w} ${y - tinggi * 0.3} L ${x + w} ${y + 20} L ${x} ${y + 20} Z`} fill="#16171a" />
);
