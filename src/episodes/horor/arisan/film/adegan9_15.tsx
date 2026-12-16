import React from "react";
import { C, G, W } from "../gestur";
import { KURSI, KURSI13, skalaDi } from "../latar";
import { IBU12, Ruang, SEKAR_DINGKLIK, WULAN_K13 } from "./ruang";
import { Gulungan, Pemain, pangkuan } from "./umum";
import { diL1, diL3, diL4, diL7, KartuJudul } from "./lokasi";
import { anakTangga, S_TANGGA } from "./adegan0_2";
import type { Shot } from "./rakit";
import type { Pose } from "../rig";

const P = (id: string, c: keyof typeof C, x: number, y: number, arah: 1 | -1, p: Pose = G.berdiri, s?: number): Pemain => ({ id, c: C[c], x, y, arah, p, s });
const ganti = (d: Pemain[], id: string, u: Partial<Pemain>) => d.map((x) => (x.id === id ? { ...x, ...u } : x));
const tanpa = (d: Pemain[], ...id: string[]) => d.filter((x) => !id.includes(x.id));
const orang = (id: string) => IBU12().find((d) => d.id === id)!;
const wulan = (p: Pose = W.dudukMenunduk): Pemain => ({ ...WULAN_K13, p });
const wulanDi = (x: number, y: number, arah: 1 | -1, p: Pose, s?: number): Pemain => ({ id: "wulan", c: C.wulan, x, y, arah, p, hantu: true, s });
const putar = (t: number) => (t < 0.8 ? W.putar1 : t < 1.6 ? W.putar2 : W.putar3);
const tangga = (n: number, arah: 1 | -1, p: Pose, id = "wulan"): Pemain => { const [x, y] = anakTangga(n); return id === "wulan" ? wulanDi(x, y, arah, p, S_TANGGA) : { ...P(id, id as keyof typeof C, x, y, arah, p), s: S_TANGGA }; };
const Kertas: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M -30 -20 L 30 -20 L 30 4 L 24 8 L 18 2 L 10 9 L 2 3 L -6 10 L -14 4 L -22 9 L -30 5 Z" fill="#d8cfb8" />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-24} y={-14 + i * 5} width={46 - i * 6} height={1.2} fill="#3a3028" opacity={0.7} />)}</g>
);
const GelasDekat: React.FC<{ x: number; y: number; nama?: boolean }> = ({ x, y, nama }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -24 20 L -28 -50 L 28 -50 L 24 20 Z" fill="#c9e0e6" opacity={0.28} stroke="#e8f4f6" strokeOpacity={0.6} />
    {nama ? <g transform="rotate(-8)"><rect x={-18} y={-6} width={36} height={12} rx={4} fill="#d8c8a0" /><rect x={-2} y={-7} width={3} height={14} fill="#d63a2e" /><text x={0} y={-11} textAnchor="middle" fontFamily="cursive" fontSize={5} fill="#2a1a14">Sekar Ayu</text></g> : null}
  </g>
);

