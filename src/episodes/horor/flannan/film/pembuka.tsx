import React from "react";
import { campur, ke } from "../gestur";
import { MOORE, Pose, Spek } from "../tokoh";
import { Angin, Burung, Gerbang, JasDanKait } from "./benda";
import { Adegan, Angkat, Ctx, gerak, kam, lerp, O, RIM_SIANG } from "./dasar";
import { GERBANG_L3, IsiDapur } from "./adegan34";
import type { Peta } from "./adegan12";
import { kataDi } from "./kata";

// Pembuka (baris 1, 3, 4). Potongan di dalam shot mengikuti kata di rekaman.
const SIANG = "brightness(1.3) saturate(0.85)";
const TERIAK: Pose = { tangan: [44, -130], tangan2: [38, -124], kepala: -16, condong: 6 };
const TUA: Spek = { nama: "tua", tinggi: 0.93, badan: 1.12, bungkuk: 15, mantel: 62 };

const Judul: React.FC<{ o: number }> = ({ o }) => (
  <g opacity={o} fontFamily="Poppins" textAnchor="middle">
    <text x={960} y={170} fontSize={84} fontWeight={600} letterSpacing={18} fill="#f2ead8" style={{ textShadow: "0 4px 24px rgba(0,0,0,0.85)" }}>EILEAN MÒR</text>
    <rect x={960 - 190 * o} y={202} width={380 * o} height={3} fill="#e8a84a" />
    <text x={960} y={260} fontSize={36} fontWeight={400} letterSpacing={12} fill="#e8d6b4" style={{ textShadow: "0 3px 14px rgba(0,0,0,0.9)" }}>DESEMBER 1900</text>
  </g>
);

// reruntuhan kapel di puncak pulau (koordinat dunia, alas y=872)
const Kapel: React.FC = () => (
  <g fill="#121628" stroke="#5d6886" strokeWidth={3}>
    <path d="M 1010 872 L 1010 640 L 1048 604 L 1070 622 L 1112 540 L 1140 566 L 1152 612 L 1178 626 L 1178 872 Z" />
    <path d="M 1178 872 L 1178 760 L 1236 748 L 1262 778 L 1330 770 L 1356 806 L 1440 800 L 1462 838 L 1520 872 Z" />
    <path d="M 1740 872 L 1740 690 L 1772 668 L 1790 684 L 1830 622 L 1868 680 L 1862 716 L 1884 730 L 1884 872 Z" />
    <path d="M 1016 820 H 1172 M 1016 760 H 1070 M 1120 760 H 1172 M 1016 700 H 1070 M 1120 700 H 1172 M 1746 820 H 1878 M 1746 764 H 1878 M 1060 820 V 760 M 1130 760 V 700 M 1812 820 V 764" fill="none" stroke="#2e3652" />
    <path d="M 1078 760 L 1078 700 C 1078 674 1112 674 1112 700 L 1112 760 Z" fill="#6b7694" />
    <path d="M 960 872 l 14 -26 l 34 4 l 8 22 Z M 1560 872 l 10 -18 l 30 -4 l 16 22 Z M 1900 872 l 18 -30 l 28 8 l 6 22 Z" />
  </g>
);

const Puncak: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children: React.ReactNode }> = ({ c, k, children }) => (
  <Adegan c={c} k={k} latar="L2_laut" letak={{ x: 0, y: -240, w: 3400, h: 1458 }} saring="brightness(1.08)" terang>
    {/* punggung bukit berbatu di puncak pulau */}
    <path d="M 0 858 C 260 838 480 868 760 852 C 1040 838 1300 872 1600 864 C 1900 856 2200 884 2520 866 L 2520 1080 L 0 1080 Z" fill="#232b45" />
    <path d="M 0 858 C 260 838 480 868 760 852 C 1040 838 1300 872 1600 864 C 1900 856 2200 884 2520 866" fill="none" stroke="#7886a8" strokeWidth={4} />
    <path d="M 780 930 q 60 -16 130 0 M 1240 990 q 90 -20 190 2 M 1700 934 q 50 -14 120 0 M 960 1040 q 80 -12 150 4" fill="none" stroke="#4a557a" strokeWidth={5} strokeLinecap="round" />
    <Kapel />
    <Burung t={c.T} x={900} y={250} />
    {children}
    <Angin t={c.T} n={30} o={0.24} />
  </Adegan>
);

