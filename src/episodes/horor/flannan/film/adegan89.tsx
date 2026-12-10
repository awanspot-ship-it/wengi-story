import React from "react";
import { LampuMenara, TitikPucat } from "../benda";
import { campur, ke } from "../gestur";
import { MOORE, MUIRHEAD, Pose } from "../tokoh";
import { Angin, Burung, PagarBengkok } from "./benda";
import { Adegan, Angkat, bicara, Ctx, gerak, kam, lerp, O, RIM_SIANG, sejak } from "./dasar";
import type { Peta } from "./adegan12";
import { kataDi } from "./kata";

const Siang: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children?: React.ReactNode }> = ({ c, k, children }) => (
  <Adegan c={c} k={k} latar="L7_dermaga" saring="brightness(1.22) saturate(0.85)" terang>
    <Angkat dari={820} kuat={0.5} />
    <PagarBengkok />
    <Burung t={c.T} x={900} y={250} />
    {children}
    <Angin t={c.T} n={34} o={0.26} />
  </Adegan>
);

const orang = (c: Ctx, spek: typeof MOORE, x: number, arah: 1 | -1, pose: Pose) => <O c={c} spek={spek} x={x} arah={arah} pose={pose} rim={RIM_SIANG} rimDari={1} />;

const TULIS: Pose = { pegang: "bukuPensil", tangan2: [44, -66], tangan: [52, -74], kepala: 14 };
const tulis = (t: number, k = 1): Pose => ({ ...TULIS, tangan: [52 + Math.sin(t * 9) * 4 * k, -74 + Math.cos(t * 13) * 2 * k] });
const TOPI: Pose = { topi: "tangan", tangan: [32, -46], tangan2: [28, -42] };

const X_MUIR = 1500;
const X_MOORE = 1800;

const Lampu: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; titik?: number }> = ({ c, k, titik = 0 }) => (
  <Adegan c={c} k={k} latar="L1_drone">
    <LampuMenara t={c.T} nyala={1} />
    <TitikPucat o={titik} x={235} y={648} s={0.9} />
  </Adegan>
);

export const ADEGAN89: Peta = {
  "8.1": (c) => (
    <Siang c={c} k={gerak(kam(1380, 640, 1.2), kam(1660, 640, 1.2), c.u)}>
      {orang(c, MUIRHEAD, 1480, 1, tulis(c.T))}
      {orang(c, MOORE, 1700, 1, { ...TOPI, kepala: 6, bahu: 0.6 })}
    </Siang>
  ),
  "8.2": (c) => {
    const resmi = Math.max(bicara(c, 89), bicara(c, 91));
    const tanya = Math.max(bicara(c, 90), bicara(c, 92));
    return (
      <Siang c={c} k={kam(1650, 650, 1.55)}>
        {orang(c, MUIRHEAD, X_MUIR, 1, campur(tulis(c.T, 1 - resmi), { ...TULIS, tangan: [72, -118], kepala: -6 }, resmi))}
        {orang(c, MOORE, X_MOORE, -1, campur({ ...TOPI, balik: 0.9, kepala: 2 }, { ...TOPI, tangan: [48, -66], balik: 0, kepala: -4, condong: 4 }, tanya))}
      </Siang>
    );
  },
  "8.3": (c) => {
    const turun = sejak(c, 93, -1.6, 1.2);
    const benah = sejak(c, 93, 3, 0.6) * (1 - sejak(c, 93, 4.4, 0.6));
    const pose = campur(TULIS, { pegang: "buku", tangan: [26, 0], tangan2: [-4, 20], kepala: 2, bahu: 1 }, turun);
    return (
      <Siang c={c} k={gerak(kam(1540, 620, 1.8), kam(1570, 600, 2), c.u)}>
        {orang(c, MUIRHEAD, X_MUIR, 1, campur(pose, { pegang: "buku", tangan: [26, 0], tangan2: [46, -166], kepala: 10, bahu: 0.8 }, benah))}
      </Siang>
    );
  },
  "8.4": (c) => {
    const k94 = bicara(c, 94);
    const geleng = Math.max(0, Math.sin((c.T - c.w[94].a) * 5)) * 0.4 * k94;
    return (
      <Siang c={c} k={kam(1650, 650, 1.55)}>
        {orang(c, MUIRHEAD, X_MUIR, 1, campur({ pegang: "buku", tangan: [26, 0], kepala: 2, bahu: 0.8 }, tulis(c.T, 1 - bicara(c, 95)), sejak(c, 95, -0.3, 0.8)))}
        {orang(c, MOORE, X_MOORE, -1, { ...TOPI, kepala: 10 * k94, balik: geleng, bahu: 0.5 })}
      </Siang>
    );
  },
  "8.5": (c) => {
    // "Moore mengangguk" ada di ujung baris 96
    const mulai = c.w[96].a + kataDi(96, "mengangguk", 5.65) - 0.1;
    const angguk = Math.sin(Math.max(0, Math.min(1, (c.T - mulai) / 1.1)) * Math.PI) * 22;
    return (
      <Siang c={c} k={gerak(kam(1755, 550, 2.7), kam(1750, 540, 3), c.u)}>
        {orang(c, MOORE, X_MOORE, -1, { ...TOPI, kepala: lerp(-4, 4, ke(c.u, 0.5, 0.8)) + angguk })}
      </Siang>
    );
  },

  "9.1": (c) => <Lampu c={c} k={gerak(kam(1000, 520, 1.3), kam(1300, 520, 1.3), c.u)} />,
  "9.2": (c) => <Lampu c={c} k={kam(1650, 560, 1.5)} />,
  "9.3": (c) => <Lampu c={c} k={gerak(kam(1100, 500, 1.1), kam(1100, 380, 1.55), c.u)} />,
  "9.4": (c) => <Lampu c={c} k={kam(1260, 540, 1)} />,
  "9.5": (c) => <Lampu c={c} k={kam(960, 540, 1)} titik={sejak(c, 100, kataDi(100, "barat", 4.7) - 0.3, 1.6)} />,
};
