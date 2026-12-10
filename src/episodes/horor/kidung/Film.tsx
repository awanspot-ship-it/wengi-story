import React from "react";
import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { KartuTeks } from "../panggung";
import { PaksaNiskala } from "../branding";
import { ki } from "../tali/cerita";
import { IsiKidung1 } from "./Bagian1";
import { IsiKidung2 } from "./Bagian2";
import { IsiKidung3 } from "./Bagian3";
import { Isi, K4, K5 } from "./Bagian45";
import { AKHIR_KIDUNG1, JUDUL_KIDUNG } from "./cerita1";
import { AKHIR_KIDUNG2 } from "./cerita2";
import { AKHIR_KIDUNG3 } from "./cerita3";
import { AKHIR_KIDUNG4 } from "./cerita4";
import { AKHIR_KIDUNG5 } from "./cerita5";

// Film landscape utuh "Kidung Penenun Nyawa" (YouTube): Bagian 1-5 disambung langsung tanpa kartu pemisah antar bagian.
// Tiap bagian memakai isi, VO, musik, gamelan, dan SFX-nya sendiri persis seperti versi portrait (landscape = panggung penuh).
// Judul muncul transparan di atas adegan pembuka (tanpa layar hitam); kartu TAMAT di akhir. "BERSAMBUNG", hook portrait, dan ajakan follow TikTok tidak ikut.
const FPS = 30;
const KARTU_TAMAT = 6.0;
const fr = (T: number) => Math.round(T * FPS);

const BAGIAN_FILM: { n: number; dur: number; isi: React.ReactNode }[] = [
  { n: 1, dur: AKHIR_KIDUNG1, isi: <IsiKidung1 /> },
  { n: 2, dur: AKHIR_KIDUNG2, isi: <IsiKidung2 /> },
  { n: 3, dur: AKHIR_KIDUNG3, isi: <IsiKidung3 /> },
  { n: 4, dur: AKHIR_KIDUNG4, isi: <Isi k={K4} /> },
  { n: 5, dur: AKHIR_KIDUNG5, isi: <Isi k={K5} /> },
];

const POS = (() => {
  let cur = 0;
  return BAGIAN_FILM.map((b) => {
    const mulai = cur;
    const len = fr(b.dur);
    cur += len;
    return { mulai, len };
  });
})();
const AKHIR_ISI = POS[POS.length - 1].mulai + POS[POS.length - 1].len;
export const DURASI_FILM_KIDUNG = AKHIR_ISI + fr(KARTU_TAMAT);

const JudulPembuka: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0.2, 0.9), 1 - ki(t, 3.0, 4.0));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `radial-gradient(ellipse at center, rgba(0,0,0,${0.55 * o}) 0%, rgba(0,0,0,0) 74%)` }}>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 28, letterSpacing: 12, color: "rgba(232,214,180,0.8)" }}>WENGI STORY · KISAH HOROR</div>
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 130, lineHeight: 1.05, letterSpacing: 10, color: "#efe2c6", textShadow: "0 0 30px rgba(240,170,80,0.4)", marginTop: 12, textAlign: "center" }}>KIDUNG<br />PENENUN NYAWA</div>
    </AbsoluteFill>
  );
};

export const FilmKidung: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PaksaNiskala.Provider value={false}>
      <AbsoluteFill style={{ background: "#000" }}>
        {BAGIAN_FILM.map((b, i) => (
          <Sequence key={b.n} from={POS[i].mulai} durationInFrames={POS[i].len}>
            {b.isi}
          </Sequence>
        ))}
        <Sequence durationInFrames={fr(4.2)}>
          <JudulPembuka />
        </Sequence>
        <Sequence from={AKHIR_ISI}>
          <KartuTeks k={(f - AKHIR_ISI) / FPS} dur={KARTU_TAMAT} atas="TAMAT · KISAH INI FIKSI" utama="WENGI STORY" bawah="Subscribe supaya tidak ketinggalan cerita malam berikutnya" />
        </Sequence>
      </AbsoluteFill>
    </PaksaNiskala.Provider>
  );
};

export const FilmKidungComposition = () => <Composition id="HororKidung-Film-Landscape" component={FilmKidung} durationInFrames={DURASI_FILM_KIDUNG} fps={FPS} width={1920} height={1080} />;
// JUDUL_KIDUNG dipertahankan sebagai acuan nama
export { JUDUL_KIDUNG };
