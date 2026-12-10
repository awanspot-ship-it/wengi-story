import React, { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { benda, Waktu } from "./dasar";

// Benda gambar Flow (gaya Flannan) dipotong dari latar hijau, diwarnai per waktu (warnai_v3.py).
// Koordinat dunia: x = tengah, y = alas (titik sentuh lantai), w = lebar di dunia.
// Ukuran asli PNG (px) untuk menghitung tinggi tanpa menunggu gambar.
const UKURAN: Record<string, [number, number]> = {
  bus: [1420, 515],
  motor: [938, 565],
  bangku: [1407, 552],
  "peti-tutup": [1157, 518],
  "peti-buka": [1082, 625],
  "meja-tutup": [340, 581],
  "meja-buka": [399, 581],
};

// tunggu gambar terurai sebelum frame diambil (SVG <image> tidak ditunggu Remotion)
const siap = new Set<string>();
export const useGambar = (src: string) => {
  const [ok, setOk] = useState(siap.has(src));
  const [h] = useState(() => (siap.has(src) ? null : delayRender(`benda ${src}`)));
  useEffect(() => {
    if (h === null) return;
    const im = new Image();
    im.src = src;
    im.decode()
      .catch(() => undefined)
      .then(() => {
        siap.add(src);
        setOk(true);
        continueRender(h);
      });
  }, [src, h]);
  return ok;
};

export const Benda: React.FC<{ nama: keyof typeof UKURAN | string; waktu: Waktu; x: number; y: number; w: number; arah?: 1 | -1; dasarKiri?: boolean; o?: number }> = ({ nama, waktu, x, y, w, arah = 1, dasarKiri = false, o = 1 }) => {
  const src = staticFile(benda(nama, waktu));
  useGambar(src);
  const [pw, ph] = UKURAN[nama] ?? [100, 100];
  const h = (w * ph) / pw;
  const x0 = dasarKiri ? x : x - w / 2;
  return (
    <g transform={arah === -1 ? `translate(${2 * x0 + w} 0) scale(-1 1)` : undefined} opacity={o}>
      <image href={src} x={x0} y={y - h} width={w} height={h} preserveAspectRatio="none" />
    </g>
  );
};
export const tinggiBenda = (nama: string, w: number) => {
  const [pw, ph] = UKURAN[nama] ?? [100, 100];
  return (w * ph) / pw;
};
