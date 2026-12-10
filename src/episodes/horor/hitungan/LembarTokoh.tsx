import React from "react";
import { Composition, useCurrentFrame } from "remotion";
import { Lingkaran } from "./adegan04";
import { Api, Bulan } from "./benda";
import { API_X, Ctx, Dunia, KAKI, O, kam } from "./dasar";
import { GAYA, Nama } from "./tokoh";
import { susun } from "./waktu";

// Lembar uji: enam tokoh berwarna (frame 0 = magrib, 1 = api malam, 2 = fajar, 3 = ingatan pudar)
const URUT: Nama[] = ["tarno", "raka", "nadia", "sari", "dimas", "bimo"];
const W = susun({});

const Lembar: React.FC = () => {
  const frame = useCurrentFrame();
  const c: Ctx = { id: "0.1", T: 3, k: 3, d: 10, u: 0.3, frame, w: W, mulut: () => 0 };
  GAYA.aksen = frame < 2;
  GAYA.redam = frame < 2 ? 0.3 : 0.5;
  if (frame === 1 || frame === 3) {
    return (
      <Dunia c={c} suasana="malam" k={kam(1230, 700, 1.7)}>
        <Bulan x={520} y={200} />
        <Lingkaran c={c} />
        <Api x={API_X} y={KAKI + 20} t={c.T} />
      </Dunia>
    );
  }
  const s_ = "magrib" as const;
  return (
    <Dunia c={c} suasana={s_} k={kam(1240, 600, 1.45)}>
      {URUT.map((n, i) => (
        <O key={n} c={c} s_={s_} nama={n} x={760 + i * 150} pose={{}} arah={1} />
      ))}
    </Dunia>
  );
};

export const HitunganLembarTokohComposition: React.FC = () => <Composition id="Wengi-Hitungan-LembarTokoh" component={Lembar} width={1920} height={1080} fps={30} durationInFrames={4} />;
