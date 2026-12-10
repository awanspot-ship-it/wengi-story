import React from "react";
import { TANAH, W, H } from "../../../characters/siluet/latar";

// Aset 2D untuk seri horor "Tali Terlupa" (dusun Jawa, pemakaman, rumah anyaman). Semua digambar di dunia 1920x1080,
// siluet hitam hangat dengan kain kafan sebagai satu-satunya warna terang.
export const IS = "#0a0604";
export const KAFAN = "#d9d2bd";
export const KAFAN_GELAP = "#b3ab94";

export const Hujan: React.FC<{ t: number; kuat: number }> = ({ t, kuat }) => {
  if (kuat <= 0.01) return null;
  const n = Math.round(120 * kuat);
  return (
    <g opacity={0.55 * Math.min(1, kuat * 1.4)} stroke="#cfd6e0" strokeWidth={2} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const sp = 1500 + (i % 7) * 170;
        const y = ((t * sp + i * 97) % (H + 240)) - 120;
        const x = ((i * 137.5) % (W + 200)) - y * 0.2;
        return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 66} />;
      })}
    </g>
  );
};

// Obor bambu: tiang + nyala berkelip + pendar. nyala 0..1 (0 = padam, masih berasap tipis).
export const Obor: React.FC<{ x: number; y?: number; t: number; nyala?: number; s?: number }> = ({ x, y = TANAH, t, nyala = 1, s = 1 }) => {
  const k = nyala * (0.85 + 0.15 * Math.sin(t * 19 + x) * Math.sin(t * 7.3));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-4} y={-230} width={8} height={230} fill={IS} />
      {nyala > 0.02 ? (
        <>
          <circle cx={0} cy={-252} r={130 * k} fill="#ff9a3a" opacity={0.2 * nyala} />
          <path d={`M 0 ${-252 - 50 * k} C 20 -264 18 -246 0 -236 C -18 -246 -20 -264 0 ${-252 - 50 * k} Z`} fill="#ffd27a" />
          <path d={`M 0 ${-252 - 28 * k} C 9 -250 8 -242 0 -238 C -8 -242 -9 -250 0 ${-252 - 28 * k} Z`} fill="#fff4cf" />
        </>
      ) : (
        <path d={`M 0 -236 C 14 -262 -10 -290 6 -320`} stroke="#3a3430" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
      )}
    </g>
  );
};

// Jenazah berkain kafan terbaring menghadap kanan (kepala di kiri). tali = [kepala, pinggang, kaki] 1 = terikat.
export const Kafan: React.FC<{ x: number; y: number; s?: number; tali?: [number, number, number]; tampak?: number }> = ({ x, y, s = 1, tali = [0, 0, 0], tampak = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={tampak}>
    <path d="M -190 -4 C -200 -34 -196 -62 -172 -70 C -120 -82 100 -78 150 -60 C 192 -44 196 -8 176 -2 Z" fill={KAFAN} />
    <path d="M -190 -4 C -196 -22 -190 -30 -176 -26 C -100 -30 120 -26 178 -8 L 176 -2 Z" fill={KAFAN_GELAP} />
    <circle cx={-168} cy={-44} r={27} fill="#ccc4ad" />
    {[
      [-132, tali[0]],
      [10, tali[1]],
      [150, tali[2]],
    ].map(([px, on], i) => (on ? <g key={i}><rect x={(px as number) - 4} y={-82} width={9} height={80} rx={3} fill="#5a4a34" /><path d={`M ${px} -84 L ${(px as number) - 12} -98 M ${px} -84 L ${(px as number) + 12} -96`} stroke="#5a4a34" strokeWidth={4} strokeLinecap="round" /></g> : null))}
    <path d="M -196 -8 L -214 -14 M -196 -4 L -214 2" stroke="#5a4a34" strokeWidth={0} />
  </g>
);

// Dinding anyaman bambu dengan pola tikar; garis lebih terang jika kena cahaya.
export const Anyaman: React.FC<{ id: string; x: number; y: number; w: number; h: number; warna?: string; garis?: string }> = ({ id, x, y, w, h, warna = "#3a2410", garis = "#5c3a1a" }) => (
  <>
    <defs>
      <pattern id={id} width={44} height={44} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={44} height={44} fill={warna} />
        <rect width={44} height={5} fill={garis} />
        <rect width={5} height={44} fill={garis} />
        <rect x={22} y={22} width={22} height={5} fill={garis} opacity={0.6} />
      </pattern>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
  </>
);

export const LampuMinyak: React.FC<{ x: number; y: number; t: number; nyala?: number; s?: number }> = ({ x, y, t, nyala = 1, s = 1 }) => {
  const k = nyala * (0.88 + 0.12 * Math.sin(t * 15) * Math.sin(t * 6.1));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {nyala > 0.02 ? <circle cx={0} cy={-52} r={160 * k} fill="#ffb347" opacity={0.2 * nyala} /> : null}
      <path d="M -22 0 L 22 0 L 16 -22 L -16 -22 Z" fill={IS} />
      <rect x={-5} y={-30} width={10} height={10} fill={IS} />
      <path d="M -16 -32 C -22 -58 -12 -76 0 -80 C 12 -76 22 -58 16 -32 Z" fill="none" stroke={IS} strokeWidth={3} opacity={0.8} />
      {nyala > 0.02 ? <path d={`M 0 ${-36 - 30 * k} C 7 -42 6 -34 0 -32 C -6 -34 -7 -42 0 ${-36 - 30 * k} Z`} fill="#ffe7a0" /> : null}
    </g>
  );
};

