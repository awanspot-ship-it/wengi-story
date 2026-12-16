import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Orang, WULAN_TUNDUK } from "./tokoh";
import type { Pose, Spek } from "./tokoh";
import { M } from "./wajah";
import { Wulan, WulanLembarCompositions } from "./wulan";
import { DepanRuang, DH, DINGKLIK, DW, GarisBantu, Kursi, KURSI, KURSI13, LAMPU, LINGKAR, MejaGelas, RuangTamu, skalaDi } from "./latar";

// Uji Visual Arisan Malam Jumat (Mode 2): latar ruang tamu panorama + rig, sebelum ada shot.md dan rekaman.
// Tokoh berwarna digelapkan (redup), rim dari bohlam. Wulan = satu-satunya titik terang.

export const SEKAR: Spek = { nama: "sekar", tinggi: 0.95, badan: 0.86, bungkuk: 0, kepala: 1.14, perempuan: true, kulit: "#b07a56", rambut: "#1a100e", atasan: "#5c6470", bawahan: "#2e3c5e", motif: "#8a98b8", bawah: "rok", lengan: "panjang", wajah: { lentik: true, tebalAlis: 2 } };
export const BAGAS: Spek = { nama: "bagas", tinggi: 1.04, badan: 1.02, bungkuk: 3, kepala: 1.1, kulit: "#9c6848", rambut: "#140d0b", atasan: "#6f7a6a", bawahan: "#3a2e28", bawah: "sarung", lengan: "pendek", wajah: { tebalAlis: 2.8 } };
export const RATMI: Spek = { nama: "ratmi", tinggi: 0.93, badan: 1.12, bungkuk: 2, kepala: 1.12, perut: 0.6, perempuan: true, kulit: "#b5805c", rambut: "#141010", atasan: "#7a1e24", bawahan: "#4a2a1a", motif: "#d4a24a", bawah: "jarik", lengan: "panjang", wajah: { tua: true, lentik: true, tebalAlis: 1.8, bibir: "#8a3a34" } };
export const DARSIH: Spek = { nama: "darsih", tinggi: 0.94, badan: 0.9, bungkuk: 0, kepala: 1.1, perempuan: true, kulit: "#a8744f", rambut: "#1a1210", atasan: "#b08a3a", bawahan: "#3a2a22", motif: "#e0c070", bawah: "jarik", lengan: "panjang", wajah: { cekung: true, tebalAlis: 1.6 } };
export const ENDANG: Spek = { nama: "endang", tinggi: 0.9, badan: 1.1, bungkuk: 4, kepala: 1.12, perempuan: true, kulit: "#a87250", rambut: "#1d1210", atasan: "#6a4a32", bawahan: "#3e2a1e", bawah: "rok", lengan: "panjang", wajah: { tebalAlis: 1.8 } };
// Spek profil lama Wulan, hanya dipakai sebagai pengisi tipe; wujudnya digambar rig hantu `Wulan` (wulan.tsx).
export const WULAN: Spek = { nama: "wulan", tinggi: 0.95, badan: 0.82, bungkuk: 0, kepala: 1.14, perempuan: true, kulit: "#cfd9d2", rambut: "#0c1210", atasan: "#a9c8b0", bawahan: "#8fae98", motif: "#e2f2e6", bawah: "jarik", lengan: "panjang", wajah: { cekung: true, lentik: true, tebalAlis: 1.4, bibir: "#7a8c84" } };
export const WULAN_SIL: Spek = { nama: "wulan", tinggi: 0.95, badan: 0.82, bungkuk: 0, kepala: 1.14, perempuan: true, kulit: "#d6e2db", rambut: "#030303", atasan: "#0a0405", bawahan: "#0a0405", motif: "#0a0405", bawah: "jarik", lengan: "panjang", wajah: { cekung: true, tebalAlis: 1.2, bibir: "#5a6a62" } };
const IBU = (atasan: string, motif: string): Spek => ({ nama: "ibu", tinggi: 0.92, badan: 1.02, bungkuk: 2, kepala: 1.1, perempuan: true, kulit: "#a8744f", rambut: "#161010", atasan, bawahan: "#3a241a", motif, bawah: "jarik", lengan: "panjang", wajah: { tebalAlis: 1.8 } });

const RIM = "#ffb870";
const GELAP = "#1a0e0c";
const DUDUK: Pose = { duduk: 1, tangan: [44, -40], tangan2: [36, -36] };

// gaya ramping (keputusan user 16 Des: "terlalu gemuk ... kita rampingkan semua")
const ramping = (sp: Spek): Spek => ({ ...sp, badan: sp.badan * 0.7, kepala: sp.kepala * 0.88, tinggi: sp.tinggi * 1.05, perut: undefined });

type Tok = { spek: Spek; x: number; y: number; arah: 1 | -1; pose?: Pose; mimik?: any; hantu?: boolean };

