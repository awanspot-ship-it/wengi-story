import React from "react";

// LARAS, hantu "Panggilan Ketiga": profil menghadap +x (arah 1), titik asal di antara kaki, tinggi diam ±330 pada s = 1.
// Ciri: leher memanjang 3 tingkat, rambut panjang jatuh lurus, perut besar, jarik basah, gelang manik merah. TANPA WAJAH.

type T = [number, number];

// Pilihan user 11 Des (arah "B, mayat pucat"): kulit pucat kebiruan, jarik cokelat basah berdarah, wajah tertutup rambut.
export const WARNA_LARAS = {
  siluet: "#07080c", rim: "#a9dcf5",
  kulit: "#a9bdb9", kulitGelap: "#6f878a", urat: "#3c4468",
  jarik: "#4b3326", motif: "#2a1a14",
  darah: "#8c0d14", darahSegar: "#c0151d", gelang: "#e0262b", mata: "#d8f4ff",
};

// posisi kepala per tingkat leher: 0 diam, 1 lewat jendela, 2 lewat kelambu, 3 lewat bingkai layar
const KEPALA_DI: { p: T; miring: number; c1: T; c2: T }[] = [
  { p: [10, -290], miring: 8, c1: [-4, -262], c2: [4, -272] },
  { p: [84, -372], miring: 30, c1: [-26, -330], c2: [34, -432] },
  { p: [150, -448], miring: 48, c1: [-58, -420], c2: [74, -560] },
  { p: [168, -636], miring: 62, c1: [-84, -520], c2: [70, -806] },
];
const campur = (a: number, b: number, f: number) => a + (b - a) * f;
const campurT = (a: T, b: T, f: number): T => [campur(a[0], b[0], f), campur(a[1], b[1], f)];
const leherDi = (tingkat: number) => {
  const n = Math.max(0, Math.min(3, tingkat));
  const i = Math.min(2, Math.floor(n));
  const f = n - i;
  const a = KEPALA_DI[i];
  const b = KEPALA_DI[i + 1];
  return { p: campurT(a.p, b.p, f), c1: campurT(a.c1, b.c1, f), c2: campurT(a.c2, b.c2, f), miring: campur(a.miring, b.miring, f) };
};

// pita meruncing sepanjang kurva Bezier (leher, helai rambut)
const pita = (a: T, c1: T, c2: T, b: T, lebar: (u: number) => number, n = 28) => {
  const titik = (u: number): T => {
    const v = 1 - u;
    return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * c1[k] + 3 * v * u * u * c2[k] + u * u * u * b[k]) as T;
  };
  const kiri: string[] = [];
  const kanan: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const p = titik(u);
    const q = titik(Math.min(1, u + 0.01));
    const r = titik(Math.max(0, u - 0.01));
    const d = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1;
    const nx = -(q[1] - r[1]) / d;
    const ny = (q[0] - r[0]) / d;
    const w = lebar(u) / 2;
    kiri.push(`${(p[0] + nx * w).toFixed(1)} ${(p[1] + ny * w).toFixed(1)}`);
    kanan.unshift(`${(p[0] - nx * w).toFixed(1)} ${(p[1] - ny * w).toFixed(1)}`);
  }
  return `M ${kiri.join(" L ")} L ${kanan.join(" L ")} Z`;
};

const KEPALA = "M -22 -4 C -24 -28 -4 -32 10 -29 C 21 -26 25 -17 24 -8 L 28 1 L 24 4 L 25 9 L 23 12 L 24 16 C 21 24 13 28 6 28 C -6 28 -15 22 -18 15 C -23 8 -23 2 -22 -4 Z";

// leher terjulur jauh ke depan (dari pohon sampai ke atas orang)
export const JANGKAU: { p: T; miring: number; c1: T; c2: T } = { p: [310, -420], miring: 22, c1: [-40, -500], c2: [170, -570] };

export type PoseLaras = {
  jangkau?: number; // 0..1 campuran menuju pose JANGKAU
  leher?: number; // 0..3 (boleh pecahan untuk animasi memanjang)
  raih?: number; // 0..1 lengan dekat menjulur ke depan
  condong?: number; // derajat badan membungkuk
  mata?: number; // 0..1 dua titik mata redup di balik rambut
};