// Jam dinding; jam = jam desimal (10 = pukul 10.00, 12 = tengah malam).
export const JamDinding: React.FC<{ x: number; y: number; jam: number }> = ({ x, y, jam }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={48} fill="#1c130a" stroke="#6a4a24" strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-40} x2={0} y2={-34} stroke="#c8a066" strokeWidth={3} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-24} stroke="#c8a066" strokeWidth={5} strokeLinecap="round" transform={`rotate(${(jam % 12) * 30})`} />
    <line x1={0} y1={0} x2={0} y2={-36} stroke="#c8a066" strokeWidth={3} strokeLinecap="round" transform={`rotate(${((jam * 60) % 60) * 6})`} />
  </g>
);

export const Dipan: React.FC<{ x: number; y?: number; lebar?: number }> = ({ x, y = TANAH, lebar = 560 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-lebar / 2} y={-96} width={lebar} height={16} fill={IS} />
    {[-1, 1].map((d) => <rect key={d} x={d * (lebar / 2 - 18) - 8} y={-84} width={16} height={84} fill={IS} />)}
  </g>
);

export const Nisan: React.FC<{ x: number; y?: number; s?: number; miring?: number }> = ({ x, y = TANAH, s = 1, miring = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s})`}>
    <rect x={-14} y={-96} width={28} height={96} rx={10} fill="#05060a" />
    <rect x={-22} y={-26} width={44} height={26} fill="#05060a" />
  </g>
);

export const Kamboja: React.FC<{ x: number; y?: number; s?: number; warna?: string }> = ({ x, y = TANAH, s = 1, warna = "#05060a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 6 -180 L -40 -260 M 6 -180 L 60 -250 M 20 -120 L 80 -170" stroke={warna} strokeWidth={16} strokeLinecap="round" fill="none" />
    {[[-40, -270], [60, -262], [84, -180], [-10, -230]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={56} ry={34} fill={warna} />)}
  </g>
);

export const Kelapa: React.FC<{ x: number; y?: number; s?: number; t?: number; warna?: string }> = ({ x, y = TANAH, s = 1, t = 0, warna = "#120a05" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 C 10 -140 -16 -280 22 -420" stroke={warna} strokeWidth={14} fill="none" strokeLinecap="round" />
    <g transform={`translate(22 -420) rotate(${Math.sin(t * 0.8 + x) * 2})`}>
      {[-150, -110, -60, -10, 40, 90, 140].map((a, i) => (
        <path key={i} d={`M 0 0 C ${Math.cos((a * Math.PI) / 180) * 70} ${Math.sin((a * Math.PI) / 180) * 50 - 30} ${Math.cos((a * Math.PI) / 180) * 130} ${Math.sin((a * Math.PI) / 180) * 70 + 10} ${Math.cos((a * Math.PI) / 180) * 170} ${Math.sin((a * Math.PI) / 180) * 90 + 50}`} stroke={warna} strokeWidth={9} fill="none" strokeLinecap="round" />
      ))}
    </g>
  </g>
);

// Anjing siluet menghadap +x; lolong 0..1 = kepala mendongak dan mulut terbuka.
export const Anjing: React.FC<{ x: number; y?: number; s?: number; arah?: 1 | -1; lolong?: number; t?: number }> = ({ x, y = TANAH, s = 1, arah = 1, lolong = 0, t = 0 }) => {
  const k = lolong;
  return (
    <g transform={`translate(${x} ${y}) scale(${arah * s} ${s})`}>
      <ellipse cx={0} cy={-50} rx={52} ry={26} fill={IS} />
      {[[-34, 0], [-18, 0], [32, 0], [46, 0]].map(([lx], i) => <rect key={i} x={lx - 5} y={-48} width={10} height={48} fill={IS} />)}
      <path d={`M -48 -62 C -70 -${70 + Math.sin(t * 3) * 4} -78 -${40} -64 -34`} stroke={IS} strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform={`translate(40 -62) rotate(${-k * 58})`}>
        <path d="M -8 8 L 6 -30 L 22 -34 L 20 -24 L 8 4 Z" fill={IS} />
        <path d={`M 14 -34 L ${46} ${-30 - k * 4} L 44 ${-24 - k * 8} L 20 -22 Z`} fill={IS} />
        <path d="M 8 -34 L 12 -52 L 20 -36 Z" fill={IS} />
        {k > 0.1 ? <path d={`M 44 ${-30 - k * 4} L 52 ${-30 - k * 16} L 44 ${-24 - k * 8}`} fill="#1b100a" opacity={0.7} /> : null}
      </g>
    </g>
  );
};

export const Ayam: React.FC<{ x: number; y?: number; s?: number; arah?: 1 | -1; patuk?: number }> = ({ x, y = TANAH, s = 1, arah = 1, patuk = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${arah * s} ${s})`}>
    <path d="M -22 -36 C -42 -52 -46 -22 -30 -18 C -38 -30 -22 -30 -22 -36 Z" fill={IS} />
    <ellipse cx={0} cy={-26} rx={26} ry={20} fill={IS} />
    <g transform={`translate(20 ${-38 + patuk * 18}) rotate(${patuk * 40})`}>
      <circle r={9} fill={IS} />
      <path d="M 7 -2 L 18 2 L 7 4 Z" fill={IS} />
      <path d="M -3 -8 C 0 -18 6 -14 4 -8 Z" fill={IS} />
    </g>
    <rect x={-6} y={-8} width={4} height={10} fill={IS} />
    <rect x={6} y={-8} width={4} height={10} fill={IS} />
  </g>
);

