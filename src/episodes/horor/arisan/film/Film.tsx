import React from "react";
import { Composition } from "remotion";
import { Adegan, lamaAdegan } from "./rakit";
import { ADEGAN3 } from "./adegan3";
import { FPS } from "./waktu";

// Komposisi film Arisan Malam Jumat (Visual). Adegan ditambah satu per satu sesudah adegan uji disetujui user.
export const FilmArisanCompositions: React.FC = () => (
  <>
    <Composition id="Arisan-Adegan3" component={() => <Adegan shots={ADEGAN3} />} durationInFrames={Math.round(lamaAdegan(ADEGAN3) * FPS)} fps={FPS} width={1920} height={1080} />
  </>
);
