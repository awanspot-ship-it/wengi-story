import React from "react";
import { Sequence } from "remotion";
import { TerbangDrone } from "../Drone";
import { campur, ke } from "../gestur";
import { HARVIE, MOORE, Pose } from "../tokoh";
import { kataDi } from "./kata";
import { Geladak, KAKI_KAPAL, Roket, Angin } from "./benda";
import { Adegan, bicara, Ctx, gerak, kam, lerp, O, RIM_SIANG, sejak } from "./dasar";

export type Peta = Record<string, (c: Ctx) => React.ReactNode>;

// kabut tipis yang melintas (dunia)
const KabutLewat: React.FC<{ t: number; y: number; o?: number }> = ({ t, y, o = 0.16 }) => (
  <g>
    <defs>
      <radialGradient id="a1Kabut" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#a9b6da" stopOpacity={1} />
        <stop offset="1" stopColor="#a9b6da" stopOpacity={0} />
      </radialGradient>
    </defs>
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={((i * 760 + t * (22 + i * 7)) % 3100) - 300} cy={y + (i % 2) * 60} rx={560} ry={70} fill="url(#a1Kabut)" opacity={o} />
    ))}
  </g>
);

// L2 digeser dan diperbesar supaya cakrawala ±500 (setinggi mata tokoh di geladak), lalu ikut terayun
const ayunL2 = (t: number) => ({ x: -315 + Math.sin(t * 0.55) * 6, y: -369 + Math.sin(t * 0.8) * 10, w: 3150, h: 1350 });

const X_HARVIE = 1090;
const X_MOORE = 1430;

const Kapal: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children: React.ReactNode }> = ({ c, k, children }) => (
  <Adegan c={c} k={k} latar="L2_laut" letak={ayunL2(c.T)} terang>
    <Geladak lapis="belakang" />
    <Geladak lapis="depan" />
    {children}
    <Angin t={c.T} n={18} o={0.16} />
  </Adegan>
);

const orangKapal = (c: Ctx, spek: typeof MOORE, x: number, arah: 1 | -1, pose: Pose) => <O c={c} spek={spek} x={x} y={KAKI_KAPAL} arah={arah} pose={pose} rim={RIM_SIANG} rimDari={1} />;

// Moore memegang topi di depan dada
const PEGANG: Pose = { topi: "tangan", tangan: [34, -52], tangan2: [30, -50], kepala: 4 };
const putarTopi = (c: Ctx, k: number): Pose => ({ ...PEGANG, tangan: [34 + Math.sin(c.T * 4.2) * 10 * k, -54 - Math.cos(c.T * 4.2) * 7 * k], tangan2: [30 - Math.sin(c.T * 4.2) * 7 * k, -50], kepala: 4 - 10 * k });
const dagu = (c: Ctx, nomor: number[]): Pose => {
  const k = Math.max(...nomor.map((n) => bicara(c, n)));
  return { kepala: -14 * k, condong: -3 * k, tangan: [lerp(6, 40, k), lerp(22, -30, k)] };
};

const kapalKecil = (t: number) => (
  <g transform={`translate(${760 + t * 9} ${830 + Math.sin(t * 1.1) * 7}) rotate(${Math.sin(t * 0.8) * 2.4}) scale(1.15)`} fill="#0a0e1c">
    <path d="M -190 -34 L 176 -40 L 226 -50 L 190 6 C 120 24 -110 24 -168 6 Z" />
    <rect x={-70} y={-82} width={110} height={46} />
    <rect x={-20} y={-132} width={30} height={52} />
    <rect x={-120} y={-210} width={7} height={176} />
    <rect x={96} y={-180} width={6} height={142} />
    <path d="M -116 -206 L -186 -36 M 100 -176 L 214 -48" stroke="#0a0e1c" strokeWidth={3} fill="none" />
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={-20 - i * 18} cy={-150 - i * 24 + Math.sin(t * 1.3 + i) * 4} rx={18 + i * 11} ry={12 + i * 6} fill="#4a5470" opacity={0.5 - i * 0.1} />
    ))}
    <ellipse cx={20} cy={14} rx={260} ry={14} fill="#c6d2ea" opacity={0.2} />
  </g>
);

