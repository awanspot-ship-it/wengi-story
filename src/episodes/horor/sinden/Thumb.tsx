import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { NyiKenanga } from "./NyiKenanga";
import { KainMerah } from "./dunia";

// Thumbnail "Sinden Pukul Satu" (1920x1080 -> dirender jpg). Hook: "WAJAHMU KUPINJAM" (kalimat tembang Nyi Kenanga).
// Wajah Nyi di sisi kanan (retak setengah, cahaya amber), teks di sisi kiri; pojok kanan bawah dikosongkan untuk stempel durasi YouTube.
export const ThumbSinden: React.FC = () => {
  const s = 3.35;
  const x = 1320;
  const y = 440 + 352 * s;
  return (
    <AbsoluteFill style={{ background: "#05030a" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="halo" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#6a7bd0" stopOpacity={0.55} />
            <stop offset="0.5" stopColor="#46579e" stopOpacity={0.25} />
            <stop offset="1" stopColor="#46579e" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="gelapTepi" cx="62%" cy="42%" r="75%">
            <stop offset="0.45" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.85} />
          </radialGradient>
          <linearGradient id="gelapKiri" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity={0.7} />
            <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          </linearGradient>
        </defs>
        <ellipse cx={x} cy={440} rx={640} ry={640} fill="url(#halo)" />
        <KainMerah a={[x + 60, 1000]} b={[1980, 60]} lebar={150} gel={90} t={1.1} seed={0.6} />
        <KainMerah a={[x + 120, 1120]} b={[1990, 640]} lebar={110} gel={60} t={2.2} seed={2.1} o={0.85} />
        <NyiKenanga pose={{ hadap: "depan", miring: 5, lenganL: [10, 10, 0], lenganR: [10, 10, 0], jari: 0.2, retak: 0.62, nyala: 0.6, angin: 0.5 }} x={x} y={y} s={s} t={2.4} />
        <rect x={0} y={0} width={1920} height={1080} fill="url(#gelapTepi)" />
        <rect x={0} y={0} width={1300} height={1080} fill="url(#gelapKiri)" />
        <text x={96} y={104} fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={34} letterSpacing={14} fill="#e8d6b4" opacity={0.85}>WENGI STORY · KISAH HOROR</text>
        <g style={{ filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.9))" }}>
          <text x={90} y={470} fontFamily="Anton, sans-serif" fontSize={250} letterSpacing={4} fill="#f4ead2">WAJAHMU</text>
          <text x={90} y={706} fontFamily="Anton, sans-serif" fontSize={250} letterSpacing={4} fill="#e8222e">KUPINJAM</text>
        </g>
        <rect x={96} y={760} width={150} height={6} fill="#c49a4a" />
        <text x={96} y={850} fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={52} letterSpacing={16} fill="#c49a4a">SINDEN PUKUL SATU</text>
      </svg>
    </AbsoluteFill>
  );
};

export const ThumbSindenComposition = () => <Composition id="Wengi-Sinden-Thumb" component={ThumbSinden} durationInFrames={1} fps={30} width={1920} height={1080} />;
