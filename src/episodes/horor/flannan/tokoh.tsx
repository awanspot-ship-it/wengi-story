import React from "react";

// Rig siluet profil "Flannan" (mode hibrida, tanpa mulut bergerak). Penanda pembicara = gestur.
// Titik asal = di antara kaki, menghadap +x (arah 1). Tinggi berdiri ±330 pada s = 1.
// Lengan dan kaki memakai IK dua ruas: pose cukup menentukan letak tangan, jadi gestur presisi (topi, pipa, kaca)
// dan perpindahan antar pose (termasuk bangkit dari duduk) mulus.

export type Titik = [number, number];

export type Spek = {
  nama: "moore" | "lamont" | "harvie" | "macdonald" | "campbell" | "muirhead" | "tua";
  mantel?: number; // panjang ujung mantel di bawah pinggul
  tinggi: number;
  badan: number;
  bungkuk: number;
};
export const MOORE: Spek = { nama: "moore", tinggi: 1, badan: 0.94, bungkuk: 4 };
export const LAMONT: Spek = { nama: "lamont", tinggi: 0.9, badan: 1.34, bungkuk: 3 };
export const HARVIE: Spek = { nama: "harvie", tinggi: 1.07, badan: 1.42, bungkuk: 1, mantel: 44 };
export const MACDONALD: Spek = { nama: "macdonald", tinggi: 0.99, badan: 1.12, bungkuk: 2 };
export const CAMPBELL: Spek = { nama: "campbell", tinggi: 0.95, badan: 1.04, bungkuk: 6 };
export const MUIRHEAD: Spek = { nama: "muirhead", tinggi: 1.04, badan: 1.02, bungkuk: 1, mantel: 76 };

export type Pose = {
  // letak tangan relatif ke PINGGUL, di bingkai badan (ikut condong). Kepala di sekitar (8,-142), mulut (32,-128).
  tangan?: Titik; // lengan dekat
  tangan2?: Titik; // lengan jauh
  kepala?: number; // derajat, + menunduk
  balik?: number; // 0..1 kepala menoleh ke belakang
  condong?: number; // derajat, + ke depan
  bahu?: number; // 0..1 bahu turun (lega/lesu)
  duduk?: number; // 0..1
  langkah?: number; // fase jalan (radian); undefined = diam
  topi?: "kepala" | "tangan" | "tanpa";
  pipa?: number; // sudut pipa (0 = di mulut, 180 = batang ke depan untuk menunjuk); Lamont saja
  pegang?: "cangkir" | "papan" | "buku" | "pensil" | "bukuPensil"; // benda di tangan dekat (bukuPensil: buku di tangan jauh, pensil di tangan dekat)
};

export const ISTIRAHAT: Titik = [6, 22];
export const ISTIRAHAT2: Titik = [-4, 20];

const SYAL = "#a8472f"; // aksen Moore
const BARA = "#ff9a3c"; // aksen Lamont

const rad = (d: number) => (d * Math.PI) / 180;

// IK dua ruas: kembalikan sendi tengah; dari dua solusi dipilih yang skornya terbesar.
const sendi = (a: Titik, b: Titik, l1: number, l2: number, skor: (p: Titik) => number): { s: Titik; ujung: Titik } => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const asli = Math.hypot(dx, dy) || 1;
  const d = Math.max(Math.abs(l1 - l2) + 1, Math.min(l1 + l2 - 0.5, asli));
  const dasar = Math.atan2(dy, dx);
  const beda = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const p = [dasar + beda, dasar - beda].map((q): Titik => [a[0] + Math.cos(q) * l1, a[1] + Math.sin(q) * l1]);
  return { s: skor(p[0]) >= skor(p[1]) ? p[0] : p[1], ujung: [a[0] + (dx / asli) * d, a[1] + (dy / asli) * d] };
};

// ruas meruncing antara dua titik
const Ruas: React.FC<{ a: Titik; b: Titik; r1: number; r2: number; isi: string }> = ({ a, b, r1, r2, isi }) => {
  const q = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
  const c = Math.cos(q);
  const s = Math.sin(q);
  return (
    <>
      <path d={`M ${a[0] + c * r1} ${a[1] + s * r1} L ${b[0] + c * r2} ${b[1] + s * r2} L ${b[0] - c * r2} ${b[1] - s * r2} L ${a[0] - c * r1} ${a[1] - s * r1} Z`} fill={isi} />
      <circle cx={a[0]} cy={a[1]} r={r1} fill={isi} />
      <circle cx={b[0]} cy={b[1]} r={r2} fill={isi} />
    </>
  );
};

