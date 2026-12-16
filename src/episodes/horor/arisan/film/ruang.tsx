import React from "react";
import { DepanRuang, DINGKLIK, Kursi, KURSI, KURSI13, LINGKAR, MejaGelas, RuangTamu, skalaDi } from "../latar";
import { C, G, W } from "../gestur";
import { Pemain, Sosok } from "./umum";

// L2 ruang tamu rumah Bu Ratmi (Mode 2 kode). Denah dikunci di shot.md.
const IBU_VAR = ["ibuA", "ibuB", "ibuC"];
export const IBU12 = (): Pemain[] =>
  KURSI.slice(0, 12).map((k, i) => ({
    id: i === 11 ? "ratmi" : i === 5 ? "darsih" : i === 8 ? "endang" : `ibu${i}`,
    c: i === 11 ? C.ratmi : i === 5 ? C.darsih : i === 8 ? C.endang : C[IBU_VAR[i % 3]],
    x: k.x + k.arah * 4, y: k.y, arah: k.arah, p: G.duduk,
  }));
export const SEKAR_DINGKLIK: Pemain = { id: "sekar", c: C.sekar, x: DINGKLIK.x, y: DINGKLIK.y, arah: -1, p: G.dingklik };
export const WULAN_K13: Pemain = { id: "wulan", c: C.wulan, x: KURSI13.x + KURSI13.arah * 4, y: KURSI13.y, arah: KURSI13.arah, p: W.dudukMenunduk, hantu: true };

// isi ruang: kursi, meja-gelas, pemain; lampu 0..1 (padam: hanya hantu yang tampak)
export const Ruang: React.FC<{ t: number; pemain: Pemain[]; kocok?: number; lampu?: number; benda?: React.ReactNode; pintuDepan?: number; jam?: string }> = ({ t, pemain, kocok = 0, lampu = 1, benda, pintuDepan, jam }) => {
  const manusia = pemain.filter((d) => !d.hantu);
  const hantu = pemain.filter((d) => d.hantu);
  const isi: { y: number; el: React.ReactNode }[] = [
    ...KURSI.map((k) => ({ y: k.y - 0.5, el: <Kursi key={`k${k.i}`} x={k.x} y={k.y} arah={k.arah} /> })),
    { y: LINGKAR.y - 6, el: <MejaGelas key="meja" t={t} kocok={kocok} /> },
    { y: DINGKLIK.y - 0.5, el: <rect key="dingklik" x={DINGKLIK.x - 26} y={DINGKLIK.y - 64 * skalaDi(DINGKLIK.y)} width={52} height={64 * skalaDi(DINGKLIK.y)} fill="#140806" /> },
    ...manusia.map((d) => ({ y: d.y, el: <Sosok key={d.id} d={d} t={t} /> })),
  ].sort((a, b) => a.y - b.y);
  return (
    <g>
      <RuangTamu t={t} siluet lampu={lampu} pintuDepan={pintuDepan} jam={jam} />
      {isi.map((o) => o.el)}
      {benda}
      {lampu < 1 ? <rect x={-200} y={-200} width={3000} height={1500} fill="#020102" opacity={0.9 * (1 - lampu)} /> : null}
      {hantu.map((d) => <Sosok key={d.id} d={d} t={t} />)}
      <DepanRuang berat={0.95} />
    </g>
  );
};
