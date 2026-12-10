import React from "react";
import { H, TANAH, W } from "../../../characters/siluet/latar";
import { acak, jepit, ke, lerp } from "../sinden/dunia";

// Dunia "Jangan Pergi, Kang": rumah papan di kampung Karangsari, malam hujan. 2D berlapis (belakang / tengah / depan).
// Palet: arang kehijauan, kuning bolam pudar (hanya di dalam rumah), hijau sakit lampu teras (di luar), putih kafan, krem tali.
export const C = {
  dinding: "#18231f",
  dindingGelap: "#0b120f",
  lantai: "#0d110e",
  garis: "#1b241d",
  bolam: "#ffcf7a",
  neon: "#7fe0b0",
  arang: "#050706",
  kayu: "#2a1d14",
  kayuGelap: "#150e0a",
  tali: "#c9b98f",
  langit: "#0a1210",
};

// ---------- ruangan ----------
export const Dinding: React.FC<{ x0?: number; x1?: number; warna?: string; noda?: number }> = ({ x0 = -700, x1 = W + 700, warna = C.dinding, noda = 1 }) => (
  <g>
    <rect x={x0} y={-300} width={x1 - x0} height={TANAH + 300} fill={warna} />
    {Array.from({ length: Math.ceil((x1 - x0) / 74) }, (_, i) => (
      <line key={i} x1={x0 + i * 74} x2={x0 + i * 74} y1={-300} y2={TANAH} stroke={C.dindingGelap} strokeWidth={3} opacity={0.7} />
    ))}
    {Array.from({ length: 9 }, (_, i) => (
      <ellipse key={`n${i}`} cx={x0 + acak(i, 2.1) * (x1 - x0)} cy={acak(i, 5.3) * (TANAH - 100)} rx={50 + acak(i, 7.7) * 120} ry={30 + acak(i, 3.1) * 80} fill="#050a08" opacity={0.18 * noda} />
    ))}
    <rect x={x0} y={TANAH - 36} width={x1 - x0} height={36} fill={C.kayuGelap} opacity={0.8} />
  </g>
);

export const LantaiRumah: React.FC<{ warna?: string }> = ({ warna = C.lantai }) => (
  <g>
    <rect x={-1500} y={TANAH} width={W + 3000} height={H - TANAH + 600} fill={warna} />
    {Array.from({ length: 16 }, (_, i) => (
      <line key={i} x1={-1500} x2={W + 1500} y1={TANAH + 6 + i * i * 1.5} y2={TANAH + 6 + i * i * 1.5} stroke={C.garis} strokeWidth={2} opacity={0.6} />
    ))}
  </g>
);

// Kaca jendela dengan hujan mengalir dan cahaya hijau teras (atau kilat).
export const JendelaHujan: React.FC<{ x: number; y: number; w: number; h: number; t: number; terang?: number; kilat?: number; warna?: string }> = ({ x, y, w, h, t, terang = 0.5, kilat = 0, warna = C.neon }) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill={C.kayuGelap} />
    <rect x={x} y={y} width={w} height={h} fill={warna} opacity={0.1 + terang * 0.35 + kilat * 0.5} />
    <rect x={x} y={y} width={w} height={h} fill="#020504" opacity={0.55 - kilat * 0.4} />
    {Array.from({ length: 12 }, (_, i) => {
      const u = (t * (0.18 + acak(i, 3.3) * 0.2) + acak(i, 6.1)) % 1;
      return <line key={i} x1={x + 12 + acak(i, 1.7) * (w - 24)} x2={x + 12 + acak(i, 1.7) * (w - 24)} y1={y + u * h * 0.9} y2={y + u * h * 0.9 + 30 + acak(i, 4.4) * 40} stroke="#cfe9de" strokeWidth={2} opacity={0.35} />;
    })}
    <rect x={x + w / 2 - 4} y={y} width={8} height={h} fill={C.kayuGelap} />
    <rect x={x} y={y + h / 2 - 4} width={w} height={8} fill={C.kayuGelap} />
  </g>
);

