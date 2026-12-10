import React from "react";
import { Img, staticFile } from "remotion";
import { cemaraGunung } from "./cemara";
import { WARNA } from "./tokoh";

// Dunia 1920x1080. Latar L4 (gaya A "wayang") = gambar Flow; kabut, benda, lentera, tokoh = kode.
export const HORIZON = 770; // garis cakrawala L4 di koordinat dunia
export const LATAR_L4 = "wengi/kebun-cemara/latar/L4_malam_uji.jpg";
export const POHON_L4 = "wengi/kebun-cemara/latar/L4_pohon_depan.png";

// skala tokoh pada panorama setinggi mata: tinggi ≈ (kaki - horizon) x 1,03 (rig berdiri ±330 pada s=1)
export const skalaDi = (kaki: number, tinggiSpek = 1) => ((kaki - HORIZON) * 1.03) / (330 * tinggiSpek);

export type Kam = { cx: number; cy: number; z: number };
// lebar = lebar dunia latar (1920 untuk 16:9, 2546 untuk panorama 21:9 setinggi 1080)
export const jepitKam = (k: Kam, lebar = 1920): Kam => {
  const z = Math.max(1, k.z);
  const w = 960 / z;
  const h = 540 / z;
  return { z, cx: Math.max(w, Math.min(lebar - w, k.cx)), cy: Math.max(h, Math.min(1080 - h, k.cy)) };
};
export const antara = (a: Kam, b: Kam, u: number, lebar = 1920): Kam => {
  const k = Math.max(0, Math.min(1, u));
  const e = k * k * (3 - 2 * k);
  return jepitKam({ cx: a.cx + (b.cx - a.cx) * e, cy: a.cy + (b.cy - a.cy) * e, z: a.z + (b.z - a.z) * e }, lebar);
};
// lapis dengan faktor paralaks f (1 = ikut tanah/tokoh, >1 = lebih dekat ke kamera)
export const transformKam = (k: Kam, f = 1) => {
  const cx = 960 + (k.cx - 960) * f;
  const cy = 540 + (k.cy - 540) * f;
  const z = 1 + (k.z - 1) * f;
  return { x: 960 - cx * z, y: 540 - cy * z, z };
};
export const svgKam = (k: Kam, f = 1) => {
  const m = transformKam(k, f);
  return `translate(${m.x} ${m.y}) scale(${m.z})`;
};

// gambar latar/lapis sebagai <Img> (Remotion menunggu gambar termuat) yang ikut kamera
export const GambarDunia: React.FC<{ berkas: string; kam: Kam; f?: number; dx?: number; filter?: string; lebar?: number }> = ({ berkas, kam, f = 1, dx = 0, filter, lebar = 1920 }) => {
  const m = transformKam(kam, f);
  return (
    <Img
      src={staticFile(berkas)}
      style={{ position: "absolute", left: 0, top: 0, width: lebar, height: 1080, maxWidth: "none", transformOrigin: "0 0", transform: `translate(${m.x + dx * m.z}px, ${m.y}px) scale(${m.z})`, filter }}
    />
  );
};

// kabut tanah terang dari kode: membuat badan siluet terbaca di atas tanah hitam (hasil uji 9 Des)
export const KabutTanah: React.FC<{ t: number; kuat?: number; id: string; warna?: [string, string, string]; y?: number; lebar?: number }> = ({ t, kuat = 1, id, warna = ["#d9d8cf", "#c9c8bf", "#9c9b93"], y = HORIZON, lebar = 1920 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={warna[0]} stopOpacity={0} />
        <stop offset="0.12" stopColor={warna[0]} stopOpacity={0.12 * kuat} />
        <stop offset="0.3" stopColor={warna[0]} stopOpacity={0.55 * kuat} />
        <stop offset="0.55" stopColor={warna[1]} stopOpacity={0.48 * kuat} />
        <stop offset="1" stopColor={warna[2]} stopOpacity={0} />
      </linearGradient>
      <radialGradient id={`${id}r`}>
        <stop offset="0" stopColor={warna[0]} stopOpacity={0.34 * kuat} />
        <stop offset="1" stopColor={warna[0]} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-400} y={y - 40} width={lebar + 800} height={290} fill={`url(#${id}g)`} />
    {Array.from({ length: 9 }, (_, i) => {
      const x = ((i * 310 + t * (14 + (i % 3) * 6)) % (lebar + 700)) - 340;
      return <ellipse key={i} cx={x} cy={y + 50 + (i % 4) * 34} rx={360} ry={58 + (i % 3) * 14} fill={`url(#${id}r)`} />;
    })}
  </g>
);

