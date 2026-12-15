import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Orang } from "./tokoh";
import type { Pose, Spek } from "./tokoh";
import { M } from "./wajah";
import { WulanLembarCompositions } from "./wulan";
import { DepanRuang, DH, DINGKLIK, DW, GarisBantu, Kursi, KURSI, KURSI13, LAMPU, LINGKAR, MejaGelas, RuangTamu, skalaDi } from "./latar";

// Uji Visual Arisan Malam Jumat (Mode 2): latar ruang tamu panorama + rig, sebelum ada shot.md dan rekaman.
// Tokoh berwarna digelapkan (redup), rim dari bohlam. Wulan = satu-satunya titik terang.

export const SEKAR: Spek = { nama: "sekar", tinggi: 0.95, badan: 0.86, bungkuk: 0, kepala: 1.14, perempuan: true, kulit: "#b07a56", rambut: "#1a100e", atasan: "#5c6470", bawahan: "#2e3c5e", motif: "#8a98b8", bawah: "rok", lengan: "panjang", wajah: { lentik: true, tebalAlis: 2 } };
export const BAGAS: Spek = { nama: "bagas", tinggi: 1.04, badan: 1.02, bungkuk: 3, kepala: 1.1, kulit: "#9c6848", rambut: "#140d0b", atasan: "#6f7a6a", bawahan: "#3a2e28", bawah: "sarung", lengan: "pendek", wajah: { tebalAlis: 2.8 } };
export const RATMI: Spek = { nama: "ratmi", tinggi: 0.93, badan: 1.12, bungkuk: 2, kepala: 1.12, perut: 0.6, perempuan: true, kulit: "#b5805c", rambut: "#141010", atasan: "#7a1e24", bawahan: "#4a2a1a", motif: "#d4a24a", bawah: "jarik", lengan: "panjang", wajah: { tua: true, lentik: true, tebalAlis: 1.8, bibir: "#8a3a34" } };
export const DARSIH: Spek = { nama: "darsih", tinggi: 0.94, badan: 0.9, bungkuk: 0, kepala: 1.1, perempuan: true, kulit: "#a8744f", rambut: "#1a1210", atasan: "#b08a3a", bawahan: "#3a2a22", motif: "#e0c070", bawah: "jarik", lengan: "panjang", wajah: { cekung: true, tebalAlis: 1.6 } };
export const ENDANG: Spek = { nama: "endang", tinggi: 0.9, badan: 1.1, bungkuk: 4, kepala: 1.12, perempuan: true, kulit: "#a87250", rambut: "#1d1210", atasan: "#6a4a32", bawahan: "#3e2a1e", bawah: "rok", lengan: "panjang", wajah: { tebalAlis: 1.8 } };
export const WULAN: Spek = { nama: "wulan", tinggi: 0.95, badan: 0.82, bungkuk: 0, kepala: 1.14, perempuan: true, kulit: "#cfd9d2", rambut: "#0c1210", atasan: "#a9c8b0", bawahan: "#8fae98", motif: "#e2f2e6", bawah: "jarik", lengan: "panjang", wajah: { cekung: true, lentik: true, tebalAlis: 1.4, bibir: "#7a8c84" } };
const IBU = (atasan: string, motif: string): Spek => ({ nama: "ibu", tinggi: 0.92, badan: 1.02, bungkuk: 2, kepala: 1.1, perempuan: true, kulit: "#a8744f", rambut: "#161010", atasan, bawahan: "#3a241a", motif, bawah: "jarik", lengan: "panjang", wajah: { tebalAlis: 1.8 } });

const RIM = "#ffb870";
const GELAP = "#1a0e0c";
const DUDUK: Pose = { duduk: 1, tangan: [44, -40], tangan2: [36, -36] };

type Tok = { spek: Spek; x: number; y: number; arah: 1 | -1; pose?: Pose; mimik?: any; hantu?: boolean };

const Tokoh: React.FC<{ d: Tok; t: number }> = ({ d, t }) => {
  const s = skalaDi(d.y);
  if (d.hantu) {
    // Wulan: pucat, sedikit bercahaya, tanpa redup; kepala rebah patah ke bahu
    return (
      <g>
        <defs>
          <radialGradient id="wulan-pendar">
            <stop offset="0" stopColor="#bfe8d0" stopOpacity={0.35} />
            <stop offset="1" stopColor="#bfe8d0" stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx={d.x} cy={d.y - 150 * s} rx={170 * s} ry={230 * s} fill="url(#wulan-pendar)" />
        <Orang spek={d.spek} pose={d.pose} mimik={d.mimik} x={d.x} y={d.y} s={s} arah={d.arah} t={t} isiTokoh={GELAP} redup={0} rim="#d8fff0" rimDari={d.arah} rimTebal={3} volume={1} />
      </g>
    );
  }
  const rimDari = (d.x < LAMPU.x ? 1 : -1) as 1 | -1;
  return (
    <g>
      <ellipse cx={d.x + 8} cy={d.y + 4} rx={70 * s} ry={10 * s} fill="#000" opacity={0.55} />
      <Orang spek={d.spek} pose={d.pose} mimik={d.mimik} x={d.x} y={d.y} s={s} arah={d.arah} t={t} isiTokoh={GELAP} redup={0.55} rim={RIM} rimDari={rimDari} rimTebal={3.4} volume={1} />
    </g>
  );
};

