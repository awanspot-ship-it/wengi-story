import React from "react";
import { AbsoluteFill, Composition, Series } from "remotion";
import { Adegan1, Adegan2, Adegan3, J1, J2, J3 } from "./adegan1-3";
import { Adegan4, Adegan5, Adegan6, Adegan7, J4, J5, J6, J7 } from "./adegan4-7";
import { Adegan10, Adegan8, Adegan9, J10, J8, J9 } from "./adegan8-10";
import { FPS, Jadwal } from "./dasar";
import { SuaraFilm } from "./suara";

export const ADEGAN: [React.FC, Jadwal][] = [
  [Adegan1, J1], [Adegan2, J2], [Adegan3, J3], [Adegan4, J4], [Adegan5, J5],
  [Adegan6, J6], [Adegan7, J7], [Adegan8, J8], [Adegan9, J9], [Adegan10, J10],
];
const frame = (j: Jadwal) => Math.ceil(j.lama * FPS);
export const LAMA_FILM = ADEGAN.reduce((n, [, j]) => n + frame(j), 0);

const Film: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {ADEGAN.map(([Isi, j], i) => (
        <Series.Sequence key={i} durationInFrames={frame(j)} premountFor={FPS}>
          <Isi />
        </Series.Sequence>
      ))}
    </Series>
    <SuaraFilm />
  </AbsoluteFill>
);

export const PanggilanKetigaFilmComposition = () => (
  <Composition id="Wengi-PanggilanKetiga-Film" component={Film} durationInFrames={LAMA_FILM} fps={FPS} width={1920} height={1080} />
);
