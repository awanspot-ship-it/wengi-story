import React from "react";
import { Lensa, PagarDepanGambar, AngkatBawah } from "../benda";
import { campur, ke, rangkai } from "../gestur";
import { CAMPBELL, LAMONT, MACDONALD, MOORE, Pose } from "../tokoh";
import { Angin, Gerbang, Jam, JasDanKait, PagarBengkok, Pelampung } from "./benda";
import { Adegan, Angkat, bicara, Ctx, Dekat, gerak, kam, lerp, O, RIM_SIANG, sejak } from "./dasar";
import type { Peta } from "./adegan12";
import { kataDi } from "./kata";

// ---------- L3: tangga dan gerbang ----------
export const GERBANG_L3 = { x0: 1130, x1: 1400, y: 862 };

// ---------- L5: dapur (letak jam dan jas dipakai juga adegan 6) ----------
export const JAM = { x: 1565, y: 430, r: 52 };
export const JAS = { x: 1030, y: 445, s: 0.92 };

export const IsiDapur: React.FC<{ ayun?: number }> = ({ ayun = 0 }) => (
  <g>
    <Jam x={JAM.x} y={JAM.y} r={JAM.r} ayun={ayun} />
    <JasDanKait x={JAS.x} y={JAS.y} s={JAS.s} />
  </g>
);

const Dapur: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; ayun?: number; children?: React.ReactNode }> = ({ c, k, ayun, children }) => (
  <Adegan c={c} k={k} latar="L5_dapur" saring="brightness(1.18)">
    <Angkat dari={800} kuat={0.4} />
    <IsiDapur ayun={ayun} />
    {children}
  </Adegan>
);

const moore = (c: Ctx, x: number, arah: 1 | -1, pose: Pose, y?: number, s?: number) => <O c={c} spek={MOORE} x={x} y={y} s={s} arah={arah} pose={pose} rim={RIM_SIANG} rimDari={1} />;

const PANGGIL: Pose = { tangan: [44, -130], tangan2: [38, -124], kepala: -16, condong: 6 };

// ---------- L7: dermaga barat ----------
const SORE = { isi: "#ff9d5c", campur: "soft-light" as const, o: 0.26 };

const Barat: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children?: React.ReactNode; bengkok?: boolean }> = ({ c, k, children }) => (
  <Adegan c={c} k={k} latar="L7_dermaga" saring="brightness(1.08)" warna={SORE} terang>
    <Angkat dari={820} kuat={0.45} warna="#4a4a60" />
    <PagarBengkok />
    <Pelampung x={560} y={192} t={c.T} />
    {children}
    <Angin t={c.T} n={46} o={0.3} />
  </Adegan>
);

const orangBarat = (c: Ctx, spek: typeof MOORE, x: number, arah: 1 | -1, pose: Pose) => <O c={c} spek={spek} x={x} arah={arah} pose={pose} rim="#e0b79a" rimDari={1} asap={false} />;

