import React from "react";
import { AbsoluteFill, Composition, Freeze, Series, useCurrentFrame } from "remotion";
import { A1, A2, A3, A3B, A4, A5 } from "./adegan-a";
import { A10, A11, A6, A7, A8, A9, A9B } from "./adegan-b";
import { A12, A13, A13B, A14, A15, A16, A17, A18 } from "./adegan-c";
import { terapkan } from "./blok";
import { FPS, susun } from "./dasar";
import { beriPotongan } from "./potong";
import { ShotGambar } from "./panggung";
import { SuaraFilm } from "./suara";

export const SHOTS = susun([A1, A2, A3, A3B, A4, A5, A6, A7, A8, A9, A9B, A10, A11, A12, A13, A13B, A14, A15, A16, A17, A18].map(terapkan)).map(beriPotongan);
export const LAMA_FILM = SHOTS.reduce((n, s) => n + s.frame, 0);

const Film: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {SHOTS.map((s) => (
        <Series.Sequence key={s.id} name={s.id} durationInFrames={s.frame} premountFor={FPS}>
          <ShotGambar s={s} />
        </Series.Sequence>
      ))}
    </Series>
    <SuaraFilm />
  </AbsoluteFill>
);

// QC: 12 shot per halaman, tiap shot dibekukan pada bagian ke-`bagian` durasinya. frame = halaman.
const PER = 12;
export const Qc: React.FC<{ bagian: number }> = ({ bagian }) => (
  <AbsoluteFill style={{ background: "#222" }}>
    <QcIsi bagian={bagian} />
  </AbsoluteFill>
);
const QcIsi: React.FC<{ bagian: number }> = ({ bagian }) => {
  const halaman = useCurrentFrame();
  return (
    <>
      {SHOTS.slice(halaman * PER, (halaman + 1) * PER).map((s, i) => (
        <div key={s.id} style={{ position: "absolute", left: (i % 3) * 640, top: Math.floor(i / 3) * 270, width: 640, height: 270 }}>
          <div style={{ position: "absolute", left: 80, top: 0, width: 1920, height: 1080, transform: "scale(0.25)", transformOrigin: "0 0", overflow: "hidden" }}>
            <Freeze frame={Math.floor((s.frame - 1) * bagian)}>
              <ShotGambar s={s} teks={false} />
            </Freeze>
          </div>
          <div style={{ position: "absolute", left: 4, top: 4, color: "#ff0", font: "bold 22px sans-serif" }}>{s.id}</div>
          <div style={{ position: "absolute", left: 4, top: 30, color: "#bbb", font: "16px sans-serif" }}>{s.dur.toFixed(1)}s</div>
        </div>
      ))}
    </>
  );
};

export const PenglarisFilmCompositions = () => (
  <>
    <Composition id="Wengi-Penglaris-Film" component={Film} durationInFrames={LAMA_FILM} fps={FPS} width={1920} height={1080} />
    <Composition id="Wengi-Penglaris-QC" component={Qc} defaultProps={{ bagian: 0.6 }} durationInFrames={1800} fps={FPS} width={1920} height={1080} />
  </>
);