// Pintu papan. buka 0 tertutup .. 1 terbuka lebar (berengsel di kiri); celah = cahaya/kabut di bawah pintu.
export const Pintu: React.FC<{ x: number; w?: number; h?: number; buka?: number; luar?: React.ReactNode; celah?: number; t?: number }> = ({ x, w = 230, h = 560, buka = 0, luar, celah = 0, t = 0 }) => {
  const y0 = TANAH - h;
  const lebar = w * Math.cos((buka * 78 * Math.PI) / 180);
  return (
    <g>
      <rect x={x - 22} y={y0 - 22} width={w + 44} height={h + 22} fill={C.kayuGelap} />
      <rect x={x} y={y0} width={w} height={h} fill="#020504" />
      <g>{luar}</g>
      <g>
        <rect x={x} y={y0} width={Math.max(10, lebar)} height={h} fill={C.kayu} />
        {Array.from({ length: 4 }, (_, i) => <line key={i} x1={x + ((i + 1) * Math.max(10, lebar)) / 5} x2={x + ((i + 1) * Math.max(10, lebar)) / 5} y1={y0} y2={TANAH} stroke="#0e0905" strokeWidth={3} />)}
        <circle cx={x + Math.max(10, lebar) - 28} cy={y0 + h * 0.52} r={9} fill="#6b5a3a" />
      </g>
      {celah > 0 ? (
        <g opacity={celah}>
          <rect x={x + 6} y={TANAH - 7} width={w - 12} height={7} fill={C.neon} opacity={0.35} />
          {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={x + 20 + i * ((w - 40) / 8) + Math.sin(t * 0.8 + i) * 8} cy={TANAH - 8 - ((t * 10 + i * 9) % 26)} rx={26} ry={8} fill="#bfd9cc" opacity={0.18} />)}
        </g>
      ) : null}
    </g>
  );
};

// Bolam gantung: ayunan halus dan kerucut cahaya hangat ke bawah.
export const BolamGantung: React.FC<{ x: number; y?: number; t: number; nyala?: number; ayun?: number; panjang?: number }> = ({ x, y = -40, t, nyala = 1, ayun = 0.4, panjang = 250 }) => {
  const a = Math.sin(t * 1.3) * ayun;
  const kedip = nyala * (0.92 + Math.sin(t * 17) * 0.03 * (nyala < 1 ? 3 : 1));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <line x1={0} y1={0} x2={0} y2={panjang} stroke="#050706" strokeWidth={3} />
      <polygon points={`-12,${panjang} 12,${panjang} 330,${TANAH - y + 30} -330,${TANAH - y + 30}`} fill="url(#kerucutBolam)" opacity={kedip * 0.6} />
      <circle cx={0} cy={panjang + 14} r={56} fill="url(#halo)" opacity={kedip} />
      <circle cx={0} cy={panjang + 14} r={12} fill={C.bolam} opacity={Math.min(1, kedip * 1.2)} />
    </g>
  );
};

export const DefsKang: React.FC = () => (
  <defs>
    <radialGradient id="halo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor={C.bolam} stopOpacity={0.85} />
      <stop offset="1" stopColor={C.bolam} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="kerucutBolam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={C.bolam} stopOpacity={0.45} />
      <stop offset="1" stopColor={C.bolam} stopOpacity={0} />
    </linearGradient>
    <radialGradient id="neonHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor={C.neon} stopOpacity={0.7} />
      <stop offset="1" stopColor={C.neon} stopOpacity={0} />
    </radialGradient>
    <linearGradient id="kabutTanah" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#9fc2b0" stopOpacity={0} />
      <stop offset="1" stopColor="#9fc2b0" stopOpacity={0.22} />
    </linearGradient>
  </defs>
);

export const KursiBambu: React.FC<{ x: number; y?: number; s?: number; lesak?: number }> = ({ x, y = TANAH, s = 1, lesak = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -48 -150 L -52 0 M 48 -150 L 52 0 M -44 -92 L 44 -92" stroke={C.kayu} strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M -50 -286 L -48 -150 M 50 -286 L 48 -150 M -50 -230 L 50 -230 M -50 -270 L 50 -270" stroke={C.kayu} strokeWidth={8} strokeLinecap="round" fill="none" />
    <path d={`M -54 -150 Q 0 ${-144 + lesak * 18} 54 -150 L 50 -128 Q 0 ${-120 + lesak * 18} -50 -128 Z`} fill="#3a2a1c" />
  </g>
);

export const RanjangBesi: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = TANAH, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-150} width={500} height={34} fill="#34352f" />
    <rect x={-240} y={-116} width={480} height={10} fill="#1d1f1a" />
    {[-236, 224].map((px) => <rect key={px} x={px} y={-116} width={12} height={116} fill="#1d1f1a" />)}
    <rect x={-250} y={-300} width={14} height={160} fill="#1d1f1a" />
    <rect x={236} y={-250} width={14} height={110} fill="#1d1f1a" />
    {[-210, -170, -130, -90].map((px) => <line key={px} x1={px} x2={px} y1={-290} y2={-150} stroke="#1d1f1a" strokeWidth={4} />)}
    <rect x={-246} y={-182} width={480} height={36} rx={12} fill="#a39b86" opacity={0.85} />
    <rect x={-246} y={-182} width={480} height={36} rx={12} fill="#0a0f0c" opacity={0.35} />
  </g>
);

