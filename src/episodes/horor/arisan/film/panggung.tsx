import React from "react";
import { AbsoluteFill } from "remotion";
import { Orang, WULAN_TUNDUK } from "../tokoh";
import type { Pose, Spek } from "../tokoh";
import { DepanRuang, DINGKLIK, Kursi, KURSI, KURSI13, LAMPU, LINGKAR, MejaGelas, RuangTamu, skalaDi } from "../latar";
import { BAGAS, DARSIH, ENDANG, RATMI, SEKAR, WULAN_SIL } from "../pemeran";

// Panggung bersama film Arisan Malam Jumat (Visual). Gaya terkunci 16 Des: siluet hampir hitam yang ramping,
// Wulan = rig samping yang sama, putih pucat berpendar.
export { BAGAS, DARSIH, ENDANG, RATMI, SEKAR, WULAN_SIL };
export const ramping = (sp: Spek): Spek => ({ ...sp, badan: sp.badan * 0.7, kepala: sp.kepala * 0.88, tinggi: sp.tinggi * 1.05, perut: undefined });
const IBU = (atasan: string): Spek => ({ nama: "ibu", tinggi: 0.92, badan: 1.02, bungkuk: 2, kepala: 1.1, perempuan: true, kulit: "#a8744f", rambut: "#161010", atasan, bawahan: "#3a241a", motif: "#c8a070", bawah: "jarik", lengan: "panjang", wajah: { tebalAlis: 1.8 } });
const WARNA_IBU = ["#6a2a3a", "#2a4a5a", "#5a4a1a", "#3a2a5a", "#5a2a1a", "#24503a", "#6a3a1a", "#4a1a2a"];

export type Tok = { id: string; spek: Spek; x: number; y: number; arah: 1 | -1; pose?: Pose; hantu?: boolean };
export const DUDUK: Pose = { duduk: 1, tangan: [44, -40], tangan2: [36, -36] };

// 12 ibu di kursi 0-11 (Ratmi 11, Darsih 5, Endang 8)
export const IBU12 = (): Tok[] =>
  KURSI.slice(0, 12).map((k, i) => ({
    id: i === 11 ? "ratmi" : i === 5 ? "darsih" : i === 8 ? "endang" : `ibu${i}`,
    spek: i === 11 ? RATMI : i === 5 ? DARSIH : i === 8 ? ENDANG : IBU(WARNA_IBU[i % 8]),
    x: k.x + k.arah * 6, y: k.y, arah: k.arah, pose: DUDUK,
  }));
export const SEKAR_DINGKLIK: Tok = { id: "sekar", spek: SEKAR, x: DINGKLIK.x, y: DINGKLIK.y, arah: -1, pose: { duduk: 0.75, tangan: [40, -20], tangan2: [30, -18] } };
export const WULAN_K13: Tok = { id: "wulan", spek: WULAN_SIL, x: KURSI13.x + KURSI13.arah * 6, y: KURSI13.y, arah: KURSI13.arah, hantu: true, pose: { duduk: 1, kepala: WULAN_TUNDUK, tangan: [40, -10], tangan2: [32, -6] } };

// letak pangkuan orang duduk (untuk benda di pangkuan)
export const pangkuan = (d: Tok): [number, number] => {
  const s = skalaDi(d.y);
  return [d.x + d.arah * 34 * s, d.y - 92 * s];
};

