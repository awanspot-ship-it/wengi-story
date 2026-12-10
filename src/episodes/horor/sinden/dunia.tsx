import React from "react";
import { EfekFilm, H, TANAH, W } from "../../../characters/siluet/latar";
import { SiluetSpec } from "../../../characters/siluet/Siluet";
import { KelirKidung } from "../kidung/aset";
import { EMAS, KENANGA, MERAH, MARUN, NILA, PUCAT } from "./NyiKenanga";
export { EMAS };

// Dunia "Sinden Pukul Satu": balai desa Sendangrejo + pendapa sanggar. 2D siluet SVG dengan TIGA LAPISAN kedalaman:
//  BELAKANG (bergeser lambat): langit, bulan, atap desa, dinding pendapa, kelir sobek.
//  TENGAH   (tempat tokoh dan alat): gamelan, gong, topeng, perabot.
//  DEPAN    (bergeser cepat, gelap): gebyok, tiang, melati layu, kelambu — tempat Bima bisa ngumpet.
// Palet: nila dingin, siluet #07030a, emas redup (gamelan, tusuk konde), merah hanya untuk selendang/kapur/sobekan kain.

export const IS = "#07030a";
export const BIMA: SiluetSpec = { rambut: "pendek", tinggi: 0.86, badan: 0.95, warna: IS };
export const WARSO: SiluetSpec = { rambut: "peci", sarung: true, badan: 1.08, warna: IS };
export const MARSIH: SiluetSpec = { rambut: "sanggul", rok: true, bungkuk: 26, tinggi: 0.86, warna: IS };
export const IBU: SiluetSpec = { rambut: "sanggul", rok: true, badan: 1.02, tinggi: 0.92, warna: IS };
export const PENABUH: SiluetSpec[] = [
  { rambut: "pendek", sarung: true, warna: IS },
  { rambut: "peci", sarung: true, badan: 1.06, warna: IS },
  { rambut: "kuncir", badan: 0.95, warna: IS },
  { rambut: "pendek", badan: 1.1, warna: IS },
];

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const jepit = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const hal = (u: number) => {
  const k = jepit(u, 0, 1);
  return k * k * (3 - 2 * k);
};
export const ke = (t: number, a: number, b: number) => hal((t - a) / (b - a));
export const acak = (i: number, k = 1) => Math.abs(Math.sin((i + 1) * 12.9898 * k) * 43758.5453) % 1;

// ---------- kamera 3 lapis ----------
export type Kam = { x?: number; y?: number; z?: number; getar?: number };
export const Lapis: React.FC<{ kam: Kam; f: number; children?: React.ReactNode }> = ({ kam, f, children }) => {
  const z = 1 + ((kam.z ?? 1) - 1) * f;
  const x = -(kam.x ?? 0) * f;
  const y = -(kam.y ?? 0) * f;
  return <g transform={`translate(960 540) scale(${z}) translate(${-960 + x} ${-540 + y})`}>{children}</g>;
};

export const Dunia: React.FC<{
  kam?: Kam;
  frame: number;
  belakang?: React.ReactNode;
  tengah?: React.ReactNode;
  depan?: React.ReactNode;
  cahaya?: { x: number; y: number; r: number; o: number };
  gelap?: number;
  atas?: React.ReactNode; // digambar di ruang layar (tidak ikut kamera), mis. bingkai celah
}> = ({ kam = {}, frame, belakang, tengah, depan, cahaya, gelap = 0, atas }) => {
  const g = kam.getar ?? 0;
  const sx = g ? Math.sin(frame * 2.9) * g : 0;
  const sy = g ? Math.cos(frame * 3.7) * g * 0.8 : 0;
  return (
    <>
      <defs>
        <radialGradient id="haloNyi" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#b9c6f0" stopOpacity={1} />
          <stop offset="0.55" stopColor="#9fb0e8" stopOpacity={0.45} />
          <stop offset="1" stopColor="#9fb0e8" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="cahayaDunia" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="0.55" stopColor="#000" stopOpacity={0.35} />
          <stop offset="1" stopColor="#000" stopOpacity={1} />
        </radialGradient>
      </defs>
      <g transform={`translate(${sx} ${sy})`}>
        <Lapis kam={kam} f={0.35}>{belakang}</Lapis>
        <Lapis kam={kam} f={1}>{tengah}</Lapis>
        <Lapis kam={kam} f={1.8}>{depan}</Lapis>
      </g>
      {cahaya ? (
        <g>
          <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#000" opacity={cahaya.o} mask="url(#lubangCahaya)" />
          <mask id="lubangCahaya">
            <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#fff" />
            <ellipse cx={cahaya.x} cy={cahaya.y} rx={cahaya.r} ry={cahaya.r * 0.8} fill="url(#cahayaDunia)" style={{ mixBlendMode: "normal" }} />
          </mask>
        </g>
      ) : null}
      {atas}
      {gelap > 0 ? <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#000" opacity={gelap} /> : null}
      <EfekFilm frame={frame} />
    </>
  );
};

// ---------- langit dan desa ----------
export const Langit: React.FC<{ nada?: "nila" | "senja" | "pagi" | "petromaks" | "gudang"; cx?: number; cy?: number }> = ({ nada = "nila", cx = 0.5, cy = 0.4 }) => <KelirKidung nada={nada} cx={cx} cy={cy} />;

export const Bulan: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 80, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * 2.6} fill="#9fb0e8" opacity={0.1} />
    <circle cx={x} cy={y} r={r * 1.6} fill="#b9c6f0" opacity={0.14} />
    <circle cx={x} cy={y} r={r} fill="#e6e8f2" />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.22} fill="#cfd2e2" opacity={0.7} />
    <circle cx={x + r * 0.35} cy={y + r * 0.3} r={r * 0.16} fill="#cfd2e2" opacity={0.6} />
  </g>
);

