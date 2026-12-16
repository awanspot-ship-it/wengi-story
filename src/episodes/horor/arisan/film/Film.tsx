import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";
import { Adegan, lamaAdegan, Shot } from "./rakit";
import { ADEGAN0, ADEGAN1, ADEGAN2 } from "./adegan0_2";
import { ADEGAN3 } from "./adegan3";
import { ADEGAN4, ADEGAN5, ADEGAN6, ADEGAN7, ADEGAN8, ADEGAN8B } from "./adegan4_8";
import { ADEGAN9, ADEGAN10, ADEGAN11, ADEGAN12, ADEGAN13, ADEGAN14, ADEGAN15 } from "./adegan9_15";
import { FPS, JEDA_ADEGAN } from "./waktu";

// Komposisi film Arisan Malam Jumat (Visual): tiap adegan sendiri + film utuh (jeda gelap antaradegan).
export const SEMUA: [string, Shot[]][] = [
  ["0", ADEGAN0], ["1", ADEGAN1], ["2", ADEGAN2], ["3", ADEGAN3], ["4", ADEGAN4], ["5", ADEGAN5], ["6", ADEGAN6], ["7", ADEGAN7],
  ["8", ADEGAN8], ["8B", ADEGAN8B], ["9", ADEGAN9], ["10", ADEGAN10], ["11", ADEGAN11], ["12", ADEGAN12], ["13", ADEGAN13], ["14", ADEGAN14], ["15", ADEGAN15],
];
const fr = (d: number) => Math.round(d * FPS);
export const JADWAL_ADEGAN = (() => {
  let f = 0;
  return SEMUA.map(([id, shots]) => { const a = f; f += fr(lamaAdegan(shots)) + fr(JEDA_ADEGAN); return { id, shots, a, d: fr(lamaAdegan(shots)) }; });
})();
const LAMA_FILM = JADWAL_ADEGAN[JADWAL_ADEGAN.length - 1].a + JADWAL_ADEGAN[JADWAL_ADEGAN.length - 1].d + fr(1);

const FilmUtuh: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {JADWAL_ADEGAN.map(({ id, shots, a, d }) => (
      <Sequence key={id} name={`Adegan ${id}`} from={a} durationInFrames={d}>
        <Adegan shots={shots} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const FilmArisanCompositions: React.FC = () => (
  <>
    <Composition id="Arisan-Film" component={FilmUtuh} durationInFrames={LAMA_FILM} fps={FPS} width={1920} height={1080} />
    {SEMUA.map(([id, shots]) => (
      <Composition key={id} id={`Arisan-Adegan${id}`} component={() => <Adegan shots={shots} />} durationInFrames={fr(lamaAdegan(shots))} fps={FPS} width={1920} height={1080} />
    ))}
  </>
);
