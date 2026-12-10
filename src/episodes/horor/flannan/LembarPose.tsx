import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadPoppins } from "../../../shared/fontLokal";
import { Bangku, KAKI } from "./benda";
import { LAMONT, MOORE, Orang, Pose, Spek } from "./tokoh";
import { P } from "./gestur";

loadPoppins();

const BARIS: [string, Spek, Pose][][] = [
  [
    ["Moore: diam", MOORE, {}],
    ["bahu turun (45)", MOORE, P.mBahuTurun],
    ["sentuh topi (47)", MOORE, P.mSentuhTopi],
    ["tangan bertanya (49)", MOORE, P.mTanya],
    ["menoleh (51)", MOORE, { balik: 1 }],
    ["tangan di kaca (57)", MOORE, P.mKaca],
    ["pegang topi (adegan lain)", MOORE, { topi: "tangan", tangan: [34, -46] }],
  ],
  [
    ["Lamont: duduk, pipa", LAMONT, P.lDuduk],
    ["tunjuk dengan pipa (46)", LAMONT, P.lTunjuk],
    ["putar searah matahari (48)", LAMONT, P.lPutar],
    ["menunduk, pipa turun (50)", LAMONT, P.lTunduk],
    ["condong (52)", LAMONT, P.lCondong],
    ["menguap (54)", LAMONT, P.lKuap],
    ["melambai sambil jalan (55)", LAMONT, P.lLambai],
  ],
];

const LembarPose: React.FC = () => {
  const t = useCurrentFrame() / 30 + 2;
  return (
    <AbsoluteFill style={{ background: "#565f94" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {BARIS.map((baris, j) =>
          baris.map(([nama, spek, pose], i) => {
            const x = 140 + i * 270;
            const y = 450 + j * 500;
            return (
              <g key={nama}>
                {(pose.duduk ?? 0) > 0.5 ? (
                  <g transform={`translate(${x} ${y}) scale(1.05) translate(${-x} ${-KAKI})`}>
                    <Bangku x={x - 8} />
                  </g>
                ) : null}
                <Orang spek={spek} pose={pose} x={x} y={y} s={1.05} t={t} rim="#f0b060" />
                <text x={x} y={y + 52} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={19} fill="#f2ece0">
                  {nama}
                </text>
              </g>
            );
          }),
        )}
      </svg>
    </AbsoluteFill>
  );
};

export const FlannanPoseComposition = () => <Composition id="Wengi-Flannan-Pose" component={LembarPose} durationInFrames={90} fps={30} width={1920} height={1080} />;
