import React from "react";

// Wajah Laras untuk SATU jumpscare (pilihan user 11 Des "B"): rambut tersibak, satu mata dan mulut menganga.
// Digambar di ruang layar 1920x1080, pusat (0,0). Tampil < 1 detik. Di luar momen ini Laras tetap tanpa wajah.
const acak = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

const helai = (n: number, benih: number, x0: number, x1: number, panjang: number, lengkung: number, tebal: number) =>
  Array.from({ length: n }, (_, i) => {
    const r = acak(i + benih), q = acak(i * 3 + benih + 7);
    const x = x0 + (x1 - x0) * r;
    const sisi = x < 40 ? -1 : 1;
    return (
      <path key={`${benih}-${i}`} d={`M ${x * 0.45} -470 C ${x + sisi * lengkung} -300 ${x + sisi * lengkung * q} ${-60 + q * 200} ${x + (q - 0.5) * 120} ${-470 + panjang * (0.6 + q * 0.5)}`}
        stroke="#05060a" strokeWidth={tebal * (0.4 + q)} fill="none" strokeLinecap="round" />
    );
  });

export const WajahKejut: React.FC<{ buka: number }> = ({ buka }) => (
  <g>
    <defs>
      <radialGradient id="kulitWajah" cx="50%" cy="42%" r="62%">
        <stop offset="0%" stopColor="#c9d6cd" />
        <stop offset="60%" stopColor="#8fa29e" />
        <stop offset="100%" stopColor="#26333a" />
      </radialGradient>
      <radialGradient id="rongga">
        <stop offset="35%" stopColor="#0a0608" stopOpacity={0.95} />
        <stop offset="100%" stopColor="#2a1a2a" stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* leher dan massa rambut di belakang */}
    <path d="M -90 330 C -60 520 -150 640 -120 760 L 150 760 C 120 620 130 470 100 320 Z" fill="#5d7074" />
    <path d="M -90 -520 C -520 -430 -470 120 -560 640 L -190 640 C -250 260 -250 -40 -120 -330 Z M 90 -520 C 520 -430 480 140 560 640 L 200 640 C 270 260 250 -80 130 -330 Z" fill="#05060a" />
    {/* wajah panjang kurus */}
    <path d="M 0 -420 C 190 -420 262 -260 252 -80 C 244 70 196 150 168 250 C 130 370 70 450 0 452 C -74 450 -134 366 -170 250 C -198 150 -246 70 -254 -80 C -264 -260 -190 -420 0 -420 Z" fill="url(#kulitWajah)" />
    <g stroke="#39425f" fill="none" strokeWidth={3} opacity={0.7} strokeLinecap="round">
      <path d="M 210 -190 L 176 -150 L 188 -118 L 158 -86 M 176 -150 L 142 -158 M 196 130 L 150 160 L 156 206 L 122 236 M -60 -372 L -34 -318 L -52 -270" />
    </g>
    {/* mata yang terlihat */}
    <ellipse cx={104} cy={-92} rx={128} ry={106} fill="url(#rongga)" />
    <ellipse cx={104} cy={-90} rx={68} ry={46 + buka * 10} fill="#e9e6d6" />
    <g stroke="#9c1b1f" strokeWidth={2.4} fill="none">
      <path d="M 40 -92 L 66 -98 L 78 -90 M 168 -88 L 142 -82 L 132 -92 M 60 -60 L 82 -76 M 150 -122 L 130 -106" />
    </g>
    <circle cx={96} cy={-86} r={17} fill="#3a1216" />
    <circle cx={96} cy={-86} r={9} fill="#030203" />
    <circle cx={101} cy={-92} r={3.5} fill="#fff" />
    <path d="M 34 -96 C 66 -156 150 -154 176 -92" stroke="#1d141c" strokeWidth={12} fill="none" />
    {/* hidung samar */}
    <path d="M 8 -60 C 2 10 -22 56 -14 80 C -4 90 6 86 12 80" stroke="#4a5c5e" strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* mulut menganga tidak wajar */}
    <g transform={`translate(6 130) scale(1 ${0.45 + buka * 0.55})`}>
      <path d="M -66 12 C -50 -14 -16 -2 4 -8 C 30 -18 66 -8 78 20 C 96 70 70 130 58 196 C 42 262 -24 270 -42 206 C -58 140 -94 66 -66 12 Z" fill="#12060a" stroke="#3b2630" strokeWidth={13} />
      {/* gigi jarang, tidak rata, kekuningan gelap */}
      {([[-46, 14, 22], [-27, 6, 15], [-6, 1, 30], [11, -2, 12], [38, 0, 26], [58, 12, 14]] as const).map(([x, y, p]) => (
        <path key={x} d={`M ${x} ${y} L ${x + 11} ${y + 1} L ${x + 6} ${y + p} Z`} fill="#8d8467" />
      ))}
      {([[-30, 222, 18], [-8, 232, 28], [26, 222, 12]] as const).map(([x, y, p]) => (
        <path key={x} d={`M ${x} ${y} L ${x + 10} ${y - 2} L ${x + 4} ${y - p} Z`} fill="#6f6852" />
      ))}
      <path d="M -34 220 C -38 280 -26 300 -30 340 C -20 346 -14 340 -16 330 C -10 296 -18 260 -16 232 Z M 48 206 C 54 240 48 262 52 286 C 60 290 64 282 62 272 C 66 244 62 222 62 196 Z" fill="#7a0b12" />
    </g>
    {/* rambut basah: menutup sisi kiri (mata satunya), tersibak di sisi kanan */}
    {helai(110, 10, -270, -30, 1100, 90, 9)}
    {helai(26, 400, 190, 300, 1050, 70, 8)}
    {helai(9, 900, -10, 60, 520, 20, 3)}
    <path d="M -30 -430 C -170 -420 -250 -300 -246 -120 C -236 40 -200 180 -214 420 C -150 260 -130 120 -112 -40 C -96 -200 -80 -320 -30 -430 Z" fill="#05060a" />
    <path d="M 0 -446 C -150 -450 -280 -360 -270 -220 C -190 -330 -90 -360 10 -352 C 100 -350 200 -310 268 -210 C 280 -350 150 -446 0 -446 Z" fill="#05060a" />
  </g>
);
