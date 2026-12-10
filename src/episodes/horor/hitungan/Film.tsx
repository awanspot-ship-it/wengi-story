import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadPoppins } from "../../../shared/fontLokal";
import { Teks } from "./Teks";
import { MerekWengi } from "../logo-wengi-story";
import { SHOT0 } from "./adegan0";
import { SHOT04 } from "./adegan04";
import { SHOT1 } from "./adegan1";
import { SHOT58 } from "./adegan58";
import { SHOT912 } from "./adegan912";
import { Ctx, Shot, ke } from "./dasar";
import { NASKAH } from "./naskah";
import { SEGMEN } from "./segmen";
import { Suara as SuaraFilm } from "./suara";
import { Nama } from "./tokoh";
import { SUSUNAN, Waktu, susun, ukur } from "./waktu";

loadPoppins();

const FPS = 30;
const SHOT: Record<string, Shot> = { ...SHOT0, ...SHOT04, ...SHOT1, ...SHOT58, ...SHOT912 };

// subtitle panjang dipotong per kalimat/koma, pindah sebanding jumlah huruf
const potong = (teks: string): string[] => {
  if (teks.length <= 90) return [teks];
  const bagian = teks.match(/[^.!?,]+[.!?,]*\s*/g) ?? [teks];
  const hasil: string[] = [];
  bagian.forEach((b) => {
    const akhir = hasil[hasil.length - 1];
    if (akhir !== undefined && (akhir + b).length <= 90) hasil[hasil.length - 1] = akhir + b;
    else hasil.push(b);
  });
  return hasil.map((h) => h.trim());
};
const potonganDi = (teks: string, u: number) => {
  const p = potong(teks);
  const total = p.reduce((n, x) => n + x.length, 0);
  let jumlah = 0;
  for (const x of p) {
    jumlah += x.length;
    if (u < jumlah / total) return x;
  }
  return p[p.length - 1];
};

const URUT_BARIS = Object.keys(NASKAH).map(Number).sort((a, b) => a - b);
// nama kecil hanya di baris pertama tiap giliran (pembicara berganti); narator tanpa nama; Bimo baru bernama sesudah 2.0
const namaTampil = (no: number, id: string): string | null => {
  const siapa = NASKAH[no].siapa;
  if (siapa === "NARATOR") return null;
  const i = URUT_BARIS.indexOf(no);
  if (i > 0 && NASKAH[URUT_BARIS[i - 1]].siapa === siapa) return null;
  if (siapa === "BIMO" && Number(id.split(".")[0]) < 2) return null;
  return siapa.charAt(0) + siapa.slice(1).toLowerCase();
};

export const Film: React.FC<{ waktu: Waktu }> = ({ waktu }) => {
  const frame = useCurrentFrame();
  const T = frame / FPS;
  const id = (SUSUNAN.find(([s]) => T < waktu.shot[s].b) ?? SUSUNAN[SUSUNAN.length - 1])[0];
  const r = waktu.shot[id];
  const no = Object.keys(waktu.baris)
    .map(Number)
    .find((n) => T >= waktu.baris[n].a - 0.05 && T < waktu.baris[n].b + 0.15);
  const c: Ctx = {
    id,
    T,
    k: T - r.a,
    d: r.b - r.a,
    u: (T - r.a) / (r.b - r.a),
    frame,
    w: waktu,
    // rahang sementara selama baris tokoh itu diucapkan (diganti amplitudo rekaman bila sudah ada)
    mulut: (nama: Nama) => {
      if (!no || NASKAH[no].siapa !== nama.toUpperCase()) return 0;
      const rel = T - waktu.baris[no].a;
      const seg = SEGMEN[no];
      const bersuara = seg ? seg.some(([x, y]) => rel >= x && rel < y) : rel >= 0 && rel < waktu.baris[no].b - waktu.baris[no].a;
      return bersuara ? Math.max(0, Math.sin(T * 13) * 0.6 + Math.sin(T * 7.3) * 0.4) : 0;
    },
  };
  const S = SHOT[id];
  const kabutPutih = id === "0.5" ? ke(T, r.b - 0.8, r.b) : 0;
  const baris = no && id !== "12.4" ? NASKAH[no] : null;
  const o = no ? ke(T, waktu.baris[no].a - 0.05, waktu.baris[no].a + 0.15) : 0;
  return (
    <AbsoluteFill style={{ background: "#05060c" }}>
      <S c={c} />
      {kabutPutih > 0 ? <AbsoluteFill style={{ background: "#f4f2ee", opacity: kabutPutih }} /> : null}
      {baris && no ? <Teks teks={potonganDi(baris.teks, (T - waktu.baris[no].a) / (waktu.baris[no].b - waktu.baris[no].a))} siapa={baris.siapa} o={o} nama={namaTampil(no, id)} /> : null}
      <div style={{ position: "absolute", right: 40, top: 32, opacity: 0.8 }}>
        <MerekWengi tinggi={68} />
      </div>
      <SuaraFilm waktu={waktu} />
    </AbsoluteFill>
  );
};

export const HitunganFilmComposition: React.FC = () => (
  <Composition
    id="Wengi-Hitungan-Film"
    component={Film}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={30}
    defaultProps={{ waktu: susun({}) }}
    calculateMetadata={async () => {
      const waktu = susun(await ukur());
      return { durationInFrames: Math.ceil(waktu.total * FPS), props: { waktu } };
    }}
  />
);
