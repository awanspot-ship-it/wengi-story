import React from "react";
import { Img, staticFile } from "remotion";
import { HIJAU } from "../tokoh";
import ASET from "./aset.json";
import { antara, Efek, Lapis, Waktu } from "./dasar";

const berkas = (n: string) => staticFile(`wengi/penglaris/benda/${n}.png`);
const ukuran = ASET as unknown as Record<string, { ukuran?: number[] }>;

/** benda kecil (lembar Flow): x = tengah, y = alas, l = lebar di dunia */
export const Benda: React.FC<{ n: string; x: number; y: number; l: number; putar?: number; a?: number; gelap?: number }> = ({ n, x, y, l, putar = 0, a = 1, gelap = 0.75 }) => {
  const [w, h] = ukuran[n]?.ukuran ?? [1, 1];
  const t = (l * h) / w;
  return <image href={berkas(n)} x={x - l / 2} y={y - t} width={l} height={t} opacity={a} preserveAspectRatio="none" transform={`rotate(${putar} ${x} ${y - t / 2})`} style={{ filter: `brightness(${gelap * 0.8})` }} />;
};
export const benda = (n: string, x: number, y: number, l: number, o: { putar?: number; gelap?: number; dasar?: number } = {}): Lapis => ({
  dasar: o.dasar ?? y,
  gambar: () => <Benda n={n} x={x} y={y} l={l} putar={o.putar} gelap={o.gelap} />,
});

/** kelereng hijau: satu benda untuk seluruh film */
export const Kelereng: React.FC<{ x: number; y: number; r: number; putar?: number; redup?: number }> = ({ x, y, r, putar = 0, redup = 0 }) => (
  <g>
    <radialGradient id="klr"><stop offset="0%" stopColor={HIJAU} stopOpacity={0.55} /><stop offset="100%" stopColor={HIJAU} stopOpacity={0} /></radialGradient>
    <ellipse cx={x} cy={y} rx={r * 3.6} ry={r * 2.4} fill="url(#klr)" opacity={1 - redup} />
    <ellipse cx={x} cy={y + r * 0.95} rx={r * 1.1} ry={r * 0.3} fill="#000" opacity={0.45} />
    <image href={berkas("kelereng")} x={x - r} y={y - r} width={r * 2} height={r * 2} transform={`rotate(${putar} ${x} ${y})`} />
  </g>
);
/** kelereng bergulir dari (x0) ke (x1) antara bagian a..b shot */
export const gulir = (x0: number, x1: number, y0: number, r: number, a = 0.1, b = 0.7, y1 = y0): Efek => ({ p }) => {
  const f = Math.max(0, Math.min(1, (p - a) / (b - a)));
  const e = 1 - (1 - f) * (1 - f);
  const x = antara(x0, x1, e);
  return <Kelereng x={x} y={antara(y0, y1, e) - r} r={r} putar={((x - x0) / r) * 57} />;
};

/** jejak telapak kaki kecil basah, muncul satu per satu */
export const jejak = (titik: [number, number, number][], a = 0, b = 0.8, pudar = false): Efek => ({ p }) => (
  <g fill="#bfe0ff">
    {titik.map(([x, y, s], i) => {
      const saat = a + ((b - a) * i) / Math.max(1, titik.length - 1);
      const o = p < saat ? 0 : Math.min(1, (p - saat) * 14) * (pudar ? Math.max(0, 1 - (p - saat) * 1.6) : 1);
      const sisi = i % 2 ? 1 : -1;
      return (
        <g key={i} transform={`translate(${x} ${y + sisi * 7 * s}) scale(${s})`} opacity={o * 0.5}>
          <ellipse cx={0} cy={0} rx={13} ry={6} />
          {[-5, -1.5, 2, 5].map((q, j) => <circle key={j} cx={16 + (j % 2)} cy={q} r={2.2} />)}
        </g>
      );
    })}
  </g>
);

export const Cahaya: React.FC<{ x: number; y: number; r: number; a?: number; t: number; warna?: string }> = ({ x, y, r, a = 1, t, warna = "#ffbf5a" }) => {
  const id = `chy-${warna.slice(1)}`;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <radialGradient id={id}><stop offset="0%" stopColor={warna} stopOpacity={0.6} /><stop offset="55%" stopColor={warna} stopOpacity={0.18} /><stop offset="100%" stopColor={warna} stopOpacity={0} /></radialGradient>
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.82} fill={`url(#${id})`} opacity={Math.max(0, a * (0.86 + 0.09 * Math.sin(t * 11) + 0.05 * Math.sin(t * 23)))} />
    </g>
  );
};
export const cahaya = (x: number, y: number, r: number, a = 1, warna?: string): Efek => ({ t }) => <Cahaya x={x} y={y} r={r * 0.55} a={a * 0.6} t={t} warna={warna} />;
export const gabung = (...efek: Efek[]): Efek => (k) => <>{efek.map((e, i) => <React.Fragment key={i}>{e(k)}</React.Fragment>)}</>;

