import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, lamaBaris } from "./waktu";
import { Kamera, Pemain, Subjudul } from "./umum";

// Perakit adegan: satu baris = satu shot (Visual). Gambar tiap shot dari fungsi keadaan k(t).
export type Keadaan = { gambar: (t: number) => React.ReactNode };
export type Shot = {
  id: string; baris: number;
  kam: [number, number, number]; // x, y, zoom
  geser?: [number, number]; // pan x dari .. ke
  diam?: boolean; // tanpa dorong pelan
  durasi?: number; // shot tanpa baris (kartu judul): lama tetap, tanpa suara dan subjudul
  gambar: (t: number) => React.ReactNode;
};
export type { Pemain };

const ShotGambar: React.FC<{ s: Shot; d: number }> = ({ s, d }) => {
  const t = useCurrentFrame() / FPS;
  const [cx0, cy, z0] = s.kam;
  const z = s.diam ? z0 : Math.min(4, z0 + 0.03 * t);
  const cx = s.geser ? s.geser[0] + (s.geser[1] - s.geser[0]) * Math.min(1, t / d) : cx0;
  return (
    <AbsoluteFill>
      <Kamera cx={cx} cy={cy} z={z}>{s.gambar(t)}</Kamera>
      {s.baris > 0 ? <Subjudul baris={s.baris} /> : null}
    </AbsoluteFill>
  );
};

export const lamaShot = (s: Shot) => s.durasi ?? lamaBaris(s.baris);
export const lamaAdegan = (shots: Shot[]) => shots.reduce((x, s) => x + lamaShot(s), 0);

export const Adegan: React.FC<{ shots: Shot[] }> = ({ shots }) => {
  let t = 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {shots.map((s) => {
        const a = t, d = lamaShot(s);
        t += d;
        return (
          <Sequence key={s.id} name={`${s.id} (baris ${s.baris})`} from={Math.round(a * FPS)} durationInFrames={Math.round(d * FPS)} premountFor={15}>
            <ShotGambar s={s} d={d} />
            {s.baris > 0 ? <Audio src={staticFile(`wengi/arisan/vo/${String(s.baris).padStart(3, "0")}.m4a`)} /> : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
