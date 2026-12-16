import React from "react";
import { C, G, W } from "../gestur";
import { skalaDi } from "../latar";
import { IBU12, Ruang, SEKAR_DINGKLIK, WULAN_K13 } from "./ruang";
import { Gulungan, Pemain, pangkuan } from "./umum";
import { diL1, diL3, diL6, KartuJudul, Motor } from "./lokasi";
import type { Shot } from "./rakit";

const tanpa = (d: Pemain[], ...id: string[]) => d.filter((x) => !id.includes(x.id));
const ganti = (d: Pemain[], id: string, u: Partial<Pemain>) => d.map((x) => (x.id === id ? { ...x, ...u } : x));
const orang = (id: string) => IBU12().find((d) => d.id === id)!;
const Gelang: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 6) * 3}) scale(${s})`}>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={i * 5} cy={0} rx={6} ry={11} fill="none" stroke="#e6b84a" strokeWidth={2.4} opacity={0.9} />)}
  </g>
);

// ADEGAN 0: pembuka pantangan (baris 1-7) + kartu judul
export const ADEGAN0: Shot[] = [
  { id: "0.1", baris: 1, kam: [1600, 700, 3.4], gambar: (t) => { const r = orang("ratmi"); const [px, py] = pangkuan(r);
      return <Ruang t={t} pemain={tanpa(IBU12(), "ibu0", "ibu10")} benda={<Gelang x={px - 6} y={py - 8} s={skalaDi(r.y)} t={t} />} />; } },
  { id: "0.2", baris: 2, kam: [1300, 700, 2.0], gambar: (t) => <Ruang t={t} pemain={IBU12()} /> },
  { id: "0.3", baris: 3, kam: [1180, 690, 3.8], gambar: (t) => <Ruang t={t} pemain={tanpa(IBU12(), "ibu0", "ibu1")} kocok={1} /> },
  { id: "0.4", baris: 4, kam: [890, 640, 3.8], diam: true, gambar: (t) => { const [px, py] = pangkuan(orang("darsih")); const j = Math.min(1, t / 0.45);
      return <Ruang t={t} pemain={tanpa(IBU12(), "ibu0", "ibu1", "ibu2")} benda={<Gulungan x={px} y={py - 70 * (1 - j * j)} s={skalaDi(orang("darsih").y) * 1.4} putar={-15 + 40 * (1 - j)} />} />; } },
  { id: "0.5", baris: 0, durasi: 3, kam: [1180, 540, 1.0], diam: true, gambar: (t) => <g><Ruang t={t} pemain={[]} lampu={0.35} /><KartuJudul t={t} teks="ARISAN MALAM JUMAT" /></g> },
  { id: "0.6", baris: 5, kam: [1180, 600, 1.0], gambar: (t) => <Ruang t={t} pemain={IBU12()} /> },
  { id: "0.7", baris: 6, kam: [1300, 620, 1.1], gambar: (t) => diL6(t, [], { w: "malam" }) },
  { id: "0.8", baris: 7, kam: [1347, 700, 2.8], gambar: (t) => { const padam = t > 0.7 && t < 1.15;
      return <Ruang t={t} pemain={padam ? [...IBU12(), WULAN_K13] : IBU12()} lampu={padam ? 0.05 : 1} />; } },
];

// ADEGAN 1: jalan kompleks sore (baris 8-19). Motor dari kiri ke kanan; jalan y 900.
const MY = 900;
const motorDi = (x0: number, x1: number, t: number, d = 3.5) => x0 + (x1 - x0) * Math.min(1, t / d);
export const ADEGAN1: Shot[] = [
  { id: "1.1", baris: 8, kam: [960, 540, 1.0], diam: true, gambar: (t) => diL1(t, [], { benda: <Motor x={motorDi(100, 560, t, 5)} y={MY} t={t} /> }) },
  { id: "1.2", baris: 9, kam: [640, 650, 2.6], diam: true, gambar: (t) => diL1(t, [], { benda: <Motor x={640} y={MY} t={t} /> }) },
  { id: "1.3", baris: 10, kam: [600, 650, 2.8], diam: true, gambar: (t) => diL1(t, [], { benda: <Motor x={620} y={MY} t={t} /> }) },
  { id: "1.4", baris: 11, kam: [1586, 520, 1.0], diam: true, gambar: (t) => diL1(t, [], { benda: <Motor x={motorDi(800, 1050, t)} y={MY} t={t} /> }) },
  { id: "1.5", baris: 12, kam: [1000, 600, 1.6], geser: [950, 1150], gambar: (t) => diL1(t, [], { benda: <Motor x={motorDi(900, 1150, t)} y={MY} t={t} /> }) },
  { id: "1.6", baris: 13, kam: [1240, 560, 3.2], gambar: (t) => diL1(t, []) },
  { id: "1.7", baris: 14, kam: [980, 590, 3.6], gambar: (t) => diL1(t, []) },
  { id: "1.8", baris: 15, kam: [1200, 650, 2.6], diam: true, gambar: (t) => diL1(t, [], { benda: <Motor x={1200} y={MY} t={t} /> }) },
  { id: "1.9", baris: 16, kam: [1260, 650, 2.6], diam: true, gambar: (t) => diL1(t, [], { benda: <Motor x={1250} y={MY} t={t} /> }) },
  { id: "1.10", baris: 17, kam: [1000, 560, 1.4], geser: [1000, 1500], gambar: (t) => diL1(t, [], { benda: <Motor x={motorDi(1300, 1600, t)} y={MY} t={t} /> }) },
  { id: "1.11", baris: 18, kam: [1560, 590, 3.4], gambar: (t) => diL1(t, []) },
  { id: "1.12", baris: 19, kam: [1946, 520, 1.6], gambar: (t) => diL1(t, [], { benda: <Motor x={motorDi(1700, 2030, t, 3)} y={MY} t={t} jalan={t < 3} /> }) },
];

// ADEGAN 2: rumah Bu Ratmi malam (baris 20-35). Ruang tamu kosong dari arisan; tangga kanan; kamar atas L3.
const P = (id: string, c: keyof typeof C, x: number, y: number, arah: 1 | -1, p = G.berdiri): Pemain => ({ id, c: C[c], x, y, arah, p });
export const anakTangga = (n: number): [number, number] => [1930 + 41 * (n - 1) + 20, 770 - 40 * n];
export const S_TANGGA = skalaDi(770);
export const ADEGAN2: Shot[] = [
  { id: "2.1", baris: 20, kam: [680, 600, 2.0], gambar: (t) => <Ruang t={t} pintuDepan={0.8} pemain={[P("ratmi", "ratmi", 640, 760, -1, { tangan: [60, 30], tangan2: [56, 34] }), P("sekar", "sekar", 720, 770, -1, { tangan: [40, 40], tangan2: [-4, 104] }), P("bagas", "bagas", 820, 790, -1, { tangan: [20, 90], pegang: "tas" })]} /> },
  { id: "2.2", baris: 21, kam: [660, 560, 2.8], gambar: (t) => <Ruang t={t} pintuDepan={0.8} pemain={[P("ratmi", "ratmi", 640, 760, -1, { tangan: [66, 8], tangan2: [-4, 104], kepala: 8 }), P("sekar", "sekar", 720, 770, -1)]} /> },
  { id: "2.3", baris: 22, kam: [690, 560, 3.6], gambar: (t) => <Ruang t={t} pintuDepan={0.8} pemain={[P("ratmi", "ratmi", 640, 760, -1, { tangan: [72, 10 + Math.abs(Math.sin(t * 4)) * 14], tangan2: [-4, 104] }), P("sekar", "sekar", 720, 770, -1)]} /> },
  { id: "2.4", baris: 23, kam: [1180, 600, 1.1], gambar: (t) => <Ruang t={t} pemain={[]} /> },
  { id: "2.5", baris: 24, kam: [735, 260, 4.0], diam: true, gambar: (t) => <Ruang t={t} pemain={[]} /> },
  { id: "2.6", baris: 25, kam: [735, 300, 3.4], gambar: (t) => <Ruang t={t} pemain={[]} /> },
  { id: "2.7", baris: 26, kam: [2010, 520, 2.0], gambar: (t) => { const n = Math.min(5, 1 + Math.floor(t * 1.4)); const [x, y] = anakTangga(n);
      return <Ruang t={t} pemain={[{ ...P("sekar", "sekar", x, y, 1, { ...G.naikTangga(n % 2), pegang: "tas" }), s: S_TANGGA }]} />; } },
  { id: "2.8", baris: 27, kam: [2176, 470, 3.6], gambar: (t) => { const [x, y] = anakTangga(6); return <Ruang t={t} pemain={[{ ...P("sekar", "sekar", x, y, 1, G.tersandung), s: S_TANGGA }]} />; } },
  { id: "2.9", baris: 28, kam: [2176, 490, 4.0], diam: true, gambar: (t) => <Ruang t={t} pemain={[]} /> },
  { id: "2.10", baris: 29, kam: [2010, 520, 1.8], gambar: (t) => { const [x, y] = anakTangga(7);
      return <Ruang t={t} pemain={[P("ratmi", "ratmi", 1860, 800, 1, { tangan: [70, -30], tangan2: [-4, 104], kepala: -14 }), { ...P("sekar", "sekar", x, y, 1, { ...G.berdiri, pegang: "tas" }), s: S_TANGGA }]} />; } },
  { id: "2.11", baris: 30, kam: [700, 560, 1.8], gambar: (t) => diL3(t, [P("sekar", "sekar", 1100, 820, -1, { ...G.tepiKasur, kepala: -4 })], { pintuBuka: 0 }) },
  { id: "2.12", baris: 31, kam: [400, 560, 2.8], gambar: (t) => diL3(t, [P("ratmi", "ratmi", 330, 650, 1, { kepala: 10, tangan: [40, 40], tangan2: [-4, 104] }), P("sekar", "sekar", 1100, 820, -1, G.tepiKasur)], { pintuBuka: 0.35 }) },
  { id: "2.13", baris: 32, kam: [1100, 620, 2.6], gambar: (t) => diL3(t, [P("sekar", "sekar", 1100, 820, -1, { ...G.tepiKasur, kepala: 4 })], { pintuBuka: 0.35 }) },
  { id: "2.14", baris: 33, kam: [1080, 620, 2.8], gambar: (t) => diL3(t, [P("sekar", "sekar", 1100, 820, -1, { ...G.tepiKasur, kepala: -6 })], { pintuBuka: 0.35 }) },
  { id: "2.15", baris: 34, kam: [360, 560, 3.6], gambar: (t) => diL3(t, [P("ratmi", "ratmi", 330, 650, 1, { kepala: 18, tangan: [46, 20], tangan2: [40, 26], pegang: "buku" })], { pintuBuka: 0.35 }) },
  { id: "2.16", baris: 35, kam: [900, 560, 1.8], diam: true, gambar: (t) => diL3(t, [P("sekar", "sekar", 1100, 820, -1, { ...G.tepiKasur, kepala: 20 })], { pintuBuka: 0 }) },
];
void SEKAR_DINGKLIK; void W; void ganti;