const Sosok: React.FC<{ d: Tok; t: number }> = ({ d, t }) => {
  const s = skalaDi(d.y);
  if (d.hantu) {
    return (
      <g>
        <defs>
          <radialGradient id={`pendar-${d.id}`}>
            <stop offset="0" stopColor="#bfe8d4" stopOpacity={0.4} />
            <stop offset="1" stopColor="#bfe8d4" stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={d.x} cy={d.y - 170 * s} rx={130 * s} ry={230 * s} fill={`url(#pendar-${d.id})`} />
        <ellipse cx={d.x + d.arah * 10 * s} cy={d.y - 250 * s} rx={60 * s} ry={70 * s} fill={`url(#pendar-${d.id})`} />
        <Orang spek={ramping(d.spek)} pose={d.pose} mimik={{ mata: 1.5, alis: 0.4, buka: 0.6, senyum: -1 }} x={d.x} y={d.y} s={s} arah={d.arah} t={t}
          isiTokoh="#e4efe9" redup={0.95} rim="#ffffff" rimDari={(d.x < LAMPU.x ? 1 : -1) as 1 | -1} rimTebal={1.4} volume={0} />
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={d.x + 8} cy={d.y + 4} rx={70 * s} ry={10 * s} fill="#000" opacity={0.55} />
      <Orang spek={ramping(d.spek)} pose={d.pose} x={d.x} y={d.y} s={s} arah={d.arah} t={t}
        isiTokoh="#0a0405" redup={0.93} rim="#ff9a48" rimDari={(d.x < LAMPU.x ? 1 : -1) as 1 | -1} rimTebal={1.8} volume={0} />
    </g>
  );
};

// Ruang tamu dengan isi: kursi, meja-gelas, tokoh, benda; lampu 0..1 (0 = padam: hanya hantu yang tampak)
export const Ruang: React.FC<{ t: number; tokoh: Tok[]; kocok?: number; lampu?: number; benda?: React.ReactNode; dingklik?: boolean }> = ({ t, tokoh, kocok = 0, lampu = 1, benda, dingklik = true }) => {
  const manusia = tokoh.filter((d) => !d.hantu);
  const hantu = tokoh.filter((d) => d.hantu);
  const isi: { y: number; el: React.ReactNode }[] = [
    ...KURSI.map((k) => ({ y: k.y - 0.5, el: <Kursi key={`k${k.i}`} x={k.x} y={k.y} arah={k.arah} /> })),
    { y: LINGKAR.y - 6, el: <MejaGelas key="meja" t={t} kocok={kocok} /> },
    ...(dingklik ? [{ y: DINGKLIK.y - 0.5, el: <rect key="dingklik" x={DINGKLIK.x - 30} y={DINGKLIK.y - 70 * skalaDi(DINGKLIK.y)} width={60} height={70 * skalaDi(DINGKLIK.y)} fill="#1a0a06" /> }] : []),
    ...manusia.map((d) => ({ y: d.y, el: <Sosok key={d.id} d={d} t={t} /> })),
  ].sort((a, b) => a.y - b.y);
  return (
    <g>
      <RuangTamu t={t} siluet lampu={lampu} />
      {isi.map((o) => o.el)}
      {benda}
      {/* padam: semua menghitam kecuali hantu */}
      {lampu < 1 ? <rect x={-200} y={-200} width={3000} height={1500} fill="#020102" opacity={0.9 * (1 - lampu)} /> : null}
      {hantu.map((d) => <Sosok key={d.id} d={d} t={t} />)}
      <DepanRuang berat={0.95} />
    </g>
  );
};

// kamera: pusat dunia (cx, cy), zoom z; dijepit supaya bingkai tidak keluar panorama 2546 x 1080
export const Kamera: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) => {
  const x = Math.min(Math.max(cx, 960 / z), 2546 - 960 / z);
  const y = Math.min(Math.max(cy, 540 / z), 1080 - 540 / z);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(960 540) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

// gulungan kertas cokelat bertali (merah/putih)
export const Gulungan: React.FC<{ x: number; y: number; s: number; merah?: boolean; putar?: number }> = ({ x, y, s, merah = true, putar = -15 }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar}) scale(${s})`}>
    <rect x={-12} y={-4.5} width={24} height={9} rx={4} fill="#a8784a" />
    <rect x={-12} y={-4.5} width={24} height={3} rx={1.5} fill="#c8986a" opacity={0.6} />
    <rect x={-2} y={-5} width={3} height={10} fill={merah ? "#d63a2e" : "#e8e4da"} />
  </g>
);
