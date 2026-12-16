import React from "react";
import { C, G, W } from "../gestur";
import { skalaDi } from "../latar";
import { IBU12, Ruang, SEKAR_DINGKLIK, WULAN_K13 } from "./ruang";
import { Gulungan, Pemain, pangkuan } from "./umum";
import type { Shot } from "./rakit";

// ADEGAN 3: arisan pertama (baris 36-63), shot.md 3.1-3.28, rig siluet baru + gestur.
const ganti = (d: Pemain[], id: string, ubah: Partial<Pemain>) => d.map((x) => (x.id === id ? { ...x, ...ubah } : x));
// close-up ala film: sosok barisan depan yang menutupi benda disingkirkan dari bingkai
const tanpa = (d: Pemain[], ...id: string[]) => d.filter((x) => !id.includes(x.id));
const RATMI_BERDIRI: Partial<Pemain> = { x: 1262, y: 772, arah: -1 };

type Opsi = { ratmiKocok?: boolean; tepuk?: string[]; sekar?: Pemain; ubah?: [string, Partial<Pemain>][] };
const isi = (t: number, o: Opsi = {}): Pemain[] => {
  let d = IBU12();
  if (o.ratmiKocok) d = ganti(d, "ratmi", { ...RATMI_BERDIRI, p: G.kocokGelas(t) });
  if (o.tepuk) d = d.map((x, i) => (o.tepuk!.includes(x.id) ? { ...x, p: G.tepuk(t, i * 0.7) } : x));
  for (const [id, u] of o.ubah ?? []) d = ganti(d, id, u);
  return [...d, o.sekar ?? SEKAR_DINGKLIK];
};
const ruang = (t: number, pemain: Pemain[], x: { kocok?: number; lampu?: number; benda?: React.ReactNode } = {}) => <Ruang t={t} pemain={pemain} {...x} />;
const orang = (id: string) => IBU12().find((d) => d.id === id)!;
const SEKAR_BERDIRI = (p = G.berdiri): Pemain => ({ id: "sekar", c: C.sekar, x: 1440, y: 905, arah: 1, p });