export const AtapDesa: React.FC<{ x0: number; x1: number; warna?: string; skala?: number; benih?: number; jendela?: number }> = ({ x0, x1, warna = "#0e1226", skala = 1, benih = 1, jendela = 0 }) => {
  const n = Math.round((x1 - x0) / (210 * skala));
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + (i + 0.5) * ((x1 - x0) / n) + (acak(i, benih) - 0.5) * 60;
        const s = (0.6 + acak(i, benih + 3) * 0.5) * skala;
        return (
          <g key={i} transform={`translate(${x} ${TANAH}) scale(${s})`}>
            <path d="M -200 -170 L -90 -250 L 90 -250 L 200 -170 Z" fill={warna} />
            <rect x={-170} y={-170} width={340} height={170} fill={warna} />
            {jendela > 0 && acak(i, benih + 9) > 0.45 ? <rect x={-40} y={-120} width={50} height={46} fill="#ffcf7a" opacity={jendela * (0.5 + acak(i, 4) * 0.5)} /> : null}
          </g>
        );
      })}
    </g>
  );
};

export const Pohon: React.FC<{ x: number; s?: number; warna?: string; t?: number }> = ({ x, s = 1, warna = "#0a0c1c", t = 0 }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -14 0 L -10 -200 L 10 -200 L 14 0 Z" fill={warna} />
    <g transform={`rotate(${Math.sin(t * 0.6 + x) * 1.2} 0 -200)`}>
      {[[-80, -270, 110], [70, -285, 120], [0, -360, 125], [-10, -240, 105]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={warna} />
      ))}
    </g>
  </g>
);

export const Tanah: React.FC<{ warna?: string; atas?: string }> = ({ warna = "#0a0710", atas = "#141226" }) => (
  <g>
    <rect x={-1500} y={TANAH} width={W + 3000} height={H - TANAH + 400} fill={warna} />
    <rect x={-1500} y={TANAH} width={W + 3000} height={6} fill={atas} opacity={0.7} />
  </g>
);

// Pendapa tampak luar: joglo bertiang, pintu rapat; garis cahaya amber di sela pintu bila ada gamelan.
export const PendapaLuar: React.FC<{ x: number; s?: number; seam?: number; jendela?: number; warna?: string }> = ({ x, s = 1, seam = 0, jendela = 0, warna = IS }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -430 -270 L -260 -360 L 260 -360 L 430 -270 Z" fill={warna} />
    <path d="M -180 -360 L -80 -500 L 80 -500 L 180 -360 Z" fill={warna} />
    <rect x={-90} y={-510} width={180} height={12} fill={warna} />
    <path d="M -430 -270 L -260 -360 L 260 -360 L 430 -270" stroke={EMAS} strokeWidth={2} fill="none" opacity={0.22} />
    <rect x={-380} y={-270} width={760} height={270} fill={warna} />
    {[-350, -200, 200, 350].map((px) => <rect key={px} x={px - 9} y={-270} width={18} height={270} fill="#120a14" />)}
    <rect x={-70} y={-200} width={140} height={200} fill="#0a0408" />
    <rect x={-1.5} y={-200} width={3} height={200} fill="#ffb347" opacity={seam} />
    <rect x={-70} y={-110} width={140} height={4} fill="#ffb347" opacity={seam * 0.6} />
    {jendela > 0 ? [-300, 240].map((px) => <rect key={px} x={px} y={-190} width={60} height={80} fill="#ffcf7a" opacity={jendela} />) : null}
    <g transform="translate(0 -142)">
      <rect x={-6} y={-12} width={12} height={24} fill="#2a1a14" rx={2} opacity={0.9} />
    </g>
  </g>
);