// kabut tipis di depan kaki (lapis depan, ikut paralaks lebih cepat)
export const KabutDepan: React.FC<{ t: number; id: string; o?: number; warna?: string }> = ({ t, id, o = 1, warna = "#cfcec6" }) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`${id}d`}>
        <stop offset="0" stopColor={warna} stopOpacity={0.3} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </radialGradient>
    </defs>
    {Array.from({ length: 6 }, (_, i) => {
      const x = ((i * 420 - t * (22 + i * 4)) % 2700) + 2400;
      return <ellipse key={i} cx={(x % 2700) - 400} cy={1000 + (i % 3) * 30} rx={420} ry={70} fill={`url(#${id}d)`} />;
    })}
  </g>
);

// cahaya lentera di udara/kabut (kuning hangat)
export const Sinar: React.FC<{ x: number; y: number; r: number; o: number; id: string; warna?: string }> = ({ x, y, r, o, id, warna = WARNA.lentera }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={warna} stopOpacity={0.75 * o} />
        <stop offset="0.25" stopColor={warna} stopOpacity={0.32 * o} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

// lubang di tanah + timbunan tanah; tutup 0..1 = lubang ditimbun jadi gundukan rendah. Tepi tidak rata + bongkah tanah.
const BONGKAH: [number, number, number][] = [[118, -6, 9], [140, -14, 7], [165, -10, 11], [190, -4, 8], [205, -12, 6], [-104, -2, 6], [-120, 1, 5], [96, -3, 5]];
export const Lubang: React.FC<{ x: number; y: number; s: number; tutup: number }> = ({ x, y, s, tutup }) => {
  const tepi = Array.from({ length: 18 }, (_, i) => {
    const q = (i / 18) * Math.PI * 2;
    const r = 1 + Math.sin(i * 2.7) * 0.08 + Math.cos(i * 1.3) * 0.06;
    return `${(Math.cos(q) * 92 * r).toFixed(1)} ${(Math.sin(q) * (15 * (1 - tutup) + 2) * r).toFixed(1)}`;
  }).join(" L ");
  const g = 1 - tutup;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M ${tepi} Z`} fill="#000" />
      {/* timbunan galian di kanan: bergelombang, pindah ke atas lubang saat ditimbun */}
      <path d={`M ${96 - 80 * tutup} 3 C ${110 - 80 * tutup} ${-18 * g - 6} ${135 - 100 * tutup} ${-34 * g - 4} ${160 - 120 * tutup} ${-26 * g - 6} C ${180 - 130 * tutup} ${-36 * g - 2} ${215 - 150 * tutup} ${-20 * g} ${238 - 140 * tutup} 4 Z`} fill={WARNA.siluet} />
      {tutup > 0 ? <path d={`M -100 4 C -70 ${-10 * tutup} -30 ${-18 * tutup} 0 ${-16 * tutup} C 30 ${-19 * tutup} 70 ${-12 * tutup} 102 4 Z`} fill={WARNA.siluet} /> : null}
      {BONGKAH.map(([bx, by, r], i) => (
        <ellipse key={i} cx={bx - (bx > 0 ? 70 * tutup : 0)} cy={by * (bx > 0 ? g : 1)} rx={r} ry={r * 0.7} fill={WARNA.siluet} opacity={bx > 0 ? 1 : g} />
      ))}
    </g>
  );
};

// buntalan tikar panjang yang diseret (titik asal = ujung yang dipegang)
export const Buntalan: React.FC<{ x: number; y: number; s: number; arah: 1 | -1; miring: number }> = ({ x, y, s, arah, miring }) => (
  <g transform={`translate(${x} ${y}) scale(${arah * s} ${s}) rotate(${miring})`}>
    <path d="M 0 -14 C 40 -22 140 -20 180 -16 C 192 -15 196 -4 194 6 C 192 16 186 20 178 20 C 130 22 40 22 2 16 C -6 14 -8 -12 0 -14 Z" fill={WARNA.siluet} />
    <path d="M 60 -20 L 64 20 M 128 -20 L 130 21" stroke="#1b1c22" strokeWidth={3} />
  </g>
);

// bibit cemara gunung muda: batang ramping + helai daun menjuntai (selaras dengan latar bertekstur)
export const Bibit: React.FC<{ x: number; y: number; h: number; isi?: string; benih?: number }> = ({ x, y, h, isi = WARNA.siluet, benih }) => {
  if (h < 4) return null;
  const b = cemaraGunung(benih ?? Math.round(x * 7 + y), x, y, h);
  return (
    <g>
      <path d={b.isi} fill={isi} />
      <path d={b.helai} stroke={isi} strokeWidth={Math.max(0.8, h * 0.02)} fill="none" strokeLinecap="round" />
      {/* tanah gembur di kaki bibit */}
      <path d={`M ${x - h * 0.28} ${y + 2} C ${x - h * 0.18} ${y - h * 0.07} ${x + h * 0.16} ${y - h * 0.08} ${x + h * 0.3} ${y + 2} Z`} fill={isi} />
    </g>
  );
};

// barisan cemara muda (reveal 5.4): [x, kaki, tinggi], dari depan ke belakang
export const BARISAN: [number, number, number][] = [
  [1330, 962, 74],
  [1450, 948, 66],
  [1560, 936, 60],
  [1660, 926, 54],
  [1290, 922, 52],
  [1400, 914, 48],
  [1505, 906, 44],
  [1600, 900, 40],
];

// kamar Bayu SEMENTARA (L5 belum dibuat di Flow): jendela kiri terang berkabut, kasur kanan
export const KamarSementara: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#15171c" />
    <rect x={0} y={860} width={1920} height={220} fill="#0b0c10" />
    {/* jendela kiri: cahaya bulan berkabut */}
    <rect x={250} y={250} width={380} height={440} fill="#c9c8bf" />
    <rect x={250} y={250} width={380} height={440} fill="#e8e6dc" opacity={0.25 + 0.05 * Math.sin(t * 0.7)} />
    <path d="M 250 250 h 380 v 440 h -380 Z M 440 250 v 440 M 250 470 h 380" stroke={WARNA.siluet} strokeWidth={16} fill="none" />
    {/* cemara jauh di balik jendela */}
    {[300, 360, 520, 590].map((x, i) => (
      <path key={x} d={`M ${x} ${690 - 150 - i * 18} l 22 ${150 + i * 18} h -44 Z`} fill="#3c3d40" opacity={0.6} />
    ))}
    {/* kasur kanan */}
    <path d="M 1120 800 h 640 v 70 h -640 Z" fill={WARNA.siluet} />
    <path d="M 1130 770 C 1300 750 1600 752 1750 770 L 1760 810 L 1120 810 Z" fill={WARNA.siluet} />
    <rect x={1740} y={660} width={30} height={220} fill={WARNA.siluet} />
    <rect x={1112} y={790} width={22} height={90} fill={WARNA.siluet} />
    {/* meja kecil kiri kasur */}
    <rect x={960} y={760} width={120} height={20} fill={WARNA.siluet} />
    <rect x={975} y={780} width={90} height={100} fill={WARNA.siluet} />
  </g>
);

// subtitle dibedakan warna saja, tanpa nama: narator krem, tokoh amber, suara gaib biru pucat
export const Teks: React.FC<{ teks: string; siapa: string; o: number }> = ({ teks, siapa, o }) => {
  const narator = siapa === "NARATOR";
  const gaib = siapa === "PENAGIH";
  const warna = narator ? "#f2ece0" : gaib ? "#a9dcf5" : "#ffc266";
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.78) 100%)" }} />
      <div style={{ position: "absolute", left: 220, right: 220, bottom: 60, textAlign: "center", opacity: o, fontFamily: "Poppins, sans-serif" }}>
        <div style={{ fontWeight: 600, fontSize: 46, lineHeight: 1.35, color: warna, textShadow: "0 3px 12px rgba(0,0,0,0.95)" }}>{teks}</div>
      </div>
    </>
  );
};