export const ADEGAN12: Peta = {
  "1.2": (c) => (
    <Sequence from={Math.round((c.T - c.k) * 30)} layout="none">
      <TerbangDrone dur={Math.round(c.d * 30)} />
    </Sequence>
  ),

  "2.1": (c) => (
    <Adegan c={c} k={gerak(kam(1060, 620, 1.25), kam(1360, 620, 1.25), c.u)} latar="L2_laut" terang>
      {kapalKecil(c.k)}
      <KabutLewat t={c.T} y={720} o={0.2} />
    </Adegan>
  ),
  "2.2": (c) => {
    const harvie = dagu(c, [5, 7, 9]);
    const moore = putarTopi(c, Math.max(bicara(c, 6), bicara(c, 8), bicara(c, 10)));
    return (
      <Kapal c={c} k={kam(1260, 720, 1.5)}>
        {orangKapal(c, HARVIE, X_HARVIE, 1, harvie)}
        {orangKapal(c, MOORE, X_MOORE, -1, moore)}
      </Kapal>
    );
  },
  "2.3": (c) => (
    <Kapal c={c} k={gerak(kam(1480, 660, 1.75), kam(1500, 640, 2), c.u)}>
      {orangKapal(c, MOORE, X_MOORE, 1, { ...PEGANG, kepala: lerp(-4, 6, ke(c.k, c.d * 0.55, c.d * 0.9)) })}
    </Kapal>
  ),
  "2.4": (c) => {
    const sisip = c.T > c.w[12].a + kataDi(12, "mana", 0.9) && c.T < c.w[13].a - 0.25;
    // sisipan = kamera menembus jauh ke pulau yang sama
    if (sisip)
      return (
        <Adegan c={c} k={gerak(kam(2060, 430, 3), kam(2055, 420, 3.4), c.u)} latar="L2_laut" letak={ayunL2(c.T)} terang>
          <g stroke="#2b3248" fill="none" strokeLinecap="round">
            <path d="M 1985 452 L 1985 356" strokeWidth={4} />
            <path d="M 1985 360 C 1998 386 1992 418 1987 446" strokeWidth={1.4} />
            <circle cx={1985} cy={354} r={3.5} fill="#2b3248" />
          </g>
        </Adegan>
      );
    const tunjuk = bicara(c, 12);
    const cemas = bicara(c, 14);
    const moore = campur(campur(PEGANG, { topi: "tangan", tangan: [112, -100], tangan2: [30, -50], kepala: -8, condong: 6 }, tunjuk), { topi: "tangan", tangan: [34, -52], tangan2: [30, -50], kepala: 14, bahu: 0.5 }, cemas);
    const geleng = bicara(c, 13);
    return (
      <Kapal c={c} k={kam(1300, 710, 1.4)}>
        {orangKapal(c, HARVIE, X_HARVIE, 1, { ...dagu(c, [13]), balik: Math.max(0, Math.sin((c.T - c.w[13].a) * 4)) * 0.45 * geleng })}
        {orangKapal(c, MOORE, X_MOORE, 1, moore)}
      </Kapal>
    );
  },
  "2.5": (c) => (
    <Kapal c={c} k={kam(1050, 640, 1.8)}>
      {orangKapal(c, HARVIE, X_HARVIE, -1, campur({}, { tangan: [58, -196], tangan2: [48, -118], kepala: -12, condong: 6 }, bicara(c, 15, 0.2, 0.8)))}
    </Kapal>
  ),
  "2.6": (c) => (
    <Adegan c={c} k={kam(1750, 560, 1.4)} latar="L2_laut" terang>
      <Roket k={c.k - 0.8} x={1560} y0={900} y1={280} />
    </Adegan>
  ),
  "2.7": (c) => {
    const pasang = sejak(c, 18, kataDi(18, "ini", 1.3) - 0.1, 0.8);
    const lepas = sejak(c, 19, c.w[19].b - c.w[19].a + 0.15, 0.4);
    const jalan = ke(c.T, c.w[19].b + 0.4, c.T - c.k + c.d + 0.8);
    const angguk = Math.sin((c.T - c.w[18].a) * 5.5) * 9 * bicara(c, 18);
    let moore: Pose = campur(PEGANG, { topi: "tangan", tangan: [24, -180], tangan2: [30, -50] }, pasang);
    if (pasang > 0.97) moore = campur({ topi: "kepala", tangan: [24, -180] }, {}, lepas);
    moore = { ...moore, kepala: (moore.kepala ?? 0) + angguk };
    if (jalan > 0) moore = { ...moore, langkah: c.T * 4.6 };
    return (
      <Kapal c={c} k={kam(1330, 710, 1.35)}>
        {orangKapal(c, HARVIE, X_HARVIE, 1, { ...dagu(c, [17, 19]), balik: lerp(0.7, 0, sejak(c, 17, 0, 0.5)) })}
        {orangKapal(c, MOORE, X_MOORE + jalan * 330, jalan > 0 ? 1 : -1, moore)}
      </Kapal>
    );
  },
};
