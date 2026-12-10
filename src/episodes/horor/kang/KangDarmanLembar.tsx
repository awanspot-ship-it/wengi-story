import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { KangDarman, PoseKang } from "./KangDarman";

const POSE: [string, PoseKang][] = [
  ["Berdiri diam, kain menutup", { hadap: "depan", tunduk: 4 }],
  ["Kepala miring menatap", { hadap: "depan", miring: 16, mata: 0.3, alis: 0.3 }],
  ["Memohon (mata terbuka, menangis)", { hadap: "depan", miring: 6, mata: 1, alis: 1, tangis: 1, pandang: 0.4, tali: { ujung: [-300, -200], kendur: 0.5 } }],
  ["Melayang mendekat", { hadap: "depan", lompat: 0.7, badan: -5, mata: 0.5, alis: 0.4 }],
  ["Menjangkau", { hadap: "depan", lompat: 0.3, lenganL: [78, 14], lenganR: [66, 20], mata: 0.8, alis: 0.8, tangis: 0.6 }],
  ["Ditarik tali (tegang)", { hadap: "depan", badan: 12, miring: -10, mata: 0.9, alis: 1, tangis: 0.8, tali: { ujung: [-380, -250], kendur: 0 } }],
  ["Kain robek (jumpscare)", { hadap: "depan", robek: 1, mata: 1, alis: -0.8, miring: -4, lenganL: [62, 20], lenganR: [62, 22], lompat: 0.2 }],
  ["Kain terlepas, wajah suami", { hadap: "depan", lepas: 1, miring: 5, tunduk: 6 }],
  ["Berjalan pergi (samping)", { hadap: "samping", badan: 3, tunduk: 6 }],
  ["Dari belakang", { hadap: "belakang" }],
];

export const KangDarmanLembar: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30 + 1.2;
  return (
    <AbsoluteFill style={{ background: "#07090a" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="lembarBg" cx="50%" cy="30%" r="70%">
            <stop offset="0" stopColor="#1d2b25" />
            <stop offset="1" stopColor="#07090a" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#lembarBg)" />
        {POSE.map(([nama, p], i) => {
          const col = i % 5;
          const baris = Math.floor(i / 5);
          const cx = 192 + col * 384;
          const y = 520 + baris * 480;
          return (
            <g key={nama}>
              <KangDarman pose={p} x={cx} y={y} s={0.66} t={t + i * 0.37} />
              <text x={cx} y={y + 44} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={20} fill="#b8cfc4" letterSpacing={0.5}>
                {nama}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const KangDarmanLembarComposition = () => <Composition id="Wengi-Kang-Lembar" component={KangDarmanLembar} durationInFrames={90} fps={30} width={1920} height={1080} />;
