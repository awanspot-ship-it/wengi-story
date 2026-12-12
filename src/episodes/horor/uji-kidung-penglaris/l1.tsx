import React from "react";
import type { Waktu } from "../penglaris/film/dasar";

// Latar kode L1 (pasar/kantor paguyuban) gaya Kidung untuk dunia film Penglaris 2546x1080.
// Koordinat benda mengikuti lukisan asli: kantor x 580-1090, brankas 686-832 (alas 668), meja 908, tiang 600 dan 962,
// petromaks 882, jamu 1625, lapak Karti 1850, lapak 13 di 2058, gudang x 140-405. Garis lantai = 668.
export const LEBAR = 2546;
export const LANTAI = 668;
const TINGGI = 1080;
const LAMPU_X = 882;

const acak = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const Papan: React.FC<{ lebar: number }> = ({ lebar }) => {
  const n = Math.ceil(LEBAR / lebar);
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={i * lebar} y={90} width={lebar} height={LANTAI - 90} fill={i % 2 ? "#000" : "#fff"} opacity={0.03 + 0.05 * acak(i)} />
          <rect x={i * lebar - 1.5} y={90} width={3} height={LANTAI - 90} fill="#1a0508" opacity={0.8} />
          {[0.2, 0.5, 0.78].map((r, k) => (
            <rect key={k} x={i * lebar + lebar * (0.25 + 0.4 * acak(i * 3 + k))} y={90 + (LANTAI - 90) * r} width={1.5} height={26 + 40 * acak(i + k)} fill="#1a0508" opacity={0.35} />
          ))}
        </g>
      ))}
    </g>
  );
};

const Tiang: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 20} y={90} width={40} height={LANTAI - 90} fill="#2a0e0c" />
    <rect x={x - 20} y={90} width={5} height={LANTAI - 90} fill="#c49a4a" opacity={0.25} />
    <rect x={x - 32} y={LANTAI - 30} width={64} height={30} fill="#150608" />
  </g>
);

const Lapak: React.FC<{ x: number; l: number; tinggi?: number }> = ({ x, l, tinggi = 230 }) => (
  <g>
    <rect x={x - l / 2 + 8} y={LANTAI - tinggi} width={10} height={tinggi} fill="#1a0a08" />
    <rect x={x + l / 2 - 18} y={LANTAI - tinggi} width={10} height={tinggi} fill="#1a0a08" />
    <polygon points={`${x - l / 2 - 14},${LANTAI - tinggi + 12} ${x - l / 2 + 20},${LANTAI - tinggi - 34} ${x + l / 2 - 20},${LANTAI - tinggi - 34} ${x + l / 2 + 14},${LANTAI - tinggi + 12}`} fill="#3a1410" />
    <rect x={x - l / 2 - 14} y={LANTAI - tinggi + 12} width={l + 28} height={5} fill="#c49a4a" opacity={0.35} />
    <rect x={x - l / 2 + 4} y={LANTAI - 96} width={l - 8} height={96} fill="#24100c" />
    <rect x={x - l / 2 + 4} y={LANTAI - 96} width={l - 8} height={5} fill="#c49a4a" opacity={0.4} />
  </g>
);

export const Brankas: React.FC<{ keadaan?: "awal" | "kosong" | "isi" | "tutup" }> = ({ keadaan = "awal" }) => {
  const buka = keadaan === "kosong" || keadaan === "isi";
  return (
    <g>
      <rect x={686} y={472} width={146} height={196} fill="#1c1c20" />
      <rect x={686} y={472} width={146} height={6} fill="#4a4a52" opacity={0.6} />
      {buka ? (
        <>
          <rect x={698} y={486} width={122} height={168} fill="#070508" />
          <polygon points="698,486 666,470 666,672 698,654" fill="#2a2a30" />
          <rect x={704} y={560} width={110} height={4} fill="#2a2a30" />
          {keadaan === "isi" ? <rect x={712} y={520} width={90} height={38} fill="#7a6a3a" /> : null}
        </>
      ) : (
        <>
          <rect x={698} y={486} width={122} height={168} fill="#2a2a30" />
          <circle cx={780} cy={570} r={10} fill="#8a7a50" />
          <rect x={704} y={600} width={14} height={6} fill="#5a5a62" />
        </>
      )}
      <rect x={684} y={LANTAI - 8} width={150} height={8} fill="#000" opacity={0.5} />
    </g>
  );
};

