import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { ANTON, POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { MOORE } from "../tokoh";
import { Gerbang } from "./benda";
import { Adegan, Angkat, Ctx, kam, O, RIM_MALAM } from "./dasar";
import { Sosok } from "./sosok";

// Thumbnail YouTube: Moore di depan gerbang, sosok di baliknya, judul di kiri, nama channel di pojok kanan atas.
const C: Ctx = { T: 3, frame: 90, k: 0, d: 1, u: 0, w: {}, mulut: () => 0 };
const BAYANG = "0 6px 30px rgba(0,0,0,0.95)";

const Thumbnail: React.FC = () => (
  <AbsoluteFill>
    <Adegan c={C} k={kam(1060, 545, 2.1)} latar="L4_halaman" saring="brightness(1.18) contrast(1.12)">
      <Angkat dari={820} kuat={0.5} />
      <Sosok x={1310} y={864} s={1.3} t={C.T} miring={11} nyala={1} />
      <Gerbang x0={1168} x1={1424} y={862} kilau />
      <O c={C} spek={MOORE} x={1140} y={945} s={1.45} pose={{ kepala: -6 }} rim={RIM_MALAM} rimDari={1} />
    </Adegan>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,3,10,0.88) 0%, rgba(2,3,10,0.6) 34%, rgba(2,3,10,0) 55%)" }} />
    <div style={{ position: "absolute", left: 90, top: 250, fontFamily: ANTON, lineHeight: 1.04, textShadow: BAYANG }}>
      <div style={{ fontSize: 190, color: "#f4ecd8", letterSpacing: 3 }}>3 PENJAGA</div>
      <div style={{ fontSize: 270, color: "#ffb347", letterSpacing: 6 }}>LENYAP</div>
      <div style={{ marginTop: 26, display: "inline-block", background: "#a8472f", color: "#fff4e0", fontFamily: POPPINS, fontWeight: 700, fontSize: 52, letterSpacing: 6, padding: "10px 30px", textShadow: "none" }}>DARI KISAH NYATA 1900</div>
    </div>
    <div style={{ position: "absolute", right: 48, top: 40 }}>
      <MerekWengi tinggi={124} />
    </div>
  </AbsoluteFill>
);

export const FlannanThumbnailComposition = () => <Composition id="Wengi-Flannan-Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1920} height={1080} />;
