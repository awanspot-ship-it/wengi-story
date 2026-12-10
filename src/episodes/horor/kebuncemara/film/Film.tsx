import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { GambarDunia, KabutDepan, KabutTanah, svgKam, Teks } from "../benda";
import { asal, langit, LATAR, LatarId, lamaBaris, LEBAR, baris as barisDi, WARNA_WAKTU } from "./dasar";
import { Awan } from "./awan";
import { LayarHP } from "./layar";
import { Ctx, SHOT } from "./shot";
import { LAMA_VO } from "./kata";
import { SuaraFilm } from "./suara";

// Film Kebun Cemara (Visual v2). Lama baris = lama wav rekaman (kata.ts dari Suara, 10 Des 2026);
// baris tanpa wav jatuh ke perkiraan jumlah kata (dasar.ts). Jeda naskah (jeda N) tetap ditambahkan.
const FPS = 30;
const PAD_AWAL = 0.35;
const PAD_AKHIR = 0.5;
const JARAK = 0.25; // sela antar baris dalam satu shot (potongan wav sudah membawa ±0,1 dtk tepi)

type Jadwal = { a: number; b: number; baris: Record<string, { a: number; b: number }> };
export const JADWAL: Jadwal[] = (() => {
  let T = 0;
  return SHOT.map((s) => {
    let t = PAD_AWAL;
    const baris: Record<string, { a: number; b: number }> = {};
    for (const no of s.baris) {
      const b = barisDi(no);
      const awal = t + b.jedaAwal;
      const lama = LAMA_VO[asal(no)] ?? lamaBaris(no) - b.jedaAwal - b.jeda;
      baris[no] = { a: awal, b: awal + lama };
      t = awal + lama + b.jeda + JARAK;
    }
    const d = Math.max(s.min ?? 0, s.baris.length ? t - JARAK + PAD_AKHIR : 3, 2.2);
    const j = { a: T, b: T + d, baris };
    T += d;
    return j;
  });
})();
export const DURASI = JADWAL[JADWAL.length - 1].b;
// baris ulangan ("19a@kail") TIDAK dikirim ke Suara sebagai VO otomatis (berkasnya tidak ada dan B("19a") harus tetap
// menunjuk adegan aslinya); Suara memasang suara kail sendiri lewat S("0.1") / KAIL di bawah.
const JADWAL_SUARA = JADWAL.map((j, i) => ({ ...j, id: SHOT[i].id, baris: Object.fromEntries(Object.entries(j.baris).filter(([no]) => !no.includes("@"))) }));
export const KAIL = { id: "0.1", baris: ["19a", "19b"] }; // untuk Suara: waktu tiap baris kail = JADWAL[0].a + JADWAL[0].baris["19a@kail"].a

const indeksDi = (T: number) => {
  let i = JADWAL.findIndex((j) => T < j.b);
  if (i < 0) i = JADWAL.length - 1;
  return i;
};

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const T = frame / FPS;
  const i = indeksDi(T);
  const s = SHOT[i];
  const j = JADWAL[i];
  const c: Ctx = { T, t: T - j.a, d: j.b - j.a, w: (no) => j.baris[no] ?? { a: 0, b: 0 } };
  const kam = s.kam(c);
  const L = LATAR[s.latar];
  const layar = s.layar?.(c);
  const gelap = s.gelap?.(c) ?? 0;

  // subtitle: baris aktif di shot ini, dipecah per kalimat
  let sub: { teks: string; siapa: string; o: number } | null = null;
  for (const no of s.baris) {
    const w = j.baris[no];
    if (c.t < w.a - 0.05 || c.t > w.b + 0.3) continue;
    const b = barisDi(no);
    const bagian = b.teks.split(/(?<=[.?!])\s+/);
    const total = bagian.reduce((n, x) => n + x.length, 0);
    let a = w.a;
    for (const x of bagian) {
      const d = ((w.b - w.a) * x.length) / total;
      if (c.t < a + d + 0.15 || x === bagian[bagian.length - 1]) {
        sub = { teks: x, siapa: b.siapa === "PENAGIH" ? "PENAGIH" : b.siapa, o: Math.min(1, (c.t - w.a + 0.05) / 0.2, (w.b + 0.3 - c.t) / 0.2) };
        break;
      }
      a += d;
    }
  }

  const masuk = s.masuk === "hitam" ? 1 - Math.min(1, c.t / 0.7) : 0;
  const kabutMasuk = s.masuk === "kabut" ? 1 - Math.min(1, c.t / 1.6) : 0;
  const akhir = Math.min(1, Math.max(0, (T - (DURASI - 1.2)) / 1.2));

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <SuaraFilm jadwal={JADWAL_SUARA} />
      <GambarDunia berkas={L.berkas} kam={kam} lebar={LEBAR} filter={layar ? "blur(6px) brightness(0.45)" : undefined} />
      {!layar ? (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <g transform={svgKam(kam)}>
            {langit(s.latar as LatarId) ? <Awan topeng={langit(s.latar as LatarId)!} t={T} warna={WARNA_WAKTU[L.waktu].siluet} kuat={L.waktu === "malam" ? 0.8 : 0.6} id={`aw${s.id}`} lebar={LEBAR} /> : null}
            {s.kabut && L.kabutY ? <KabutTanah t={T} id={`kb${s.id}`} kuat={s.kabut * 0.55} y={L.kabutY} lebar={LEBAR} warna={[WARNA_WAKTU[L.waktu].kabut, WARNA_WAKTU[L.waktu].kabut, WARNA_WAKTU[L.waktu].siluet]} /> : null}
            {s.isi?.(c)}
          </g>
        </svg>
      ) : null}
      {/* lapis depan paralaks: kabut dekat kamera bergerak 1,35x lebih cepat dari dunia saat kamera bergeser/mendorong */}
      {!layar && s.kabut ? (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <g transform={svgKam(kam, 1.35)}>
            <KabutDepan t={T} id={`kd${s.id}`} o={Math.min(1, s.kabut * 1.6)} warna={WARNA_WAKTU[L.waktu].kabut} />
          </g>
        </svg>
      ) : null}
      {gelap > 0 ? <AbsoluteFill style={{ background: "#000", opacity: gelap }} /> : null}
      {layar ? <LayarHP isi={layar.isi} t={c.t} kilas={layar.kilas ?? 0} /> : null}
      {s.atas?.(c)}
      {sub ? <Teks teks={sub.teks} siapa={sub.siapa} o={Math.max(0, sub.o)} /> : null}
      {kabutMasuk > 0 ? <AbsoluteFill style={{ background: WARNA_WAKTU[L.waktu].kabut, opacity: kabutMasuk }} /> : null}
      {masuk + akhir > 0 ? <AbsoluteFill style={{ background: "#000", opacity: Math.min(1, masuk + akhir) }} /> : null}
      {L.catatan ? <div style={{ position: "absolute", left: 24, top: 18, fontFamily: "sans-serif", fontSize: 20, color: "#ff9a7a", textShadow: "0 1px 4px #000" }}>{L.catatan}</div> : null}
    </AbsoluteFill>
  );
};
export const Pratinjau = Film;
// pratinjau satu adegan: ?k=PratinjauAdegan dan frame relatif awal adegan dihitung skrip
export const awalAdegan = (n: number) => JADWAL[SHOT.findIndex((s) => s.id.startsWith(`${n}.`))].a;

export const KebunCemaraFilmComposition = () => <Composition id="Wengi-KebunCemara-Film" component={Film} durationInFrames={Math.ceil(DURASI * FPS)} fps={FPS} width={1920} height={1080} />;