// ADEGAN 9: arisan kedua, titik kejut (baris 140-156). Wulan tampak di kursi ke-13 sepanjang adegan.
const isi9 = (t: number, o: { ratmiKocok?: boolean; tepuk?: boolean; sekar?: Pemain; wulanP?: Pose; ubah?: [string, Partial<Pemain>][] } = {}) => {
  let d = IBU12();
  if (o.ratmiKocok) d = ganti(d, "ratmi", { x: 1262, y: 772, arah: -1, p: G.kocokGelas(t) });
  if (o.tepuk) d = d.map((x, i) => (x.id === "ratmi" ? x : { ...x, p: G.tepuk(t, i) }));
  for (const [id, u] of o.ubah ?? []) d = ganti(d, id, u);
  return [...d, o.sekar ?? SEKAR_DINGKLIK, wulan(o.wulanP)];
};
export const ADEGAN9: Shot[] = [
  { id: "9.1", baris: 140, kam: [1800, 580, 1.8], gambar: (t) => <Ruang t={t} pemain={[...IBU12(), P("sekar", "sekar", 1900, 800, -1, G.menggeleng(t))]} /> },
  { id: "9.2", baris: 141, kam: [1830, 600, 3.4], gambar: (t) => <Ruang t={t} pemain={[P("ratmi", "ratmi", 1780, 800, 1, { tangan: [70, 50], tangan2: [-4, 104] }), P("sekar", "sekar", 1900, 800, -1, { tangan: [70, 50], tangan2: [-4, 104] })]} /> },
  { id: "9.3", baris: 142, kam: [1780, 560, 2.8], gambar: (t) => <Ruang t={t} pemain={[P("ratmi", "ratmi", 1780, 800, 1, { kepala: -6, tangan: [70, 50], tangan2: [-4, 104] }), P("sekar", "sekar", 1900, 800, -1)]} /> },
  { id: "9.4", baris: 143, kam: [1491, 700, 2.2], gambar: (t) => <Ruang t={t} pemain={isi9(t)} /> },
  { id: "9.5", baris: 144, kam: [1450, 700, 2.8], gambar: (t) => <Ruang t={t} pemain={isi9(t, { sekar: { ...SEKAR_DINGKLIK, p: { ...G.dingklik, kepala: 10 } } })} /> },
  { id: "9.6", baris: 145, kam: [1420, 700, 3.0], gambar: (t) => <Ruang t={t} pemain={isi9(t)} /> },
  { id: "9.7", baris: 146, kam: [1491, 620, 3.6], gambar: (t) => <Ruang t={t} pemain={isi9(t, { sekar: { ...SEKAR_DINGKLIK, arah: 1, p: { ...G.dingklik, kepala: 12, condong: -4 } } })} /> },
  { id: "9.8", baris: 147, kam: [1180, 620, 1.05], gambar: (t) => <Ruang t={t} pemain={isi9(t)} /> },
  { id: "9.9", baris: 148, kam: [1220, 600, 2.6], gambar: (t) => <Ruang t={t} pemain={isi9(t, { ratmiKocok: true })} kocok={1.3} /> },
  { id: "9.10", baris: 149, kam: [890, 640, 3.8], diam: true, gambar: (t) => { const [px, py] = pangkuan(orang("darsih")); const j = Math.min(1, t / 0.45);
      return <Ruang t={t} pemain={tanpa(isi9(t, { ratmiKocok: true }), "ibu0", "ibu1", "ibu2")} benda={<Gulungan x={px} y={py - 70 * (1 - j * j)} s={skalaDi(orang("darsih").y) * 1.4} putar={-15 + 40 * (1 - j)} />} />; } },
  { id: "9.11", baris: 150, kam: [890, 560, 3.0], gambar: (t) => <Ruang t={t} pemain={tanpa(isi9(t, { ubah: [["darsih", { p: t < 1.2 ? G.bacaGulungan : { ...G.bacaGulungan, kepala: -4 } }]] }), "ibu1", "ibu2")} /> },
  { id: "9.12", baris: 151, kam: [890, 560, 3.2], diam: true, gambar: (t) => <Ruang t={t} pemain={tanpa(isi9(t, { ubah: [["darsih", { p: { ...G.bacaGulungan, kepala: -4 } }]] }), "ibu1", "ibu2")} /> },
  { id: "9.13", baris: 152, kam: [1550, 660, 1.6], gambar: (t) => <Ruang t={t} pemain={isi9(t, { tepuk: true })} /> },
  { id: "9.14", baris: 153, kam: [1576, 680, 2.8], gambar: (t) => <Ruang t={t} pemain={isi9(t, { ubah: [["ratmi", { p: G.kipasMulut(t) }]] })} /> },
  { id: "9.15", baris: 154, kam: [1420, 700, 2.8], gambar: (t) => <Ruang t={t} pemain={isi9(t)} /> },
  { id: "9.16", baris: 155, kam: [1347, 600, 3.4], diam: true, gambar: (t) => <Ruang t={t} pemain={isi9(t, { wulanP: putar(t) })} /> },
  { id: "9.17", baris: 156, kam: [1180, 680, 1.2], diam: true, gambar: (t) => <Ruang t={t} pemain={isi9(t, { wulanP: W.putar3 })} /> },
];

