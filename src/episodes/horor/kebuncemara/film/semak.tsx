import React from "react";

// SEMAK lapis depan (tempat Bayu bersembunyi/mengintip): gerumbul daun gelap bergoyang pelan, tepi atas kena cahaya.
// Titik asal = tengah alas; w = lebar, h = tinggi (koordinat dunia). Digambar SESUDAH tokoh supaya menutupi badannya.
const acak = (i: number, k: number) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;

type Daun = { x: number; y: number; rx: number; ry: number; q: number; fase: number; atas: boolean };
const daun = (seed: number, w: number, h: number): Daun[] => {
  const out: Daun[] = [];
  for (let i = 0; i < 300; i++) {
    const u = acak(i, seed) * 2 - 1; // -1..1 melintang
    const tinggiMaks = Math.sqrt(Math.max(0, 1 - u * u)) * (0.75 + 0.25 * acak(i, seed + 3)); // kubah
    const v = Math.pow(acak(i, seed + 1), 0.7) * tinggiMaks; // 0 alas .. 1 puncak
    const atas = v > tinggiMaks * 0.78;
    out.push({
      x: (u * w) / 2,
      y: -v * h,
      rx: 9 + acak(i, seed + 2) * 16,
      ry: 2.5 + acak(i, seed + 4) * 4,
      q: -90 + u * 50 + (acak(i, seed + 5) - 0.5) * 140,
      fase: acak(i, seed + 6) * 6.28,
      atas,
    });
  }
  return out;
};

export const Semak: React.FC<{ x: number; y: number; w: number; h: number; t: number; isi: string; rim?: string; rimDari?: 1 | -1; seed?: number }> = ({ x, y, w, h, t, isi, rim, rimDari = 1, seed = 1 }) => {
  const d = daun(seed, w, h);
  const skal = h / 260; // ukuran daun ikut tinggi semak
  const gambar = (warna: string, hanyaAtas: boolean) =>
    d.map((l, i) =>
      hanyaAtas && !l.atas ? null : (
        <path
          key={i}
          d={`M ${l.x} ${l.y} q ${l.rx * skal * 0.5} ${-l.ry * skal} ${l.rx * skal * 2} 0 q ${-l.rx * skal * 1.5} ${l.ry * skal} ${-l.rx * skal * 2} 0 Z`}
          fill={warna}
          transform={`rotate(${l.q + Math.sin(t * 1.3 + l.fase) * 3 * (-l.y / h)} ${l.x} ${l.y})`}
        />
      ),
    );
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* badan semak: dasar padat supaya tidak tembus */}
      <ellipse cx={0} cy={-h * 0.2} rx={w * 0.47} ry={h * 0.55} fill={isi} />
      {rim ? (
        <g transform={`translate(${rimDari * 2} -2)`} opacity={0.3}>
          {gambar(rim, true)}
        </g>
      ) : null}
      {gambar(isi, false)}
      {/* rumput tinggi di tepi */}
      {Array.from({ length: 40 }, (_, i) => {
        const bx = (acak(i, seed + 9) - 0.5) * w * 1.05;
        const tg = h * (0.35 + acak(i, seed + 10) * 0.55) * (1 - Math.abs(bx) / w);
        const lk = (acak(i, seed + 11) - 0.5) * 40 + Math.sin(t * 1.6 + i) * 4;
        return <path key={`r${i}`} d={`M ${bx - 3} 0 Q ${bx + lk * 0.4} ${-tg * 0.6} ${bx + lk} ${-tg} Q ${bx + lk * 0.4 + 2} ${-tg * 0.6} ${bx + 3} 0 Z`} fill={isi} />;
      })}
    </g>
  );
};
