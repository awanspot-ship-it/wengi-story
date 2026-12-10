import React from "react";
import { AbsoluteFill, Composition, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPPINS } from "../../../shared/theme";

// UJI adegan 1 Kebun Cemara (4 detik): zoom lurus (zoom-in saja, tanpa geser) menuju joglo Mbah Darmo, dengan kartu label fiksi.
// Dunia 2546x1080 = L1_horor_C_4k (5091x2160) diperkecil setengah.
const DW = 2546;
const DH = 1080;
const L1 = staticFile("wengi/kebun-cemara/latar/L1_horor_C_4k.jpg");
const DUR = 120;

// Titik joglo di dunia, dan tempatnya di layar (tetap diam sepanjang zoom)
const H = { x: 2057, y: 560 };
const LAYAR = { x: 1300, y: 500 };
const Z0 = 1.85; // mulai sudah dekat supaya 4 detik tidak terasa cepat
const Z1 = 2.5;

const Gambar: React.FC<{ z: number; f: number }> = ({ z, f }) => {
  const kabut = (i: number) => {
    const w = 1800 + i * 300;
    const wx = ((400 + i * 900 + f * (0.9 + i * 0.35)) % (DW + 1200)) - 600;
    return { w, wx, wy: 700 + i * 90 };
  };
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#04060a" }}>
      <div style={{ position: "absolute", left: LAYAR.x - H.x, top: LAYAR.y - H.y, width: DW, height: DH, transformOrigin: `${H.x}px ${H.y}px`, transform: `scale(${z * 1.02})` }}>
        <Img src={L1} style={{ position: "absolute", left: 0, top: 0, width: DW, height: DH }} />
        {[0, 1, 2].map((i) => {
          const o = kabut(i);
          return <div key={i} style={{ position: "absolute", left: o.wx - o.w / 2, top: o.wy - 150, width: o.w, height: 300, background: "radial-gradient(closest-side, rgba(170,176,176,0.35), rgba(170,176,176,0))" }} />;
        })}
      </div>
    </AbsoluteFill>
  );
};

const TEKS = [
  "Cerita ini fiksi, terinspirasi kasus nyata.",
  "Nama, tempat, dan kejadian gaib di dalamnya dikarang.",
  "Tokoh dan perannya dikarang.",
  "Korban dalam kasus aslinya, dan keluarga mereka, nyata.",
];

const Kartu: React.FC<{ f: number }> = ({ f }) => {
  const o = Math.min(interpolate(f, [6, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(f, [DUR - 22, DUR - 3], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.55), rgba(0,0,0,0.2) 70%)", opacity: o }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o }}>
        <div style={{ width: 1200, textAlign: "center", fontFamily: POPPINS, color: "#efe6d2", textShadow: "0 3px 16px rgba(0,0,0,0.95)" }}>
          <div style={{ fontWeight: 600, fontSize: 44, lineHeight: 1.35, marginBottom: 20 }}>{TEKS[0]}</div>
          <div style={{ fontWeight: 400, fontSize: 34, lineHeight: 1.5, color: "#e2d8c2" }}>
            {TEKS[1]} {TEKS[2]}
          </div>
          <div style={{ fontWeight: 500, fontSize: 34, lineHeight: 1.5, marginTop: 14, color: "#f0c987" }}>{TEKS[3]}</div>
        </div>
      </AbsoluteFill>
    </>
  );
};

export const Adegan1Uji: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, DUR - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const z = Z0 + (Z1 - Z0) * p; // lurus: kecepatan tetap
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Gambar z={z} f={f} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)" }} />
      <Kartu f={f} />
    </AbsoluteFill>
  );
};

export const KebunCemaraAdegan1UjiComposition: React.FC = () => (
  <Composition id="Wengi-KebunCemara-Adegan1-Uji" component={Adegan1Uji} defaultProps={{}} durationInFrames={DUR} fps={30} width={1920} height={1080} />
);