type Props = { waktu: Waktu; t: number; brankas?: "awal" | "kosong" | "isi" | "tutup" };
export const LatarL1: React.FC<Props> = ({ waktu, t, brankas = "awal" }) => {
  const g = waktu === "pagigelap" ? 0.78 : waktu === "pagi" ? 1 : 0.7;
  const kedip = 0.94 + 0.06 * Math.sin(t * 13) * Math.sin(t * 5.3);
  return (
    <g>
      <defs>
        <radialGradient id="l1-wall" gradientUnits="userSpaceOnUse" cx={LAMPU_X} cy={380} r={1400}>
          <stop offset="0" stopColor="#ffd9a0" />
          <stop offset="0.2" stopColor="#c8581e" />
          <stop offset="0.5" stopColor="#6a1a14" />
          <stop offset="1" stopColor="#14060a" />
        </radialGradient>
        <radialGradient id="l1-lantai" gradientUnits="userSpaceOnUse" cx={LAMPU_X} cy={LANTAI} r={1500}>
          <stop offset="0" stopColor="#7a3a1c" />
          <stop offset="0.5" stopColor="#2a0e0e" />
          <stop offset="1" stopColor="#0a0408" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={LEBAR} height={TINGGI} fill="#1a0a10" />
      <g opacity={g}>
        <rect x={0} y={90} width={LEBAR} height={LANTAI - 90} fill="url(#l1-wall)" />
        <g opacity={0.55}><Papan lebar={96} /></g>
        <rect x={0} y={90} width={LEBAR} height={34} fill="#2a0c0c" />
        <rect x={0} y={124} width={LEBAR} height={5} fill="#c49a4a" opacity={0.55} />
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} d={`M ${i * 84 + 12} 107 q 14 -14 28 0 q 14 14 28 0`} stroke="#c49a4a" strokeWidth={2.2} fill="none" opacity={0.45} />
        ))}
        {/* kantor paguyuban: bukaan gelap di antara tiang 600 dan 962 */}
        <rect x={600} y={196} width={362} height={LANTAI - 196} fill="#12060a" />
        <rect x={588} y={184} width={386} height={14} fill="#3a1410" />
        <rect x={660} y={140} width={240} height={34} fill="#1c0a0c" stroke="#c49a4a" strokeOpacity={0.5} strokeWidth={2} />
        <rect x={600} y={196} width={362} height={LANTAI - 196} fill="none" stroke="#c49a4a" strokeWidth={3} opacity={0.35} />
        <Brankas keadaan={brankas} />
        <rect x={850} y={LANTAI - 78} width={120} height={78} fill="#2a1410" />
        <rect x={846} y={LANTAI - 84} width={128} height={9} fill="#4a2a1c" />
        {/* gudang */}
        <rect x={140} y={300} width={265} height={LANTAI - 300} fill="#1a0a0a" />
        <rect x={130} y={288} width={285} height={14} fill="#3a1410" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={152 + i * 50} y={310} width={4} height={LANTAI - 320} fill="#07030a" opacity={0.7} />)}
        <rect x={262} y={470} width={10} height={44} fill="#c49a4a" opacity={0.5} />
        {[600, 962, 1290, 1560, 2290].map((x) => <Tiang key={x} x={x} />)}
        <Lapak x={1625} l={210} />
        <Lapak x={1850} l={230} />
        <Lapak x={2058} l={240} />
      </g>
      <rect x={0} y={LANTAI} width={LEBAR} height={TINGGI - LANTAI} fill="url(#l1-lantai)" />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 27 }, (_, c) => (
          <rect key={`${r}-${c}`} x={c * 104 + (r % 2) * 52 - 40} y={LANTAI + 10 + r * 100} width={100} height={92} fill={(r + c) % 2 ? "#6a1218" : "#2a0c10"} opacity={0.2 * g} />
        ))
      )}
      <rect x={0} y={LANTAI} width={LEBAR} height={5} fill="#000" opacity={0.6} />
      <circle cx={LAMPU_X} cy={380} r={200 * kedip} fill="#ffcf8a" opacity={0.14} />
    </g>
  );
};
