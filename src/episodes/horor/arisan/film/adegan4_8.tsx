import React from "react";
import { C, G } from "../gestur";
import { IBU12, Ruang, WULAN_K13 } from "./ruang";
import { Pemain } from "./umum";
import { diL1, diL3, diL4, diL5, diL6, diL7 } from "./lokasi";
import type { Shot } from "./rakit";
import type { Pose } from "../rig";

const P = (id: string, c: keyof typeof C, x: number, y: number, arah: 1 | -1, p: Pose = G.berdiri): Pemain => ({ id, c: C[c], x, y, arah, p });
const SEKAR_KASUR = (p: Pose = G.tepiKasur) => P("sekar", "sekar", 1100, 820, 1, p);
const BAGAS_TIDUR = P("bagas", "bagas", 1380, 712, -1, G.baring);

// --- benda dekat ---
const Layar: React.FC<{ x: number; y: number; teks?: string }> = ({ x, y, teks }) => (
  <g><rect x={x - 14} y={y - 26} width={28} height={50} rx={4} fill="#0a0a0c" /><rect x={x - 11} y={y - 22} width={22} height={40} fill="#dfe8f0" opacity={0.9} />
    {teks ? <text x={x} y={y} textAnchor="middle" fontFamily="monospace" fontSize={6.5} fill="#1a2030">{teks}</text> : null}</g>
);
const Foto: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-32} y={-42} width={64} height={84} fill="#2a1a10" /><rect x={-27} y={-37} width={54} height={74} fill="#8a8070" />
    <path d="M -14 30 L -14 -6 Q -14 -20 -6 -20 Q 2 -20 2 -6 L 2 30 Z" fill="#1a1410" /><circle cx={-6} cy={-26} r={6} fill="#1a1410" />
    <path d="M 4 30 L 6 -4 Q 12 -18 18 -4 L 20 30 Z" fill="#cfe8dc" /><circle cx={12} cy={-24} r={6} fill="#cfe8dc" />
  </g>
);
const Buku: React.FC<{ x: number; y: number; sorot?: "wulan" | "penulis" | "robek" | "tanggal" }> = ({ x, y, sorot }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-30} width={92} height={60} fill="#d8cfb8" /><path d="M 0 -30 L 0 30" stroke="#8a7a60" strokeWidth={1} />
    {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={-40} y={-22 + i * 7} width={34} height={1.2} fill="#3a3028" opacity={0.6} /><rect x={6} y={-22 + i * 7} width={sorot === "robek" && i > 3 ? 0 : 34} height={1.2} fill="#3a3028" opacity={0.6} /></g>)}
    {sorot === "wulan" ? <text x={-23} y={2} textAnchor="middle" fontFamily="cursive" fontSize={6} fill="#2a1a14" fontStyle="italic">Wulan Sari</text> : null}
    {sorot === "penulis" ? <rect x={-12} y={-2} width={8} height={4} fill="none" stroke="#a81a14" strokeWidth={0.8} /> : null}
    {sorot === "tanggal" ? <rect x={-41} y={-24} width={10} height={46} fill="none" stroke="#a81a14" strokeWidth={0.8} /> : null}
    {sorot === "robek" ? <path d="M 6 6 L 12 9 L 18 5 L 24 10 L 30 6 L 40 9 L 46 6 L 46 30 L 6 30 Z" fill="#100806" /> : null}
  </g>
);
const FotoLama: React.FC = () => (
  <g transform="translate(1500 420)"><rect x={-60} y={-36} width={120} height={72} fill="#2a1a10" /><rect x={-54} y={-30} width={108} height={60} fill="#7a7060" />
    {Array.from({ length: 6 }, (_, i) => <g key={i}><rect x={-46 + i * 17} y={-6} width={10} height={30} fill="#2a2018" /><circle cx={-41 + i * 17} cy={-11} r={5} fill="#2a2018" /></g>)}</g>
);
const Asap: React.FC<{ t: number }> = ({ t }) => (
  <g>{[0, 1, 2].map((i) => <ellipse key={i} cx={300 + Math.sin(t * 1.2 + i) * 30} cy={630 - ((t * 25 + i * 30) % 90)} rx={40} ry={10} fill="#8a8070" opacity={0.18} />)}</g>
);