// Pocong berdiri kaku: kafan putih diikat di atas kepala (simpul dengan dua ujung menyembul), di leher, di pinggang, dan di bawah
// kaki (ujung kain melebar). Titik asal = tengah telapak kaki. miring = condong (derajat), loncat = tinggi lompatan (px).
// warna terang saat berupa bayangan pucat di dinding; wajah 0..1 memunculkan wajah pucat bermata hitam.
export const Pocong: React.FC<{ x: number; y?: number; s?: number; warna?: string; op?: number; kepala?: number; wajah?: number; miring?: number; loncat?: number }> = ({ x, y = TANAH, s = 1, warna = KAFAN, op = 1, kepala = 0, wajah = 0, miring = 0, loncat = 0 }) => (
  <g transform={`translate(${x} ${y - loncat}) rotate(${miring}) scale(${s})`} opacity={op}>
    {/* badan terbungkus, bahu bulat, menyempit ke kaki, ujung kain melebar di bawah */}
    <path d="M -24 -306 C -42 -302 -60 -282 -58 -240 C -56 -180 -52 -110 -46 -60 C -43 -34 -38 -20 -44 -2 L -30 4 L 0 -2 L 30 4 L 44 -2 C 38 -20 43 -34 46 -60 C 52 -110 56 -180 58 -240 C 60 -282 42 -302 24 -306 Z" fill={warna} />
    <g transform={`rotate(${kepala} 0 -306)`}>
      {/* simpul di atas kepala dengan dua ujung kain */}
      <path d="M -6 -398 C -20 -418 -34 -424 -44 -442 C -24 -436 -8 -430 0 -412 C 8 -430 24 -436 44 -442 C 34 -424 20 -418 6 -398 Z" fill={warna} />
      <path d="M -36 -344 C -38 -388 -14 -404 0 -406 C 14 -404 38 -388 36 -344 C 34 -320 18 -306 0 -306 C -18 -306 -34 -320 -36 -344 Z" fill={warna} />
      {wajah > 0 ? (
        <g opacity={wajah}>
          <ellipse cx={0} cy={-346} rx={23} ry={31} fill="#e4dcc4" />
          <path d="M -17 -356 C -14 -370 -4 -368 -3 -354 C -6 -344 -14 -344 -17 -356 Z" fill="#050302" />
          <path d="M 3 -354 C 4 -368 14 -370 17 -356 C 14 -344 6 -344 3 -354 Z" fill="#050302" />
          <ellipse cx={0} cy={-326} rx={6} ry={10} fill="#050302" />
        </g>
      ) : null}
    </g>
    {/* tali pengikat: leher, pinggang, kaki, dengan ujung-ujung kecil */}
    <g stroke="#5a4c36" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.85}>
      <path d="M -26 -304 C -8 -296 8 -296 26 -304" />
      <path d="M -52 -150 C -20 -140 20 -140 52 -150" />
      <path d="M -41 -30 C -14 -22 14 -22 41 -30" />
      <path d="M 26 -304 L 40 -296 M 26 -304 L 36 -312" strokeWidth={3} />
      <path d="M 52 -150 L 68 -142 M 52 -150 L 64 -158" strokeWidth={3} />
      <path d="M 41 -30 L 56 -22 M 41 -30 L 52 -38" strokeWidth={3} />
    </g>
    <g stroke="#8a806a" strokeWidth={3} fill="none" opacity={0.45}>
      <path d="M -30 -270 C -34 -200 -30 -120 -26 -50" />
      <path d="M 10 -280 C 14 -200 12 -120 16 -50" />
      <path d="M -14 -240 C -8 -200 -10 -160 -12 -120" />
    </g>
  </g>
);

