import React from "react";

// Rig siluet profil "Hitungan Kelima". Mekanik sama dengan rig Flannan (IK dua ruas), bentuk tokoh baru.
// Titik asal = di antara kaki, menghadap +x (arah 1). Tinggi berdiri ±330 pada s = 1.

export type Titik = [number, number];
export type Nama = "tarno" | "raka" | "nadia" | "sari" | "dimas" | "bimo";
export type Spek = { nama: Nama; tinggi: number; badan: number; bungkuk: number };

export const TOKOH: Record<Nama, Spek> = {
  tarno: { nama: "tarno", tinggi: 0.93, badan: 1.08, bungkuk: 6 },
  raka: { nama: "raka", tinggi: 1.1, badan: 1.08, bungkuk: 0 },
  nadia: { nama: "nadia", tinggi: 0.97, badan: 0.9, bungkuk: 1 },
  sari: { nama: "sari", tinggi: 0.86, badan: 1.02, bungkuk: 3 },
  dimas: { nama: "dimas", tinggi: 1.0, badan: 0.82, bungkuk: 9 },
  bimo: { nama: "bimo", tinggi: 1.04, badan: 1.42, bungkuk: 2 },
};

export const INDIGO = "#27327a"; // aksen ikat kepala Tarno
export const MERAH = "#c4261d"; // kupluk Bimo: satu-satunya warna menyala