// Lemari kaca: bidang cermin diisi children (bayangan) bila ada.
export const LemariKaca: React.FC<{ x: number; y?: number; w?: number; h?: number; embun?: number; children?: React.ReactNode }> = ({ x, y = TANAH, w = 300, h = 560, embun = 0, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 12} y={-h - 12} width={w + 24} height={h + 12} fill={C.kayu} />
    <rect x={-w / 2} y={-h} width={w} height={h - 80} fill="#0c1613" />
    <rect x={-w / 2} y={-h} width={w} height={h - 80} fill="url(#neonHalo)" opacity={0.12} />
    <clipPath id="klCermin"><rect x={-w / 2} y={-h} width={w} height={h - 80} /></clipPath>
    <g clipPath="url(#klCermin)">{children}</g>
    <polygon points={`${-w / 2},${-h} ${-w / 2 + 70},${-h} ${w / 2 - 120},${-h + h - 80} ${-w / 2},${-h + h - 80}`} fill="#cfe9de" opacity={0.05} />
    {embun > 0 ? <ellipse cx={0} cy={-h / 2 - 20} rx={52} ry={72} fill="#cfe9de" opacity={0.28 * embun} /> : null}
    <rect x={-w / 2} y={-80} width={w} height={80} fill={C.kayuGelap} />
    <line x1={0} x2={0} y1={-h} y2={-80} stroke={C.kayuGelap} strokeWidth={6} />
  </g>
);

export const MejaDapur: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = TANAH, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-170} width={400} height={20} fill={C.kayu} />
    {[-182, 170].map((px) => <rect key={px} x={px} y={-150} width={12} height={150} fill={C.kayuGelap} />)}
    <rect x={-60} y={-196} width={90} height={26} rx={5} fill="#403a30" />
    <ellipse cx={120} cy={-176} rx={30} ry={6} fill="#6e6a5a" />
  </g>
);

export const Tikar: React.FC<{ x: number; y?: number; w?: number }> = ({ x, y = TANAH + 40, w = 460 }) => (
  <g>
    <polygon points={`${x - w / 2},${y} ${x + w / 2},${y} ${x + w / 2 + 40},${y + 70} ${x - w / 2 - 40},${y + 70}`} fill="#4b4030" />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1={x - w / 2 - i * 6} x2={x + w / 2 + i * 6} y1={y + i * 10} y2={y + i * 10} stroke="#30281c" strokeWidth={2} />)}
  </g>
);

// Garis tali kafan di lantai (motif utama). pts = titik polyline; sebagian panjang yang ditampilkan 0..1.
export const TaliLantai: React.FC<{ pts: [number, number][]; tampil?: number; tebal?: number; kusut?: number }> = ({ pts, tampil = 1, tebal = 5, kusut = 0 }) => {
  const seg: number[] = [];
  let tot = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(l);
    tot += l;
  }
  let sisa = tot * jepit(tampil, 0, 1);
  const out: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length && sisa > 0; i++) {
    const l = Math.min(sisa, seg[i - 1]);
    const u = l / seg[i - 1];
    out.push([lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u) + Math.sin(i * 3 + l * 0.05) * kusut]);
    sisa -= l;
  }
  const d = `M ${out.map((p) => p.join(" ")).join(" L ")}`;
  return (
    <g>
      <path d={d} stroke="#000" strokeWidth={tebal + 4} fill="none" opacity={0.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={C.tali} strokeWidth={tebal} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke="#f2e6bf" strokeWidth={1} fill="none" opacity={0.5} strokeDasharray="7 9" />
    </g>
  );
};

// ---------- luar rumah ----------
export const LangitMalam: React.FC<{ terang?: number; kilat?: number }> = ({ terang = 0, kilat = 0 }) => (
  <g>
    <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#06100d" />
    <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="url(#langitGrad)" />
    <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#cfe9de" opacity={kilat * 0.7 + terang * 0.1} />
    <defs>
      <linearGradient id="langitGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#020403" stopOpacity={0.9} />
        <stop offset="0.8" stopColor="#1b2d27" stopOpacity={0.6} />
        <stop offset="1" stopColor="#1b2d27" stopOpacity={0.2} />
      </linearGradient>
    </defs>
  </g>
);