// lingkaran yang ditapaki: searah jarum jam dilihat dari atas
const PUSAT = { x: 1450, y: 872, rx: 170, ry: 30 };
const Jejak: React.FC<{ o: number }> = ({ o }) => <ellipse cx={PUSAT.x} cy={PUSAT.y + 4} rx={PUSAT.rx} ry={PUSAT.ry} fill="none" stroke="#e8d6b4" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" opacity={o} />;

export const PEMBUKA: Peta = {
  // "Ducat! Marshall! Donald!": satu nama satu potongan
  "1.1": (c) => {
    const t = c.T - c.w[1].a;
    if (t < kataDi(1, "marshall", 0.96) - 0.15)
      return (
        <Adegan c={c} k={gerak(kam(860, 660, 1.3), kam(840, 660, 1.4), c.k / 1.5)} latar="L3_tangga" saring={SIANG} terang>
          <Angkat dari={880} kuat={0.5} />
          <Gerbang {...GERBANG_L3} />
          <O c={c} spek={MOORE} x={640} y={925} s={0.82} pose={TERIAK} rim={RIM_SIANG} rimDari={1} />
          <Angin t={c.T} n={26} o={0.2} />
        </Adegan>
      );
    if (t < kataDi(1, "donald", 2.2) - 0.15)
      return (
        <Adegan c={c} k={kam(1180, 640, 1.8)} latar="L3_tangga" saring={SIANG} terang>
          <Gerbang {...GERBANG_L3} />
          <O c={c} spek={MOORE} x={1050} pose={TERIAK} rim={RIM_SIANG} rimDari={1} />
          <Angin t={c.T} n={26} o={0.2} />
        </Adegan>
      );
    // sesudah teriakan: menunggu jawaban
    const dengar = ke(t, 3.2, 4.2);
    return (
      <Adegan c={c} k={gerak(kam(1100, 545, 2.5), kam(1095, 535, 2.9), (t - 2) / 3.5)} latar="L3_tangga" saring={SIANG} terang>
        <Gerbang {...GERBANG_L3} />
        <O c={c} spek={MOORE} x={1050} pose={{ kepala: lerp(-10, 4, dengar) }} rim={RIM_SIANG} rimDari={1} />
        <Angin t={c.T} n={26} o={0.2} />
      </Adegan>
    );
  },

  "1.3": (c) => {
    const t = c.T - c.w[3].a;
    const bukti = kataDi(3, "yang", 5.51) - 0.15;
    const dengar = kataDi(3, "didengar", 9.41) - 0.45;
    if (t < bukti)
      return (
        <Adegan c={c} k={gerak(kam(1060, 520, 1.1), kam(1200, 520, 1.25), c.k / bukti)} latar="L1_drone" saring="brightness(1.25)" layar={<Judul o={ke(t, kataDi(3, "desember", 3.03) - 0.5, kataDi(3, "desember", 3.03) + 0.3)} />} />
      );
    if (t < dengar) {
      const n = Math.min(2, Math.floor((t - bukti) / ((dengar - bukti) / 3)));
      if (n === 0)
        return (
          <Adegan c={c} k={gerak(kam(1210, 668, 3), kam(1200, 662, 3.3), c.u)} latar="L3_tangga" saring={SIANG} terang>
            <Gerbang {...GERBANG_L3} />
          </Adegan>
        );
      if (n === 1)
        return (
          <Adegan c={c} k={gerak(kam(1565, 465, 3), kam(1565, 450, 3.3), c.u)} latar="L5_dapur" saring="brightness(1.4) saturate(0.8)" terang>
            <IsiDapur />
          </Adegan>
        );
      return (
        <Adegan c={c} k={kam(1040, 520, 2)} latar="L5_dapur" saring="brightness(1.75) saturate(0.8)" terang>
          <JasDanKait x={1030} y={445} s={0.92} />
        </Adegan>
      );
    }
    // "...hanya dia yang tahu": Moore pelan menoleh ke belakang
    const toleh = ke(t, kataDi(3, "hanya", 11.53) - 0.3, kataDi(3, "hanya", 11.53) + 1.2);
    return (
      <Adegan c={c} k={gerak(kam(1760, 550, 2.5), kam(1750, 535, 3), (t - dengar) / 5)} latar="L5_dapur" saring="brightness(1.4) saturate(0.8)" terang>
        <IsiDapur />
        <O c={c} spek={MOORE} x={1750} arah={-1} pose={{ balik: toleh * 0.95, kepala: 3 }} rim={RIM_SIANG} rimDari={1} />
      </Adegan>
    );
  },

  "1.4": (c) => {
    const t = c.T - c.w[4].a;
    const orang = kataDi(4, "orang", 4.01) - 0.2;
    const moore = kataDi(4, "mour", 10.25) - 0.25;
    if (t < orang)
      return (
        <Adegan c={c} k={gerak(kam(1500, 540, 1.1), kam(1900, 480, 1.7), c.k / orang)} latar="L2_laut" saring="brightness(1.05)" terang>
          <Burung t={c.T} x={1300} y={300} />
          <Angin t={c.T} n={16} o={0.14} />
        </Adegan>
      );
    if (t < moore) {
      const lepas = kataDi(4, "lepas", 6.43);
      const putar = kataDi(4, "berputar", 7.83) - 0.2;
      const angkat = ke(t, lepas - 0.5, lepas + 0.1);
      const turun = ke(t, lepas + 0.2, lepas + 0.9);
      const dipegang = t > lepas + 0.15;
      const u = Math.max(0, Math.min(1, (t - putar) / (moore - putar - 0.1)));
      const q = Math.PI / 2 + u * Math.PI * 2; // mulai dan selesai di sisi depan
      const jalan = u > 0 && u < 1;
      const x = PUSAT.x + Math.cos(q) * PUSAT.rx;
      const y = PUSAT.y + (Math.sin(q) - 1) * PUSAT.ry + 14;
      const DADA: Pose = { topi: "tangan", tangan: [34, -52], tangan2: [30, -50], kepala: 12 };
      const diKepala: Pose = campur({}, { tangan: [24, -180] }, angkat);
      const pose: Pose = dipegang ? campur({ topi: "tangan", tangan: [24, -180] }, DADA, turun) : diKepala;
      const matahari = Math.PI * (1.12 + u * 0.76);
      return (
        <Puncak c={c} k={kam(1450, 640, 1.4)}>
          <circle cx={PUSAT.x + Math.cos(matahari) * 420} cy={640 + Math.sin(matahari) * 250} r={34} fill="#fbf3da" opacity={0.85} />
          <circle cx={PUSAT.x + Math.cos(matahari) * 420} cy={640 + Math.sin(matahari) * 250} r={70} fill="#fbf3da" opacity={0.18} />
          <Jejak o={ke(t, putar, putar + 0.6) * 0.6} />
          <O c={c} spek={TUA} x={x} y={y} s={S_TUA * (1 + Math.sin(q) * 0.05)} arah={jalan && Math.sin(q) > 0 ? -1 : 1} pose={jalan ? { ...pose, langkah: t * 6 } : pose} rim={RIM_SIANG} rimDari={1} />
        </Puncak>
      );
    }
    // Moore melintas, topinya tetap di kepala
    const jalan = t - moore;
    return (
      <Puncak c={c} k={kam(1450, 640, 1.4)}>
        <Jejak o={0.35} />
        <O c={c} spek={MOORE} x={1080 + jalan * 185} pose={{ langkah: c.T * 4.6 }} rim={RIM_SIANG} rimDari={1} />
      </Puncak>
    );
  },
};

const S_TUA = 1.3;