// 12 ibu di kursi 0..11 (Bu Ratmi kursi 11, Bu Darsih 5, Bu Endang 8), kursi ke-13 (indeks 12) untuk Wulan
const WARNA_IBU = [["#6a2a3a", "#c88a9a"], ["#2a4a5a", "#8ab0c0"], ["#5a4a1a", "#c8b070"], ["#3a2a5a", "#9a8ac8"], ["#5a2a1a", "#c88a6a"], ["#24503a", "#80c09a"], ["#6a3a1a", "#d0a070"], ["#4a1a2a", "#b07a8a"]];
const pemain = (wulan: boolean): Tok[] => {
  const arr: Tok[] = KURSI.slice(0, 12).map((k, i) => {
    const spek = i === 11 ? RATMI : i === 5 ? DARSIH : i === 8 ? ENDANG : IBU(WARNA_IBU[i % 8][0], WARNA_IBU[i % 8][1]);
    return { spek, x: k.x + k.arah * 6, y: k.y, arah: k.arah, pose: DUDUK, mimik: i === 8 ? M.takut : i === 11 ? M.ramah : M.tenang };
  });
  arr.push({ spek: SEKAR, x: DINGKLIK.x, y: DINGKLIK.y, arah: -1, pose: { duduk: 0.75, tangan: [40, -20], tangan2: [30, -18], kepala: -6 }, mimik: M.takut });
  if (wulan) arr.push({ spek: WULAN, x: KURSI13.x + KURSI13.arah * 6, y: KURSI13.y, arah: KURSI13.arah, pose: { ...DUDUK, kepala: 78, tangan: [40, -30], tangan2: [30, -26] }, mimik: { mata: 1.5, alis: 0.4, buka: 0.55, senyum: -1 }, hantu: true });
  return arr;
};

const Dunia: React.FC<{ t: number; wulan: boolean; garis?: boolean; kocok?: number }> = ({ t, wulan, garis, kocok }) => {
  const tokoh = pemain(wulan);
  // urut menurut kedalaman: kursi dan tokoh digambar dari yang paling jauh
  const isi: { y: number; el: React.ReactNode }[] = [
    ...KURSI.map((k) => ({ y: k.y - 0.5, el: <Kursi key={`k${k.i}`} x={k.x} y={k.y} arah={k.arah} /> })),
    { y: LINGKAR.y - 6, el: <MejaGelas key="meja" t={t} kocok={kocok} /> },
    { y: DINGKLIK.y - 0.5, el: <rect key="dingklik" x={DINGKLIK.x - 30} y={DINGKLIK.y - 70 * skalaDi(DINGKLIK.y)} width={60} height={70 * skalaDi(DINGKLIK.y)} fill="#2a120c" /> },
    ...tokoh.map((d, i) => ({ y: d.y, el: <Tokoh key={`t${i}`} d={d} t={t} /> })),
  ].sort((a, b) => a.y - b.y);
  return (
    <g>
      <RuangTamu t={t} />
      {isi.map((o) => o.el)}
      <DepanRuang />
      {garis ? <GarisBantu kaki={tokoh.map((d) => ({ x: d.x, y: d.y, nama: d.spek.nama }))} /> : null}
    </g>
  );
};

// kamera: pusat (cx, cy) di dunia, zoom z
const Layar: React.FC<{ cx: number; cy: number; z: number; wulan?: boolean; garis?: boolean; utuh?: boolean; kocok?: number }> = ({ cx, cy, z, wulan = true, garis, utuh, kocok }) => {
  const t = useCurrentFrame() / 30;
  const tr = utuh ? `translate(0 ${(1080 - DH * (1920 / DW)) / 2}) scale(${1920 / DW})` : `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={tr}>
          <Dunia t={t} wulan={wulan} garis={garis} kocok={kocok} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const RootUjiArisan: React.FC = () => (
  <>
    <WulanLembarCompositions />
    <Composition id="UjiAMJ-Panorama" component={() => <Layar cx={0} cy={0} z={1} utuh />} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="UjiAMJ-PanoramaGaris" component={() => <Layar cx={0} cy={0} z={1} utuh garis />} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="UjiAMJ-Lingkaran" component={() => <Layar cx={1180} cy={600} z={1.15} kocok={1} />} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Composition id="UjiAMJ-Wulan" component={() => <Layar cx={(KURSI13.x + DINGKLIK.x) / 2} cy={KURSI13.y - 190} z={2.6} />} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