// ADEGAN 4: tujuh malam pertama (baris 64-73)
export const ADEGAN4: Shot[] = [
  { id: "4.1", baris: 64, kam: [1200, 600, 1.8], gambar: (t) => diL3(t, [SEKAR_KASUR({ ...G.tepiKasur, kepala: -6 }), BAGAS_TIDUR], { jam: "12.00", lampu: 0.35 }) },
  { id: "4.2", baris: 65, kam: [1100, 620, 2.2], gambar: (t) => diL3(t, [SEKAR_KASUR({ ...G.tepiKasur, kepala: 30 }), BAGAS_TIDUR], { lampu: 0.35 }) },
  { id: "4.3", baris: 66, kam: [700, 560, 1.4], gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.15} /> },
  { id: "4.4", baris: 67, kam: [1250, 640, 2.6], gambar: (t) => diL3(t, [SEKAR_KASUR({ ...G.tepiKasur, condong: 14, kepala: 6, tangan: [80, 40] }), BAGAS_TIDUR], { lampu: 0.35 }) },
  { id: "4.5", baris: 68, kam: [1380, 660, 2.6], gambar: (t) => diL3(t, [SEKAR_KASUR(), BAGAS_TIDUR], { lampu: 0.35 }) },
  { id: "4.6", baris: 69, kam: [1100, 600, 1.6], gambar: (t) => diL3(t, [SEKAR_KASUR({ ...G.tepiKasur, kepala: -4 }), BAGAS_TIDUR], { jam: "12.00", lampu: 0.3 }) },
  { id: "4.7", baris: 70, kam: [300, 620, 3.6], gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.12} /> },
  { id: "4.8", baris: 71, kam: [750, 440, 3.0], gambar: (t) => diL4(t, [], { lemariBuka: true, gelasGuncang: 1, gelap: true }) },
  { id: "4.9", baris: 72, kam: [1347, 760, 2.0], gambar: (t) => <Ruang t={t} pemain={[WULAN_K13]} lampu={0.06} /> },
  { id: "4.10", baris: 73, kam: [1273, 540, 1.0], gambar: (t) => diL1(t, [], { w: "malam" }) },
];

// ADEGAN 5: makam pagi (baris 74-82). Pelayat di sekitar liang x 1250.
const PELAYAT = (): Pemain[] => [
  P("p1", "ibuA", 1080, 880, 1, { kepala: 18 }), P("p2", "penagih", 1150, 900, 1, { kepala: 20 }), P("p3", "ibuC", 1340, 900, -1, { kepala: 18 }),
  P("p4", "bagas", 1420, 880, -1, { kepala: 22 }), P("endang", "endang", 1050, 860, 1, { kepala: 4 }), P("ratmi", "ratmi", 980, 860, 1, { tangan: [70, 30], tangan2: [-4, 104] }),
];
export const ADEGAN5: Shot[] = [
  { id: "5.1", baris: 74, kam: [1400, 640, 2.6], gambar: (t) => diL1(t, [], { w: "pagi", benda: <g><path d="M 1340 900 L 1400 860 L 1480 880 L 1460 905 Z" fill="#0a0808" /><circle cx={1360} cy={905} r={20} fill="#0a0808" /><rect x={1480} y={560} width={14} height={340} fill="#0a0808" transform="rotate(12 1487 900)" /></g> }) },
  { id: "5.2", baris: 75, kam: [1273, 560, 1.0], gambar: (t) => diL6(t, PELAYAT()) },
  { id: "5.3", baris: 76, kam: [1500, 620, 2.0], gambar: (t) => diL6(t, [...PELAYAT(), P("sekar", "sekar", 1520, 930, -1, { kepala: 10 })]) },
  { id: "5.4", baris: 77, kam: [1350, 600, 1.2], gambar: (t) => diL6(t, []) },
  { id: "5.5", baris: 78, kam: [1540, 600, 3.2], gambar: (t) => diL6(t, [P("sekar", "sekar", 1520, 930, -1, G.potret)]) },
  { id: "5.6", baris: 79, kam: [1500, 560, 4.0], diam: true, gambar: (t) => diL6(t, [], { benda: <Layar x={1500} y={560} teks="35  70  105" /> }) },
  { id: "5.7", baris: 80, kam: [1050, 560, 2.8], gambar: (t) => diL6(t, PELAYAT()) },
  { id: "5.8", baris: 81, kam: [1020, 580, 2.2], gambar: (t) => diL6(t, PELAYAT()) },
  { id: "5.9", baris: 82, kam: [300, 600, 3.4], gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.4} benda={<Asap t={t} />} /> },
];

