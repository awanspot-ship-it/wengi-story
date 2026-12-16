import React from "react";
import { Composition } from "remotion";
import { Adegan, lamaAdegan } from "./rakit";
import { ADEGAN3 } from "./adegan3";
import { ADEGAN0, ADEGAN1, ADEGAN2 } from "./adegan0_2";
import { FPS } from "./waktu";

// Komposisi film Arisan Malam Jumat (Visual). Adegan ditambah satu per satu sesudah adegan uji disetujui user.
export const FilmArisanCompositions: React.FC = () => (
  <>
    <Composition id="Arisan-Adegan0" component={() => <Adegan shots={ADEGAN0} />} durationInFrames={Math.round(lamaAdegan(ADEGAN0) * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Arisan-Adegan1" component={() => <Adegan shots={ADEGAN1} />} durationInFrames={Math.round(lamaAdegan(ADEGAN1) * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Arisan-Adegan2" component={() => <Adegan shots={ADEGAN2} />} durationInFrames={Math.round(lamaAdegan(ADEGAN2) * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Arisan-Adegan3" component={() => <Adegan shots={ADEGAN3} />} durationInFrames={Math.round(lamaAdegan(ADEGAN3) * FPS)} fps={FPS} width={1920} height={1080} />
  </>
);