// Warna asli tiap bagian (dicampur ke warna adegan sesuai `warna` 0..1 supaya redup di malam hari).
// Sengaja tanpa merah: merah hanya milik Bimo.
export const PALET: Record<Nama, Record<string, string>> = {
  tarno: { atasan: "#9a7448", celana: "#3a3d4e", sarung: "#3f58a8", topi: "#e6dcc0", tali: "#cdbb8a", kulit: "#9b6a4e" },
  raka: { atasan: "#2fa296", celana: "#6a5e3c", tas: "#6f8a3c", matras: "#d8c283", topi: "#2a2d36", kulit: "#a06f55" },
  nadia: { atasan: "#d8d0bb", celana: "#2c2f3c", syal: "#f0b82e", kulit: "#b27c60" },
  sari: { atasan: "#9a70c4", celana: "#575c72", tali: "#3f9a86", tas2: "#3f9a86", kulit: "#b27c60" },
  dimas: { atasan: "#8a9a34", celana: "#4b5a78", tas: "#5f7aa8", topi: "#cdb878", pita: "#7a4f2c", botol: "#4aa6c4", kulit: "#9b6a4e" },
  bimo: { atasan: "#757a88", celana: "#3b3e4a", tas: "#555967", kulit: "#a06f55" },
};
const heks = (h: string): [number, number, number] => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
// Gaya warna: aksen = hanya bagian tertentu yang berwarna, sisanya siluet; redam = seberapa pudar warnanya (0 asli .. 1 abu)
export const GAYA = { aksen: true, redam: 0.4 };
export const AKSEN: Record<Nama, string[]> = { tarno: ["sarung", "topi"], raka: ["atasan"], nadia: ["syal"], sari: ["atasan"], dimas: ["celana", "pita"], bimo: [] };
const redamkan = (h: string, k: number) => {
  const [r, g, b] = heks(h);
  const y = 0.3 * r + 0.59 * g + 0.11 * b;
  return "#" + [r, g, b].map((v) => Math.round(v + (y - v) * k).toString(16).padStart(2, "0")).join("");
};
export const campur = (dasar: string, warna: string, k: number): string => {
  if (!/^#[0-9a-f]{6}$/i.test(dasar)) return dasar;
  const a = heks(dasar);
  const b = heks(warna);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join("");
};

export type Pose = {
  // tangan relatif ke PINGGUL, bingkai badan. Kepala di sekitar (8,-142).
  tangan?: Titik;
  tangan2?: Titik;
  kepala?: number; // derajat, + menunduk
  balik?: number; // 0..1 menoleh ke belakang
  condong?: number;
  jongkok?: number; // 0..1
  duduk?: number; // 0..1
  langkah?: number; // fase jalan (radian)
  telapak?: number; // 0..1: ujung lengan dekat jadi telapak bulat (bagian siluet badan yang sama)
};

export const ISTIRAHAT: Titik = [6, 22];
export const ISTIRAHAT2: Titik = [-4, 20];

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

export const Ruas: React.FC<{ a: Titik; b: Titik; r1: number; r2: number; isi: string }> = ({ a, b, r1, r2, isi }) => {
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

const KEPALA = "M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L 32 2 L 27 5 L 28 10 L 26 13 L 27 17 C 24 26 14 30 6 30 C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z";
// rahang kecil berputar di dekat telinga (buka 0..1)
const kepalaBuka = (buka: number) => {
  const q = (7.5 * buka * Math.PI) / 180;
  const r = (x: number, y: number) => `${(x * Math.cos(q) - (y - 4) * Math.sin(q)).toFixed(1)} ${(4 + x * Math.sin(q) + (y - 4) * Math.cos(q)).toFixed(1)}`;
  const sudut = (26.5 - 6 * Math.min(1, buka * 2)).toFixed(1);
  return `M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L 32 2 L 27 5 L 28 10 L ${sudut} 11.5 L ${r(26, 13)} L ${r(27, 17)} C ${r(24, 26)} ${r(14, 30)} ${r(6, 30)} C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z`;
};

// rambut dan penutup kepala tiap tokoh
const Mahkota: React.FC<{ nama: Nama; isi: string; bayang: boolean; t: number; P: (b: string) => string; merah?: number }> = ({ nama, isi, bayang, t, P, merah = 1 }) => {
  if (nama === "tarno")
    return (
      <>
        {/* ikat kepala kain: lilitan + simpul dan ekor di belakang */}
        <path d="M -27 -14 C -22 -42 24 -42 28 -17 L 27 -9 C 8 -17 -10 -16 -26 -6 Z" fill={bayang ? P("topi") : INDIGO} />
        <path d="M -24 -14 L -44 -24 L -36 -10 L -46 -2 L -24 -4 Z" fill={bayang ? P("topi") : INDIGO} />
        <circle cx={-25} cy={-10} r={7} fill={bayang ? P("topi") : INDIGO} />
      </>
    );
  if (nama === "raka")
    return (
      <>
        <path d="M -26 -4 C -32 -38 14 -42 28 -22 L 20 -22 C 4 -28 -14 -18 -16 8 Z" fill={isi} />
        {/* senter kepala */}
        <path d="M -27 -17 C -6 -24 12 -23 28 -19 L 28 -13 C 10 -17 -8 -17 -26 -10 Z" fill={P("topi")} />
        <rect x={25} y={-24} width={11} height={13} rx={3} fill={P("topi")} />
        {bayang ? null : <circle cx={34} cy={-17.5} r={3} fill="#dfe6f2" />}
      </>
    );
  if (nama === "nadia")
    return (
      <>
        <path d="M -26 0 C -32 -36 14 -42 28 -18 C 14 -22 6 -18 2 -8 C -8 -8 -14 4 -16 18 C -22 16 -26 10 -26 0 Z" fill={isi} />
        {/* kuncir tinggi */}
        <path d={`M -14 -30 C -30 -52 -56 -40 ${-54 + Math.sin(t * 2) * 3} -8 C ${-58 + Math.sin(t * 2) * 4} 14 -50 26 ${-46 + Math.sin(t * 2) * 5} 34 C -40 14 -40 -2 -34 -16 C -30 -24 -22 -20 -14 -22 Z`} fill={isi} />
        <circle cx={-22} cy={-30} r={8} fill={P("syal")} />
      </>
    );
  if (nama === "sari")
    return (
      <>
        {/* rambut sebahu + kacamata bulat */}
        <path d="M -30 2 C -36 -40 18 -44 30 -16 C 18 -18 10 -16 6 -8 C 2 12 -2 28 6 38 C -14 44 -34 30 -30 2 Z" fill={isi} />
        <circle cx={25} cy={-5} r={9.5} fill="none" stroke={isi} strokeWidth={4} />
        <path d="M 16 -6 L -4 -9" stroke={isi} strokeWidth={3} />
        {bayang ? null : <path d="M 21 -9 Q 25 -12 29 -9" stroke="#e8eefa" strokeWidth={2} fill="none" />}
      </>
    );
  if (nama === "dimas")
    return (
      <>
        {/* topi rimba lebar */}
        <path d="M -24 -18 C -22 -48 20 -50 24 -22 Z" fill={P("topi")} />
        <path d="M -24 -23 C -10 -28 12 -28 24 -26 L 24 -21 C 10 -23 -10 -23 -24 -18 Z" fill={P("pita")} />
        <path d="M -48 -12 C -30 -24 28 -28 50 -18 C 46 -10 30 -17 4 -17 C -18 -17 -34 -6 -48 -12 Z" fill={P("topi")} />
        <path d="M -26 -6 C -28 8 -22 18 -14 22 L -12 -6 Z" fill={P("topi")} />
      </>
    );
  // bimo: kupluk berpompom (merah, tajam bahkan di bayang-bayang ingatan)
  if (merah <= 0) return <path d="M -28 -12 C -32 -40 20 -44 30 -19 C 12 -23 -12 -22 -28 -12 Z" fill={isi} />;
  const w = bayang ? isi : MERAH;
  return (
    <>
      <path d="M -29 -12 C -34 -46 24 -52 31 -19 C 12 -23 -12 -20 -29 -12 Z" fill={w} />
      <path d="M -30 -13 C -10 -24 14 -24 32 -20 L 32 -10 C 12 -14 -10 -13 -28 -3 Z" fill={w} />
      <circle cx={-6} cy={-50} r={11} fill={w} />
    </>
  );
};

export const Orang: React.FC<{
  nama: Nama;
  pose?: Pose;
  x: number;
  y: number;
  s?: number;
  arah?: 1 | -1;
  t: number;
  mulut?: number;
  isi?: string;
  rim?: string;
  rimDari?: 1 | -1;
  tua?: boolean;
  warna?: number; // 0 = siluet polos, 1 = warna asli
  merah?: number; // kadar merah kupluk Bimo: 0 = hitam, 1 = merah
}> = ({ merah, nama, pose = {}, x, y, s = 1, arah = 1, t, mulut = 0, isi: gelap = "#0b0d17", rim, rimDari = -1, tua, warna = 0 }) => {
  const spek = TOKOH[nama];
  const lb = spek.badan;
  const duduk = pose.duduk ?? 0;
  const jongkok = pose.jongkok ?? 0;
  const jalan = pose.langkah !== undefined;
  const p = pose.langkah ?? 0;
  const nafas = Math.sin(t * 1.7 + nama.length) * 1.4;
  const pinggul: Titik = [-10 * duduk - 30 * jongkok, -150 + 68 * duduk + 86 * jongkok + (jalan ? -Math.abs(Math.sin(p)) * 5 : 0)];
  const condong = (pose.condong ?? (jalan ? 4 : 0)) + spek.bungkuk + (tua ? 15 : 0);
  const bahuT: Titik = [-1, -94 - nafas * 0.8];
  const kepalaT: Titik = [8, -142 - nafas];

  const lengan = (target: Titik, pangkalX: number) => {
    const pangkal: Titik = [bahuT[0] + pangkalX, bahuT[1]];
    const j = sendi(pangkal, target, 62, 58, (q) => q[1] - q[0] * 0.35);
    return { pangkal, siku: j.s, ujung: j.ujung };
  };
  const dekat = lengan(pose.tangan ?? ISTIRAHAT, -6);
  const jauh = lengan(pose.tangan2 ?? ISTIRAHAT2, 8);

  const kaki = (fase: number, dx: number) => {
    const sasaran: Titik = jalan
      ? [Math.sin(p + fase) * 36, -8 - Math.max(0, Math.cos(p + fase)) * 18]
      : [dx * 1.3 + (56 + dx - dx * 1.3) * duduk, -8];
    const pangkal: Titik = [pinggul[0] + dx * 0.6, pinggul[1]];
    const j = sendi(pangkal, sasaran, 72, 71, (q) => q[0]);
    return { pangkal, lutut: j.s, ujung: j.ujung };
  };
  const kDekat = kaki(0, -6);
  const kJauh = kaki(Math.PI, 7);

  const gambar = (c: string, bayang: boolean) => {
    const P = (b: string) => {
      if (bayang || !warna || !PALET[nama][b]) return c;
      if (b === "kulit") return GAYA.aksen ? c : campur(c, PALET[nama][b], warna * 0.4);
      if (GAYA.aksen && !AKSEN[nama].includes(b)) return c;
      return campur(c, redamkan(PALET[nama][b], GAYA.redam), warna);
    };
    const Kaki = (k: ReturnType<typeof kaki>) => (
      <>
        <Ruas a={k.pangkal} b={k.lutut} r1={14 * lb} r2={10 * lb} isi={P("celana")} />
        <Ruas a={k.lutut} b={k.ujung} r1={11 * lb} r2={9 * lb} isi={P("celana")} />
        <path transform={`translate(${k.ujung[0]} ${k.ujung[1]})`} d="M -12 -16 L 9 -16 L 10 -4 C 24 -3 30 0 30 5 L 30 9 L -12 9 Z" fill={c} />
      </>
    );
    const Lengan = (l: ReturnType<typeof lengan>, tel = 0) => (
      <>
        <Ruas a={l.pangkal} b={l.siku} r1={12 * Math.sqrt(lb)} r2={9 * Math.sqrt(lb)} isi={P("atasan")} />
        <Ruas a={l.siku} b={l.ujung} r1={9.5 * Math.sqrt(lb)} r2={7} isi={P("atasan")} />
        <circle cx={l.ujung[0]} cy={l.ujung[1]} r={8.5 + 0.8 * tel} fill={P("kulit")} />
      </>
    );
    const carrier = nama === "dimas" || nama === "bimo" || nama === "raka";
    const perut = nama === "bimo" ? 46 : 30;
    const kibar = Math.sin(t * 1.6) * 3;
    return (
      <>
        {Kaki(kJauh)}
        <g transform={`translate(${pinggul[0]} ${pinggul[1]}) rotate(${condong})`}>
          {Lengan(jauh)}
          {/* carrier di punggung */}
          {carrier ? (
            <path
              d={nama === "raka" ? `M ${-24 * lb} -100 C -56 -100 -58 -46 -52 -20 L ${-22 * lb} -16 Z` : `M ${-20 * lb} -116 C ${-74 * lb} -132 ${-78 * lb} -40 ${-62 * lb} -8 L ${-20 * lb} -8 Z`}
              fill={P("tas")}
            />
          ) : null}
          {nama === "dimas" || nama === "bimo" ? <ellipse cx={-34 * lb} cy={-124} rx={24 * lb} ry={11} fill={P("tas")} /> : null}
          {nama === "raka" ? <rect x={-64} y={-114} width={44} height={16} rx={8} transform="rotate(-8 -42 -106)" fill={P("matras")} /> : null}
          {nama === "dimas" ? <rect x={-84 * lb} y={-74} width={15} height={42} rx={6} fill={P("botol")} /> : null}
          {/* badan */}
          <path
            d={`M ${-22 * lb} ${-106 - nafas} C ${-33 * lb} -76 ${-29 * lb} -34 ${-25 * lb} 4 L ${23 * lb} 4 C ${perut * lb} -34 ${33 * lb} ${-80 - nafas} ${21 * lb} ${-105 - nafas} C ${8 * lb} -117 ${-9 * lb} -117 ${-22 * lb} ${-106 - nafas} Z`}
            fill={P("atasan")}
          />
          <path d={`M ${-26 * lb} -12 L ${24 * lb} -12 L ${27 * lb} 20 C 0 28 ${-16 * lb} 26 ${-31 * lb} 22 Z`} fill={P("celana")} />
          {nama === "sari" ? <path d={`M ${-27 * lb} -40 L ${26 * lb} -40 L ${38 * lb} 44 L ${-42 * lb} 48 Z`} fill={P("atasan")} /> : null}
          {nama === "sari" ? (
            <>
              <path d={`M ${-20 * lb} -104 L ${30 * lb} 8`} stroke={P("tali")} strokeWidth={5} fill="none" />
              <rect x={14 * lb} y={-4} width={32} height={26} rx={6} fill={P("tas2")} />
            </>
          ) : null}
          {nama === "tarno" ? <ellipse cx={-30} cy={-98} rx={17} ry={12} fill="none" stroke={P("tali")} strokeWidth={6} /> : null}
          {nama === "tarno" ? (
            <>
              {/* sarung diselempang dari bahu ke pinggang, ujungnya menggantung */}
              <path d={`M -30 -108 C -8 -112 4 -104 8 -92 L 34 -20 L 38 12 L 16 14 C 10 -22 -14 -70 -34 -90 Z`} fill={P("sarung")} />
              <path d={`M 14 -8 L 40 -8 L ${46 + kibar} 52 L ${22 + kibar} 56 Z`} fill={P("sarung")} />
              {bayang ? null : <path d="M -26 -100 C -6 -86 14 -48 28 -8 M 24 6 L 30 46" stroke="#5a627c" strokeWidth={3} fill="none" opacity={0.8} />}
            </>
          ) : null}
          {/* leher */}
          <Ruas a={[0, -104]} b={[kepalaT[0] - 2, kepalaT[1] + 16]} r1={11 * lb} r2={10 * lb} isi={P("kulit")} />
          {nama === "raka" ? <path d="M -22 -108 L -18 -134 L -4 -114 L 18 -116 L 28 -136 L 28 -102 Z" fill={P("atasan")} /> : null}
          <g transform={`translate(${kepalaT[0]} ${kepalaT[1]}) rotate(${pose.kepala ?? 0} -4 24)`}>
            <g transform={`scale(${(pose.balik ?? 0) > 0.5 ? -1 : 1} 1)`}>
              <path d={mulut > 0.02 ? kepalaBuka(mulut) : KEPALA} fill={P("kulit")} />
              {nama === "bimo" ? <path d="M -20 2 C -26 22 -8 38 10 33 L 22 24 L 8 6 Z" fill={P("kulit")} /> : null}
              <Mahkota nama={nama} isi={c} bayang={bayang} t={t} P={P} merah={merah} />
              {tua && !bayang ? <path d="M -22 2 C -22 14 -16 20 -10 22 M -24 -4 C -26 8 -22 14 -18 18 M 16 24 C 18 34 12 38 6 36" stroke="#c8ccd8" strokeWidth={3} fill="none" strokeLinecap="round" /> : null}
            </g>
          </g>
          {nama === "nadia" ? (
            <>
              {/* syal panjang + kamera instan di dada */}
              <path d="M -16 -122 C -2 -112 14 -112 22 -121 L 24 -106 C 10 -98 -6 -99 -18 -108 Z" fill={P("syal")} />
              <path d={`M -14 -114 C -30 -100 ${-34 + kibar} -66 ${-48 + kibar * 2} -30 L ${-34 + kibar * 2} -26 C -24 -62 -14 -92 -2 -106 Z`} fill={P("syal")} />
              <rect x={16} y={-78} width={30} height={24} rx={4} fill={c} />
              {bayang ? null : <circle cx={38} cy={-66} r={6.5} fill="none" stroke="#c9d2e6" strokeWidth={2.4} />}
            </>
          ) : null}
          {Lengan(dekat, pose.telapak ?? 0)}
        </g>
        {Kaki(kDekat)}
      </>
    );
  };

  const sk = s * spek.tinggi;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`scale(${arah * sk} ${sk})`}>
        {rim ? (
          <g transform={`translate(${(rimDari * arah * 3.2) / s} ${-2 / s})`} opacity={0.65}>
            {gambar(rim, true)}
          </g>
        ) : null}
        {gambar(gelap, false)}
      </g>
    </g>
  );
};