// topi pet datar Moore, titik asal = pusat kepala
export const TopiPet: React.FC<{ isi: string }> = ({ isi }) => (
  <path d="M -29 -13 C -34 -34 -12 -45 8 -43 C 26 -41 35 -31 37 -22 L 47 -17 C 50 -12 44 -10 37 -12 L 22 -17 C 6 -21 -13 -18 -29 -13 Z" fill={isi} />
);

// pipa: titik asal = genggaman; pada sudut 0 batang mengarah ke belakang (ke mulut)
const Pipa: React.FC<{ isi: string; bara: boolean }> = ({ isi, bara }) => (
  <g>
    <path d="M -26 -6 C -14 -4 -8 3 4 2" stroke={isi} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M 2 -13 L 17 -13 L 15 2 C 13 8 5 8 3 2 Z" fill={isi} />
    {bara ? <ellipse cx={9.5} cy={-13} rx={6} ry={2.6} fill={BARA} /> : null}
  </g>
);

const KEPALA = "M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L 32 2 L 27 5 L 28 10 L 26 13 L 27 17 C 24 26 14 30 6 30 C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z";

// kepala dengan rahang bawah yang berputar di dekat telinga (buka 0..1), gaya wayang
const kepalaBuka = (buka: number) => {
  const q = rad(7.5 * buka);
  const r = (x: number, y: number) => `${(x * Math.cos(q) - (y - 4) * Math.sin(q)).toFixed(1)} ${(4 + x * Math.sin(q) + (y - 4) * Math.cos(q)).toFixed(1)}`;
  const sudut = (26.5 - 6 * Math.min(1, buka * 2)).toFixed(1);
  return `M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L 32 2 L 27 5 L 28 10 L ${sudut} 11.5 L ${r(26, 13)} L ${r(27, 17)} C ${r(24, 26)} ${r(14, 30)} ${r(6, 30)} C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z`;
};

const Kepala: React.FC<{ spek: Spek; isi: string; balik: number; topi: "kepala" | "tangan" | "tanpa"; bayang: boolean; buka: number }> = ({ spek, isi, balik, topi, buka }) => {
  const c = Math.cos(balik * Math.PI);
  const sx = (c >= 0 ? 1 : -1) * Math.max(0.55, Math.abs(c));
  const lm = spek.nama === "lamont";
  return (
    <g transform={`scale(${sx} 1)`}>
      <path d={buka > 0.02 ? kepalaBuka(buka) : KEPALA} fill={isi} />
      {spek.nama === "harvie" ? (
        <>
          {/* janggut lebat + topi nakhoda berlidah */}
          <path d="M 22 4 C 34 4 39 9 36 12 L 24 11 Z" fill={isi} />
          <path d="M 22 11 C 38 15 40 42 24 54 C 8 66 -14 50 -18 18 L 6 16 Z" fill={isi} transform={`rotate(${buka * 8} 0 4)`} />
          <path d="M -27 -16 C -34 -40 -6 -46 12 -44 C 30 -42 36 -34 33 -22 Z" fill={isi} />
          <path d="M -28 -22 L 33 -25 L 34 -14 L -27 -11 Z" fill={isi} />
          <path d="M 28 -16 C 40 -16 50 -12 50 -8 C 40 -9 34 -9 28 -9 Z" fill={isi} />
        </>
      ) : spek.nama === "macdonald" ? (
        <>
          {/* kumis tebal + topi kain bundar bertepi */}
          <path d="M 22 4 C 34 4 40 9 36 13 L 24 11 Z" fill={isi} />
          <path d="M -27 -12 C -30 -42 26 -46 30 -14 Z" fill={isi} />
          <path d="M -38 -12 C -18 -20 22 -20 42 -12 L 40 -7 C 18 -13 -16 -13 -36 -6 Z" fill={isi} />
        </>
      ) : spek.nama === "campbell" ? (
        <>
          {/* baret wol */}
          <path d="M -30 -10 C -46 -34 -14 -48 8 -44 C 30 -42 36 -24 28 -16 C 10 -22 -12 -20 -30 -10 Z" fill={isi} />
          <circle cx={-4} cy={-46} r={6} fill={isi} />
        </>
      ) : spek.nama === "muirhead" ? (
        <>
          {/* bowler + cambang */}
          <path d="M -23 -20 C -26 -54 24 -56 24 -22 Z" fill={isi} />
          <path d="M -34 -24 C -16 -18 18 -18 38 -24 L 36 -16 C 16 -11 -14 -11 -32 -17 Z" fill={isi} />
          <path d="M -10 2 C 0 12 4 22 16 26 L -4 28 Z" fill={isi} />
        </>
      ) : lm ? (
        <>
          {/* hidung bulat, janggut pendek, kupluk rajut */}
          <circle cx={29} cy={1} r={6.5} fill={isi} />
          {/* kumis diam; janggut turun bersama rahang */}
          <path d="M 22 4 C 32 4 37 8 35 11 L 24 10 Z" fill={isi} />
          <path d="M 24 11 C 36 14 36 32 26 40 C 14 48 -4 40 -12 22 L 8 18 Z" fill={isi} transform={`rotate(${buka * 8} 0 4)`} />
          <path d="M -29 -10 C -38 -34 -26 -52 -8 -50 C 14 -54 30 -38 29 -16 Z" fill={isi} />
          <path d="M -30 -14 C -10 -24 12 -24 30 -19 L 30 -9 C 12 -13 -10 -12 -28 -4 Z" fill={isi} />
          <circle cx={-27} cy={-45} r={8} fill={isi} />
        </>
      ) : (
        <>
          <path d="M -26 -2 C -30 -30 0 -36 14 -30 L 12 -20 C -2 -22 -10 -12 -14 10 C -22 10 -26 6 -26 -2 Z" fill={isi} />
          {topi === "kepala" ? <TopiPet isi={isi} /> : null}
        </>
      )}
    </g>
  );
};

