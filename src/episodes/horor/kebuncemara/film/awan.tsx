import React from "react";
import { staticFile } from "remotion";
import { useGambar } from "./benda3";

// AWAN bergerak pelan hanya di langit (topeng dari gambar latar, langit/<lokasi>.png), di belakang semua bentuk.
// Gelap tipis: menambah gerak dan suasana muram tanpa mengubah warna waktu. Koordinat dunia 2546 x 1080.
const acak = (i: number) => Math.abs(Math.sin((i + 7) * 78.233) * 43758.5453) % 1;

export const Awan: React.FC<{ topeng: string; t: number; warna: string; kuat?: number; id: string; lebar?: number }> = ({ topeng, t, warna, kuat = 1, id, lebar = 2546 }) => {
  const src = staticFile(topeng);
  useGambar(src);
  const n = 9;
  const jalan = lebar + 1400;
  return (
    <g>
      <defs>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={0} y={0} width={lebar} height={1080}>
          <image href={src} x={0} y={0} width={lebar} height={1080} preserveAspectRatio="none" />
        </mask>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor={warna} stopOpacity={0.55 * kuat} />
          <stop offset="0.55" stopColor={warna} stopOpacity={0.3 * kuat} />
          <stop offset="1" stopColor={warna} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g mask={`url(#${id}m)`}>
        {Array.from({ length: n }, (_, i) => {
          const laju = 9 + acak(i) * 10; // px dunia per detik
          const x = ((acak(i + 3) * jalan + t * laju) % jalan) - 700;
          const y = 60 + acak(i + 11) * 330;
          const rx = 380 + acak(i + 5) * 420;
          return <ellipse key={i} cx={x} cy={y} rx={rx} ry={rx * (0.16 + acak(i + 9) * 0.12)} fill={`url(#${id}g)`} />;
        })}
      </g>
    </g>
  );
};