// Wajah pocong close-up (jumpscare), tampak dari depan seperti dari celah dinding: kerudung kafan kusam dengan simpul di atas kepala,
// wajah pucat cekung di dalamnya (rongga mata hitam bertitik merah samar, hidung sempit, mulut menganga), ikatan leher dan bahu kain.
// Titik asal = tengah wajah. napas = gerak rahang halus.
export const WajahPocong: React.FC<{ x: number; y: number; s?: number; napas?: number }> = ({ x, y, s = 1, napas = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id="kainKusam" cx="0.5" cy="0.4" r="0.75">
        <stop offset="0" stopColor="#c2b898" />
        <stop offset="0.6" stopColor="#8a7f64" />
        <stop offset="1" stopColor="#2a2216" />
      </radialGradient>
      <radialGradient id="kulitPucat" cx="0.5" cy="0.42" r="0.65">
        <stop offset="0" stopColor="#d6cfb6" />
        <stop offset="0.65" stopColor="#a39a80" />
        <stop offset="1" stopColor="#3a3226" />
      </radialGradient>
      <radialGradient id="rongga" cx="0.5" cy="0.5" r="0.6">
        <stop offset="0" stopColor="#000" />
        <stop offset="0.65" stopColor="#060402" />
        <stop offset="1" stopColor="#2a2216" stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* bahu kain dan ikatan leher */}
    <path d="M -250 330 C -250 226 -176 176 -112 154 L 112 154 C 176 176 250 226 250 330 Z" fill="url(#kainKusam)" />
    <ellipse cx={0} cy={158} rx={116} ry={15} fill="#241a0e" />
    <path d="M 90 164 C 120 200 130 236 124 270 M 100 162 C 150 196 164 226 160 252" stroke="#241a0e" strokeWidth={8} fill="none" strokeLinecap="round" />
    {/* simpul kain di atas kepala */}
    <path d="M -24 -230 C -38 -280 -34 -314 -50 -350 C -22 -326 -10 -300 0 -266 C 10 -300 22 -326 50 -350 C 34 -314 38 -280 24 -230 Z" fill="#a39878" />
    <path d="M -2 -236 C -6 -270 -4 -300 -10 -330" stroke="#4a3e2a" strokeWidth={3} fill="none" />
    {/* kerudung kain membungkus kepala */}
    <path d="M 0 -240 C 124 -240 166 -120 156 -20 C 150 84 96 164 0 172 C -96 164 -150 84 -156 -20 C -166 -120 -124 -240 0 -240 Z" fill="url(#kainKusam)" />
    <g fill="none" stroke="#3a2e1c" strokeLinecap="round">
      <path d="M -150 -90 C -90 -150 90 -150 150 -90" strokeWidth={6} opacity={0.5} />
      <path d="M -156 10 C -150 70 -100 140 -40 166" strokeWidth={5} opacity={0.5} />
      <path d="M 156 10 C 150 70 100 140 40 166" strokeWidth={5} opacity={0.5} />
      <path d="M -120 -190 C -150 -100 -140 40 -100 120" strokeWidth={4} opacity={0.4} />
      <path d="M 120 -190 C 150 -100 140 40 100 120" strokeWidth={4} opacity={0.4} />
    </g>
    {/* wajah pucat cekung */}
    <ellipse cx={0} cy={-26} rx={98} ry={134} fill="url(#kulitPucat)" />
    <ellipse cx={0} cy={-26} rx={98} ry={134} fill="none" stroke="#1a140a" strokeWidth={12} opacity={0.7} />
    <ellipse cx={-62} cy={22} rx={34} ry={50} fill="#1a140a" opacity={0.28} />
    <ellipse cx={62} cy={22} rx={34} ry={50} fill="#1a140a" opacity={0.28} />
    <path d="M -80 -84 C -40 -104 40 -104 80 -84 M -70 -100 C -30 -118 30 -118 70 -100" stroke="#5a4e38" strokeWidth={3} fill="none" opacity={0.5} />
    <path d="M -70 -120 C -60 -60 -70 -20 -84 30 C -90 -30 -84 -90 -70 -120 Z" fill="#5a3c1c" opacity={0.4} />
    <path d="M 54 -126 C 74 -80 70 -30 60 10 C 44 -40 44 -90 54 -126 Z" fill="#6a4a24" opacity={0.35} />
    {/* rongga mata hitam */}
    <path d="M -86 -54 C -68 -98 -16 -92 -8 -52 C -14 -14 -70 -8 -86 -54 Z" fill="url(#rongga)" />
    <path d="M 10 -54 C 20 -92 70 -98 88 -58 C 80 -14 24 -12 10 -54 Z" fill="url(#rongga)" />
    <circle cx={-48} cy={-52} r={4.5} fill="#c8241a" opacity={0.95} />
    <circle cx={-48} cy={-52} r={18} fill="#c8241a" opacity={0.16} />
    <circle cx={50} cy={-56} r={4} fill="#c8241a" opacity={0.85} />
    <circle cx={50} cy={-56} r={15} fill="#c8241a" opacity={0.13} />
    <path d="M -12 -2 L -7 30 M 12 -2 L 7 30" stroke="#3a2e1c" strokeWidth={6} strokeLinecap="round" />
    {/* mulut menganga */}
    <path d={`M -44 62 C -18 48 18 48 44 62 C 40 ${110 + napas} -36 ${116 + napas} -44 62 Z`} fill="#020100" />
    <path d="M -26 66 L -24 78 M -8 62 L -7 80 M 12 62 L 12 80 M 28 66 L 26 78" stroke="#b8ae92" strokeWidth={3} opacity={0.6} />
  </g>
);

