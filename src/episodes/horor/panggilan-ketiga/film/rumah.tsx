import React from "react";
import { Laras } from "../Hantu";
import { Titik } from "../tokoh";
import { WARNA, Waktu } from "./dasar";

// Ukuran lukisan L1 (rumah bidan): lantai depan y 935, dipan duduk y 790, meja atas y 615, pintu 1698-1984.
export const LANTAI = 935;
export const S = 1.62;
export const umum = (t: number, w: Waktu) => ({ t, rim: WARNA[w].rim, redup: WARNA[w].redup });

// bayangan Laras di kain jendela; sampai leher memanjang, ia terpotong bingkai
export const BayangJendela: React.FC<{ t: number; a: number; leher?: number }> = ({ t, a, leher = 0 }) => (
  <g opacity={a}>
    <clipPath id="bingkaiJendela"><rect x={1192} y={232} width={304} height={333} /></clipPath>
    <g clipPath="url(#bingkaiJendela)">
      <Laras x={1318} y={610} s={1.08} arah={1} t={t} leher={leher} mode="bayangan" warna="#04060e" />
    </g>
    {leher > 0.35 ? (
      <g>
        <clipPath id="atasJendela"><rect x={900} y={0} width={900} height={234} /></clipPath>
        <g clipPath="url(#atasJendela)">
          <Laras x={1318} y={610} s={1.08} arah={1} t={t} leher={leher} mode="bayangan" warna="#02030a" />
        </g>
      </g>
    ) : null}
  </g>
);

export const titikTangan = (x: number, y: number, s: number, tinggi: number, arah: 1 | -1, pinggulY: number, tangan: Titik): Titik => [x + arah * tangan[0] * s * tinggi, y + (pinggulY + tangan[1]) * s * tinggi];