export const ADEGAN3: Shot[] = [
  { id: "3.1", baris: 36, kam: [1180, 560, 1.0], gambar: (t) => ruang(t, isi(t)) },
  { id: "3.2", baris: 37, kam: [800, 640, 1.8], gambar: (t) => ruang(t, isi(t)) },
  { id: "3.3", baris: 38, kam: [1180, 620, 1.05], gambar: (t) => ruang(t, isi(t)) },
  { id: "3.4", baris: 39, kam: [1520, 640, 2.0], gambar: (t) => ruang(t, isi(t, { sekar: { ...SEKAR_BERDIRI(G.nampan), x: 1460, y: 935 } })) },
  { id: "3.5", baris: 40, kam: [1530, 660, 2.6], gambar: (t) => ruang(t, isi(t, { sekar: SEKAR_BERDIRI(), ubah: [["ratmi", { p: G.menepukDingklik(t) }]] })) },
  { id: "3.6", baris: 41, kam: [1420, 700, 2.2], gambar: (t) => ruang(t, isi(t)) },
  { id: "3.7", baris: 42, kam: [1420, 700, 2.8], gambar: (t) => ruang(t, isi(t)) },
  { id: "3.8", baris: 43, kam: [1180, 690, 3.6], gambar: (t) => ruang(t, tanpa(isi(t), "ibu0", "ibu1")) },
  { id: "3.9", baris: 44, kam: [1180, 700, 4.0], diam: true, gambar: (t) => ruang(t, tanpa(isi(t), "ibu0", "ibu1")) },
  { id: "3.10", baris: 45, kam: [1220, 600, 2.6], gambar: (t) => ruang(t, isi(t, { ratmiKocok: true }), { kocok: 1 }) },
  { id: "3.11", baris: 46, kam: [900, 650, 1.6], geser: [900, 1500], gambar: (t) => ruang(t, isi(t, { ratmiKocok: true }), { kocok: 1 }) },
  { id: "3.12", baris: 47, kam: [1180, 620, 1.05], gambar: (t) => ruang(t, isi(t, { ratmiKocok: true }), { kocok: 1 }) },
  { id: "3.13", baris: 48, kam: [890, 560, 3.0], gambar: (t) => ruang(t, tanpa(isi(t, { ratmiKocok: true }), "ibu1", "ibu2"), { kocok: 1 }) },
  { id: "3.14", baris: 49, kam: [1491, 720, 2.8], gambar: (t) => ruang(t, isi(t, { ratmiKocok: true, sekar: { ...SEKAR_DINGKLIK, p: { ...G.dingklik, kepala: 24 } } }), { kocok: 1 }) },
  { id: "3.15", baris: 50, kam: [1200, 660, 3.6], gambar: (t) => ruang(t, tanpa(isi(t, { ratmiKocok: true }), "ibu0", "ibu1"), { kocok: 1 }) },
  { id: "3.16", baris: 51, kam: [890, 640, 3.8], diam: true, gambar: (t) => {
      const [px, py] = pangkuan(orang("darsih")); const j = Math.min(1, t / 0.45);
      return ruang(t, tanpa(isi(t, { ratmiKocok: true }), "ibu0", "ibu1", "ibu2"), { benda: <Gulungan x={px} y={py - 70 * (1 - j * j)} s={skalaDi(orang("darsih").y) * 1.4} putar={-15 + 40 * (1 - j)} /> });
    } },
  { id: "3.17", baris: 52, kam: [1180, 620, 1.05], diam: true, gambar: (t) => {
      const [px, py] = pangkuan(orang("darsih"));
      return ruang(t, isi(t, { ubah: [["ratmi", { ...RATMI_BERDIRI, p: G.berdiri }]] }), { benda: <Gulungan x={px} y={py} s={skalaDi(orang("darsih").y) * 1.4} /> });
    } },
  { id: "3.18", baris: 53, kam: [890, 560, 2.8], gambar: (t) => ruang(t, tanpa(isi(t, { ubah: [["darsih", { p: G.bacaGulungan }], ["ratmi", { ...RATMI_BERDIRI, p: G.berdiri }]] }), "ibu1", "ibu2")) },
  { id: "3.19", baris: 54, kam: [1620, 580, 3.0], gambar: (t) => ruang(t, tanpa(isi(t, { ubah: [["ratmi", { ...RATMI_BERDIRI, p: G.berdiri }]] }), "ibu9", "ibu10")) },
  { id: "3.20", baris: 55, kam: [1620, 640, 3.8], diam: true, gambar: (t) => ruang(t, tanpa(isi(t, { ubah: [["endang", { p: G.cengkeramTas(t) }], ["ratmi", { ...RATMI_BERDIRI, p: G.berdiri }]] }), "ibu9", "ibu10")) },
  { id: "3.21", baris: 56, kam: [760, 660, 1.8], gambar: (t) => ruang(t, isi(t, { tepuk: ["ibu1", "ibu2", "ibu3", "ibu4", "darsih"] })) },
  { id: "3.22", baris: 57, kam: [1600, 660, 1.8], gambar: (t) => ruang(t, isi(t, { tepuk: ["ibu0", "ibu1", "ibu2", "ibu3", "ibu4", "darsih", "ibu6", "ibu7", "ibu9", "ibu10", "ratmi"] })) },
  { id: "3.23", baris: 58, kam: [1180, 560, 1.05], diam: true, gambar: (t) => ruang(t, isi(t), { lampu: t % 0.5 < 0.18 ? 0.05 : 1 }) },
  { id: "3.24", baris: 59, kam: [1347, 700, 2.8], gambar: (t) => ruang(t, isi(t), { lampu: 0.05 }) },
  { id: "3.25", baris: 60, kam: [1347, 700, 3.0], gambar: (t) => ruang(t, [...isi(t), WULAN_K13], { lampu: 0.05 }) },
  { id: "3.26", baris: 61, kam: [1330, 560, 3.6], gambar: (t) => ruang(t, [...isi(t), WULAN_K13], { lampu: 0.05 }) },
  { id: "3.27", baris: 62, kam: [1347, 700, 2.8], diam: true, gambar: (t) => ruang(t, isi(t)) },
  { id: "3.28", baris: 63, kam: [1550, 660, 1.6], gambar: (t) => ruang(t, isi(t, { tepuk: ["ibu6", "ibu7", "ibu9", "ibu10", "ratmi"] })) },
];
void W;
