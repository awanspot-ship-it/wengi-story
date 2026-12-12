import React from "react";
import { SILUET } from "./tokoh";

// Si Kecil (tuyul): satu-satunya siluet. Botak, kepala besar, dua titik putih besar, tanpa mulut.
// Titik asal = di antara kaki, menghadap +x. Tinggi ±190 pada s = 1.
export type PoseKecil = "berdiri" | "jongkok" | "duduk" | "ulur";

export const SiKecil: React.FC<{
  x: number; y: number; t: number; s?: number; arah?: 1 | -1; pose?: PoseKecil;
  toleh?: number; // 0 = menghadap depan arah jalan, 1 = menatap penonton
  bayang?: number; // 0 = pekat, 1 = bayangan tipis di dinding (mata hilang)
  rim?: string;
}> = ({ x, y, t, s = 1, arah = 1, pose = "berdiri", toleh = 0.6, bayang = 0, rim }) => {
  const jongkok = pose === "jongkok";
  const duduk = pose === "duduk";
  const turun = jongkok ? 34 : duduk ? 46 : 0;
  const napas = Math.sin(t * 2.3) * 2;
  const hitung = jongkok ? Math.abs(Math.sin(t * 3)) * 8 : 0;
  const tangan: [number, number] = pose === "ulur" ? [78, -92] : jongkok ? [44, -22 - hitung] : duduk ? [34, -30] : [18, -40];
  const mx = 6 + (1 - toleh) * 14;
  const sela = 13 + toleh * 6;
  const kedip = t % 4.6 < 0.12 ? 0.12 : 1;
  const badan = (isi: string) => (
    <g fill={isi} stroke={isi} strokeLinecap="round" strokeLinejoin="round">
      {duduk ? (
        <path d="M -8 -34 L 30 -22 L 46 6 M -14 -30 L 14 -14 L 24 14" strokeWidth={15} fill="none" />
      ) : jongkok ? (
        <path d="M -6 -34 L 28 -44 L 14 -4 L 30 -2 M -12 -32 L 14 -48 L -6 -4 L 8 -2" strokeWidth={14} fill="none" />
      ) : (
        <path d="M -8 -68 L -14 -36 L -12 -4 L 2 -2 M 8 -68 L 14 -36 L 16 -4 L 30 -2" strokeWidth={14} fill="none" />
      )}
      <g transform={`translate(0 ${turun})`}>
        <path d={`M -18 -122 C -30 -96 -24 -68 -14 -62 L 16 -62 C 28 -76 26 -108 14 -122 Z`} stroke="none" />
        {/* kain lusuh di pinggang */}
        <path d="M -18 -72 L 18 -72 L 24 -48 L 12 -56 L 4 -42 L -6 -56 L -20 -46 Z" stroke="none" />
        <path d={`M -12 -112 L -26 -80 L -22 -46`} strokeWidth={10} fill="none" />
        <ellipse cx={4} cy={-164 + napas} rx={47} ry={45} stroke="none" />
        <path d={`M -40 ${-170 + napas} C -54 ${-176 + napas} -54 ${-152 + napas} -40 ${-154 + napas} Z`} stroke="none" />
      </g>
      <path d={`M 8 ${-112 + turun} Q ${(8 + tangan[0]) / 2} ${-74 + turun * 0.6} ${tangan[0]} ${tangan[1]}`} strokeWidth={10} fill="none" />
      <path d={`M ${tangan[0]} ${tangan[1]} l 14 -6 M ${tangan[0]} ${tangan[1]} l 16 2 M ${tangan[0]} ${tangan[1]} l 12 9`} strokeWidth={4.4} fill="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${arah * s} ${s})`} opacity={1 - bayang * 0.45}>
      {rim && !bayang ? <g transform="translate(-4 -2)" opacity={0.55}>{badan(rim)}</g> : null}
      {badan(SILUET)}
      {bayang < 0.5 ? (
        <g transform={`translate(${mx} ${-164 + turun + napas})`}>
          {[-sela, sela].map((dx) => (
            <g key={dx}>
              <ellipse cx={dx} cy={0} rx={12} ry={12 * kedip} fill="#ffffff" opacity={0.2} />
              <ellipse cx={dx} cy={0} rx={8} ry={9 * kedip} fill="#f4fbff" />
            </g>
          ))}
        </g>
      ) : null}
    </g>
  );
};