export const Tanah: React.FC<{ warna?: string; atas?: string }> = ({ warna = "#0b100c", atas = "#1a241c" }) => (
  <g>
    <rect x={-1500} y={TANAH} width={W + 3000} height={H - TANAH + 600} fill={warna} />
    <rect x={-1500} y={TANAH} width={W + 3000} height={10} fill={atas} />
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={-1000 + acak(i, 3.1) * 4000} cy={TANAH + 30 + acak(i, 6.2) * 160} rx={30 + acak(i, 9) * 80} ry={5} fill="#0e1710" opacity={0.7} />)}
  </g>
);

export const Pisang: React.FC<{ x: number; s?: number; t?: number; warna?: string }> = ({ x, s = 1, t = 0, warna = "#07100c" }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -7 0 L -5 -260 L 5 -260 L 8 0 Z" fill={warna} />
    {[-78, -52, -26, 24, 50, 76].map((a, i) => {
      const k = a < 0 ? -1 : 1;
      const ujungX = a * 3.4 + Math.sin(t * 1.5 + i) * 8;
      const ujungY = -150 + Math.abs(a) * 0.9;
      return <path key={i} d={`M 0 -262 Q ${a * 1.9} ${-360 + Math.abs(a) * 0.5} ${ujungX} ${ujungY} Q ${a * 1.9 + k * 18} ${-318 + Math.abs(a) * 0.6} 0 -258 Z`} fill={warna} />;
    })}
  </g>
);

export const Bambu: React.FC<{ x: number; tinggi?: number; t?: number; warna?: string }> = ({ x, tinggi = 700, t = 0, warna = "#0a130e" }) => (
  <g transform={`translate(${x} ${TANAH}) rotate(${Math.sin(t * 0.9 + x) * 0.6})`}>
    <rect x={-6} y={-tinggi} width={12} height={tinggi} fill={warna} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-8} y={-tinggi + 80 + i * 110} width={16} height={5} fill="#050a07" />)}
  </g>
);

// Jemuran bambu dengan sarung putih (bahan false scare #1): menggantung, berayun ditiup angin.
export const JemuranSarung: React.FC<{ x: number; t: number; angin?: number; s?: number }> = ({ x, t, angin = 1, s = 1 }) => {
  const a = Math.sin(t * 1.4) * 4 * angin;
  return (
    <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
      <line x1={-150} x2={150} y1={-470} y2={-470} stroke="#0a130e" strokeWidth={12} />
      <rect x={-156} y={-470} width={10} height={470} fill="#0a130e" />
      <rect x={146} y={-470} width={10} height={470} fill="#0a130e" />
      <g transform={`translate(0 -470) rotate(${a} 0 0)`}>
        <path d={`M -48 0 C -58 80 -52 220 -62 330 L 62 330 C 52 220 58 80 48 0 Z`} fill="#c9c6b6" />
        <path d={`M -48 0 C -58 80 -52 220 -62 330 L 62 330 C 52 220 58 80 48 0 Z`} fill="url(#sarungBayang)" />
        <ellipse cx={0} cy={4} rx={50} ry={9} fill="#9a977f" />
        {[-24, 0, 24].map((px, i) => <path key={i} d={`M ${px} 20 C ${px + 4} 120 ${px - 3} 230 ${px + 2} 322`} stroke="#6f6c5c" strokeWidth={1.2} fill="none" opacity={0.6} />)}
        <path d={`M -62 330 Q 0 ${340 + Math.sin(t * 2) * 4} 62 330`} fill="#c9c6b6" stroke="none" />
      </g>
      <defs>
        <linearGradient id="sarungBayang" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0a0f0c" stopOpacity={0.55} />
          <stop offset="0.5" stopColor="#0a0f0c" stopOpacity={0} />
          <stop offset="1" stopColor="#0a0f0c" stopOpacity={0.5} />
        </linearGradient>
      </defs>
    </g>
  );
};