export const Orang: React.FC<{
  spek: Spek;
  pose?: Pose;
  x: number;
  y: number;
  s?: number;
  arah?: 1 | -1;
  t: number; // detik, untuk napas
  rim?: string; // cahaya tepi
  rimDari?: 1 | -1; // arah sumber cahaya di ruang layar (-1 = dari kiri)
  asap?: boolean;
  mulut?: number; // 0..1 rahang terbuka
}> = ({ spek, pose = {}, x, y, s = 1, arah = 1, t, rim, rimDari = -1, asap = true, mulut = 0 }) => {
  const lm = spek.nama === "lamont";
  const lb = spek.badan;
  const duduk = pose.duduk ?? 0;
  const jalan = pose.langkah !== undefined;
  const p = pose.langkah ?? 0;
  const bahu = pose.bahu ?? 0;
  const nafas = Math.sin(t * 1.7 + (lm ? 1.3 : 0)) * 1.4;
  const pinggul: Titik = [-10 * duduk, -150 + 68 * duduk + (jalan ? -Math.abs(Math.sin(p)) * 5 : 0)];
  const condong = (pose.condong ?? (jalan ? 4 : 0)) + spek.bungkuk + bahu * 3;
  const topi = pose.topi ?? "kepala";
  const sudutPipa = pose.pipa ?? 0;

  const bahuT: Titik = [-1, -94 + bahu * 8 - nafas * 0.8];
  const kepalaT: Titik = [8 + bahu * 3, -142 + bahu * 11 - nafas];
  const lengan = (target: Titik, pangkalX: number) => {
    const pangkal: Titik = [bahuT[0] + pangkalX, bahuT[1]];
    const j = sendi(pangkal, target, 62, 58, (q) => q[1] - q[0] * 0.35);
    return { pangkal, siku: j.s, ujung: j.ujung };
  };
  const dekat = lengan(pose.tangan ?? ISTIRAHAT, -6);
  const jauh = lengan(pose.tangan2 ?? ISTIRAHAT2, 8);

  const kaki = (fase: number, dx: number) => {
    const berdiri: Titik = [dx * 1.3, -8];
    const dudukT: Titik = [56 + dx, -8];
    const sasaran: Titik = jalan
      ? [Math.sin(p + fase) * 36, -8 - Math.max(0, Math.cos(p + fase)) * 18]
      : [berdiri[0] + (dudukT[0] - berdiri[0]) * duduk, -8];
    const pangkal: Titik = [pinggul[0] + dx * 0.6, pinggul[1]];
    const j = sendi(pangkal, sasaran, 72, 71, (q) => q[0]);
    return { pangkal, lutut: j.s, ujung: j.ujung };
  };
  const kDekat = kaki(0, -6);
  const kJauh = kaki(Math.PI, 7);

  const gambar = (isi: string, bayang: boolean) => {
    const Kaki = (k: ReturnType<typeof kaki>) => (
      <>
        <Ruas a={k.pangkal} b={k.lutut} r1={14 * lb} r2={10 * lb} isi={isi} />
        <Ruas a={k.lutut} b={k.ujung} r1={11 * lb} r2={9 * lb} isi={isi} />
        {/* sepatu bot laut */}
        <path transform={`translate(${k.ujung[0]} ${k.ujung[1]})`} d="M -12 -22 L 9 -22 L 10 -4 C 24 -3 32 0 32 5 L 32 9 L -12 9 Z" fill={isi} />
      </>
    );
    const Lengan = (l: ReturnType<typeof lengan>) => (
      <>
        <Ruas a={l.pangkal} b={l.siku} r1={12 * Math.sqrt(lb)} r2={9 * Math.sqrt(lb)} isi={isi} />
        <Ruas a={l.siku} b={l.ujung} r1={9.5 * Math.sqrt(lb)} r2={7} isi={isi} />
        <circle cx={l.ujung[0]} cy={l.ujung[1]} r={8.5} fill={isi} />
      </>
    );
    const kibar = Math.sin(t * 2.1) * 3;
    return (
      <>
        {Kaki(kJauh)}
        <g transform={`translate(${pinggul[0]} ${pinggul[1]}) rotate(${condong})`}>
          {Lengan(jauh)}
          {/* badan + ujung jaket wol */}
          <g transform={`translate(0 ${bahu * 4})`}>
            <path d={`M ${-22 * lb} ${-106 - nafas} C ${-33 * lb} -76 ${-29 * lb} -34 ${-25 * lb} 4 L ${23 * lb} 4 C ${(lm ? 40 : 28) * lb} -36 ${33 * lb} ${-80 - nafas} ${21 * lb} ${-105 - nafas} C ${8 * lb} -117 ${-9 * lb} -117 ${-22 * lb} ${-106 - nafas} Z`} fill={isi} />
          </g>
          <path d={`M ${-26 * lb} -12 L ${24 * lb} -12 L ${(lm ? 28 : 31) * lb} ${22 - 14 * duduk} C 0 ${30 - 16 * duduk} ${-16 * lb} ${28 - 14 * duduk} ${-33 * lb} ${24 - 14 * duduk} Z`} fill={isi} />
          {spek.mantel ? <path d={`M ${-25 * lb} -6 L ${23 * lb} -6 L ${30 * lb} ${spek.mantel} L ${-33 * lb} ${spek.mantel + 4} Z`} fill={isi} /> : null}
          {/* leher */}
          <Ruas a={[0, -104]} b={[kepalaT[0] - 2, kepalaT[1] + 16]} r1={11 * lb} r2={10 * lb} isi={isi} />
          <g transform={`translate(${kepalaT[0]} ${kepalaT[1]}) rotate(${(pose.kepala ?? 0) + bahu * 5} -4 24)`}>
            <Kepala spek={spek} isi={isi} balik={pose.balik ?? 0} topi={topi} bayang={bayang} buka={mulut} />
          </g>
          {spek.nama === "moore" ? (
            // syal: satu-satunya warna Moore
            <g transform={`translate(0 ${bahu * 6 - nafas * 0.6})`}>
              <path d="M -16 -122 C -2 -114 14 -114 22 -121 L 24 -107 C 10 -99 -6 -100 -18 -108 Z" fill={bayang ? isi : SYAL} />
              <path d={`M -14 -116 C -28 -104 ${-32 + kibar} -82 ${-37 + kibar} -62 L ${-24 + kibar} -59 C -20 -80 -12 -98 -4 -108 Z`} fill={bayang ? isi : SYAL} />
            </g>
          ) : null}
          {pose.pegang === "bukuPensil" || pose.pegang === "buku" ? (
            <g transform={`translate(${(pose.pegang === "buku" ? dekat : jauh).ujung[0] + 6} ${(pose.pegang === "buku" ? dekat : jauh).ujung[1] - 4}) rotate(-24)`}>
              <rect x={-4} y={-30} width={30} height={38} rx={2} fill={isi} />
              <rect x={-1} y={-28} width={25} height={33} fill={bayang ? isi : "#8f96a8"} />
            </g>
          ) : null}
          {Lengan(dekat)}
          {pose.pegang === "pensil" || pose.pegang === "bukuPensil" ? <line x1={dekat.ujung[0] - 10} y1={dekat.ujung[1] - 14} x2={dekat.ujung[0] + 14} y2={dekat.ujung[1] + 12} stroke={isi} strokeWidth={4.5} strokeLinecap="round" /> : null}
          {pose.pegang === "papan" ? (
            <g transform={`translate(${dekat.ujung[0] + 8} ${dekat.ujung[1] - 6}) rotate(-12)`}>
              <rect x={-18} y={-34} width={52} height={64} rx={3} fill={isi} />
              <rect x={-13} y={-29} width={42} height={54} fill={bayang ? isi : "#3a4157"} />
              {bayang ? null : <path d="M -8 -20 q 4 -3 8 0 t 8 0 t 8 0 M -8 -11 q 4 -3 8 0 t 8 0 M -8 -2 q 4 -3 8 0 t 8 0 t 8 0 M -8 7 q 4 -3 8 0" stroke="#c9d0e0" strokeWidth={1.6} fill="none" />}
            </g>
          ) : null}
          {pose.pegang === "cangkir" ? (
            <g transform={`translate(${dekat.ujung[0] + 10} ${dekat.ujung[1] - 4})`}>
              <path d="M -9 -12 L 13 -12 L 10 9 L -6 9 Z" fill={isi} />
              <path d="M 12 -8 C 22 -8 22 4 11 4" stroke={isi} strokeWidth={4} fill="none" />
              {bayang ? null : <rect x={-9} y={-13} width={22} height={2.5} fill="#c9d2e6" />}
            </g>
          ) : null}
          {lm ? (
            <g transform={`translate(${dekat.ujung[0]} ${dekat.ujung[1]}) rotate(${sudutPipa})`}>
              <Pipa isi={isi} bara={!bayang} />
            </g>
          ) : null}
          {spek.nama === "moore" && topi === "tangan" ? (
            <g transform={`translate(${dekat.ujung[0] + 4} ${dekat.ujung[1] + 10}) rotate(8)`}>
              <path d="M -27 -4 C -28 18 -12 28 4 27 C 22 26 31 14 29 -3 Z" fill={isi} />
              <path d="M 22 -7 C 36 -9 47 -4 47 2 C 38 1 30 3 25 6 Z" fill={isi} />
              <ellipse cx={1} cy={-4} rx={28} ry={7} fill={isi} />
              {bayang ? null : <ellipse cx={1} cy={-4} rx={21} ry={4} fill="#2a3048" />}
            </g>
          ) : null}
        </g>
        {Kaki(kDekat)}
      </>
    );
  };

  // letak mangkuk pipa (untuk asap yang selalu naik tegak, tidak ikut condong)
  const mulutPipa = (): Titik => {
    const q = rad(sudutPipa);
    const bx = dekat.ujung[0] + Math.cos(q) * 9.5 - Math.sin(q) * -14;
    const by = dekat.ujung[1] + Math.sin(q) * 9.5 + Math.cos(q) * -14;
    const c = rad(condong);
    return [pinggul[0] + Math.cos(c) * bx - Math.sin(c) * by, pinggul[1] + Math.sin(c) * bx + Math.cos(c) * by];
  };

  const sk = s * spek.tinggi;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`scale(${arah * sk} ${sk})`}>
        {rim ? (
          <g transform={`translate(${(rimDari * arah * 3.4) / s} ${-2 / s})`} opacity={0.6}>
            {gambar(rim, true)}
          </g>
        ) : null}
        {gambar("#090a18", false)}
        {lm && asap ? <Asap di={mulutPipa()} t={t} /> : null}
      </g>
    </g>
  );
};

export const Asap: React.FC<{ di: Titik; t: number }> = ({ di, t }) => (
  <g>
    <defs>
      <radialGradient id="fAsap" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#d6dde8" stopOpacity={0.9} />
        <stop offset="1" stopColor="#d6dde8" stopOpacity={0} />
      </radialGradient>
    </defs>
    {Array.from({ length: 34 }, (_, i) => {
      const u = (t * 0.2 + i / 34) % 1;
      const liuk = Math.sin(u * 9 - t * 1.4) * 20 * u + Math.sin(u * 4 + t * 0.6) * 10 * u;
      const r = 5 + u * 22;
      return <ellipse key={i} cx={di[0] + liuk + u * 12} cy={di[1] - 6 - u * 165} rx={r} ry={r * 1.25} fill="url(#fAsap)" opacity={Math.min(1, u * 6) * (1 - u) * 0.34} />;
    })}
  </g>
);