// titik tangan dekat di koordinat dunia (untuk menempelkan benda pada genggaman)
export const tanganDi = (nama: Nama, pose: Pose, x: number, y: number, s: number, arah: 1 | -1): Titik => {
  const spek = TOKOH[nama];
  const jongkok = pose.jongkok ?? 0;
  const duduk = pose.duduk ?? 0;
  const pinggul: Titik = [-10 * duduk - 30 * jongkok, -150 + 68 * duduk + 86 * jongkok];
  const c = (((pose.condong ?? 0) + spek.bungkuk) * Math.PI) / 180;
  const [hx, hy] = pose.tangan ?? ISTIRAHAT;
  const pangkal: Titik = [-7, -94];
  const j = sendi(pangkal, [hx, hy], 62, 58, (q) => q[1] - q[0] * 0.35);
  const lx = pinggul[0] + Math.cos(c) * j.ujung[0] - Math.sin(c) * j.ujung[1];
  const ly = pinggul[1] + Math.sin(c) * j.ujung[0] + Math.cos(c) * j.ujung[1];
  const sk = s * spek.tinggi;
  return [x + arah * sk * lx, y + sk * ly];
};

// Nadia dari belakang, mengangkat kamera (membelakangi penonton, shot 1.4)
export const NadiaBelakang: React.FC<{ x: number; y: number; s: number; t: number; angkat: number; isi?: string; rim?: string }> = ({ x, y, s, t, angkat, isi = "#0b0d17", rim }) => {
  const sk = s * TOKOH.nadia.tinggi;
  const nafas = Math.sin(t * 1.7) * 1.4;
  const sikuY = -208 - 26 * angkat;
  const tanganY = -196 - 96 * angkat;
  const gambar = (c: string) => (
    <>
      <Ruas a={[-16, -150]} b={[-20, -4]} r1={14} r2={9} isi={c} />
      <Ruas a={[16, -150]} b={[20, -4]} r1={14} r2={9} isi={c} />
      <path d="M -32 0 L -8 0 L -8 -10 L -30 -10 Z M 32 0 L 8 0 L 8 -10 L 30 -10 Z" fill={c} />
      <path d={`M -34 ${-250 - nafas} C -42 -210 -30 -176 -30 -142 L 30 -142 C 30 -176 42 -210 34 ${-250 - nafas} C 18 -264 -18 -264 -34 ${-250 - nafas} Z`} fill={c} />
      {[-1, 1].map((a) => (
        <g key={a}>
          <Ruas a={[a * 30, -244]} b={[a * 82, sikuY]} r1={12} r2={10} isi={c} />
          <Ruas a={[a * 82, sikuY]} b={[a * 46, tanganY]} r1={10} r2={8} isi={c} />
        </g>
      ))}
      <rect x={-52} y={tanganY - 26} width={104} height={44 * angkat + 4} rx={7} fill={c} />
      <Ruas a={[0, -256]} b={[0, -274]} r1={11} r2={11} isi={c} />
      <circle cx={0} cy={-292 - nafas} r={29} fill={c} />
      <path d={`M -6 -314 C 8 -352 58 -340 ${54 + Math.sin(t * 2) * 3} -296 C ${58 + Math.sin(t * 2) * 4} -272 42 -258 ${46 + Math.sin(t * 2) * 5} -240 C 26 -262 40 -296 22 -310 C 14 -316 4 -306 -6 -300 Z`} fill={c} />
      <circle cx={8} cy={-318} r={11} fill={c} />
      <path d="M -28 -264 C -10 -252 10 -252 28 -264 L 30 -248 C 10 -236 -10 -236 -30 -248 Z" fill={c} />
      <path d="M -22 -246 L -36 -168 L -18 -164 L -8 -240 Z" fill={c} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${sk})`}>
      {rim ? (
        <g transform="translate(-3 -2)" opacity={0.65}>
          {gambar(rim)}
        </g>
      ) : null}
      {gambar(isi)}
    </g>
  );
};

// letak mulut di dunia (untuk uap napas)
export const mulutDi = (nama: Nama, pose: Pose, x: number, y: number, s: number, arah: 1 | -1): Titik => {
  const spek = TOKOH[nama];
  const duduk = pose.duduk ?? 0;
  const jongkok = pose.jongkok ?? 0;
  const hy = -150 + 68 * duduk + 86 * jongkok;
  const c = (((pose.condong ?? 0) + spek.bungkuk) * Math.PI) / 180;
  const lx = -10 * duduk - 30 * jongkok + Math.cos(c) * 36 - Math.sin(c) * -128;
  const ly = hy + Math.sin(c) * 36 + Math.cos(c) * -128;
  const sk = s * spek.tinggi;
  return [x + arah * sk * lx, y + sk * ly];
};
