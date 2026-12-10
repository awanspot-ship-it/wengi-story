import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { KelirKidung } from "../kidung/aset";
import { NyiKenanga, PoseNyi } from "./NyiKenanga";

const POSE: [string, PoseNyi][] = [
  ["Bersimpuh membelakangi", { hadap: "belakang", turun: 1, putar: 0, lenganL: [22, 100, 20], lenganR: [22, 100, 20], jari: 0.3 }],
  ["Menoleh pelan", { hadap: "belakang", turun: 1, putar: 0.55, miring: -6, lenganL: [22, 100, 20], lenganR: [24, 96, 20], jari: 0.3, retak: 0.05 }],
  ["Berdiri diam menunduk", { hadap: "depan", miring: 8, lenganL: [8, 8, 0], lenganR: [8, 8, 0], jari: 0.2, retak: 0.1 }],
  ["Melayang mendekat (samping)", { hadap: "samping", melayang: 0.8, tunduk: 8, lenganR: [60, 20, 8], lenganL: [30, 14, 4], jari: 0.05, angin: 0.5 }],
  ["Mendekat, menjangkau", { hadap: "depan", melayang: 0.6, miring: -6, lenganL: [70, 20, 8], lenganR: [88, 14, 6], jari: 0, retak: 0.3, angin: 0.3 }],
  ["Wajah mulai retak", { hadap: "depan", miring: 4, lenganL: [20, 20, 6], lenganR: [24, 24, 6], jari: 0.1, retak: 0.65, nyala: 0.5 }],
  ["Retak terbuka penuh", { hadap: "depan", melayang: 0.5, lenganL: [130, 20, 0], lenganR: [135, 26, 0], jari: 0, retak: 1, nyala: 1, angin: 0.8, ekor: { ujung: [-380, -380], gelombang: 50, lebar: 34 } }],
  ["Menyeret dengan selendang", { hadap: "depan", miring: 10, badan: -6, lenganL: [20, 20, 0], lenganR: [100, 10, 0], jari: 0.4, retak: 0.2, ekor: { ujung: [420, -180], gelombang: 36, lebar: 28 } }],
];

export const NyiKenangaLembar: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30 + 1.2;
  return (
    <AbsoluteFill style={{ background: "#04050c" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <KelirKidung nada="nila" cx={0.5} cy={0.38} />
        {POSE.map(([nama, p], i) => {
          const col = i % 4;
          const baris = Math.floor(i / 4);
          const cx = 240 + col * 480;
          const y = 480 + baris * 530;
          return (
            <g key={nama}>
              <NyiKenanga pose={p} x={cx} y={y} s={0.74} t={t + i * 0.37} />
              <text x={cx} y={y + 42} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={22} fill="#c8cde8" letterSpacing={1}>
                {nama}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const NyiKenangaLembarComposition = () => <Composition id="Wengi-Sinden-Lembar" component={NyiKenangaLembar} durationInFrames={90} fps={30} width={1920} height={1080} />;