export const ADEGAN34: Peta = {
  "3.1": (c) => {
    // naik, berhenti, berteriak, lalu diam menunggu gema
    const tiba = c.w[20].a - (c.T - c.k) - 0.2;
    const naik = Math.min(1, c.k / tiba);
    const dasar: Pose = naik < 1 ? { langkah: c.T * 3.4 } : { kepala: -8 };
    return (
      <Adegan c={c} k={kam(1100, 620, 1.12)} latar="L3_tangga">
        <Gerbang {...GERBANG_L3} />
        {moore(c, lerp(470, 640, naik), 1, campur(dasar, PANGGIL, bicara(c, 20)), lerp(1000, 925, naik), 0.82)}
      </Adegan>
    );
  },
  "3.2": (c) => (
    <Adegan c={c} k={gerak(kam(2000, 540, 1.55), kam(2040, 500, 1.95), c.u)} latar="L3_tangga">
      <Gerbang {...GERBANG_L3} />
    </Adegan>
  ),
  "3.3": (c) => {
    if (c.T < c.w[22].a + kataDi(22, "du", 1.6) - 0.15)
      return (
        <Adegan c={c} k={gerak(kam(1200, 668, 3), kam(1195, 664, 3.4), c.u * 2)} latar="L3_tangga">
          <Gerbang {...GERBANG_L3} kilau />
        </Adegan>
      );
    return (
      <Adegan c={c} k={kam(1200, 640, 1.75)} latar="L3_tangga">
        <Gerbang {...GERBANG_L3} />
        {moore(c, 1050, 1, { kepala: 22, condong: 8, tangan: [30, 4] })}
      </Adegan>
    );
  },
  "3.4": (c) => {
    const banting = c.T - c.w[23].a - kataDi(23, "terbanting", 3.5);
    const kaget = ke(banting, 0, 0.18) * (1 - ke(banting, 1.6, 2.4));
    const pose = campur({ tangan: [88, -72], tangan2: [80, -56], condong: 14, kepala: 4 }, { tangan: [40, -96], tangan2: [20, -70], condong: -10, kepala: -34 }, kaget);
    const ayun = banting > 0 ? Math.abs(Math.sin(banting * 7)) * Math.exp(-banting * 0.7) : 0.9;
    return (
      <Adegan c={c} k={kam(1960, 590, 1.35)} latar="L3_tangga">
        <Gerbang {...GERBANG_L3} />
        {/* daun jendela atas yang terbanting angin */}
        <rect x={2110} y={420} width={90 * (1 - ayun * 0.85)} height={180} fill="#0b0e1b" stroke="#3a4560" strokeWidth={4} />
        {moore(c, 1680 - kaget * 40, 1, pose)}
      </Adegan>
    );
  },
  "3.5": (c) => (
    <Dapur c={c} k={gerak(kam(2160, 600, 1.5), kam(2180, 600, 1.58), c.u)}>
      <defs>
        <linearGradient id="a3Pintu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8d2e8" />
          <stop offset="1" stopColor="#6d7a9c" />
        </linearGradient>
      </defs>
      <rect x={2206} y={304} width={212} height={542} fill="url(#a3Pintu)" />
      <path d="M 2206 846 L 2418 846 L 2330 1000 L 2060 1000 Z" fill="#aebbd8" opacity={0.18} />
      {moore(c, 2315, -1, campur({ kepala: 2 }, { condong: 16, kepala: -6, tangan: [44, -128], tangan2: [20, -10] }, bicara(c, 24)), 862)}
    </Dapur>
  ),
  "3.6": (c) => (
    <Dapur c={c} k={gerak(kam(1450, 600, 1.2), kam(1680, 600, 1.2), c.u)}>
      {moore(c, 1950, -1, { balik: ke(c.k, c.d * 0.35, c.d * 0.5) * (1 - ke(c.k, c.d * 0.65, c.d * 0.8)), kepala: -3 })}
    </Dapur>
  ),
  "3.7": (c) => <Dapur c={c} k={gerak(kam(JAM.x, JAM.y + 40, 2.7), kam(JAM.x, JAM.y + 20, 3.5), c.u)} />,
  "3.8": (c) => (
    <Dapur c={c} k={kam(1500, 560, 1.85)}>
      {moore(c, 1420, 1, campur({ kepala: -16 }, { kepala: -28, balik: 0, condong: -4, tangan: [14, 4] }, bicara(c, 27)))}
    </Dapur>
  ),
  "3.9": (c) => {
    const maju = ke(c.T, c.w[28].b + 0.2, c.w[28].b + 1.8);
    const bungkuk = sejak(c, 29, 0.4, 1.4);
    const diam = campur({ condong: 5, kepala: -4 }, { condong: 52, kepala: 14, tangan: [86, -6], tangan2: [30, 0] }, bungkuk);
    const pose = maju > 0 && maju < 1 ? { ...diam, langkah: c.T * 4.4 } : diam;
    return (
      <Dapur c={c} k={kam(520, 660, 1.5)}>
        {moore(c, lerp(740, 545, maju), -1, pose)}
      </Dapur>
    );
  },
  "3.10": (c) => (
    <Adegan c={c} k={gerak(kam(1020, 600, 1.35), kam(1200, 600, 1.35), c.u)} latar="L6_ruang_lampu" saring="brightness(2.3) saturate(0.4) contrast(0.82)">
      <AngkatBawah />
      <Lensa t={0} nyala={0} />
      <g transform={`translate(1050 869) scale(0.86) translate(-1050 -869)`}>
        <ellipse cx={1050} cy={520} rx={124} ry={158} fill="#a9bedb" opacity={0.5} />
        {[-126, -92, -58, -24, 10, 44, 78, 112, 142].map((dy) => (
          <path key={dy} d={`M ${1050 - 126 + Math.abs(dy) * 0.16} ${520 + dy} Q 1050 ${536 + dy} ${1050 + 126 - Math.abs(dy) * 0.16} ${520 + dy}`} stroke="#e4eefc" strokeWidth={5} fill="none" opacity={0.65} />
        ))}
      </g>
      {moore(c, 1300, -1, campur({ kepala: -4 }, { tangan: [102, -86], condong: 10, kepala: -12 }, sejak(c, 30, 0, 1.2)))}
      <PagarDepanGambar />
    </Adegan>
  ),
  "3.11": (c) => {
    if (c.T < c.w[31].a + kataDi(31, "kau", 2.75) - 0.2)
      return (
        <Dekat c={c} latar="L5_dapur" k={kam(1040, 520, 2)} saring="brightness(1.15)">
          <JasDanKait x={960} y={230} s={2.3} ayun={Math.sin(c.T * 1.3) * 0.8} />
        </Dekat>
      );
    const ulur = sejak(c, 31, kataDi(31, "kau", 2.75), 1.4);
    const tarik = sejak(c, 31, kataDi(31, "dalam", 4.7), 0.8);
    return (
      <Dapur c={c} k={kam(1100, 580, 1.8)}>
        {moore(c, 1180, -1, campur({ kepala: -6 }, { tangan: [lerp(94, 70, tarik), lerp(-104, -80, tarik)], condong: 6, kepala: -8 }, ulur))}
      </Dapur>
    );
  },
  "3.12": (c) => {
    const q = c.T * 5.4;
    return (
      <Dapur c={c} k={kam(1500, 560, 1.85)}>
        {moore(c, 1452, 1, { tangan: [70 + Math.cos(q) * 9, -188 + Math.sin(q) * 9], kepala: -8, condong: 2 })}
      </Dapur>
    );
  },
  "3.13": (c) => <Dapur c={c} k={gerak(kam(JAM.x, JAM.y + 50, 3), kam(JAM.x, JAM.y + 40, 3.3), c.u)} ayun={Math.cos((c.k / 1.08) * Math.PI) * 15 * ke(c.k, 0, 0.8)} />,

  "4.1": (c) => {
    const x = 1760 - c.u * 420;
    const jalan = (fase: number): Pose => ({ langkah: c.T * 3.2 + fase, condong: 17, kepala: 8, tangan: [30, -20], tangan2: [-10, 8] });
    return (
      <Barat c={c} k={gerak(kam(1480, 640, 1.18), kam(1200, 640, 1.18), c.u)}>
        {orangBarat(c, CAMPBELL, x + 560, -1, jalan(4.4))}
        {orangBarat(c, MACDONALD, x + 380, -1, jalan(2.9))}
        {orangBarat(c, LAMONT, x + 200, -1, jalan(1.4))}
        {orangBarat(c, MOORE, x, -1, jalan(0))}
      </Barat>
    );
  },
  "4.2": (c) => {
    const tengah = c.w[36].a + kataDi(36, "berhenti", 2.2) - 0.15;
    const kembali = c.w[36].a + kataDi(36, "sesudah", 5.2) - 0.15;
    const papan: Pose = { pegang: "papan", tangan: [46, -62], tangan2: [34, -48], kepala: 16 };
    const usap = bicara(c, 36);
    const maju = sejak(c, 35, 0, 1);
    return (
      <Barat c={c} k={c.T > tengah && c.T < kembali ? kam(1565, 590, 3.3) : kam(1640, 650, 1.6)}>
        {orangBarat(c, MOORE, 1500, 1, { ...papan, tangan2: [40 + Math.sin(c.T * 3.4) * 14 * usap, -66], kepala: 16 - 6 * usap })}
        {orangBarat(c, LAMONT, lerp(1840, 1760, maju), -1, campur({ tangan: [30, -10] }, { condong: 18, kepala: -2, tangan: [50, -60], pipa: 20 }, bicara(c, 35)))}
      </Barat>
    );
  },
  "4.3": (c) => {
    const k = bicara(c, 37);
    const tepuk = Math.max(0, Math.sin((c.T - c.w[37].a) * 7)) * k;
    return (
      <Barat c={c} k={kam(1320, 650, 1.55)}>
        {orangBarat(c, MACDONALD, 1425, -1, { tangan: [lerp(84, 70, tepuk), lerp(-74, -88, tepuk)], kepala: lerp(0, -8, k), balik: sejak(c, 37, 2.4, 0.5) })}
      </Barat>
    );
  },
  // Moore datang dari sisi kiri batu; MacDonald tetap di kanan (tidak bergantian di satu tempat)
  "4.4": (c) => (
    <Barat c={c} k={gerak(kam(1130, 650, 1.6), kam(1060, 630, 1.85), c.u)}>
      {orangBarat(c, MACDONALD, 1425, -1, { kepala: 4 })}
      {orangBarat(c, MOORE, lerp(800, 865, ke(c.k, 0, 0.9)), 1, c.k < 0.9 ? { langkah: c.T * 4.2 } : campur({ kepala: 4 }, { tangan: [84, -92], condong: 12, kepala: 12 }, ke(c.k, 0.9, 2.4)))}
    </Barat>
  ),
  "4.5": (c) => {
    const dongak: Pose = { kepala: -26, condong: -4 };
    const lamont = campur(dongak, { tangan: [52, -206], kepala: -24, pipa: 150 }, Math.max(bicara(c, 39), bicara(c, 41)));
    const m = campur(dongak, { tangan: [66, -68], tangan2: [52, -50], kepala: -30 }, bicara(c, 40));
    return (
      <Barat c={c} k={gerak(kam(800, 700, 1.5), kam(780, 380, 1.5), ke(c.u, 0.05, 0.75))}>
        {orangBarat(c, MACDONALD, 965, -1, dongak)}
        {orangBarat(c, MOORE, 830, -1, m)}
        {orangBarat(c, LAMONT, 700, -1, lamont)}
      </Barat>
    );
  },
  "4.6": (c) => {
    const maju = sejak(c, 42, 0, 0.8);
    const m = rangkai(c.T, [
      [0, {}],
      [c.w[42].a - 0.1, { condong: 9, tangan: [66, -62], kepala: -2 }],
      [c.w[42].b + 0.2, {}],
      [c.w[44].a - 0.1, { kepala: 14, bahu: 0.7 }],
    ]);
    const mac = campur({ tangan: [10, -12], tangan2: [-14, -10] }, { tangan: [8, -14], tangan2: [-16, -12], kepala: -12, condong: -4 }, bicara(c, 43, 0.15, 1.8));
    return (
      <Barat c={c} k={kam(1680, 650, 1.45)}>
        {orangBarat(c, CAMPBELL, 2010, -1, {})}
        {orangBarat(c, MACDONALD, 1830, -1, mac)}
        {orangBarat(c, MOORE, lerp(1470, 1560, maju), 1, maju > 0 && maju < 1 ? { ...m, langkah: c.T * 5 } : m)}
      </Barat>
    );
  },
};