// ---------- depan: tumbuhan dan kayu ----------
export const Melati: React.FC<{ x: number; y: number; s?: number; t: number; arah?: 1 | -1; warna?: string; rapat?: number }> = ({ x, y, s = 1, t, arah = 1, warna = "#04030a", rapat = 1 }) => {
  const dahan = [
    { p: [0, 0, 30, -170, 90, -300] as const, n: 12 },
    { p: [0, -60, -50, -190, -80, -280] as const, n: 9 },
    { p: [10, -30, 110, -110, 190, -150] as const, n: 10 },
  ];
  const sw = Math.sin(t * 0.7 + x * 0.01) * 2.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${arah * s} ${s}) rotate(${sw})`}>
      {dahan.map((d, i) => {
        const [x0, y0, cx, cy, ex, ey] = d.p;
        const m = Math.round(d.n * rapat);
        return (
          <g key={i}>
            <path d={`M ${x0} ${y0} Q ${cx} ${cy} ${ex} ${ey}`} stroke={warna} strokeWidth={7 - i * 1.5} fill="none" strokeLinecap="round" />
            {Array.from({ length: m }, (_, k) => {
              const u = (k + 1) / (m + 1);
              const px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * ex;
              const py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * ey;
              const rot = 100 + acak(k + i * 7) * 60 + Math.sin(t * 1.1 + k) * 5;
              return (
                <g key={k}>
                  <ellipse cx={px} cy={py} rx={5} ry={16} fill={warna} transform={`rotate(${rot} ${px} ${py})`} />
                  {k % 3 === 0 ? <circle cx={px + 7} cy={py + 6} r={3.4} fill={KENANGA} opacity={0.5} /> : null}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

// Tiang saka kayu jati (gelap) dengan alas umpak batu.
export const Tiang: React.FC<{ x: number; w?: number; y0?: number; y1?: number; warna?: string }> = ({ x, w = 56, y0 = -100, y1 = TANAH, warna = "#0a0508" }) => (
  <g>
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={warna} />
    <rect x={x - w / 2 - 8} y={y1 - 30} width={w + 16} height={30} fill="#140c12" />
    <rect x={x - w / 2} y={y0} width={3} height={y1 - y0} fill={NILA} opacity={0.3} />
  </g>
);

// Dinding gebyok (papan kayu berukir). celah = {x, w}: lubang tipis tempat mengintip (dikosongkan oleh pemanggil lewat mask).
export const Gebyok: React.FC<{ x0: number; x1: number; y0?: number; y1?: number; warna?: string; ukir?: number }> = ({ x0, x1, y0 = -100, y1 = H + 100, warna = "#0a0508", ukir = 0.2 }) => {
  const n = Math.round((x1 - x0) / 120);
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={warna} />
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + (i * (x1 - x0)) / n;
        const w = (x1 - x0) / n;
        return (
          <g key={i}>
            <rect x={x + 3} y={y0 + 40} width={w - 6} height={y1 - y0 - 80} fill="none" stroke={EMAS} strokeWidth={2} opacity={ukir} />
            <path d={`M ${x + w / 2} ${300} l 22 38 l -22 38 l -22 -38 Z`} fill="none" stroke={EMAS} strokeWidth={1.5} opacity={ukir} />
            <line x1={x} y1={y0} x2={x} y2={y1} stroke="#000" strokeWidth={3} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- gamelan ----------
export const Gong: React.FC<{ x: number; y: number; r: number; t: number; getar?: number; tiang?: boolean; lantai?: number }> = ({ x, y, r, t, getar = 0, tiang = true, lantai = TANAH }) => (
  <g transform={`translate(${x} ${y})`}>
    {tiang ? (
      <g>
        <rect x={-r - 46} y={-r - 64} width={r * 2 + 92} height={16} rx={6} fill="#1a0e0c" />
        <rect x={-r - 46} y={-r - 64} width={18} height={lantai - y + r + 64} fill="#160b0a" />
        <rect x={r + 28} y={-r - 64} width={18} height={lantai - y + r + 64} fill="#160b0a" />
        <path d={`M ${-r * 0.4} ${-r - 48} L ${-r * 0.7} ${-r * 0.8} M ${r * 0.4} ${-r - 48} L ${r * 0.7} ${-r * 0.8}`} stroke="#3a2418" strokeWidth={4} fill="none" />
      </g>
    ) : null}
    <g transform={`rotate(${Math.sin(t * 7) * getar * 2.5})`}>
      <circle r={r} fill="#20100d" />
      <circle r={r * 0.88} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.3} />
      <circle r={r * 0.62} fill="none" stroke={EMAS} strokeWidth={1.5} opacity={0.18} />
      <circle r={r * 0.3} fill="#33201a" />
      <circle r={r * 0.3} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.5} />
      <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.1} fill="#fff" opacity={0.05} />
    </g>
  </g>
);

export const Bonang: React.FC<{ x: number; y?: number; t: number; pukul?: number; s?: number }> = ({ x, y = TANAH, t, pukul = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-84} width={380} height={14} rx={5} fill="#1a0e0c" />
    <rect x={-190} y={-84} width={14} height={84} fill="#160b0a" />
    <rect x={176} y={-84} width={14} height={84} fill="#160b0a" />
    {Array.from({ length: 8 }, (_, i) => {
      const hit = pukul > 0 ? Math.max(0, Math.sin(t * 9 + i * 1.7)) * pukul : 0;
      return (
        <g key={i} transform={`translate(${-154 + i * 44} ${-94 - hit * 5})`}>
          <ellipse cx={0} cy={0} rx={20} ry={11} fill="#24120e" />
          <ellipse cx={0} cy={-3} rx={8} ry={5} fill="#3a2418" />
          <ellipse cx={0} cy={0} rx={20} ry={11} fill="none" stroke={EMAS} strokeWidth={1.4} opacity={0.35 + hit * 0.4} />
        </g>
      );
    })}
  </g>
);

export const Kendang: React.FC<{ x: number; y: number; s?: number; rot?: number; denyut?: number; t?: number }> = ({ x, y, s = 1, rot = 0, denyut = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 -34 C -60 -48 60 -48 90 -34 L 80 34 C 40 46 -40 46 -80 34 Z" fill="#2a140e" />
    <path d="M -90 -34 C -60 -48 60 -48 90 -34" stroke={EMAS} strokeWidth={2} fill="none" opacity={0.3} />
    <ellipse cx={-90} cy={0} rx={13} ry={36 + denyut * Math.sin(t * 28) * 3} fill="#d8cdb8" opacity={0.85} />
    <ellipse cx={90} cy={0} rx={11} ry={32 + denyut * Math.sin(t * 28 + 1) * 3} fill="#d8cdb8" opacity={0.85} />
    {[-50, -20, 10, 40].map((px) => <line key={px} x1={px} y1={-42} x2={px + 10} y2={40} stroke="#6a4a30" strokeWidth={3} opacity={0.6} />)}
  </g>
);

export const Gelombang: React.FC<{ x: number; y: number; umur: number; r?: number; warna?: string }> = ({ x, y, umur, r = 380, warna = EMAS }) => {
  if (umur < 0 || umur > 2.2) return null;
  const u = umur / 2.2;
  return (
    <g>
      <circle cx={x} cy={y} r={40 + r * u} fill="none" stroke={warna} strokeWidth={5 * (1 - u) + 1} opacity={0.55 * (1 - u)} />
      <circle cx={x} cy={y} r={20 + r * 0.6 * u} fill="none" stroke={warna} strokeWidth={3 * (1 - u) + 1} opacity={0.4 * (1 - u)} />
    </g>
  );
};

// Kelir (layar wayang) sobek: kain besar dengan robekan menjuntai, cahaya samar dari belakang.
export const KelirSobek: React.FC<{ x: number; y: number; w: number; h: number; t: number; terang?: number }> = ({ x, y, w, h, t, terang = 0.25 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 14} y={-14} width={w + 28} height={14} fill="#1a0e0c" />
    <rect x={-w / 2} y={0} width={w} height={h} fill="#6a6a78" opacity={0.18 + terang} />
    <rect x={-w / 2} y={0} width={w} height={h} fill="url(#kainKelir)" opacity={0.5} />
    <defs>
      <linearGradient id="kainKelir" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c9c6d8" stopOpacity={0.55} />
        <stop offset="1" stopColor="#0a0610" stopOpacity={0.9} />
      </linearGradient>
    </defs>
    {[0.18, 0.42, 0.63, 0.82].map((u, i) => {
      const gx = -w / 2 + u * w;
      const pj = h * (0.35 + acak(i, 2) * 0.3);
      const g = Math.sin(t * 0.9 + i * 2) * 6;
      return (
        <g key={i}>
          <path d={`M ${gx - 22} 0 L ${gx + 22} 0 L ${gx + 10 + g} ${pj} L ${gx - 6 + g * 1.4} ${pj * 0.9} Z`} fill="#06030a" />
          <path d={`M ${gx - 22} 0 L ${gx - 6 + g * 1.4} ${pj * 0.9}`} stroke="#c9c6d8" strokeWidth={1.4} opacity={0.35} />
        </g>
      );
    })}
  </g>
);

// Topeng kayu putih polos; nama dengan kapur di wajah atau di punggungnya.
export const Topeng: React.FC<{ x: number; y: number; s?: number; nama?: string; rot?: number; belakang?: boolean; pudar?: number; kapurMerah?: number }> = ({ x, y, s = 1, nama, rot = 0, belakang = false, pudar = 1, kapurMerah = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <line x1={0} y1={-70} x2={0} y2={-30} stroke="#3a2418" strokeWidth={3} />
    <path d="M 0 -34 C 34 -34 46 4 40 40 C 34 76 14 92 0 94 C -14 92 -34 76 -40 40 C -46 4 -34 -34 0 -34 Z" fill={belakang ? "#a89c8c" : PUCAT} />
    <path d="M 0 -34 C 34 -34 46 4 40 40 C 34 76 14 92 0 94" fill="none" stroke="#000" strokeWidth={2} opacity={0.2} />
    {nama ? (
      <text x={0} y={34} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={nama.length > 5 ? 17 : 21} letterSpacing={2} fill={kapurMerah ? MERAH : "#fff"} opacity={0.9 * pudar} transform={belakang ? "rotate(-6)" : undefined}>
        {nama}
      </text>
    ) : null}
  </g>
);

export const Lampu: React.FC<{ x: number; y: number; nyala: number; t: number; s?: number }> = ({ x, y, nyala, t, s = 1 }) => {
  const kedip = nyala * (0.85 + Math.sin(t * 11 + x) * 0.08 + Math.sin(t * 5.3) * 0.07);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-34} r={150 * kedip} fill="#ff9a3a" opacity={0.1 * kedip} />
      <circle cx={0} cy={-34} r={70 * kedip} fill="#ffb347" opacity={0.16 * kedip} />
      <path d="M -16 0 L 16 0 L 20 -40 L -20 -40 Z" fill="#241410" />
      <ellipse cx={0} cy={-52} rx={17} ry={22} fill="#e8c48a" opacity={0.15 + nyala * 0.25} />
      {nyala > 0.02 ? <path d={`M 0 -42 Q ${3 + Math.sin(t * 9)} -56 0 -70 Q -4 -56 0 -42 Z`} fill="#ffcf7a" opacity={kedip} /> : null}
      <rect x={-12} y={-84} width={24} height={6} fill="#140a08" />
    </g>
  );
};

// Bingkai foto pentas sepia berisi barisan siluet; satu wajah buram bila buram >= 0.
export const Foto: React.FC<{ x: number; y: number; w: number; h: number; n?: number; buram?: number; t?: number }> = ({ x, y, w, h, n = 10, buram = -1, t = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 12} y={-12} width={w + 24} height={h + 24} fill="#1a0e0c" />
    <rect x={-w / 2 - 12} y={-12} width={w + 24} height={h + 24} fill="none" stroke={EMAS} strokeWidth={2} opacity={0.35} />
    <rect x={-w / 2} y={0} width={w} height={h} fill="#8a7458" />
    <rect x={-w / 2} y={0} width={w} height={h} fill="url(#sepiaFoto)" />
    <defs>
      <linearGradient id="sepiaFoto" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d8c59a" stopOpacity={0.5} />
        <stop offset="1" stopColor="#3a2a1c" stopOpacity={0.7} />
      </linearGradient>
      <filter id="burFoto"><feGaussianBlur stdDeviation={h * 0.05} /></filter>
    </defs>
    {Array.from({ length: n }, (_, i) => {
      const px = -w / 2 + (w * (i + 0.5)) / n;
      const baris = i % 2;
      const hh = h * 0.5;
      const py = h * 0.5 + baris * h * 0.1;
      const hd = hh * 0.17;
      const bur = i === buram;
      return (
        <g key={i} opacity={0.92}>
          <path d={`M ${px - hh * 0.13} ${h} L ${px - hh * 0.1} ${py + hd * 1.6} L ${px + hh * 0.1} ${py + hd * 1.6} L ${px + hh * 0.13} ${h} Z`} fill="#1a0f0a" />
          {bur ? <ellipse cx={px} cy={py} rx={hd * 1.15} ry={hd * 1.3} fill="#6a5a4a" filter="url(#burFoto)" opacity={0.7 + Math.sin(t * 1.3) * 0.1} /> : <circle cx={px} cy={py} r={hd} fill="#1a0f0a" />}
        </g>
      );
    })}
  </g>
);

export const Dipan: React.FC<{ x: number; y?: number }> = ({ x, y = TANAH }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-210} y={-96} width={420} height={22} fill="#1a0e0c" />
    <rect x={-210} y={-74} width={14} height={74} fill="#140a08" />
    <rect x={196} y={-74} width={14} height={74} fill="#140a08" />
    <rect x={-196} y={-112} width={340} height={18} rx={9} fill="#1c1420" />
    <rect x={-210} y={-190} width={12} height={118} fill="#140a08" />
  </g>
);

export const Kelambu: React.FC<{ x: number; t: number; arah?: 1 | -1 }> = ({ x, t, arah = 1 }) => (
  <g transform={`translate(${x} 0) scale(${arah} 1)`} opacity={0.5}>
    <path d={`M 0 -100 L 160 -100 C ${150 + Math.sin(t * 0.6) * 8} 300 ${190 + Math.sin(t * 0.5) * 10} 700 ${170} ${TANAH + 40} L 0 ${TANAH + 40} Z`} fill="#0a0a1a" />
    {[30, 70, 110].map((px) => <path key={px} d={`M ${px} -100 C ${px - 6} 300 ${px + 8} 600 ${px} ${TANAH + 40}`} stroke="#202048" strokeWidth={2} fill="none" opacity={0.5} />)}
  </g>
);

export const Jendela: React.FC<{ x: number; y: number; w: number; h: number; terang?: number; tutup?: number; warna?: string }> = ({ x, y, w, h, terang = 0.4, tutup = 0, warna = "#9fb0e8" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 14} y={-14} width={w + 28} height={h + 28} fill="#0a0508" />
    <rect x={-w / 2} y={0} width={w} height={h} fill={warna} opacity={terang} />
    <rect x={-w / 2} y={0} width={w} height={h} fill="#000" opacity={0.2} />
    <line x1={0} y1={0} x2={0} y2={h} stroke="#0a0508" strokeWidth={8} />
    <line x1={-w / 2} y1={h / 2} x2={w / 2} y2={h / 2} stroke="#0a0508" strokeWidth={8} />
    {tutup > 0 ? (
      <g>
        <rect x={-w / 2} y={0} width={(w / 2) * tutup} height={h} fill="#140c10" />
        <rect x={w / 2 - (w / 2) * tutup} y={0} width={(w / 2) * tutup} height={h} fill="#140c10" />
      </g>
    ) : null}
  </g>
);

// ---------- selendang merah dan sobekan kain (untuk adegan jumpscare) ----------
export const KainMerah: React.FC<{ a: [number, number]; b: [number, number]; lebar?: number; gel?: number; t: number; seed?: number; o?: number }> = ({ a, b, lebar = 28, gel = 40, t, seed = 0, o = 1 }) => {
  const N = 28;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const pj = Math.hypot(dx, dy) || 1;
  const nx = -dy / pj;
  const ny = dx / pj;
  const kiri: string[] = [];
  const kanan: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const off = gel * Math.min(1, u * 2) * Math.sin(u * Math.PI * 3.2 - t * 2.6 + seed);
    const cx = a[0] + dx * u + nx * off;
    const cy = a[1] + dy * u + ny * off;
    const w = (lebar / 2) * (1 - u * 0.7);
    kiri.push(`${cx + nx * w},${cy + ny * w}`);
    kanan.unshift(`${cx - nx * w},${cy - ny * w}`);
  }
  return (
    <g opacity={o}>
      <path d={`M ${kiri.join(" L ")} L ${kanan.join(" L ")} Z`} fill={MERAH} />
      <path d={`M ${kiri.join(" L ")}`} fill="none" stroke="#e0505a" strokeWidth={1.4} opacity={0.5} />
    </g>
  );
};

export { MARUN };