// ADEGAN 10: malam pertama sampai ketiga (baris 157-165)
export const ADEGAN10: Shot[] = [
  { id: "10.1", baris: 157, kam: [1946, 520, 1.6], gambar: (t) => diL1(t, [wulanDi(2050, 740, 1, W.berdiriMenunduk)], { w: "malam" }) },
  { id: "10.2", baris: 158, kam: [2066, 560, 2.0], gambar: (t) => diL1(t, [wulanDi(2200, 720, 1, W.dekatPintu)], { w: "malam", terasRatmi: true }) },
  { id: "10.3", baris: 159, kam: [1980, 560, 2.0], gambar: (t) => { const n = Math.max(1, 4 - Math.floor(t * 1.2)); return <Ruang t={t} lampu={0.25} pemain={[tangga(n, -1, G.naikTangga(n % 2), "sekar")]} />; } },
  { id: "10.4", baris: 160, kam: [1347, 700, 2.8], gambar: (t) => <Ruang t={t} lampu={0.1} pemain={[wulan()]} /> },
  { id: "10.5", baris: 161, kam: [1347, 600, 3.6], gambar: (t) => <Ruang t={t} lampu={0.1} pemain={[wulan({ ...W.dudukMenunduk, kepala: 8 })]} /> },
  { id: "10.6", baris: 162, kam: [1900, 560, 2.8], gambar: (t) => <Ruang t={t} lampu={0.25} pemain={[P("sekar", "sekar", 1930, 770, 1, { kepala: -16 })]} /> },
  { id: "10.7", baris: 163, kam: [2066, 360, 2.0], gambar: (t) => <Ruang t={t} lampu={0.25} pemain={[P("bagas", "bagas", 2440, 250, -1, G.takut, S_TANGGA), P("sekar", "sekar", 1930, 770, 1, { kepala: -16 })]} /> },
  { id: "10.8", baris: 164, kam: [2177, 300, 2.6], gambar: (t) => <Ruang t={t} lampu={0.25} pemain={[P("bagas", "bagas", 2440, 250, -1, G.peganganTangga, S_TANGGA)]} /> },
  { id: "10.9", baris: 165, kam: [1600, 640, 3.6], gambar: (t) => diL3(t, [], { lampu: 0.8, benda: <g transform="translate(1600 690)"><rect x={-34} y={-14} width={68} height={22} fill="#d8cfb8" /><path d="M 0 -14 L 0 8" stroke="#8a7a60" /></g> }) },
];

// ADEGAN 11: ruang makan pagi (baris 166-174)
const RATMI11 = (p: Pose = G.duduk) => P("ratmi", "ratmi", 1050, 800, 1, p);
const BAGAS11 = (p: Pose = G.berdiri, arah: 1 | -1 = -1) => P("bagas", "bagas", 1350, 810, arah, p);
const SEKAR11 = P("sekar", "sekar", 1700, 800, -1);
const buku11 = <g transform="translate(1180 646)"><rect x={-30} y={-8} width={60} height={10} fill="#3a2414" /></g>;
export const ADEGAN11: Shot[] = [
  { id: "11.1", baris: 166, kam: [1200, 560, 1.8], gambar: (t) => diL7(t, [RATMI11(), BAGAS11({ ...G.serah, pegang: "buku" }), SEKAR11], { benda: t > 2 ? buku11 : null }) },
  { id: "11.2", baris: 167, kam: [1320, 560, 2.8], gambar: (t) => diL7(t, [RATMI11(), BAGAS11({ tangan: [90, 60], tangan2: [-4, 104], condong: 10 })], { benda: buku11 }) },
  { id: "11.3", baris: 168, kam: [1100, 600, 3.6], gambar: (t) => diL7(t, [RATMI11(G.tuangTeh)], { benda: buku11 }) },
  { id: "11.4", baris: 169, kam: [1050, 560, 2.8], gambar: (t) => diL7(t, [RATMI11({ ...G.duduk, kepala: 12 })], { benda: buku11 }) },
  { id: "11.5", baris: 170, kam: [1080, 560, 3.0], gambar: (t) => diL7(t, [RATMI11({ ...G.duduk, kepala: -8 })], { benda: buku11 }) },
  { id: "11.6", baris: 171, kam: [1300, 560, 2.8], gambar: (t) => diL7(t, [BAGAS11({ condong: 14, tangan: [70, 70], tangan2: [-4, 104] })], { benda: buku11 }) },
  { id: "11.7", baris: 172, kam: [1080, 540, 2.6], gambar: (t) => diL7(t, [RATMI11(t < 0.8 ? G.duduk : G.berdiri)], { benda: buku11 }) },
  { id: "11.8", baris: 173, kam: [330, 480, 3.4], gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.6} /> },
  { id: "11.9", baris: 174, kam: [1520, 560, 2.0], gambar: (t) => diL7(t, [BAGAS11({ kepala: -4 }, 1), SEKAR11], { benda: buku11 }) },
];