export const LampuTeras: React.FC<{ x: number; y?: number; t: number; kedip?: number }> = ({ x, y = 240, t, kedip = 0 }) => {
  const o = 0.8 + Math.sin(t * 11) * 0.05 - kedip * 0.5;
  return (
    <g>
      <circle cx={x} cy={y} r={170} fill="url(#neonHalo)" opacity={o * 0.8} />
      <rect x={x - 38} y={y - 5} width={76} height={10} rx={5} fill="#d8fbe8" opacity={Math.min(1, o + 0.2)} />
      <polygon points={`${x - 32},${y + 5} ${x + 32},${y + 5} ${x + 260},${TANAH + 60} ${x - 260},${TANAH + 60}`} fill={C.neon} opacity={0.06 * o} />
    </g>
  );
};

export const Nisan: React.FC<{ x: number; y?: number; s?: number; miring?: number }> = ({ x, y = TANAH, s = 1, miring = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s})`}>
    <path d="M -24 0 L -24 -150 Q -24 -176 0 -176 Q 24 -176 24 -150 L 24 0 Z" fill="#26302a" />
    <path d="M -24 -150 Q -24 -176 0 -176 Q 24 -176 24 -150" stroke="#3d4a42" strokeWidth={3} fill="none" />
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="#3a2a1c" />
  </g>
);

export const Gundukan: React.FC<{ x: number; w?: number; h?: number; basah?: number }> = ({ x, w = 360, h = 70, basah = 1 }) => (
  <g>
    <path d={`M ${x - w / 2} ${TANAH + 8} Q ${x} ${TANAH - h * 1.4} ${x + w / 2} ${TANAH + 8} Z`} fill="#32241a" />
    <path d={`M ${x - w / 2} ${TANAH + 8} Q ${x} ${TANAH - h * 1.4} ${x + w / 2} ${TANAH + 8} Z`} fill="#000" opacity={0.3 * basah} />
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={x - w * 0.35 + acak(i, 2.4) * w * 0.7} cy={TANAH - h * 0.4 + acak(i, 5.1) * h * 0.5} rx={10 + acak(i, 7) * 14} ry={4} fill="#4a3426" opacity={0.7} />)}
  </g>
);

export const Obor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    <circle cx={x} cy={y - 40} r={150} fill="url(#halo)" opacity={0.55 + Math.sin(t * 13) * 0.08} />
    <rect x={x - 3} y={y} width={6} height={TANAH - y} fill="#1e140c" />
    <path d={`M ${x - 12} ${y} Q ${x + Math.sin(t * 9) * 5} ${y - 50} ${x + 12} ${y} Z`} fill="#ffb347" />
    <path d={`M ${x - 6} ${y} Q ${x + Math.sin(t * 11) * 3} ${y - 28} ${x + 6} ${y} Z`} fill="#fff1b8" />
  </g>
);

export const Kabut: React.FC<{ t: number; y?: number; kuat?: number }> = ({ t, y = TANAH - 40, kuat = 0.25 }) => (
  <g opacity={kuat}>
    {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={((i * 340 + t * 14 * (1 + (i % 3) * 0.3)) % (W + 700)) - 300} cy={y + (i % 4) * 14} rx={340} ry={42} fill="#bcd6ca" opacity={0.28} />)}
  </g>
);

// Hujan di ruang layar (tidak ikut kamera).
export const HujanLayar: React.FC<{ f: number; kuat?: number; sudut?: number }> = ({ f, kuat = 1, sudut = 8 }) => (
  <g opacity={0.5 * kuat}>
    {Array.from({ length: Math.round(120 * kuat) }, (_, i) => {
      const lambat = 0.8 + acak(i, 4.1) * 0.9;
      const y = ((acak(i, 1.9) * H + f * 34 * lambat) % (H + 200)) - 100;
      const x = acak(i, 7.7) * (W + 200) - 100 - y * Math.tan((sudut * Math.PI) / 180) * 0.4;
      return <line key={i} x1={x} y1={y} x2={x - sudut * 0.9} y2={y + 38 * lambat} stroke="#cfe9de" strokeWidth={1.5 + acak(i, 2.2)} opacity={0.2 + acak(i, 8.1) * 0.35} />;
    })}
  </g>
);

export const Kusen: React.FC<{ sisi?: "kiri" | "kanan" | "kedua"; lebar?: number }> = ({ sisi = "kedua", lebar = 130 }) => (
  <g>
    {sisi !== "kanan" ? <rect x={-300} y={-300} width={lebar + 300} height={H + 700} fill="#030504" /> : null}
    {sisi !== "kiri" ? <rect x={W - lebar} y={-300} width={lebar + 300} height={H + 700} fill="#030504" /> : null}
  </g>
);

export { ke };
