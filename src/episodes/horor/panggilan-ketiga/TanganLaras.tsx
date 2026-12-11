import React from "react";
import { WARNA_LARAS } from "./Hantu";

// Lengan Laras yang datang dari gelap: terlalu panjang, pucat, gelang merah. Badannya tidak pernah terlihat.
type T = [number, number];
const ruas = (a: T, b: T, r1: number, r2: number) => {
  const q = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
  const c = Math.cos(q), s = Math.sin(q);
  return `M ${a[0] + c * r1} ${a[1] + s * r1} L ${b[0] + c * r2} ${b[1] + s * r2} L ${b[0] - c * r2} ${b[1] - s * r2} L ${a[0] - c * r1} ${a[1] - s * r1} Z`;
};

export const TanganLaras: React.FC<{ pangkal: T; pergelangan: T; arah: number; lengkung: number; t: number }> = ({ pangkal, pergelangan, arah, lengkung, t }) => {
  const C = WARNA_LARAS;
  const siku: T = [pangkal[0] + (pergelangan[0] - pangkal[0]) * 0.55, pangkal[1] + (pergelangan[1] - pangkal[1]) * 0.55 + 22];
  const q = (arah * Math.PI) / 180;
  const telapak: T = [pergelangan[0] + Math.cos(q) * 16, pergelangan[1] + Math.sin(q) * 16];
  // empat jari + ibu jari, tiap jari tiga ruas; bergerak sendiri-sendiri seperti mengelus
  const jari = [-26, -9, 7, 22, 56].map((sudut, i) => {
    const jempol = i === 4;
    let p: T = telapak;
    let a = q + (sudut * Math.PI) / 180;
    const potongan: { d: string; ujung: T; r: number }[] = [];
    (jempol ? [14, 12] : [18, 15, 13]).forEach((panjang, k) => {
      a += ((lengkung * 26 + Math.sin(t * 2.4 + i * 1.4) * 7) * Math.PI) / 180 * (jempol ? -0.5 : 1);
      const n: T = [p[0] + Math.cos(a) * panjang, p[1] + Math.sin(a) * panjang];
      const r = 3.8 - k * 0.9;
      potongan.push({ d: ruas(p, n, r, r - 0.9), ujung: n, r: r - 0.9 });
      p = n;
    });
    return potongan;
  });
  return (
    <g>
      <defs>
        <linearGradient id="pudarLengan" gradientUnits="userSpaceOnUse" x1={pergelangan[0] - 260} y1={0} x2={pergelangan[0] - 40} y2={0}>
          <stop offset="0%" stopColor={C.kulitGelap} stopOpacity={0} />
          <stop offset="100%" stopColor={C.kulit} stopOpacity={1} />
        </linearGradient>
      </defs>
      <path d={ruas(pangkal, siku, 13, 9)} fill="url(#pudarLengan)" />
      <path d={ruas(siku, pergelangan, 9, 6)} fill="url(#pudarLengan)" />
      <path d={ruas(pergelangan, telapak, 6, 8.5)} fill={C.kulit} />
      {jari.map((j, i) => (
        <g key={i} fill={C.kulit}>
          {j.map((r, k) => (
            <g key={k}>
              <path d={r.d} />
              <circle cx={r.ujung[0]} cy={r.ujung[1]} r={r.r + 0.5} />
            </g>
          ))}
          <circle cx={j[j.length - 1].ujung[0]} cy={j[j.length - 1].ujung[1]} r={1.6} fill="#2b1218" />
        </g>
      ))}
      {[-6, -2, 2, 6].map((d) => (
        <circle key={d} cx={pergelangan[0] + Math.cos(q + Math.PI / 2) * d} cy={pergelangan[1] + Math.sin(q + Math.PI / 2) * d} r={3} fill={C.gelang} />
      ))}
    </g>
  );
};
