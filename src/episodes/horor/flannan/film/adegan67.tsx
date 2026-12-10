import React from "react";
import { LampuMenara, LAMPU_L1, TitikPucat } from "../benda";
import { campur, ke, rangkai } from "../gestur";
import { LAMONT, MOORE, Pose } from "../tokoh";
import { Cangkir, Genangan, Gerbang, Perahu } from "./benda";
import { Adegan, Angkat, bicara, Ctx, gerak, kam, lerp, O, RIM_AMBER, RIM_MALAM, sejak } from "./dasar";
import { IsiDapur } from "./adegan34";
import { Sosok, Tetes } from "./sosok";
import type { Peta } from "./adegan12";
import { kataDi } from "./kata";

// ---------- L5 malam ----------
// irama rekaman jam: satu detak tiap 1,08 dtk, mulai di awal shot 6.1 (w[58].a - 1.5)
const detak = (c: Ctx) => Math.cos(((c.T - c.w[58].a + 1.5) / 1.08) * Math.PI) * 15;
const MALAM_L5 = "brightness(0.8) saturate(1.15)";

const Dapur: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; ayun?: number; cangkir?: boolean; children?: React.ReactNode }> = ({ c, k, ayun = 0, cangkir, children }) => (
  <Adegan c={c} k={k} latar="L5_dapur" saring={MALAM_L5} warna={{ isi: "#26325c", campur: "multiply", o: 0.35 }}>
    <Angkat dari={800} kuat={0.3} />
    <defs>
      <radialGradient id="a6Lampu" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#ffb860" stopOpacity={0.42} />
        <stop offset="1" stopColor="#ffb860" stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* jendela malam */}
    <rect x={1926} y={274} width={150} height={314} fill="#18213f" opacity={0.86} />
    <ellipse cx={1560} cy={640} rx={560} ry={390} fill="url(#a6Lampu)" style={{ mixBlendMode: "screen" }} />
    <IsiDapur ayun={ayun} />
    {/* lampu minyak di meja */}
    <g>
      <path d="M 1688 682 L 1736 682 L 1726 662 L 1698 662 Z" fill="#080a14" />
      <path d="M 1700 662 C 1692 632 1704 616 1712 606 C 1720 616 1732 632 1724 662 Z" fill="#ffd08a" opacity={0.9 + 0.1 * Math.sin(c.T * 9)} />
    </g>
    {cangkir ? <Cangkir x={1390} y={684} t={c.T} /> : null}
    {children}
  </Adegan>
);

const duduk: Pose = { duduk: 1, tangan2: [46, -22], tangan: [60, -50], kepala: 10, condong: 8 };
const moore = (c: Ctx, x: number, arah: 1 | -1, pose: Pose, rim = RIM_AMBER, rimDari: 1 | -1 = 1) => <O c={c} spek={MOORE} x={x} arah={arah} pose={pose} rim={rim} rimDari={rimDari} />;

// ---------- L4 halaman ----------
export const GERBANG_L4 = { x0: 1168, x1: 1424, y: 862 };
const LAMPU_L4 = { x: 595, y: 106 };

const Halaman: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children?: React.ReactNode; belakang?: React.ReactNode; depan?: React.ReactNode; gerbang?: boolean }> = ({ c, k, children, belakang, depan, gerbang = true }) => (
  <Adegan c={c} k={k} latar="L4_halaman">
    <Angkat dari={820} kuat={0.5} />
    <g transform={`translate(${LAMPU_L4.x - LAMPU_L1.x} ${LAMPU_L4.y - LAMPU_L1.y})`}>
      <LampuMenara t={c.T} nyala={0.85} />
    </g>
    {belakang}
    {gerbang ? <Gerbang {...GERBANG_L4} kilau /> : null}
    {children}
    {depan}
  </Adegan>
);

const orangMalam = (c: Ctx, spek: typeof MOORE, x: number, arah: 1 | -1, pose: Pose, y?: number) => <O c={c} spek={spek} x={x} y={y} arah={arah} pose={pose} rim={RIM_MALAM} rimDari={1} />;