// ADEGAN 12: sobekan halaman + malam 4-6 (baris 175-187)
const L7M = (t: number, pemain: Pemain[], benda?: React.ReactNode, pintu = 0.7) => diL7(t, pemain, { w: "malam", pintuBuka: pintu, benda });
const SEKAR12 = (p: Pose = G.berdiri, arah: 1 | -1 = 1) => P("sekar", "sekar", 2130, 800, arah, p);
const ENDANG12 = (p: Pose = G.berdiri, x = 2290) => P("endang", "endang", x, 790, -1, p);
export const ADEGAN12: Shot[] = [
  { id: "12.1", baris: 175, kam: [2066, 560, 2.0], gambar: (t) => L7M(t, [SEKAR12(), ENDANG12()]) },
  { id: "12.2", baris: 176, kam: [2200, 600, 3.4], gambar: (t) => L7M(t, [SEKAR12({ tangan: [50, 40], tangan2: [-4, 104] }), ENDANG12({ ...G.serah, pegang: "kertas" })]) },
  { id: "12.3", baris: 177, kam: [2200, 600, 4.0], diam: true, gambar: (t) => L7M(t, [], <Kertas x={2200} y={600} />) },
  { id: "12.4", baris: 178, kam: [2200, 600, 4.0], diam: true, gambar: (t) => L7M(t, [], <Kertas x={2200} y={600} />) },
  { id: "12.5", baris: 179, kam: [2177, 560, 3.0], gambar: (t) => L7M(t, [ENDANG12({ kepala: 20, tangan: [30, -36], tangan2: [-4, 104] })]) },
  { id: "12.6", baris: 180, kam: [2177, 560, 2.6], gambar: (t) => L7M(t, [ENDANG12({ ...G.jalan(t) }, 2290 + t * 90)]) },
  { id: "12.7", baris: 181, kam: [1950, 560, 2.2], gambar: (t) => L7M(t, [SEKAR12({ tangan: [50, 30], pegang: "kertas", tangan2: [-4, 104] }, -1), P("bagas", "bagas", 1700, 805, 1)], null, 0) },
  { id: "12.8", baris: 182, kam: [1700, 560, 2.8], gambar: (t) => L7M(t, [P("bagas", "bagas", 1700, 805, 1, { kepala: -4 })], null, 0) },
  { id: "12.9", baris: 183, kam: [2050, 560, 2.0], gambar: (t) => <Ruang t={t} lampu={0.15} pemain={[wulanDi(1930, 770, 1, W.berdiriMenunduk, S_TANGGA)]} /> },
  { id: "12.10", baris: 184, kam: [2060, 520, 2.2], gambar: (t) => <Ruang t={t} lampu={0.15} pemain={[tangga(3, 1, W.naikA)]} /> },
  { id: "12.11", baris: 185, kam: [2100, 480, 2.8], gambar: (t) => <Ruang t={t} lampu={0.15} pemain={[tangga(3, 1, W.menengadah)]} /> },
  { id: "12.12", baris: 186, kam: [2030, 440, 3.4], gambar: (t) => <Ruang t={t} lampu={0.15} pemain={[tangga(3, 1, { ...W.menengadah, kepala: -12 })]} /> },
  { id: "12.13", baris: 187, kam: [2100, 480, 2.4], gambar: (t) => <Ruang t={t} lampu={0.15} pemain={[tangga(5, 1, W.naikB)]} /> },
];