export const Kabut: React.FC<{ t: number; y: number; warna?: string; a?: number; v?: number }> = ({ t, y, warna = "#9fb4cc", a = 0.3, v = 22 }) => {
  const id = `kbt-${warna.slice(1)}`;
  return (
    <g opacity={a}>
      <radialGradient id={id}><stop offset="0%" stopColor={warna} stopOpacity={0.75} /><stop offset="100%" stopColor={warna} stopOpacity={0} /></radialGradient>
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse key={i} cx={((i * 310 + t * v * (1 + (i % 3) * 0.3)) % 3100) - 270} cy={y + Math.sin(i * 2.3 + t * 0.4) * 30} rx={300} ry={46} fill={`url(#${id})`} />
      ))}
    </g>
  );
};
export const kabut = (y: number, a = 0.35, warna?: string): Efek => ({ t }) => <Kabut t={t} y={y} a={a} warna={warna} />;

/** petromaks gantung berayun tanpa angin */
export const petromaks = (waktu: Waktu, x = 882, atas = 318): Efek => ({ t }) => {
  const q = Math.sin(t * 1.9) * 7;
  const L = 44, T = (L * 906) / 250;
  return (
    <g transform={`rotate(${q} ${x} ${atas})`}>
      <Cahaya x={x} y={atas + T * 0.66} r={120} t={t} a={waktu === "pagi" ? 0.15 : 0.45} />
      <image href={berkas(`petromaks_${waktu}`)} x={x - L / 2} y={atas} width={L} height={T} />
      <ellipse cx={x} cy={atas + T * 0.66} rx={7} ry={13} fill="#fff1c2" opacity={0.85} />
    </g>
  );
};

/** lapisan depan gelap, bergeser berlawanan (parallax). geser = px dunia selama shot */
export const depanGelap = (n: "depan_tiang" | "depan_karung", waktu: Waktu, x: number, tinggi: number, geser: number, alas = 1110): Efek => ({ p }) => {
  const [w, h] = ukuran[n]?.ukuran ?? [1, 1];
  const l = (tinggi * w) / h;
  return <image href={berkas(`${n}_${waktu}`)} x={x - l / 2 - geser * p} y={alas - tinggi} width={l} height={tinggi} style={{ filter: "brightness(0.35) blur(2.5px)" }} />;
};

export const obor = (x: number, y: number, a = 0.8): Efek => cahaya(x, y, 340, a * 1.3, "#ff9a3c");

export const hujan = (a = 0.5): Efek => ({ t }) => (
  <g stroke="#b9cfee" strokeWidth={2} strokeLinecap="round" opacity={a}>
    {Array.from({ length: 190 }, (_, i) => {
      const x = (i * 137.5) % 1990;
      const y = ((i * 263 + t * 1500) % 1180) - 60;
      return <line key={i} x1={x - y * 0.12} y1={y} x2={x - y * 0.12 - 5} y2={y + 34} opacity={0.25 + (i % 5) * 0.12} />;
    })}
  </g>
);

export const asap = (x: number, y: number, a = 0.35): Efek => ({ t }) => (
  <g fill="none" stroke="#c8d2e6" strokeLinecap="round">
    {[0, 1, 2].map((i) => {
      const g = Math.sin(t * 0.9 + i * 2) * 22;
      return <path key={i} d={`M ${x + i * 7 - 7} ${y} C ${x + g} ${y - 70} ${x - g} ${y - 140} ${x + g * 1.6} ${y - 230}`} strokeWidth={7 - i * 1.6} opacity={a * (0.8 - i * 0.2)} />;
    })}
  </g>
);

export const api = (x: number, y: number, s = 1): Efek => ({ t }) => {
  const k = 1 + Math.sin(t * 12) * 0.14 + Math.sin(t * 7.1) * 0.09;
  return (
    <g>
      <Cahaya x={x} y={y - 20 * s} r={200 * s} t={t} a={0.6} warna="#ff8a34" />
      {[[-18, 0.8], [0, 1.2], [17, 0.9]].map(([dx, h], i) => (
        <path key={i} transform={`translate(${x + dx * s} ${y}) scale(${s} ${s * h * (i % 2 ? k : 2 - k)})`} d="M -13 0 C -18 -20 -2 -28 0 -54 C 10 -32 20 -18 12 0 Z" fill={i === 1 ? "#ffb347" : "#ff7a22"} />
      ))}
    </g>
  );
};

/** sisipan tulisan dekat (layar penuh, maju pelan) */
export const sisipan = (n: "sisipan_buku" | "sisipan_ttd", z0: number, z1: number, fx: number, fy: number, saring = "brightness(0.82)"): Efek => ({ p }) => {
  const z = antara(z0, z1, p);
  return (
    <foreignObject x={0} y={0} width={1920} height={1080}>
      <div style={{ width: 1920, height: 1080, overflow: "hidden", background: "#0b0a10" }}>
        <Img src={staticFile(`wengi/penglaris/benda/${n}.jpg`)} style={{ width: 1920, height: 1080, objectFit: "cover", transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: `scale(${z})`, filter: saring }} />
      </div>
    </foreignObject>
  );
};
