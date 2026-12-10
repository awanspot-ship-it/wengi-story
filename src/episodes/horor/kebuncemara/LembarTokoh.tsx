import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { P } from "./gestur";
import { BAYU, HARJO, MBAH, Orang, Pose, Spek } from "./tokoh";

// Lembar tokoh Kebun Cemara: semua pose kunci di atas latar terang (cek bentuk siluet) dan ukuran relatif.
const BARIS: { spek: Spek; judul: string; pose: [string, Pose][] }[] = [
  { spek: BAYU, judul: "Bayu", pose: [["berdiri", P.bBerdiri], ["HP", P.bHp], ["jalan", { langkah: 0.8 }], ["mengintip", P.bIntip], ["tutup mulut", P.bTutupMulut], ["tahan napas", P.bTahan]] },
  { spek: MBAH, judul: "Mbah Darmo", pose: [["tasbih", P.mTasbih], ["lentera", P.mLentera], ["cangkul naik", P.mCangkulNaik], ["cangkul turun", P.mCangkulTurun], ["menyeret", P.mSeret], ["menancap", P.mTancap]] },
  { spek: HARJO, judul: "Pak Harjo", pose: [["berdiri", P.hBerdiri], ["HP jadul", P.hKetik], ["jalan", { langkah: 2.2 }], ["duduk", P.hDuduk]] },
];

export const LembarTokoh: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#d9d7cf, #bdbab0)", fontFamily: "sans-serif" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {BARIS.map((b, i) => {
          const y = 330 + i * 345;
          return (
            <g key={b.judul}>
              <text x={30} y={y - 270} fontSize={30} fontWeight={700} fill="#222">
                {b.judul}
              </text>
              <line x1={20} x2={1900} y1={y + 8} y2={y + 8} stroke="#8a877f" strokeWidth={2} />
              {b.pose.map(([nama, pose], j) => {
                const x = 200 + j * 290;
                return (
                  <g key={nama}>
                    <Orang spek={b.spek} pose={pose} x={x} y={y} s={0.82} t={t} layar={1} mulut={0} />
                    <text x={x} y={y + 40} fontSize={22} textAnchor="middle" fill="#333">
                      {nama}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const Pratinjau = LembarTokoh;

export const KebunCemaraLembarTokohComposition = () => (
  <Composition id="Wengi-KebunCemara-LembarTokoh" component={LembarTokoh} durationInFrames={60} fps={30} width={1920} height={1080} />
);