// ADEGAN 13: malam ketujuh, malam-gelap (baris 188-208)
const BAGAS_JATUH = P("bagas", "bagas", 1100, 860, -1, G.baring);
const RATMI_PELUK = (p: Pose = G.berlututPeluk) => P("ratmi", "ratmi", 1030, 860, 1, p);
const Lg = 0.35;
export const ADEGAN13: Shot[] = [
  { id: "13.1", baris: 188, kam: [900, 300, 4.0], diam: true, gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.5} jam="23.30" /> },
  { id: "13.2", baris: 189, kam: [2177, 460, 2.6], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[tangga(6, 1, W.naikA)]} /> },
  { id: "13.3", baris: 190, kam: [1200, 600, 1.8], gambar: (t) => diL3(t, [], { lampu: 0.3 }) },
  { id: "13.4", baris: 191, kam: [345, 640, 2.8], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[P("sekar", "sekar", 200, 930, 1, G.meringkuk), tangga(6, 1, W.naikA)]} /> },
  { id: "13.5", baris: 192, kam: [1000, 640, 1.8], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[t < 1.4 ? P("bagas", "bagas", 880 + t * 150, 860, 1, G.jalan(t)) : BAGAS_JATUH]} /> },
  { id: "13.6", baris: 193, kam: [700, 600, 1.6], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, P("ratmi", "ratmi", 320 + Math.min(1, t / 1.2) * 680, 840, 1, G.lari(t))]} /> },
  { id: "13.7", baris: 194, kam: [1080, 700, 2.6], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK()]} /> },
  { id: "13.8", baris: 195, kam: [1070, 660, 3.8], diam: true, gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK()]} benda={t > 0.8 ? <circle cx={1060} cy={700} r={3} fill="#c8a050" /> : null} /> },
  { id: "13.9", baris: 196, kam: [600, 855, 2.4], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK()]} benda={<circle cx={1000 - Math.min(1, t / 1.5) * 800} cy={890} r={4} fill="#c8a050" />} /> },
  { id: "13.10", baris: 197, kam: [900, 560, 2.0], gambar: (t) => diL4(t, [P("sekar", "sekar", 960, 820, -1, { tangan: [80, 10], tangan2: [70, 20] })], { lemariBuka: true, gelap: true }) },
  { id: "13.11", baris: 198, kam: [760, 500, 4.0], diam: true, gambar: (t) => diL4(t, [], { lemariBuka: true, kotakBuka: true, gelap: true, benda: <Gulungan x={750} y={594} s={1.6} /> }) },
  { id: "13.12", baris: 199, kam: [2177, 460, 2.6], diam: true, gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[tangga(6, 1, W.naikA)]} /> },
  { id: "13.13", baris: 200, kam: [2177, 460, 2.6], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[tangga(6, t < 0.6 ? 1 : -1, W.berdiriMenunduk)]} /> },
  { id: "13.14", baris: 201, kam: [1700, 560, 1.6], gambar: (t) => {
      const w = t < 1.2 ? tangga(Math.max(1, 6 - Math.floor(t * 4)), -1, W.berdiriMenunduk) : wulanDi(1930 - Math.min(1, (t - 1.2) / 2) * 500, 720, -1, W.berdiriMenunduk);
      return <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK(), w]} />; } },
  { id: "13.15", baris: 202, kam: [760, 640, 1.6], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK({ ...G.berlututPeluk, tangan2: [70, 112] }), P("sekar", "sekar", 300 + Math.min(1, t / 1.4) * 680, 880, 1, G.lari(t))]} /> },
  { id: "13.16", baris: 203, kam: [1020, 760, 3.8], diam: true, gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK({ ...G.berlututPeluk, tangan2: [70, 112] }), P("sekar", "sekar", 980, 880, 1, G.menyelipkan)]} /> },
  { id: "13.17", baris: 204, kam: [1040, 760, 4.0], diam: true, gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[RATMI_PELUK({ berlutut: true, condong: 20, kepala: 30, tangan: [60, 60], pegang: "gulungan", tangan2: [56, 64] })]} /> },
  { id: "13.18", baris: 205, kam: [1050, 680, 2.6], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK({ berlutut: true, condong: -6, tangan: t < 0.5 ? [40, 30] : [80, -60], tangan2: [-4, 90] })]} /> },
  { id: "13.19", baris: 206, kam: [750, 420, 3.6], gambar: (t) => diL4(t, [], { lemariBuka: true, gelasGuncang: 2.4, gelap: true }) },
  { id: "13.20", baris: 207, kam: [980, 620, 1.8], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[BAGAS_JATUH, RATMI_PELUK({ berlutut: true, condong: -6, tangan: [30, 60], tangan2: [-4, 90] }), P("sekar", "sekar", 980, 880, 1, G.takut), wulanDi(900, 720, 1, t < 0.8 ? W.putar1 : t < 1.6 ? { ...W.putar2, duduk: 0 } : W.menghadapRatmi)]} /> },
  { id: "13.21", baris: 208, kam: [920, 470, 3.4], gambar: (t) => <Ruang t={t} lampu={Lg} pemain={[wulanDi(900, 720, 1, W.menghadapRatmi)]} /> },
];