// Moore selalu di sisi DEPAN gerbang (lebih dekat kamera): kaki lebih rendah, sedikit lebih besar
const DiGerbang: React.FC<{ c: Ctx; x: number; pose: Pose }> = ({ c, x, pose }) => <O c={c} spek={MOORE} x={x} y={945} s={1.45} pose={pose} rim={RIM_MALAM} rimDari={1} />;

const X_SOSOK = 1310; // di tengah bukaan gerbang, digambar SEBELUM jeruji
const sosok = (c: Ctx, miring: number, nyala = 1) => <Sosok x={X_SOSOK} y={864} s={1.3} t={c.T} miring={miring} nyala={nyala} />;

// dermaga barat di kejauhan (potongan 2x)
const Dermaga: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; ada: boolean }> = ({ c, k, ada }) => (
  <Halaman c={c} k={k}>
    {ada ? (
      <g>
        <Perahu x={2010} y={668} t={c.T} />
        <TitikPucat o={0.9 + 0.1 * Math.sin(c.T * 2.3)} x={2018} y={620} s={0.8} />
        <Sosok x={2150} y={650} s={0.34} t={c.T} nyala={0.5} tetes={false} />
      </g>
    ) : null}
  </Halaman>
);

export const ADEGAN67: Peta = {
  "6.1": (c) => (
    <Dapur c={c} k={gerak(kam(1460, 640, 1.3), kam(1420, 640, 1.55), c.u)} ayun={detak(c)}>
      {moore(c, 1255, 1, { ...duduk, pegang: "cangkir" })}
    </Dapur>
  ),
  "6.2": (c) => {
    const k = bicara(c, 59);
    const q = c.T * 2.6;
    return (
      <Dapur c={c} k={kam(1340, 650, 1.95)} ayun={detak(c)}>
        {moore(c, 1255, 1, { ...duduk, pegang: "cangkir", tangan: [60 + Math.cos(q) * 7 * k, -50 + Math.sin(q) * 5 * k], kepala: 20 })}
      </Dapur>
    );
  },
  "6.3": (c) => (
    <Dapur c={c} k={gerak(kam(1565, 470, 3), kam(1565, 450, 3.5), c.u)} ayun={detak(c) * (1 - ke(c.T, c.w[60].a + kataDi(60, "hilang", 0.7) - 0.2, c.w[60].a + kataDi(60, "detak", 1.75)))} />
  ),
  "6.4": (c) => {
    const angkat = sejak(c, 61, 0, 0.35);
    const bangkit = sejak(c, 63, 0.2, 2.2);
    const pose = campur(campur({ ...duduk, kepala: 22 }, { ...duduk, kepala: -10, condong: 0 }, angkat), { tangan: [14, 6], tangan2: [-4, 20], kepala: -4, condong: 2 }, bangkit);
    return (
      <Dapur c={c} k={kam(1680, 620, 1.25)} cangkir>
        {moore(c, lerp(1255, 1290, bangkit), 1, pose)}
      </Dapur>
    );
  },
  "6.5": (c) => (
    <Dapur c={c} k={gerak(kam(2170, 560, 2.7), kam(2185, 545, 3), c.u)} cangkir>
      {moore(c, 2125, 1, campur({ kepala: -2 }, { condong: 12, kepala: -8, tangan: [58, -112] }, bicara(c, 64)))}
    </Dapur>
  ),
  "6.6": (c) => (
    <Dapur c={c} k={kam(2080, 600, 1.55)} cangkir>
      {moore(c, 2125, 1, campur({ tangan: [66, -118], kepala: 6, condong: 5 }, { tangan: [68, -122], kepala: -6, condong: 12 }, bicara(c, 67)))}
      <Tetes t={c.T} x={2310} y={330} jatuh={510} n={3} lebar={120} r={1.8} />
    </Dapur>
  ),
  // kakinya sudah melangkah ke pintu gelap yang sama
  "6.7": (c) => {
    const jalan = ke(c.k, 0.2, c.d);
    return (
      <Dapur c={c} k={gerak(kam(2200, 790, 2.7), kam(2260, 790, 2.7), c.u)} cangkir>
        {moore(c, lerp(2130, 2300, jalan), 1, { langkah: c.k * 3.2 })}
      </Dapur>
    );
  },

  "7.1": (c) => {
    const keluar = ke(c.k, 1.2, c.d - 0.6);
    return (
      <Halaman c={c} k={kam(960, 560, 1.04)}>
        <g opacity={ke(c.k, 0.8, 1.8)}>{orangMalam(c, MOORE, lerp(300, 640, keluar), 1, keluar > 0 && keluar < 1 ? { langkah: c.T * 3.6 } : {})}</g>
      </Halaman>
    );
  },
  "7.2": (c) => <Dermaga c={c} k={gerak(kam(2040, 640, 1.82), kam(2040, 640, 2), c.u)} ada />,
  "7.3": (c) => (
    <Halaman c={c} k={kam(940, 660, 1.75)}>
      {orangMalam(c, MOORE, 900, 1, campur({ kepala: -4 }, { tangan: [44, -130], tangan2: [38, -124], kepala: -14, condong: 8 }, bicara(c, 72)))}
    </Halaman>
  ),
  "7.4": (c) => <Dermaga c={c} k={kam(2040, 640, 2)} ada={false} />,
  "7.5": (c) => (
    <Halaman c={c} k={kam(1260, 560, 1.25)} belakang={sosok(c, 0)}>
      <DiGerbang c={c} x={1075} pose={{ kepala: -2 }} />
    </Halaman>
  ),
  // tampak dekat = kamera masuk ke adegan yang sama (tempat dan posisi tidak berubah)
  "7.6": (c) => (
    <Halaman c={c} k={gerak(kam(1305, 450, 2.8), kam(1300, 430, 3.4), c.u)} belakang={sosok(c, 0)}>
      <DiGerbang c={c} x={1075} pose={{ kepala: -8 }} />
    </Halaman>
  ),
  "7.7": (c) => (
    <Halaman c={c} k={kam(1280, 640, 1.45)} belakang={sosok(c, 11 * sejak(c, 75, 0, 1.4))}>
      <DiGerbang c={c} x={1150} pose={campur({ kepala: -6 }, { kepala: 22, bahu: 1 }, sejak(c, 76, -0.3, 1.4))} />
    </Halaman>
  ),
  "7.8": (c) => {
    const geser = ke(c.T, c.w[77].a + 1.2, c.w[77].a + 3);
    return (
      <Halaman c={c} k={gerak(kam(1225, 640, 2.9), kam(1215, 625, 3.3), c.u)} belakang={sosok(c, 11)}>
        <DiGerbang c={c} x={1130} pose={campur({ tangan: [20, -20], condong: 8, kepala: 14 }, { tangan: [34 + geser * 8, -48], condong: 10, kepala: 14 }, ke(c.k, 0, 1.2))} />
      </Halaman>
    );
  },
  "7.9": (c) => (
    <Halaman c={c} k={gerak(kam(1240, 520, 2.7), kam(1235, 510, 3), c.u)} belakang={sosok(c, 11)}>
      <DiGerbang c={c} x={1150} pose={campur({ kepala: 20, tangan: [48, -40] }, { kepala: -8, tangan: [40, -20] }, sejak(c, 79, 0, 1.6))} />
    </Halaman>
  ),
  "7.10": (c) => {
    const mundur = sejak(c, 80, 0, 0.9);
    const pose = campur({ tangan: [52, -30], condong: 10, kepala: 0 }, { tangan: [14, 6], condong: -3, kepala: -8 }, mundur);
    return (
      <Halaman c={c} k={kam(1280, 640, 1.45)} belakang={sosok(c, 11)}>
        <DiGerbang c={c} x={lerp(1150, 1080, mundur)} pose={mundur > 0 && mundur < 1 ? { ...pose, langkah: -c.T * 5 } : pose} />
      </Halaman>
    );
  },
  "7.11": (c) => {
    const batas = c.w[81].a + kataDi(81, "berputar", 6.65) - 0.1;
    const angkat = sejak(c, 81, kataDi(81, "melepas", 4.5) - 0.7, 0.6);
    const lepas = c.w[81].a + kataDi(81, "melepas", 4.5);
    if (c.T < batas) {
      const turun = ke(c.T, lepas + 0.2, lepas + 1);
      const pose: Pose = c.T < lepas ? campur({ kepala: -2 }, { tangan: [24, -180] }, angkat) : campur({ topi: "tangan", tangan: [24, -180] }, { topi: "tangan", tangan: [30, -40], kepala: 8 }, turun);
      return (
        <Halaman c={c} k={gerak(kam(1130, 560, 2.3), kam(1130, 575, 2.6), c.u)} belakang={sosok(c, 11)}>
          <DiGerbang c={c} x={1080} pose={pose} />
        </Halaman>
      );
    }
    // berputar searah matahari (sama seperti orang tua di pembuka)
    const u = ke(c.T, batas, c.T - c.k + c.d);
    const q = u * Math.PI * 4;
    return (
      <Halaman c={c} k={kam(1190, 680, 1.7)} belakang={sosok(c, 11)}>
        <O c={c} spek={MOORE} x={1000 + Math.cos(q) * 80} y={945 + Math.sin(q) * 22} s={1.45} arah={Math.sin(q) > 0 ? -1 : 1} pose={{ topi: "tangan", tangan: [28, -36], langkah: c.T * 6 }} rim={RIM_MALAM} rimDari={1} />
      </Halaman>
    );
  },
  "7.12": (c) => {
    const miring = lerp(14, 32, ke(c.k, 0.2, 1.8));
    const kedip = 1 - ke(c.k, 0, c.d) * 0.55 - (Math.sin(c.T * 23) > 0.55 ? 0.35 : 0);
    return <Halaman c={c} k={gerak(kam(1330, 470, 2.6), kam(1320, 450, 3), c.u)} belakang={sosok(c, miring, Math.max(0.05, kedip))} />;
  },
  "7.13": (c) => (
    <Halaman c={c} k={gerak(kam(1230, 660, 1.35), kam(1270, 670, 1.45), c.u)} belakang={<Genangan x={1310} y={866} t={c.T} />}>
      <DiGerbang c={c} x={1100} pose={{ topi: "tangan", tangan: [26, -20], kepala: lerp(-2, 16, ke(c.k, c.d * 0.4, c.d * 0.7)), bahu: ke(c.k, c.d * 0.55, c.d * 0.85) }} />
    </Halaman>
  ),
  "7.14": (c) => {
    const masuk = ke(c.T, c.w[87].b + 0.1, c.T - c.k + c.d);
    const lamont = rangkai(c.T, [
      [0, {}],
      [c.w[84].a - 0.2, { tangan: [36, -146], kepala: 8, pipa: 40 }],
      [c.w[84].a + 1.2, { tangan: [86, -66], kepala: -4, pipa: 170, condong: 6 }],
      [c.w[84].b + 0.2, {}],
      [c.w[86].a - 0.1, { kepala: 8 }],
    ]);
    const m = rangkai(c.T, [
      [0, { topi: "tangan", tangan: [28, -22], balik: 0.9, kepala: 4 }],
      [c.w[85].a - 0.8, { topi: "tangan", tangan: [30, -30], balik: 0, kepala: -6 }],
      [c.w[87].a - 0.1, { topi: "tangan", tangan: [60, -50], balik: 0, kepala: 2, condong: 6 }],
      [c.w[87].b, { topi: "tangan", tangan: [30, -30] }],
    ]);
    const jalan = masuk > 0 ? { langkah: c.T * 3.8 } : {};
    return (
      <Halaman c={c} k={kam(520, 620, 1.55)} gerbang={false}>
        <rect x={208} y={366} width={176} height={580} fill="#e8a25a" opacity={0.2} />
        <g opacity={1 - ke(masuk, 0.5, 0.95)}>{orangMalam(c, LAMONT, lerp(330, 250, masuk), masuk > 0 ? -1 : 1, { ...lamont, ...jalan }, 900)}</g>
        <g opacity={1 - ke(masuk, 0.75, 1)}>{orangMalam(c, MOORE, lerp(545, 320, masuk), -1, { ...m, ...jalan }, 912)}</g>
      </Halaman>
    );
  },
};