const Tokoh: React.FC<{ d: Tok; t: number; siluet?: boolean }> = ({ d, t, siluet }) => {
  const s = skalaDi(d.y);
  if (d.hantu) {
    if (siluet) {
      // Wulan gaya siluet: rig samping yang SAMA dengan tokoh lain, duduk di kursi ketiga belas.
      // Baju hitam, kulit pucat (tanpa redup), kepala terkulai patah, tepi dingin.
      return (
        <g>
          <defs>
            <radialGradient id="wulan-dingin">
              <stop offset="0" stopColor="#bfe8d4" stopOpacity={0.4} />
              <stop offset="1" stopColor="#9fd8bc" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={d.x} cy={d.y - 170 * s} rx={130 * s} ry={230 * s} fill="url(#wulan-dingin)" />
          <ellipse cx={d.x + d.arah * 10 * s} cy={d.y - 250 * s} rx={60 * s} ry={70 * s} fill="url(#wulan-dingin)" />
          <ellipse cx={d.x + 8} cy={d.y + 4} rx={70 * s} ry={10 * s} fill="#000" opacity={0.55} />
          <Orang spek={ramping(WULAN_SIL)} pose={{ duduk: 1, kepala: WULAN_TUNDUK, tangan: [40, -10], tangan2: [32, -6] }} mimik={{ mata: 1.5, alis: 0.4, buka: 0.6, senyum: -1 }} x={d.x} y={d.y} s={s} arah={d.arah} t={t} isiTokoh="#e4efe9" redup={0.95} rim="#ffffff" rimDari={(d.x < LAMPU.x ? 1 : -1) as 1 | -1} rimTebal={1.4} volume={0} />
        </g>
      );
    }
    return <Wulan x={d.x} y={d.y} s={s * 0.95} t={t} varian="gelap" pose="duduk" />;
  }
  const rimDari = (d.x < LAMPU.x ? 1 : -1) as 1 | -1;
  return (
    <g>
      <ellipse cx={d.x + 8} cy={d.y + 4} rx={70 * s} ry={10 * s} fill="#000" opacity={0.55} />
      <Orang spek={siluet ? ramping(d.spek) : d.spek} pose={d.pose} mimik={d.mimik} x={d.x} y={d.y} s={s} arah={d.arah} t={t} isiTokoh={siluet ? "#0a0405" : GELAP} redup={siluet ? 0.93 : 0.55} rim={siluet ? "#ff9a48" : RIM} rimDari={rimDari} rimTebal={siluet ? 1.8 : 3.4} volume={siluet ? 0 : 1} />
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

const Dunia: React.FC<{ t: number; wulan: boolean; garis?: boolean; kocok?: number; siluet?: boolean }> = ({ t, wulan, garis, kocok, siluet }) => {
  const tokoh = pemain(wulan);
  // urut menurut kedalaman: kursi dan tokoh digambar dari yang paling jauh
  const isi: { y: number; el: React.ReactNode }[] = [
    ...KURSI.map((k) => ({ y: k.y - 0.5, el: <Kursi key={`k${k.i}`} x={k.x} y={k.y} arah={k.arah} /> })),
    { y: LINGKAR.y - 6, el: <MejaGelas key="meja" t={t} kocok={kocok} /> },
    { y: DINGKLIK.y - 0.5, el: <rect key="dingklik" x={DINGKLIK.x - 30} y={DINGKLIK.y - 70 * skalaDi(DINGKLIK.y)} width={60} height={70 * skalaDi(DINGKLIK.y)} fill="#2a120c" /> },
    ...tokoh.map((d, i) => ({ y: d.y, el: <Tokoh key={`t${i}`} d={d} t={t} siluet={siluet} /> })),
  ].sort((a, b) => a.y - b.y);
  return (
    <g>
      <RuangTamu t={t} siluet={siluet} />
      {isi.map((o) => o.el)}
      <DepanRuang berat={siluet ? 0.95 : 0.85} />
      {garis ? <GarisBantu kaki={tokoh.map((d) => ({ x: d.x, y: d.y, nama: d.spek.nama }))} /> : null}
    </g>
  );
};

// kamera: pusat (cx, cy) di dunia, zoom z
const Layar: React.FC<{ cx: number; cy: number; z: number; wulan?: boolean; garis?: boolean; utuh?: boolean; kocok?: number; siluet?: boolean }> = ({ cx, cy, z, wulan = true, garis, utuh, kocok, siluet }) => {
  const t = useCurrentFrame() / 30;
  const tr = utuh ? `translate(0 ${(1080 - DH * (1920 / DW)) / 2}) scale(${1920 / DW})` : `translate(960 540) scale(${z}) translate(${-cx} ${-cy})`;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={tr}>
          <Dunia t={t} wulan={wulan} garis={garis} kocok={kocok} siluet={siluet} />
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
    <Composition id="UjiAMJ-LingkaranSiluet" component={() => <Layar cx={1180} cy={600} z={1.15} siluet />} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Composition id="UjiAMJ-WulanSiluet" component={() => <Layar cx={(KURSI13.x + DINGKLIK.x) / 2} cy={KURSI13.y - 190} z={2.2} siluet />} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="UjiAMJ-Wulan" component={() => <Layar cx={(KURSI13.x + DINGKLIK.x) / 2} cy={KURSI13.y - 190} z={2.6} />} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