// ADEGAN 6: foto di laci (baris 83-96). L3: laci x 1900, kasur, pintu x 300.
const BAGAS_KASUR = (p: Pose = G.tepiKasur, arah: 1 | -1 = 1) => P("bagas", "bagas", 1300, 820, arah, p);
export const ADEGAN6: Shot[] = [
  { id: "6.1", baris: 83, kam: [1850, 620, 2.0], gambar: (t) => diL3(t, [P("sekar", "sekar", 1830, 820, 1, G.berlututLaci)], { laciBuka: true }) },
  { id: "6.2", baris: 84, kam: [1900, 700, 3.6], gambar: (t) => diL3(t, [P("sekar", "sekar", 1830, 820, 1, G.berlututLaci)], { laciBuka: true }) },
  { id: "6.3", baris: 85, kam: [1880, 620, 3.4], gambar: (t) => diL3(t, [P("sekar", "sekar", 1830, 820, 1, { ...G.berlututLaci, tangan: [70, 10], pegang: "foto" })], { laciBuka: true }) },
  { id: "6.4", baris: 86, kam: [1890, 590, 4.0], diam: true, gambar: (t) => diL3(t, [], { laciBuka: true, benda: <Foto x={1890} y={590} s={1.6} /> }) },
  { id: "6.5", baris: 87, kam: [1850, 600, 2.8], gambar: (t) => diL3(t, [P("sekar", "sekar", 1830, 820, 1, { ...G.berlututLaci, tangan: [70, 10], pegang: "foto", kepala: 4 })], { laciBuka: true }) },
  { id: "6.6", baris: 88, kam: [1500, 600, 2.0], gambar: (t) => diL3(t, [P("sekar", "sekar", 1700, 830, -1, { tangan: [80, 20], pegang: "foto", tangan2: [-4, 104] }), BAGAS_KASUR({ ...G.tepiKasur, kepala: 20 })]) },
  { id: "6.7", baris: 89, kam: [1300, 620, 2.8], diam: true, gambar: (t) => diL3(t, [BAGAS_KASUR({ ...G.tepiKasur, kepala: 26 })]) },
  { id: "6.8", baris: 90, kam: [1300, 620, 2.8], gambar: (t) => diL3(t, [BAGAS_KASUR({ ...G.tepiKasur, kepala: 12 })]) },
  { id: "6.9", baris: 91, kam: [1300, 620, 2.8], gambar: (t) => diL3(t, [BAGAS_KASUR({ ...G.tepiKasur, kepala: 16 }, -1)]) },
  { id: "6.10", baris: 92, kam: [1600, 600, 2.6], gambar: (t) => diL3(t, [P("sekar", "sekar", 1640, 830, -1, { tangan: [40, 60], pegang: "foto", tangan2: [-4, 104] }), BAGAS_KASUR()]) },
  { id: "6.11", baris: 93, kam: [800, 560, 1.6], gambar: (t) => diL3(t, [BAGAS_KASUR({ ...G.tepiKasur, kepala: 6 }, -1)], { pintuBuka: 1 }) },
  { id: "6.12", baris: 94, kam: [1300, 620, 2.8], gambar: (t) => diL3(t, [BAGAS_KASUR({ ...G.tepiKasur, kepala: 10 }, -1)], { pintuBuka: 1 }) },
  { id: "6.13", baris: 95, kam: [2176, 490, 3.8], gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.2} /> },
  { id: "6.14", baris: 96, kam: [900, 580, 1.8], diam: true, gambar: (t) => diL3(t, [SEKAR_KASUR({ ...G.tepiKasur, kepala: 22, tangan: [50, 60], tangan2: [46, 62] })], { pintuBuka: 1, lampu: 0.5 }) },
];

