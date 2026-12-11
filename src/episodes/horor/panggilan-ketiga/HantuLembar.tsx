import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Laras } from "./Hantu";

// Lembar uji Laras: atas = bentuk dan tingkat leher; bawah = tiga cara muncul di film (latar masih sederhana).
const Teks: React.FC<{ x: number; y: number; isi: string; w?: string }> = ({ x, y, isi, w = "#c9cbe0" }) => (
  <text x={x} y={y} fontSize={24} textAnchor="middle" fill={w} fontFamily="sans-serif">{isi}</text>
);

export const HantuLembar: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "#07080c" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <rect width={1920} height={640} fill="#262d58" />
        <rect y={586} width={1920} height={54} fill="#151934" />
        {(
          [
            ["diam", { leher: 0 }, 130],
            ["tingkat 1", { leher: 1 }, 390],
            ["tingkat 2", { leher: 2 }, 690],
            ["tingkat 3", { leher: 3 }, 1030],
            ["tingkat 3 + mata", { leher: 3, mata: 1 }, 1380],
            ["tangan meraih", { leher: 0.35, raih: 1, condong: 7 }, 1690],
          ] as const
        ).map(([nama, pose, x]) => (
          <g key={nama}>
            <Laras x={x} y={576} s={0.8} t={t} {...pose} />
            <Teks x={x} y={622} isi={nama} />
          </g>
        ))}

        {/* 1. bayangan di kain jendela (adegan 5) */}
        <rect x={0} y={640} width={640} height={440} fill="#171a33" />
        <rect x={170} y={820} width={250} height={180} fill="#c98b45" />
        <svg x={170} y={640} width={250} height={360} viewBox="170 640 250 360">
          <Laras x={250} y={1060} s={0.72} t={t} leher={1} mode="bayangan" warna="#12080a" />
        </svg>
        <rect x={170} y={820} width={250} height={180} fill="none" stroke="#05060d" strokeWidth={14} />
        <Teks x={320} y={1058} isi="kain jendela, tingkat 1" w="#c9cbe0" />

        {/* 2. bayangan di kelambu (adegan 7) */}
        <rect x={640} y={640} width={640} height={440} fill="#1d2140" />
        <path d="M 760 800 L 1040 800 L 1070 1030 L 730 1030 Z" fill="#8f93ad" opacity={0.55} />
        <Laras x={850} y={1030} s={0.62} t={t} leher={2} mode="bayangan" warna="#080a18" />
        {[790, 850, 920, 990].map((x) => (
          <line key={x} x1={x} y1={800} x2={x - 10 + (x - 890) * 0.15} y2={1030} stroke="#c3c6da" strokeWidth={3} opacity={0.35} />
        ))}
        <line x1={750} x2={1050} y1={800} y2={800} stroke="#05060d" strokeWidth={8} />
        <Teks x={960} y={1065} isi="kelambu, tingkat 2" w="#c9cbe0" />

        {/* 3. dekat: kepala dan leher (untuk menilai detail) */}
        <rect x={1280} y={640} width={640} height={440} fill="#1b2044" />
        <svg x={1280} y={640} width={640} height={440} viewBox="1450 560 320 220">
          <Laras x={1480} y={1000} s={0.8} t={t} leher={1.6} mata={0} />
        </svg>
        <Teks x={1400} y={1058} isi="dekat" />
      </svg>
    </AbsoluteFill>
  );
};

export const PanggilanKetigaHantuComposition = () => (
  <Composition id="Wengi-PanggilanKetiga-Laras" component={HantuLembar} durationInFrames={90} fps={30} width={1920} height={1080} />
);