type Props = PoseLaras & {
  x: number;
  y: number;
  s?: number;
  arah?: 1 | -1;
  t: number;
  mode?: "sosok" | "bayangan"; // sosok = berdiri di dunia; bayangan = jatuh di kain / kelambu / gundukan
  warna?: string; // warna siluet / bayangan
  rim?: string | null;
};

export const Laras: React.FC<Props> = ({ x, y, s = 1, arah = 1, t, leher = 0, raih = 0, condong = 0, mata = 0, jangkau = 0, mode = "sosok", warna = WARNA_LARAS.siluet, rim = WARNA_LARAS.rim }) => {
  const napas = Math.sin(t * 1.1) * 1.6;
  const dasar = leherDi(leher);
  const L = jangkau
    ? { p: campurT(dasar.p, JANGKAU.p, jangkau), c1: campurT(dasar.c1, JANGKAU.c1, jangkau), c2: campurT(dasar.c2, JANGKAU.c2, jangkau), miring: campur(dasar.miring, JANGKAU.miring, jangkau) }
    : dasar;
  const pangkal: T = [-4, -242 - napas];
  const kepala: T = [L.p[0], L.p[1] - napas];
  const goyang = (k: number) => Math.sin(t * 1.3 + k * 1.9) * 5;

  // titik di kepala (ikut miring) -> koordinat badan
  const diKepala = (px: number, py: number): T => {
    const q = (L.miring * Math.PI) / 180;
    return [kepala[0] + px * Math.cos(q) - py * Math.sin(q), kepala[1] + px * Math.sin(q) + py * Math.cos(q)];
  };
  // helai: pangkal di kepala, jatuh LURUS ke bawah (gravitasi), tidak ikut miring
  const HELAI: [number, number, number, number, number][] = [
    // pangkal x, y, panjang, lebar, geser ujung
    [-18, -12, 168, 30, -8],
    [-8, -22, 190, 20, 2],
    [2, -27, 150, 11, 12],
    [14, -25, 120, 8, 18],
    [20, -18, 86, 5, 22],
    [-22, 2, 140, 16, -18],
    [-14, 10, 205, 6, -2],
  ];

  const lengan = (jauh: boolean) => {
    const f = jauh ? 0 : raih;
    const bahu: T = [jauh ? 6 : -8, -228 - napas];
    const siku: T = campurT([jauh ? 14 : -14, -156], [58, -206], f);
    const pergelangan: T = campurT([jauh ? 22 : -4, -96], [138, -204], f);
    const arahT = Math.atan2(pergelangan[1] - siku[1], pergelangan[0] - siku[0]);
    const jari = [-0.34, -0.12, 0.1, 0.32].map((d, i) => {
      const q = arahT + d + Math.sin(t * 2 + i) * 0.03;
      const p = 28 + (i === 1 || i === 2 ? 8 : 0);
      const u: T = [pergelangan[0] + Math.cos(q) * p, pergelangan[1] + Math.sin(q) * p];
      return pita(pergelangan, campurT(pergelangan, u, 0.35), campurT(pergelangan, u, 0.7), u, (v) => campur(5.5, 1.2, v), 8);
    });
    return { bahu, siku, pergelangan, jari };
  };
  const dekat = lengan(false);
  const jauh = lengan(true);

  const C = WARNA_LARAS;
  const diLeher = (u: number): T => {
    const v = 1 - u;
    const b = diKepala(-6, 14);
    return [0, 1].map((k) => v * v * v * pangkal[k] + 3 * v * v * u * L.c1[k] + 3 * v * u * u * L.c2[k] + u * u * u * b[k]) as T;
  };
  // urat: garis berkelok menempel di sepanjang leher
  const urat = (geser: number, fase: number, a: number, b: number) =>
    Array.from({ length: 25 }, (_, i) => {
      const u = campur(a, b, i / 24);
      const p = diLeher(u);
      const q = diLeher(Math.min(1, u + 0.02));
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const w = geser + Math.sin(i * 1.3 + fase) * 1.7;
      return `${i ? "L" : "M"} ${(p[0] - ((q[1] - p[1]) / d) * w).toFixed(1)} ${(p[1] + ((q[0] - p[0]) / d) * w).toFixed(1)}`;
    }).join(" ");

  const JARIK = "M -25 -184 C -6 -192 12 -196 24 -194 C 44 -190 53 -172 47 -156 C 42 -144 32 -136 28 -128 C 32 -102 26 -76 22 -48 L 24 -20 L 17 -27 L 12 -12 L 6 -25 L -2 -16 L -8 -27 L -16 -14 L -21 -28 C -22 -64 -34 -110 -26 -146 C -24 -162 -22 -172 -25 -184 Z";

  const bentuk = (isi: string, warnai: boolean) => {
    const kulit = warnai ? C.kulit : isi;
    const gelap = warnai ? C.kulitGelap : isi;
    const gambarLengan = (l: typeof dekat, warna: string) => (
      <g fill={warna}>
        <path d={pita(l.bahu, campurT(l.bahu, l.siku, 0.33), campurT(l.bahu, l.siku, 0.66), l.siku, (u) => campur(15, 9, u), 10)} />
        <path d={pita(l.siku, campurT(l.siku, l.pergelangan, 0.33), campurT(l.siku, l.pergelangan, 0.66), l.pergelangan, (u) => campur(9, 6.5, u), 10)} />
        <circle cx={l.siku[0]} cy={l.siku[1]} r={5} />
        {l.jari.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    );
    return (
      <g fill={isi}>
        {/* kaki telanjang pucat */}
        <path d="M 6 -30 L 15 -30 L 17 -5 L 34 2 L 34 7 L 5 7 Z" fill={gelap} />
        <path d="M -16 -30 L -6 -30 L -4 -4 L 14 2 L 14 7 L -15 7 Z" fill={kulit} />
        <g transform={`rotate(${condong} 0 -155)`}>
          {gambarLengan(jauh, gelap)}
          {/* bahu dan dada atas telanjang di atas kemben */}
          <path d="M -14 -250 C 4 -252 16 -240 19 -222 C 22 -208 24 -198 24 -188 L -25 -178 C -22 -196 -22 -206 -23 -216 C -26 -234 -24 -247 -14 -250 Z" fill={kulit} />
        </g>
        {/* jarik basah dililit sampai dada, perut besar */}
        <path d={JARIK} fill={warnai ? C.jarik : isi} />
        {warnai ? (
          <g>
            <clipPath id="jarikLaras"><path d={JARIK} /></clipPath>
            <g clipPath="url(#jarikLaras)">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d={`M -50 ${-190 + i * 14} L 60 ${-250 + i * 14}`} stroke={C.motif} strokeWidth={4} strokeDasharray="9 3" fill="none" />
              ))}
              {/* darah: pekat di pinggang, merambat ke bawah */}
              <path d="M -40 -150 C -16 -140 10 -134 52 -158 L 50 -128 C 34 -124 28 -106 25 -118 C 22 -126 17 -112 18 -76 C 18 -66 12 -66 12 -76 C 12 -100 9 -118 4 -112 C -1 -106 1 -62 -2 -40 C -3 -32 -9 -32 -9 -42 C -8 -76 -8 -108 -14 -112 C -20 -114 -18 -92 -20 -84 C -23 -78 -26 -86 -26 -96 L -40 -112 Z" fill={C.darah} />
              <path d="M -24 -142 C -4 -134 16 -134 36 -146 C 28 -128 14 -124 8 -126 C 4 -108 -2 -118 -6 -126 C -14 -126 -22 -132 -24 -142 Z" fill={C.darahSegar} />
            </g>
          </g>
        ) : null}
        <g transform={`rotate(${condong} 0 -155)`}>
          {/* rambut belakang: saat diam menutup punggung, saat leher memanjang tetap jatuh lurus dari kepala */}
          {(() => {
            const a = diKepala(-14, -8);
            const f = Math.min(1, leher);
            const ujung = campurT([-26 + goyang(1), -166], [a[0] - 12 + goyang(1) * 1.6, a[1] + 196], f);
            const c2 = campurT([-30 + goyang(0), -214], [a[0] - 28 + goyang(0), a[1] + 112], f);
            return <path d={pita(a, [a[0] - 26, a[1] + 34], c2, ujung, (u) => campur(34, 2, u * u))} />;
          })()}
          {/* leher */}
          <path d={pita(pangkal, L.c1, L.c2, diKepala(-6, 14), (u) => campur(20, 13, Math.min(1, u * 1.6)))} fill={kulit} />
          {/* ruas tulang leher menonjol saat memanjang */}
          {leher > 0.4
            ? [0.16, 0.26, 0.36, 0.46, 0.56, 0.66, 0.76].map((u) => {
                const p = diLeher(u);
                return <circle key={u} cx={p[0]} cy={p[1]} r={campur(9.4, 7.2, u)} fill={kulit} stroke={warnai ? C.kulitGelap : "none"} strokeWidth={1.6} />;
              })
            : null}
          {warnai ? (
            <g fill="none" stroke={C.urat} strokeLinecap="round">
              <path d={urat(-2.5, 0, 0, 0.92)} strokeWidth={1.8} />
              <path d={urat(3.5, 2.4, 0.08, 0.6)} strokeWidth={1.2} />
              <path d={urat(1, 4.1, 0.45, 0.98)} strokeWidth={1} />
            </g>
          ) : null}
          {/* kepala: kulit pucat hanya tersisa di pipi dan dagu, selebihnya rambut basah */}
          <g transform={`translate(${kepala[0]} ${kepala[1]}) rotate(${L.miring})`}>
            <path d={KEPALA} fill={kulit} />
            {warnai ? <path d="M 11 13 C 17 11 22 12 23 15 C 19 21 14 21 11 13 Z" fill={C.siluet} /> : null}
            <path d="M -25 2 C -32 -30 -4 -40 14 -33 C 27 -28 31 -14 29 0 C 23 -8 18 -12 12 -10 C 10 0 8 14 2 28 C -2 18 -6 14 -12 22 C -20 20 -25 14 -25 2 Z" />
            <path d="M 17 -22 C 22 -6 19 14 22 40 C 16 20 12 -2 10 -22 Z" />
          </g>
          {HELAI.map(([px, py, pj, lb, g], i) => {
            const a = diKepala(px, py);
            const ujung: T = [a[0] + g + goyang(i), a[1] + pj];
            return <path key={i} d={pita(a, [a[0] + g * 0.7, a[1] + pj * 0.18], [a[0] + g * 0.4 + goyang(i) * 0.5, a[1] + pj * 0.62], ujung, (u) => campur(lb, 1, u), 18)} />;
          })}
          {warnai && mata > 0
            ? ([[15, -3, 2.6], [24, -4, 1.9]] as const).map(([px, py, r]) => {
                const p = diKepala(px, py);
                return (
                  <g key={px} opacity={mata}>
                    <circle cx={p[0]} cy={p[1]} r={r * 2.6} fill={C.mata} opacity={0.22} />
                    <circle cx={p[0]} cy={p[1]} r={r} fill={C.mata} />
                  </g>
                );
              })
            : null}
          {gambarLengan(dekat, kulit)}
          {warnai
            ? [-6, -2, 2, 6].map((d) => {
                const q = Math.atan2(dekat.pergelangan[1] - dekat.siku[1], dekat.pergelangan[0] - dekat.siku[0]) + Math.PI / 2;
                return <circle key={d} cx={dekat.pergelangan[0] + Math.cos(q) * d * 0.95} cy={dekat.pergelangan[1] + Math.sin(q) * d * 0.95} r={3.2} fill={C.gelang} />;
              })
            : null}
        </g>
      </g>
    );
  };

  const tr = `translate(${x} ${y}) scale(${s * arah} ${s})`;
  if (mode === "bayangan") {
    // tepi lunak tanpa filter SVG: salinan bergaris tebal tipis di bawah bentuk utama
    return (
      <g transform={tr}>
        <g opacity={0.22} stroke={warna} strokeWidth={11} strokeLinejoin="round">{bentuk(warna, false)}</g>
        <g opacity={0.3} stroke={warna} strokeWidth={5} strokeLinejoin="round">{bentuk(warna, false)}</g>
        <g opacity={0.72}>{bentuk(warna, false)}</g>
      </g>
    );
  }
  // darah menetes dari ujung jarik dan menggenang di kaki
  const tetes = [-14, -4, 12].map((dx, i) => {
    const f = (t * 0.7 + i * 0.37) % 1;
    return <ellipse key={i} cx={dx} cy={-18 + f * f * 26} rx={1.9} ry={3.6} fill={C.darahSegar} opacity={1 - f * 0.3} />;
  });
  return (
    <g transform={tr}>
      {rim ? <g opacity={0.6} transform="translate(-3.4 -1.6)">{bentuk(rim, false)}</g> : null}
      <ellipse cx={-2} cy={9} rx={34} ry={4.5} fill={C.darah} />
      <ellipse cx={-42} cy={10} rx={9} ry={2.2} fill={C.darah} />
      {bentuk(warna, true)}
      {tetes}
    </g>
  );
};