// ADEGAN 14: tangga malam-gelap, lalu pagi (baris 209-216)
export const ADEGAN14: Shot[] = [
  { id: "14.1", baris: 209, kam: [1500, 600, 1.6], geser: [1300, 1900], gambar: (t) => { const x = 1050 + Math.min(1, t / 1.6) * 880;
      return <Ruang t={t} lampu={0.25} pemain={[BAGAS_JATUH, x < 1925 ? P("ratmi", "ratmi", x, 860, 1, G.lari(t)) : tangga(Math.min(4, 1 + Math.floor((t - 1.6) * 3)), 1, G.lari(t), "ratmi")]} />; } },
  { id: "14.2", baris: 210, kam: [2000, 600, 2.0], gambar: (t) => <Ruang t={t} lampu={0.25} pemain={[tangga(5, 1, G.lari(t), "ratmi"), t < 1 ? wulanDi(1930, 770, 1, W.naikA, S_TANGGA) : tangga(Math.min(3, 1 + Math.floor(t)), 1, Math.floor(t * 2) % 2 ? W.naikA : W.naikB)]} /> },
  { id: "14.3", baris: 211, kam: [2176, 470, 3.6], gambar: (t) => <Ruang t={t} lampu={0.25} pemain={[tangga(7, 1, G.tersandung, "ratmi")]} /> },
  { id: "14.4", baris: 212, kam: [1273, 540, 1.0], diam: true, gambar: () => <rect x={-200} y={-200} width={3000} height={1500} fill="#000" /> },
  { id: "14.5", baris: 213, kam: [2066, 520, 2.0], gambar: (t) => <Ruang t={t} pemain={[]} lampu={0.55} /> },
  { id: "14.6", baris: 214, kam: [1900, 700, 3.0], gambar: (t) => <Ruang t={t} lampu={0.55} pemain={[{ ...P("ratmi", "ratmi", 1880, 800, -1, G.baring) }, P("bagas", "bagas", 1780, 810, 1, G.berlututLaci)]} benda={<rect x={1700} y={760} width={210} height={36} fill="#d8d0c0" opacity={0.25} />} /> },
  { id: "14.7", baris: 215, kam: [1946, 540, 1.6], gambar: (t) => diL1(t, [P("pn1", "penagih", 2010, 760, 1), P("pn2", "penagih", 2090, 770, 1, { kepala: 6 })]) },
  { id: "14.8", baris: 216, kam: [1300, 600, 2.0], gambar: (t) => diL3(t, [P("bagas", "bagas", 1300, 820, 1, { ...G.tepiKasur, tangan: [50, 30], pegang: "buku", kepala: 14 })], { lampu: 0.7 }) },
];