// ADEGAN 7: warung Bu Yati (baris 97-118). Yati di balik etalase x 1350, Sekar x 1150.
const YATI = (p: Pose = G.berdiri) => P("yati", "yati", 1350, 760, -1, p);
const SEKAR_W = (p: Pose = G.berdiri) => P("sekar", "sekar", 1150, 880, 1, p);
const di7 = (t: number, yati: Pose = G.berdiri, sekar: Pose = G.berdiri, o: { gula?: number; benda?: React.ReactNode } = {}) => diL5(t, [YATI(yati), SEKAR_W(sekar)], { gulaJatuh: o.gula, benda: o.benda });
export const ADEGAN7: Shot[] = [
  { id: "7.1", baris: 97, kam: [1000, 520, 1.0], gambar: (t) => di7(t) },
  { id: "7.2", baris: 98, kam: [1350, 560, 2.8], gambar: (t) => di7(t, { kepala: 10 }) },
  { id: "7.3", baris: 99, kam: [1250, 600, 3.6], gambar: (t) => di7(t, { tangan: [60, 50], tangan2: [-4, 104] }, G.berdiri, { benda: <rect x={1240} y={596} width={22} height={8} fill="#6a8a5a" /> }) },
  { id: "7.4", baris: 100, kam: [1330, 560, 2.8], gambar: (t) => di7(t, { kepala: -10 }) },
  { id: "7.5", baris: 101, kam: [1300, 560, 3.0], gambar: (t) => di7(t, { condong: 16, tangan: [60, 60], tangan2: [-4, 104] }) },
  { id: "7.6", baris: 102, kam: [1150, 580, 2.8], gambar: (t) => di7(t, G.berdiri, { kepala: 22 }) },
  { id: "7.7", baris: 103, kam: [1350, 560, 3.0], diam: true, gambar: (t) => di7(t, { kepala: 26, condong: 6 }) },
  { id: "7.8", baris: 104, kam: [1500, 420, 3.6], gambar: (t) => di7(t, G.berdiri, G.berdiri, { benda: <FotoLama /> }) },
  { id: "7.9", baris: 105, kam: [1180, 690, 3.8], gambar: (t) => <Ruang t={t} pemain={IBU12().filter((d) => d.id !== "ibu0" && d.id !== "ibu1")} lampu={0.5} /> },
  { id: "7.10", baris: 106, kam: [1180, 700, 4.0], diam: true, gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.5} /> },
  { id: "7.11", baris: 107, kam: [1180, 700, 4.0], diam: true, gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.5} /> },
  { id: "7.12", baris: 108, kam: [1350, 600, 1.2], gambar: (t) => diL6(t, [], { w: "malam" }) },
  { id: "7.13", baris: 109, kam: [1180, 620, 1.1], gambar: (t) => <Ruang t={t} pemain={IBU12().map((d, i) => ({ ...d, p: G.tepuk(t, i) }))} lampu={0.6} /> },
  { id: "7.14", baris: 110, kam: [1350, 560, 3.0], gambar: (t) => di7(t, { kepala: 4 }) },
  { id: "7.15", baris: 111, kam: [1350, 560, 1.6], gambar: (t) => di7(t, { kepala: 14 }) },
  { id: "7.16", baris: 112, kam: [1180, 580, 2.8], gambar: (t) => di7(t, G.berdiri, { tangan: [60, 30], tangan2: [-4, 104] }) },
  { id: "7.17", baris: 113, kam: [1330, 560, 3.0], gambar: (t) => di7(t, { kepala: 0 }) },
  { id: "7.18", baris: 114, kam: [1250, 580, 2.0], gambar: (t) => di7(t, G.berdiri, { tangan: [90, -10], tangan2: [-4, 104] }) },
  { id: "7.19", baris: 115, kam: [1350, 560, 3.0], gambar: (t) => di7(t, { condong: -8, kepala: -6 }) },
  { id: "7.20", baris: 116, kam: [1300, 560, 3.0], gambar: (t) => di7(t, G.tunjuk) },
  { id: "7.21", baris: 117, kam: [1320, 560, 3.2], gambar: (t) => di7(t, { tangan: [70, 50], tangan2: [-4, 104] }) },
  { id: "7.22", baris: 118, kam: [1150, 820, 3.6], diam: true, gambar: (t) => di7(t, G.berdiri, G.berdiri, { gula: 1 }) },
];

