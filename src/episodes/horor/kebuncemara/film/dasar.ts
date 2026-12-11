import { getRemotionEnvironment } from "remotion";
import { NASKAH } from "./naskah";

// Latar v3 gaya Flannan (gambar Flow 21:9 diwarnai per waktu, dunia 2546 x 1080). hz = garis cakrawala untuk skala tokoh.
// Satu gambar per lokasi; warna waktu dipasang skrip warnai_v3.py. Tidak ada adegan siang.
export type Waktu = "pagi" | "sore" | "magrib" | "malam";
export type LatarId = "L1" | "L2" | "L3s" | "L3o" | "L3m" | "L3p" | "L4m" | "L4p" | "L5" | "L6";
export const LEBAR = 2546;
// Studio memakai PROKSI ringan (latar 2546x1080, barang 1x) supaya laptop tidak berat; render/still tetap 4K.
// Proksi dibuat dari berkas 4K (v3/proksi/); bila latar 4K diganti, buat ulang proksinya.
const PROKSI = getRemotionEnvironment().isStudio;
const V3_ASLI = "wengi/kebun-cemara/latar/v3/";
const V3 = V3_ASLI + (PROKSI ? "proksi/" : "");
// SKEMA WARNA (uji user 10 Des). Ganti di sini lalu lihat di Studio:
//  "waktu"      = pagi hijau-toska, sore jingga, magrib merah, malam indigo
//  "pagiJingga" = pagi memakai jingga sore; sore, magrib, malam tetap
//  "semuaMalam" = semua latar, barang, dan warna tokoh versi malam
export type Skema = "waktu" | "pagiJingga" | "semuaMalam";
export const SKEMA = "waktu" as Skema;
const ganti = (w: Waktu): Waktu => (SKEMA === "semuaMalam" ? "malam" : SKEMA === "pagiJingga" && w === "pagi" ? "sore" : w);
const LATAR_ASLI: Record<LatarId, { berkas: string; hz: number; waktu: Waktu; kabutY: number; catatan?: string }> = {
  L1: { kabutY: 0, berkas: V3 + "L1_sore.jpg", hz: 0, waktu: "sore" },
  L2: { kabutY: 800, berkas: V3 + "L2_sore.jpg", hz: 680, waktu: "sore" },
  L3s: { kabutY: 770, berkas: V3 + "L3_sore.jpg", hz: 460, waktu: "sore" },
  L3o: { kabutY: 770, berkas: V3 + "L3_magrib.jpg", hz: 460, waktu: "magrib" },
  L3m: { kabutY: 770, berkas: V3 + "L3_malam.jpg", hz: 460, waktu: "malam" },
  L3p: { kabutY: 770, berkas: V3 + "L3_pagi.jpg", hz: 460, waktu: "pagi" },
  L4m: { kabutY: 760, berkas: V3 + "L4_malam.jpg", hz: 700, waktu: "malam" },
  L4p: { kabutY: 760, berkas: V3 + "L4_pagi.jpg", hz: 700, waktu: "pagi" },
  L5: { kabutY: 0, berkas: V3 + "L5_malam.jpg", hz: 370, waktu: "malam" },
  L6: { kabutY: 860, berkas: V3 + "L6_pagi.jpg", hz: 590, waktu: "pagi" },
};
export const LATAR = Object.fromEntries(
  Object.entries(LATAR_ASLI).map(([k, v]) => {
    const w = ganti(v.waktu);
    return [k, w === v.waktu ? v : { ...v, berkas: v.berkas.replace(/_(sore|magrib|pagi|malam)\.jpg$/, `_${w}.jpg`), waktu: w }];
  }),
) as typeof LATAR_ASLI;
// topeng langit per lokasi (putih = langit) untuk lapisan awan bergerak; interior tanpa langit
export const langit = (id: LatarId): string | null => {
  const k = id.slice(0, 2);
  return k === "L5" ? null : `${V3_ASLI}langit/${k}.png`;
};
export const benda = (nama: string, w: Waktu) => `${V3}benda/${nama}_${ganti(w)}.png`;

// warna tokoh & kabut per waktu (gaya Flannan: badan hampir hitam berwarna waktu, cahaya tepi dari langit)
export const WARNA_WAKTU: Record<Waktu, { siluet: string; rim: string; kabut: string; redup: number }> = {
  pagi: { siluet: "#050d0c", rim: "#c9ddbf", kabut: "#a9c0aa", redup: 0.3 },
  sore: { siluet: "#0d0502", rim: "#f6c886", kabut: "#d29e66", redup: 0.25 },
  magrib: { siluet: "#0a0106", rim: "#e9998d", kabut: "#c27c7c", redup: 0.35 },
  malam: { siluet: "#030309", rim: "#a3b0de", kabut: "#7884b5", redup: 0.55 },
};

// skala rig (s) agar tinggi tokoh dewasa ≈ (kaki - cakrawala) x 1,03
export const skala = (latar: LatarId, kaki: number, tinggiSpek = 1) => Math.max(0.02, ((kaki - LATAR[latar].hz) * 1.03) / (330 * tinggiSpek));

// perkiraan lama baris (belum ada rekaman): narator ±2,1 kata/dtk, tokoh ±2,4 kata/dtk + jeda naskah
export const lamaBaris = (no: string) => {
  const b = NASKAH.find((x) => x.no === asal(no));
  if (!b) return 0;
  const kata = b.teks.split(/\s+/).filter(Boolean).length;
  const laju = b.siapa === "NARATOR" ? 2.1 : 2.4;
  return b.jedaAwal + (kata ? 0.35 + kata / laju : 0) + b.jeda;
};
// baris yang DIULANG (mis. kail pembuka) ditulis "<no>@<label>": teks, lama wav, dan waktu kata ikut baris aslinya
export const asal = (no: string) => no.split("@")[0];
export const baris = (no: string) => NASKAH.find((x) => x.no === asal(no))!;