// Jejak telapak kaki basah yang rapat (melompat): pasangan elips menyatu, makin jelas mendekat ambang.
export const Jejak: React.FC<{ x0: number; x1: number; y: number; n?: number; tampil?: number; besar?: number }> = ({ x0, x1, y, n = 7, tampil = 1, besar = 1 }) => (
  <g opacity={0.9}>
    {Array.from({ length: n }, (_, i) => {
      const k = i / (n - 1);
      const x = x0 + (x1 - x0) * k;
      const mun = tampil * n > i + 0.5;
      return mun ? (
        <g key={i} transform={`translate(${x} ${y + (i % 2) * 6}) scale(${besar})`}>
          <ellipse cx={-6} cy={0} rx={13} ry={24} fill="#0a0604" />
          <ellipse cx={8} cy={0} rx={13} ry={24} fill="#0a0604" />
          <ellipse cx={0} cy={-6} rx={10} ry={5} fill="#5a6a78" opacity={0.35} />
        </g>
      ) : null;
    })}
  </g>
);

// Tali kafan (bagian akhir): kain putih tegak dengan simpul-simpul tali.
export const KafanTegak: React.FC<{ x: number; y: number; s?: number; tali: number[]; keempat?: number }> = ({ x, y, s = 1, tali, keempat = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 -300 C -70 -200 -56 -60 -46 0 L 46 0 C 56 -60 70 -200 60 -300 C 40 -340 -40 -340 -60 -300 Z" fill={KAFAN} />
    <path d="M -22 -334 L 0 -380 L 24 -334 Z" fill={KAFAN} />
    {[-290, -160, -20].map((ty, i) => (
      <g key={i} opacity={tali[i] ?? 0}>
        <rect x={-66} y={ty - 5} width={132} height={10} fill="#3a2e1c" />
        <path d={`M 0 ${ty} L -16 ${ty + 26} M 0 ${ty} L 16 ${ty + 24}`} stroke="#3a2e1c" strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
    <g opacity={keempat}>
      <rect x={-64} y={-228} width={128} height={10} fill="#8a1a12" />
      <path d="M 0 -223 L -16 -197 M 0 -223 L 16 -199" stroke="#8a1a12" strokeWidth={6} strokeLinecap="round" />
      <circle cx={0} cy={-223} r={70} fill="#c8241a" opacity={0.14} />
    </g>
  </g>
);