// ADEGAN 8: teras rumah Bu Endang malam (baris 119-129). Pintu x 860; Sekar datang dari kanan.
const ENDANG8 = (p: Pose = G.berdiri) => P("endang", "endang", 870, 730, 1, p);
const SEKAR8 = (p: Pose = G.berdiri) => P("sekar", "sekar", 960, 760, -1, p);
export const ADEGAN8: Shot[] = [
  { id: "8.1", baris: 119, kam: [1200, 560, 1.2], geser: [1300, 1050], gambar: (t) => diL1(t, [P("sekar", "sekar", 1500 - Math.min(1, t / 3.5) * 540, 790, -1, G.jalan(t))], { w: "malam", terasEndang: true, benderaBaru: true }) },
  { id: "8.2", baris: 120, kam: [785, 590, 3.6], gambar: (t) => diL1(t, [], { w: "malam", terasEndang: true, benderaBaru: true }) },
  { id: "8.3", baris: 121, kam: [915, 560, 2.2], gambar: (t) => diL1(t, [ENDANG8(), SEKAR8()], { w: "malam", terasEndang: true, benderaBaru: true }) },
  { id: "8.4", baris: 122, kam: [915, 580, 3.4], gambar: (t) => diL1(t, [ENDANG8({ ...G.serah, pegang: "buku" }), SEKAR8({ tangan: [50, 40], tangan2: [-4, 104] })], { w: "malam", terasEndang: true }) },
  { id: "8.5", baris: 123, kam: [915, 560, 4.0], diam: true, gambar: (t) => diL1(t, [], { w: "malam", terasEndang: true, benda: <Buku x={915} y={560} sorot="tanggal" /> }) },
  { id: "8.6", baris: 124, kam: [915, 560, 4.0], diam: true, gambar: (t) => (t > 1.2 && t < 1.7 ? diL6(t, [], { w: "malam" }) : diL1(t, [], { w: "malam", terasEndang: true, benda: <Buku x={915} y={560} sorot="tanggal" /> })) },
  { id: "8.7", baris: 125, kam: [905, 560, 4.0], diam: true, gambar: (t) => diL1(t, [], { w: "malam", terasEndang: true, benda: <Buku x={915} y={560} sorot="wulan" /> }) },
  { id: "8.8", baris: 126, kam: [905, 560, 4.0], diam: true, gambar: (t) => diL1(t, [], { w: "malam", terasEndang: true, benda: <Buku x={915} y={560} sorot="penulis" /> }) },
  { id: "8.9", baris: 127, kam: [935, 570, 4.0], diam: true, gambar: (t) => diL1(t, [], { w: "malam", terasEndang: true, benda: <Buku x={915} y={560} sorot="robek" /> }) },
  { id: "8.10", baris: 128, kam: [870, 540, 3.0], gambar: (t) => diL1(t, [ENDANG8(G.pelukDiri), SEKAR8({ ...G.berdiri, pegang: "buku" })], { w: "malam", terasEndang: true }) },
  { id: "8.11", baris: 129, kam: [915, 560, 2.2], gambar: (t) => diL1(t, t < 1.2 ? [ENDANG8(G.pelukDiri), SEKAR8()] : [SEKAR8({ ...G.berdiri, pegang: "buku" })], { w: "malam", terasEndang: t < 1.8 }) },
];

// ADEGAN 8B: beberapa minggu (baris 130-139)
export const ADEGAN8B: Shot[] = [
  { id: "8B.1", baris: 130, kam: [1200, 600, 1.8], gambar: (t) => diL3(t, [P("sekar", "sekar", 1000, 820, 1, G.tepiKasur), BAGAS_KASUR({ ...G.tepiKasur, kepala: 14 }, -1)]) },
  { id: "8B.2", baris: 131, kam: [1150, 620, 2.6], gambar: (t) => diL3(t, [P("sekar", "sekar", 1000, 820, 1, { ...G.tepiKasur, condong: 10, tangan: [100, 60] }), BAGAS_KASUR({ ...G.tepiKasur, kepala: 14 }, -1)]) },
  { id: "8B.3", baris: 132, kam: [1350, 620, 2.6], gambar: (t) => diL3(t, [BAGAS_KASUR({ ...G.tepiKasur, kepala: 4 }, -1)]) },
  { id: "8B.4", baris: 133, kam: [1600, 640, 3.6], gambar: (t) => diL3(t, [], { benda: <rect x={1560} y={694} width={70} height={10} fill="#3a2414" /> }) },
  { id: "8B.5", baris: 134, kam: [1450, 620, 3.6], gambar: (t) => diL4(t, [P("ratmi", "ratmi", 1700, 712, -1, G.baring)], { benda: <circle cx={1585} cy={650 + Math.sin(t * 2) * 2} r={4} fill="#e6b84a" /> }) },
  { id: "8B.6", baris: 135, kam: [750, 590, 4.0], diam: true, gambar: (t) => diL4(t, [], { benda: <path d={`M 752 590 l ${14 + Math.sin(t * 8) * 2} -6`} stroke="#8a8a90" strokeWidth={2} /> }) },
  { id: "8B.7", baris: 136, kam: [900, 520, 2.0], gambar: (t) => diL4(t, [P("ratmi", "ratmi", 960, 820, -1, { tangan: [80, 20], tangan2: [70, 26], pegang: "gulungan" })], { lemariBuka: true }) },
  { id: "8B.8", baris: 137, kam: [1347, 700, 2.8], gambar: (t) => <Ruang t={t} pemain={[WULAN_K13]} lampu={0.05} /> },
  { id: "8B.9", baris: 138, kam: [1700, 380, 3.6], gambar: (t) => diL7(t, [P("sekar", "sekar", 1630, 800, 1, G.coretKalender)], { w: "malam", coret: 20 + Math.min(8, Math.floor(t * 3)) }) },
  { id: "8B.10", baris: 139, kam: [1705, 380, 4.0], diam: true, gambar: (t) => diL7(t, [], { w: "malam", coret: 29 }) },
];
