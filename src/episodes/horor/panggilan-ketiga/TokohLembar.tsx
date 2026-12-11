import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Laras } from "./Hantu";
import { P } from "./gestur";
import { BAYU, DARMO, Orang, Pose, SUMIRAH, Spek, WARSI } from "./tokoh";

// Lembar 4 tokoh: semua pose dari shot.md di latar senja, plus perbandingan tinggi dengan Laras.
const BARIS: { spek: Spek; judul: string; pose: [string, Pose][] }[] = [
  { spek: SUMIRAH, judul: "Sumirah", pose: [["bawa tas", P.sTas], ["duduk", P.sDuduk], ["berlutut", P.sLutut], ["tutup telinga", P.sTutupTelinga], ["mencangkul", P.sCangkul], ["merentang", P.sRentang], ["memeluk", P.sPeluk]] },
  { spek: BAYU, judul: "Bayu", pose: [["peluk bantal", P.bBantal], ["tidur, mata terbuka", P.bTidurMata], ["pegang lampu", P.bLampu], ["peluk kaki ibu", P.bPelukKaki]] },
  { spek: WARSI, judul: "Mbok Warsi", pose: [["di tungku", P.wTungku], ["mundur", P.wMundur], ["tutup muka", P.wMukaTutup], ["berlari", P.wLari], ["bersimpuh", P.wSimpuh]] },
  { spek: DARMO, judul: "Pak Lurah Darmo", pose: [["bersedekap", P.dSedekap], ["golok teracung", P.dGolok], ["terduduk", P.dTerduduk]] },
];

export const TokohLembar: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#8a7f9e, #5f5a80)", fontFamily: "sans-serif" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {BARIS.map((b, i) => {
          const y = 238 + i * 266;
          return (
            <g key={b.judul}>
              <text x={20} y={y - 100} fontSize={26} fontWeight={700} fill="#fff">{b.judul}</text>
              <line x1={20} x2={1900} y1={y + 6} y2={y + 6} stroke="#37334f" strokeWidth={2} />
              {b.pose.map(([nama, pose], j) => {
                const x = 360 + j * 215;
                return (
                  <g key={nama}>
                    <Orang spek={b.spek} pose={pose} x={x} y={y} s={0.62} t={t} rim="#f0b98a" />
                    <text x={x} y={y + 28} fontSize={19} textAnchor="middle" fill="#fff">{nama}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
        {/* tinggi berdampingan */}
        <g>
          {([[SUMIRAH, 1300], [BAYU, 1420], [WARSI, 1540], [DARMO, 1670]] as const).map(([spek, x]) => (
            <Orang key={spek.nama} spek={spek} x={x} y={1036} s={0.62} t={t} rim="#f0b98a" />
          ))}
          <Laras x={1810} y={1036} s={0.62} t={t} />
          <text x={1550} y={1064} fontSize={19} textAnchor="middle" fill="#fff">perbandingan tinggi (dengan Laras)</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const PanggilanKetigaTokohComposition = () => (
  <Composition id="Wengi-PanggilanKetiga-Tokoh" component={TokohLembar} durationInFrames={90} fps={30} width={1920} height={1080} />
);