// ADEGAN 15: ekor, selapan kemudian (baris 217-233). Bu Ratmi hantu di kursi ke-13; Bagas di kursi 11.
const RATMI_HANTU: Pemain = { id: "ratmiHantu", c: C.ratmiHantu, x: KURSI13.x + KURSI13.arah * 4, y: KURSI13.y, arah: KURSI13.arah, p: W.ratmiDuduk, hantu: true };
const k11 = KURSI[11];
const isi15 = (t: number, bagas: Pose = G.duduk, darsih?: Pemain) => {
  let d = tanpa(IBU12(), "ratmi");
  if (darsih) d = [...tanpa(d, "darsih"), darsih];
  return [...d, P("bagas", "bagas", k11.x + k11.arah * 4, k11.y, k11.arah, bagas), SEKAR_DINGKLIK, RATMI_HANTU];
};
const ibuTeras = (): Pemain[] => [P("darsih", "darsih", 2280, 740, -1), P("t1", "ibuA", 2360, 730, -1), P("t2", "ibuB", 2430, 735, -1), P("t3", "ibuC", 2500, 728, -1)];
export const ADEGAN15: Shot[] = [
  { id: "15.1", baris: 217, kam: [1705, 380, 4.0], diam: true, gambar: (t) => diL7(t, [], { w: "malam", coret: 29 }) },
  { id: "15.2", baris: 218, kam: [650, 560, 2.0], gambar: (t) => <Ruang t={t} pemain={[P("sekar", "sekar", 800 - Math.min(1, t / 2) * 180, 770, -1, t < 2 ? G.jalan(t) : G.berdiri)]} /> },
  { id: "15.3", baris: 219, kam: [2177, 540, 2.6], gambar: (t) => diL1(t, ibuTeras(), { w: "malam", terasRatmi: true }) },
  { id: "15.4", baris: 220, kam: [2200, 520, 3.0], gambar: (t) => diL1(t, ibuTeras(), { w: "malam", terasRatmi: true }) },
  { id: "15.5", baris: 221, kam: [2200, 540, 3.0], gambar: (t) => diL1(t, [P("darsih", "darsih", 2280, 740, -1, { tangan: [60, 10], pegang: "gelas", tangan2: [-4, 104] }), ...ibuTeras().slice(1)], { w: "malam", terasRatmi: true }) },
  { id: "15.6", baris: 222, kam: [640, 560, 2.2], gambar: (t) => <Ruang t={t} pintuDepan={0.8} pemain={[P("sekar", "sekar", 600, 770, -1, { tangan: [40, 20], tangan2: [-4, 104] }), P("bagas", "bagas", 680 - Math.min(1, t) * 40, 780, -1)]} /> },
  { id: "15.7", baris: 223, kam: [650, 540, 2.8], gambar: (t) => <Ruang t={t} pintuDepan={0.8} pemain={[P("sekar", "sekar", 600, 770, -1), P("bagas", "bagas", 640, 780, 1, { kepala: -4 })]} /> },
  { id: "15.8", baris: 224, kam: [1180, 620, 1.05], gambar: (t) => <Ruang t={t} pemain={isi15(t)} /> },
  { id: "15.9", baris: 225, kam: [1347, 700, 2.8], gambar: (t) => <Ruang t={t} pemain={isi15(t)} /> },
  { id: "15.10", baris: 226, kam: [1347, 600, 3.6], gambar: (t) => <Ruang t={t} pemain={isi15(t)} /> },
  { id: "15.11", baris: 227, kam: [1491, 700, 2.8], gambar: (t) => <Ruang t={t} pemain={isi15(t)} /> },
  { id: "15.12", baris: 228, kam: [1500, 660, 2.0], gambar: (t) => <Ruang t={t} pemain={isi15(t, G.duduk, P("darsih", "darsih", 1450, 880, 1, { ...G.serah, pegang: "gelas" }))} /> },
  { id: "15.13", baris: 229, kam: [1560, 640, 3.6], gambar: (t) => <Ruang t={t} pemain={isi15(t, { duduk: 1, tangan: [60, 30], pegang: "gulungan", tangan2: [48, 40], pegang2: "gelas" })} /> },
  { id: "15.14", baris: 230, kam: [1520, 620, 4.0], diam: true, gambar: (t) => <Ruang t={t} pemain={tanpa(isi15(t), "ibu10", "sekar")} benda={<GelasDekat x={1520} y={630} nama />} /> },
  { id: "15.15", baris: 231, kam: [1491, 600, 3.6], gambar: (t) => <Ruang t={t} pemain={isi15(t).map((d) => (d.id === "sekar" ? { ...d, arah: 1 as const, p: { ...G.dingklik, kepala: 6 } } : d))} /> },
  { id: "15.16", baris: 232, kam: [1560, 640, 3.6], diam: true, gambar: (t) => <Ruang t={t} pemain={isi15(t, { duduk: 1, tangan: [60, 26], tangan2: [48, 40], pegang2: "gelas" })} /> },
  { id: "15.17", baris: 233, kam: [1180, 540, 1.0], diam: true, gambar: (t) => <g><rect x={-200} y={-200} width={3000} height={1500} fill="#000" /><KartuJudul t={t} teks="Kisah ini fiksi." /></g> },
];
