import React, { useId } from "react";
import { bentukKepala, CiriWajah, Mimik, Wajah } from "./wajah";

// Rig profil berwarna, salinan rig Penglaris untuk film Arisan Malam Jumat (rambut/kepala tokoh baru).
// Titik asal = di antara kaki, menghadap +x (arah 1). Tinggi berdiri ±330 pada s = 1 (dikali `tinggi`).
// Si Kecil (siluet) ada di SiKecil.tsx. Hijau kelereng hanya untuk kelereng.

export type Titik = [number, number];
// sudut tunduk kepala Wulan (pose.kepala); rambutnya dihitung jatuh lurus ke bawah dari sudut ini
export const WULAN_TUNDUK = 28;
export type Nama = "karti" | "rani" | "suryo" | "haji" | "dirman" | "yem" | "hartono" | "joyo" | "warga1" | "warga2"
  | "sekar" | "bagas" | "ratmi" | "darsih" | "endang" | "yati" | "wulan" | "ibu";
type Bawahan = "jarik" | "rok" | "celana" | "pendek" | "sarung";
export type Spek = {
  nama: Nama; tinggi: number; badan: number; bungkuk: number; kepala: number; perut?: number;
  kulit: string; rambut: string; atasan: string; bawahan: string; motif?: string;
  bawah: Bawahan; lengan: "panjang" | "pendek" | "tanpa"; perempuan?: boolean; wajah: CiriWajah;
};

export const KARTI: Spek = { nama: "karti", tinggi: 0.97, badan: 0.84, bungkuk: 5, kepala: 1.14, perempuan: true, kulit: "#a96f4c", rambut: "#1d1210", atasan: "#8d6a6e", bawahan: "#6d4a34", motif: "#c3a06a", bawah: "jarik", lengan: "panjang", wajah: { cekung: true, lentik: true, tebalAlis: 2 } };
export const RANI: Spek = { nama: "rani", tinggi: 0.67, badan: 0.86, bungkuk: 0, kepala: 1.36, perempuan: true, kulit: "#bd815a", rambut: "#1d1210", atasan: "#eeeae0", bawahan: "#b93a32", bawah: "rok", lengan: "pendek", wajah: { lentik: true, tebalAlis: 1.9, bibir: "#a04a42" } };
export const SURYO: Spek = { nama: "suryo", tinggi: 1.04, badan: 1.08, bungkuk: 0, kepala: 1.1, kulit: "#9c6444", rambut: "#171010", atasan: "#bfa878", bawahan: "#453b30", bawah: "celana", lengan: "pendek", wajah: { tebalAlis: 3 } };
export const HAJI: Spek = { nama: "haji", tinggi: 1, badan: 1.34, bungkuk: 0, kepala: 1.14, perut: 1, kulit: "#b57a55", rambut: "#1b1311", atasan: "#e9e5da", bawahan: "#2f5a55", motif: "#7ea59a", bawah: "sarung", lengan: "panjang", wajah: { tua: true, tebalAlis: 2.6 } };
export const DIRMAN: Spek = { nama: "dirman", tinggi: 1.03, badan: 1.14, bungkuk: 2, kepala: 1.1, kulit: "#8a5538", rambut: "#140d0b", atasan: "#4f7187", bawahan: "#54452f", bawah: "pendek", lengan: "tanpa", wajah: { cekung: true, tebalAlis: 3.2 } };
export const YEM: Spek = { nama: "yem", tinggi: 0.86, badan: 0.98, bungkuk: 24, kepala: 1.14, perempuan: true, kulit: "#9a6a4c", rambut: "#8d8a86", atasan: "#5d6b52", bawahan: "#7c4c22", motif: "#e0b870", bawah: "jarik", lengan: "panjang", wajah: { tua: true, tebalAlis: 1.8, warnaAlis: "#6b625a" } };
export const HARTONO: Spek = { nama: "hartono", tinggi: 0.99, badan: 0.96, bungkuk: 6, kepala: 1.12, kulit: "#a27a60", rambut: "#201816", atasan: "#d8d2c4", bawahan: "#4c5576", motif: "#9aa2c4", bawah: "sarung", lengan: "tanpa", wajah: { cekung: true, miring: true, tebalAlis: 2.6 } };
export const JOYO: Spek = { nama: "joyo", tinggi: 0.93, badan: 0.86, bungkuk: 18, kepala: 1.16, kulit: "#80573f", rambut: "#b9b4ac", atasan: "#2b2730", bawahan: "#38303a", motif: "#6b5a4a", bawah: "sarung", lengan: "panjang", wajah: { tua: true, cekung: true, tebalAlis: 3.4, warnaAlis: "#c9c4ba" } };
export const WARGA1: Spek = { nama: "warga1", tinggi: 0.99, badan: 1.06, bungkuk: 3, kepala: 1.08, kulit: "#95603f", rambut: "#140d0b", atasan: "#8a5a3c", bawahan: "#33414a", bawah: "celana", lengan: "pendek", wajah: { tebalAlis: 3 } };
export const WARGA2: Spek = { nama: "warga2", tinggi: 0.93, badan: 1.02, bungkuk: 4, kepala: 1.1, perempuan: true, kulit: "#a8714f", rambut: "#1d1210", atasan: "#4e6c8a", bawahan: "#5e3a56", motif: "#c99ab8", bawah: "jarik", lengan: "panjang", wajah: { lentik: true, tebalAlis: 2 } };

export type Pegang = "lentera" | "obor" | "tongkat" | "buku" | "amplop" | "tasbih" | "mangkuk" | "kelereng" | "lap" | "sendok" | "uang";
export type Pose = {
  tangan?: Titik; tangan2?: Titik; // relatif pinggul, ikut condong; kepala di sekitar (8,-142)
  kepala?: number; condong?: number; bahu?: number;
  duduk?: number; jongkok?: number; lutut?: number; simpuh?: number; lesehan?: number; sujud?: number; baring?: number;
  langkah?: number;
  pegang?: Pegang;
  ikat?: "belakang" | "depan";
  tunjuk?: boolean; // telunjuk lurus di tangan dekat
  bakul?: boolean; // bakul di punggung (Karti, Yem)
};
export const ISTIRAHAT: Titik = [6, 22];
export const ISTIRAHAT2: Titik = [-4, 20];
export const SILUET = "#07080c";
export const HIJAU = "#3fd07a";

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const campurHex = (a: string, b: string, f: number) => {
  const [x, y] = [hex(a), hex(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * f).toString(16).padStart(2, "0")).join("");
};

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

// selubung cembung: kain jarik / sarung menutup kaki di semua pose
const selubung = (titik: Titik[]) => {
  const p = [...titik].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const silang = (o: Titik, a: Titik, b: Titik) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const sisi = (ps: Titik[]) => {
    const h: Titik[] = [];
    for (const q of ps) {
      while (h.length > 1 && silang(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop();
      h.push(q);
    }
    return h.slice(0, -1);
  };
  return `M ${[...sisi(p), ...sisi([...p].reverse())].map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L ")} Z`;
};

const TEDUH = "#1a0610";
// bayangan bentuk sabit: sisi bentuk yang membelakangi cahaya (bentuk dikurangi salinannya yang digeser)
const Sabit: React.FC<{ id: string; d: string; dx: number; dy: number; op?: number }> = ({ id, d, dx, dy, op = 0.34 }) => (
  <>
    <mask id={id}><path d={d} fill="#fff" /><path d={d} fill="#000" transform={`translate(${dx} ${dy})`} /></mask>
    <path d={d} fill={TEDUH} opacity={op} mask={`url(#${id})`} />
  </>
);
// kilau / lekuk lembut
const Pendar: React.FC<{ id: string; x: number; y: number; rx: number; ry: number; warna: string; op: number }> = ({ id, x, y, rx, ry, warna, op }) => (
  <>
    <radialGradient id={id}><stop offset="0%" stopColor={warna} stopOpacity={op} /><stop offset="100%" stopColor={warna} stopOpacity={0} /></radialGradient>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} />
  </>
);

export const rangka = (spek: Spek, pose: Pose, t: number) => {
  const duduk = pose.duduk ?? 0, jongkok = pose.jongkok ?? 0, sujud = pose.sujud ?? 0;
  const lutut = Math.max(pose.lutut ?? 0, sujud), simpuh = pose.simpuh ?? 0, lesehan = pose.lesehan ?? 0;
  const jalan = pose.langkah !== undefined;
  const p = pose.langkah ?? 0;
  const bahu = pose.bahu ?? 0;
  const nafas = Math.sin(t * 1.7 + spek.tinggi * 5) * 1.4;
  const l = (a: Titik, b: Titik, f: number): Titik => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  let pinggul: Titik = [-10 * duduk, -150 + 68 * duduk + 46 * jongkok + (jalan ? -Math.abs(Math.sin(p)) * 5 : 0)];
  pinggul = l(l(l(pinggul, [-4, -82], lutut), [-30, -40], simpuh), [-24, -26], lesehan);
  pinggul = l(pinggul, [-40, -64], sujud);
  const condong = (pose.condong ?? (jalan ? 4 : 0)) + spek.bungkuk * (1 - sujud) + bahu * 3 + sujud * 96;
  const bahuT: Titik = [-1, -94 + bahu * 8 - nafas * 0.8];
  const kepalaT: Titik = [8 + bahu * 3, -151 + bahu * 11 - nafas];
  // tangan terikat: keduanya dipaksa ke satu titik
  const t1: Titik | undefined = pose.ikat === "belakang" ? [-30, -6] : pose.ikat === "depan" ? [44, -34] : undefined;
  const lengan = (target: Titik, pangkalX: number) => {
    const pangkal: Titik = [bahuT[0] + pangkalX, bahuT[1]];
    const j = sendi(pangkal, target, 62, 58, (q) => q[1] - q[0] * 0.35);
    return { pangkal, siku: j.s, ujung: j.ujung };
  };
  const kaki = (fase: number, dx: number) => {
    const berdiri: Titik = [dx * 1.3 + jongkok * 10, -8];
    const sasaran: Titik = jalan
      ? [Math.sin(p + fase) * 32, -8 - Math.max(0, Math.cos(p + fase)) * 16]
      : [berdiri[0] + (56 + dx - berdiri[0]) * duduk, -8];
    const pangkal: Titik = [pinggul[0] + dx * 0.6, pinggul[1]];
    const j = sendi(pangkal, sasaran, 72, 71, (q) => q[0]);
    let lt = j.s, uj = j.ujung;
    lt = l(l(l(lt, [8 + dx, -11], lutut), [42 + dx, -14], simpuh), [34 + dx, -66], lesehan);
    uj = l(l(l(uj, [-60 + dx, -9], lutut), [-30 + dx, -8], simpuh), [72 + dx, -8], lesehan);
    return { pangkal, lutut: lt, ujung: uj };
  };
  return {
    pinggul, condong, bahu, nafas, kepalaT, duduk,
    dekat: lengan(t1 ?? pose.tangan ?? ISTIRAHAT, -6), jauh: lengan(t1 ? [t1[0] - 4, t1[1] + 3] : pose.tangan2 ?? ISTIRAHAT2, 8),
    kDekat: kaki(0, -6), kJauh: kaki(Math.PI, 7),
  };
};

type Warna = (w: string, tambah?: number) => string;

// rambut dan penutup kepala (digambar sesudah wajah supaya peci/ikat menimpa dahi)
const Rambut: React.FC<{ n: Nama; w: Warna; rambut: string }> = ({ n, w, rambut }) => {
  const r = w(rambut);
  const gelung = <path d="M -26 -2 C -31 -34 6 -41 20 -30 C 25 -26 28 -18 26 -13 C 10 -21 -6 -16 -13 2 C -15 12 -20 17 -26 13 Z" fill={r} />;
  const pendek = <path d="M -26 0 C -31 -30 -2 -40 16 -32 C 24 -28 28 -20 27 -15 C 14 -21 -2 -20 -13 -10 C -19 -3 -22 6 -25 7 Z" fill={r} />;
  if (n === "sekar") // kuncir rendah
    return (
      <>
        {pendek}
        <path d="M -24 6 C -34 14 -40 30 -38 52 C -32 44 -26 34 -18 14 Z" fill={r} />
        <ellipse cx={-25} cy={8} rx={5} ry={4} fill={w("#3a4a6a")} />
      </>
    );
  if (n === "ratmi") // sanggul besar + tusuk konde emas
    return (
      <>
        {gelung}
        <ellipse cx={-33} cy={4} rx={17} ry={16} fill={r} />
        <path d="M -50 -10 L -14 0" stroke={w("#d9a640")} strokeWidth={2.6} />
        <circle cx={-50} cy={-10} r={3.4} fill={w("#e6b84a")} />
      </>
    );
  if (n === "darsih") // gelung kecil + kacamata
    return (
      <>
        {gelung}
        <circle cx={-28} cy={-6} r={11} fill={r} />
        <g stroke={w("#14100e")} strokeWidth={1.7} fill="none">
          <circle cx={21} cy={-3} r={10} />
          <path d="M 12 -4 L -6 -2" />
        </g>
      </>
    );
  if (n === "endang") // jilbab cokelat, wajah terbuka
    return (
      <path d="M 27 -24 C 16 -48 -30 -48 -36 -10 C -40 22 -30 46 -8 56 L 32 52 C 24 46 19 38 17 30 C 6 30 -2 20 -2 4 C -2 -10 8 -20 27 -21 Z" fill={w("#5a3b26")} />
    );
  if (n === "yati") // gelung + kain kepala lusuh
    return (
      <>
        {gelung}
        <path d="M -27 -4 C -36 -36 6 -46 22 -32 C 8 -32 -6 -26 -12 -12 C -16 0 -20 14 -27 22 Z" fill={w("#6b5a48")} />
      </>
    );
  if (n === "wulan") // leher patah ±105° (kepala terkulai melewati dada): rambut panjang digambar terbalik terhadap putaran kepala supaya tetap menggantung lurus ke bawah, menutup separuh wajah
    return (
      <>
        <path d="M -26 -2 C -30 -34 8 -42 22 -30 C 26 -26 28 -18 26 -12 C 10 -20 -6 -16 -14 0 Z" fill={r} />
        {/* helai tumbuh dari lengkung kulit kepala, arahnya = bawah dunia dalam koordinat kepala (kepala diputar ±105°) */}
        {/* bayangan rambut di wajah: wajah terbaca samar, tidak kartun */}
        {[-168, -150, -132, -114, -96, -78, -60, -42, -26, -12, 4, 20, 34].map((sd, k) => {
          const a = (sd * Math.PI) / 180;
          const px = 25 * Math.cos(a), py = 25 * Math.sin(a) - 4;
          const th = (WULAN_TUNDUK * Math.PI) / 180;
          const dx = Math.sin(th), dy = Math.cos(th);
          if (sd === 4) return null; // celah: satu mata mengintip
          const L = (sd > -20 ? 150 : 120) + ((k * 37) % 5) * 16;
          const l = sd > -20 ? 5.5 : 4.5 - (k % 3);
          const nx = -dy, ny = dx; // tegak lurus arah jatuh
          const ex = px + dx * L, ey = py + dy * L;
          return <path key={k} d={`M ${px + nx * l} ${py + ny * l} Q ${px + dx * L * 0.55 + nx * l * 0.8} ${py + dy * L * 0.55 + ny * l * 0.8} ${ex} ${ey} Q ${px + dx * L * 0.5 - nx * l * 0.6} ${py + dy * L * 0.5 - ny * l * 0.6} ${px - nx * l} ${py - ny * l} Z`} fill={r} />;
        })}
      </>
    );
  if (n === "ibu")
    return (
      <>
        {gelung}
        <circle cx={-28} cy={2} r={12} fill={r} />
      </>
    );
  if (n === "bagas") return pendek;
  if (n === "karti")
    return (
      <>
        {gelung}
        <ellipse cx={-30} cy={13} rx={14} ry={13} fill={r} />
      </>
    );
  if (n === "rani")
    return (
      <>
        <path d="M -26 -2 C -30 -34 8 -42 22 -29 C 26 -25 28 -17 26 -11 C 18 -18 8 -17 2 -18 C -8 -14 -12 -4 -13 4 C -16 11 -21 13 -26 10 Z" fill={r} />
        <path d="M -22 -12 C -46 -22 -56 6 -46 30 C -40 14 -34 2 -20 0 Z M -16 14 C -28 20 -34 38 -26 52 C -22 38 -18 30 -8 24 Z" fill={r} />
        <circle cx={-23} cy={-8} r={4.6} fill={w("#c23b34")} />
        <circle cx={-14} cy={18} r={4.2} fill={w("#c23b34")} />
      </>
    );
  if (n === "suryo")
    return (
      <>
        <path d="M -26 -2 C -28 -16 -24 -22 -18 -22 L -10 -14 C -16 -6 -20 4 -24 8 Z" fill={r} />
        <path d="M -26 -16 C -27 -28 -24 -41 -18 -43 L 22 -43 C 27 -36 29 -27 27 -20 C 8 -24 -10 -23 -26 -16 Z" fill={w("#1c1a1c")} />
        {/* kacamata */}
        <g stroke={w("#14100e")} strokeWidth={1.7} fill="none">
          <circle cx={21} cy={-3} r={10.5} />
          <path d="M 12 -4 L -6 -2" />
          <path d="M 30 -4 L 32 -1" />
        </g>
      </>
    );
  if (n === "haji")
    return (
      <>
        <path d="M -26 -2 C -28 -14 -24 -22 -18 -22 L -12 -12 C -16 -4 -20 4 -24 8 Z" fill={r} />
        <path d="M -25 -19 C -28 -34 -16 -44 2 -45 C 20 -44 28 -32 27 -20 C 8 -24 -10 -24 -25 -19 Z" fill={w("#f4f1e8")} stroke={w("#b8b2a2")} strokeWidth={1.2} />
        <path d="M -24 -25 C -6 -29 10 -29 26 -26" stroke={w("#b8b2a2")} strokeWidth={1} fill="none" />
        {/* janggut putih tipis, di bawah mulut */}
        <path d="M 27 18 C 30 27 24 40 17 46 C 17 40 12 41 8 38 C 6 33 4 31 2 28 C 10 30 20 28 27 18 Z" fill={r} opacity={0.93} />
      </>
    );
  if (n === "yem")
    return (
      <>
        {gelung}
        <circle cx={-29} cy={4} r={12} fill={r} />
        {/* selendang menutup belakang kepala */}
        <path d="M -28 6 C -40 -32 0 -48 20 -35 C 8 -34 -8 -28 -14 -12 C -18 2 -20 20 -28 36 L -48 44 C -38 30 -32 20 -28 6 Z" fill={w("#8b3f36")} />
      </>
    );
  if (n === "joyo")
    return (
      <>
        <path d="M -24 -6 C -34 6 -34 22 -40 34 C -28 28 -20 20 -16 8 Z" fill={r} />
        <path d="M -26 -10 C -28 -30 -10 -40 6 -38 C 22 -36 29 -26 28 -16 C 10 -22 -10 -20 -26 -10 Z" fill={w("#16131a")} />
        <path d="M -24 -12 L -40 -2 L -36 6 L -22 -4 Z" fill={w("#16131a")} />
        <path d="M 27 9 C 22 8 17 10 14 16 C 19 13 23 13 27 12.5 Z M 26 20 C 27 34 20 50 14 56 C 14 44 8 36 6 28 C 14 30 20 28 26 20 Z" fill={r} />
      </>
    );
  if (n === "dirman")
    return <path d="M -26 -1 C -32 -20 -20 -40 -4 -36 C 0 -44 14 -40 16 -34 C 24 -34 29 -24 27 -16 C 16 -22 4 -18 -6 -18 C -14 -10 -20 2 -25 7 Z" fill={r} />;
  if (n === "warga2")
    return (
      <>
        {gelung}
        <circle cx={-27} cy={-12} r={13} fill={r} />
      </>
    );
  if (n === "warga1")
    return (
      <>
        {pendek}
        <path d="M 26 7 C 20 6 15 9 13 13 C 18 11 23 11.5 27 10.5 Z" fill={r} />
      </>
    );
  return pendek; // hartono
};

// benda di tangan: titik asal = genggaman, tegak terhadap dunia
const Benda: React.FC<{ jenis: Pegang; w: Warna; t: number }> = ({ jenis, w, t }) => {
  const api = 1 + Math.sin(t * 13) * 0.12 + Math.sin(t * 7.3) * 0.08;
  switch (jenis) {
    case "lentera":
      return (
        <>
          <circle cx={0} cy={20} r={38 * api} fill="#ffbf5a" opacity={0.17} />
          <path d="M -8 8 C -8 -4 8 -4 8 8" stroke={w("#3a3228")} strokeWidth={2.4} fill="none" />
          <path d="M -10 8 L 10 8 L 8 32 L -8 32 Z" fill="#ffd27a" opacity={0.75} />
          <path d="M -12 6 L 12 6 L 12 10 L -12 10 Z M -11 30 L 11 30 L 13 37 L -13 37 Z" fill={w("#3a3228")} />
          <path d={`M 0 ${18 - 6 * api} C 5 22 4 27 0 28 C -4 27 -5 22 0 ${18 - 6 * api} Z`} fill="#fff1c0" />
        </>
      );
    case "obor":
      return (
        <>
          <circle cx={8} cy={-84} r={54 * api} fill="#ff9a3c" opacity={0.2} />
          <path d="M -3 26 L 9 -68" stroke={w("#5a3b22")} strokeWidth={8} strokeLinecap="round" />
          <path d={`M 9 ${-68 - 46 * api} C 24 -92 24 -74 10 -64 C -6 -72 -8 -90 9 ${-68 - 46 * api} Z`} fill="#ff8a2a" />
          <path d={`M 9 ${-68 - 28 * api} C 17 -82 16 -72 10 -68 C 2 -72 2 -82 9 ${-68 - 28 * api} Z`} fill="#ffe28a" />
        </>
      );
    case "tongkat":
      return <path d="M -4 -8 C 2 -16 12 -12 8 -4 L 20 150" stroke={w("#6b4a2a")} strokeWidth={7} fill="none" strokeLinecap="round" />;
    case "buku":
      return (
        <g transform="rotate(-10)">
          <rect x={-6} y={-30} width={30} height={40} rx={3} fill={w("#15131a")} />
          <path d="M 22 -28 L 22 8" stroke={w("#e8e0cc")} strokeWidth={3} />
          <path d="M 0 -20 L 16 -20" stroke={w("#8a7a4a")} strokeWidth={2} />
        </g>
      );
    case "amplop":
      return (
        <g transform="rotate(-14)">
          <rect x={-2} y={-12} width={36} height={23} rx={2} fill={w("#d9c9a2")} />
          <path d="M -2 -12 L 16 2 L 34 -12" stroke={w("#8a7650")} strokeWidth={1.4} fill="none" />
        </g>
      );
    case "uang":
      return (
        <>
          {[-16, -4, 8].map((q) => (
            <rect key={q} x={0} y={-8} width={34} height={17} rx={1} transform={`rotate(${q})`} fill={w("#a9b79a")} stroke={w("#55664c")} strokeWidth={1.2} />
          ))}
        </>
      );
    case "tasbih":
      return (
        <>
          {Array.from({ length: 16 }, (_, i) => {
            const q = (i / 16) * Math.PI * 2 + t * 0.6;
            return <circle key={i} cx={6 + Math.cos(q) * 9} cy={24 + Math.sin(q) * 20} r={3} fill={w("#6e3b22")} />;
          })}
        </>
      );
    case "mangkuk":
      return (
        <>
          <ellipse cx={10} cy={-6} rx={22} ry={6} fill={w("#f1ede2")} />
          <path d="M -12 -6 C -10 12 30 12 32 -6 Z" fill={w("#c9c2b0")} />
        </>
      );
    case "kelereng":
      return (
        <>
          <circle cx={9} cy={-6} r={11} fill={HIJAU} opacity={0.28} />
          <circle cx={9} cy={-6} r={5.4} fill={HIJAU} />
          <circle cx={7} cy={-8} r={1.6} fill="#eafff2" />
        </>
      );
    case "lap":
      return <path d="M -10 -4 C 2 -12 18 -8 22 4 C 16 14 4 8 -2 18 C -6 8 -12 6 -10 -4 Z" fill={w("#c9c4b4")} />;
    case "sendok":
      return (
        <>
          <path d="M 0 0 L 30 -8" stroke={w("#b8b4a8")} strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={35} cy={-9} rx={8} ry={5} fill={w("#d5d1c4")} />
        </>
      );
  }
};

export const Orang: React.FC<{
  spek: Spek; pose?: Pose; mimik?: Mimik; mulut?: number; // mulut = buka mengikuti suara 0..1
  x: number; y: number; s?: number; arah?: 1 | -1; t: number;
  rim?: string; rimDari?: 1 | -1; rimTebal?: number; redup?: number; isiTokoh?: string;
  volume?: 0 | 1 | 2; // 0 rata (bawaan), 1 bayangan bertingkat, 2 + gradasi dan bayangan antar bagian
}> = ({ spek, pose = {}, mimik = {}, mulut = 0, x, y, s = 1, arah = 1, t, rim, rimDari = -1, rimTebal = 3.4, redup = 0.22, isiTokoh = SILUET, volume = 0 }) => {
  const uid = useId().replace(/:/g, "");
  const { pinggul, condong, bahu, nafas, kepalaT, duduk, dekat, jauh, kDekat, kJauh } = rangka(spek, pose, t);
  const n = spek.nama;
  const lb = spek.badan;
  const buka = Math.max(mulut, mimik.buka ?? 0);

  const terangDari = rimDari * arah; // sisi cahaya dalam koordinat tokoh: 1 = sisi wajah
  const gambar = (bayang: boolean, isi: string) => {
    const vol = bayang ? 0 : volume;
    // bayangan di dalam ruas lengan/kaki, di sisi yang membelakangi cahaya
    const Isi = (a: Titik, b: Titik, r1: number, r2: number) =>
      vol ? (
        <g opacity={0.3}>
          <Ruas a={[a[0] - terangDari * r1 * 0.45, a[1] + r1 * 0.15]} b={[b[0] - terangDari * r2 * 0.45, b[1] + r2 * 0.15]} r1={r1 * 0.52} r2={r2 * 0.52} isi={TEDUH} />
        </g>
      ) : null;
    // warna sedikit tercampur cahaya tepi, lalu digelapkan menurut waktu
    const w: Warna = (c, tambah = 0) => (bayang ? isi : campurHex(campurHex(c, rim ?? c, 0.1), isiTokoh, Math.min(0.9, redup + tambah)));
    const kulit = w(spek.kulit);
    const kulitJauh = w(spek.kulit, 0.22);
    const atasan = w(spek.atasan);
    const bawahan = w(spek.bawahan);
    const panjang = spek.bawah === "celana";
    const berkain = spek.bawah === "jarik" || spek.bawah === "sarung" || spek.bawah === "rok";

    const Kaki = (k: typeof kDekat, jauhkah: boolean) => {
      const kl = jauhkah ? kulitJauh : kulit;
      const cl = w(spek.bawahan, jauhkah ? 0.22 : 0);
      return (
        <>
          <Ruas a={k.pangkal} b={k.lutut} r1={13 * lb} r2={9.5 * lb} isi={panjang || spek.bawah === "pendek" ? cl : kl} />
          <Ruas a={k.lutut} b={k.ujung} r1={10.5 * lb} r2={8 * Math.sqrt(lb)} isi={panjang ? cl : kl} />
          {Isi(k.pangkal, k.lutut, 13 * lb, 9.5 * lb)}
          {Isi(k.lutut, k.ujung, 10.5 * lb, 8 * Math.sqrt(lb))}
          <path transform={`translate(${k.ujung[0]} ${k.ujung[1]})`} d="M -9 -8 C 2 -10 12 -6 22 1 C 27 4 26 9 22 9 L -9 9 C -12 4 -12 -4 -9 -8 Z" fill={n === "suryo" ? w("#241a14") : n === "rani" ? w("#1c1a1c") : kl} />
          {n === "rani" ? <Ruas a={[k.ujung[0] + (k.lutut[0] - k.ujung[0]) * 0.34, k.ujung[1] + (k.lutut[1] - k.ujung[1]) * 0.34]} b={k.ujung} r1={8.6} r2={7.6} isi={w("#eeeae0", jauhkah ? 0.22 : 0)} /> : null}
        </>
      );
    };

    const Lengan = (a: typeof dekat, jauhkah: boolean) => {
      const kain = w(spek.atasan, jauhkah ? 0.22 : 0.04);
      const kl = jauhkah ? kulitJauh : kulit;
      const k = Math.sqrt(lb);
      const tepi = bayang ? isi : "#1c1014";
      const arahTangan = (Math.atan2(a.ujung[1] - a.siku[1], a.ujung[0] - a.siku[0]) * 180) / Math.PI;
      const ujungBaju: Titik = spek.lengan === "pendek"
        ? [a.pangkal[0] + (a.siku[0] - a.pangkal[0]) * 0.72, a.pangkal[1] + (a.siku[1] - a.pangkal[1]) * 0.72]
        : a.siku;
      return (
        <>
          {!bayang ? (
            <g opacity={0.45}>
              <Ruas a={a.pangkal} b={a.siku} r1={13.6 * k} r2={11.2 * k} isi={tepi} />
              <Ruas a={a.siku} b={a.ujung} r1={10.9 * k} r2={7.8} isi={tepi} />
            </g>
          ) : null}
          <Ruas a={a.pangkal} b={a.siku} r1={12 * k} r2={9.6 * k} isi={kl} />
          <Ruas a={a.siku} b={a.ujung} r1={9.6 * k} r2={6.4} isi={spek.lengan === "panjang" ? kain : kl} />
          {spek.lengan !== "tanpa" ? <Ruas a={a.pangkal} b={ujungBaju} r1={12.4 * k} r2={10 * k} isi={kain} /> : null}
          {Isi(a.pangkal, a.siku, 12 * k, 9.6 * k)}
          {Isi(a.siku, a.ujung, 9.6 * k, 6.4)}
          <g transform={`translate(${a.ujung[0]} ${a.ujung[1]}) rotate(${arahTangan})`}>
            {pose.tunjuk && !jauhkah ? (
              <path d="M -6 -6 C 0 -9 8 -7 10 -5 L 26 -4 C 29 -3 29 0 26 0.5 L 11 1 C 13 5 9 8 3 7.5 C -2 8 -4 7 -6 6 Z" fill={kl} />
            ) : (
              <path d="M -6 -6 C 0 -8 6 -7.5 10 -5.5 C 15 -4 17 -1 14.5 0.5 L 9 0 C 12.5 2.5 13 6 8.5 6.5 C 2 8 -3 7 -6 6 Z" fill={kl} />
            )}
          </g>
          {pose.ikat && !bayang ? <path d={`M ${a.ujung[0] - 8} ${a.ujung[1] - 8} L ${a.ujung[0] + 4} ${a.ujung[1] + 9} M ${a.ujung[0] - 13} ${a.ujung[1] - 5} L ${a.ujung[0] - 1} ${a.ujung[1] + 11}`} stroke={w("#c8a86a")} strokeWidth={4} strokeLinecap="round" /> : null}
        </>
      );
    };

    const kainBawah = () => {
      const hy = pinggul[1];
      const titik: Titik[] = [[pinggul[0] - 26 * lb, hy - 14], [pinggul[0] + 23 * lb, hy - 14], [pinggul[0] - 29 * lb, hy + 14]];
      [kDekat, kJauh].forEach((k) => {
        titik.push([k.lutut[0] - 13, k.lutut[1]], [k.lutut[0] + 13, k.lutut[1]], [k.lutut[0], k.lutut[1] + 10]);
        if (spek.bawah !== "rok") titik.push([k.ujung[0] - 11, k.ujung[1] - 12], [k.ujung[0] + 11, k.ujung[1] - 12]);
      });
      const d = selubung(titik);
      const idK = `${uid}k`;
      return (
        <g>
          <path d={d} fill={bawahan} />
          {!bayang && spek.motif ? (
            <g>
              <clipPath id={idK}><path d={d} /></clipPath>
              <g clipPath={`url(#${idK})`} opacity={0.6}>
                {spek.bawah === "jarik" ? (
                  Array.from({ length: 13 }, (_, i) =>
                    Array.from({ length: 13 }, (_, j) => (
                      <path key={`${i}-${j}`} transform={`translate(${-126 + i * 21 + (j % 2) * 10} ${-190 + j * 19})`} d="M 0 -6 C 5 -3 5 3 0 6 C -5 3 -5 -3 0 -6 Z" fill={w(spek.motif!)} />
                    )),
                  )
                ) : (
                  <g stroke={w(spek.motif)} strokeWidth={2}>
                    {Array.from({ length: 14 }, (_, i) => <line key={`h${i}`} x1={-130} x2={140} y1={-200 + i * 18} y2={-200 + i * 18} />)}
                    {Array.from({ length: 14 }, (_, i) => <line key={`v${i}`} y1={-210} y2={40} x1={-130 + i * 20} x2={-130 + i * 20} />)}
                  </g>
                )}
              </g>
            </g>
          ) : null}
          {vol ? <Sabit id={`${uid}sk`} d={d} dx={terangDari * 14} dy={-5} /> : null}
        </g>
      );
    };

    const depan = (spek.perempuan ? 17 : 27) + (spek.perut ? 12 : 0);
    const dBadan = `M ${-22 * lb} ${-106 - nafas} C ${-33 * lb} -76 ${(spek.perempuan ? -18 : -28) * lb} -40 ${-25 * lb} 4 L ${23 * lb} 4 C ${depan * lb} -36 ${33 * lb} ${-80 - nafas} ${21 * lb} ${-105 - nafas} C ${8 * lb} -117 ${-9 * lb} -117 ${-22 * lb} ${-106 - nafas} Z`;
    return (
      <>
        {Kaki(kJauh, true)}
        {Kaki(kDekat, false)}
        {berkain ? kainBawah() : null}
        <g transform={`translate(${pinggul[0]} ${pinggul[1]}) rotate(${condong})`}>
          {Lengan(jauh, true)}
          {/* leher di belakang badan: pangkalnya tertutup baju, rahang menimpa ujung atasnya */}
          <Ruas a={[0, -104]} b={[kepalaT[0] - 2, kepalaT[1] + 18]} r1={11 * lb} r2={10 * Math.sqrt(lb)} isi={kulit} />
          {vol ? (
            <g opacity={vol === 2 ? 0.45 : 0.3}>
              <Ruas a={[kepalaT[0] / 2 - 1, (kepalaT[1] - 86) / 2]} b={[kepalaT[0] - 2, kepalaT[1] + 18]} r1={10 * Math.sqrt(lb)} r2={9.6 * Math.sqrt(lb)} isi={TEDUH} />
            </g>
          ) : null}
          {n === "rani" ? <path d="M -20 -98 C -44 -100 -52 -46 -40 -30 C -30 -24 -20 -28 -18 -36 Z" fill={w("#9c2f2a")} /> : null}
          {pose.bakul ? (
            <g>
              <path d="M -32 -104 C -82 -108 -88 -40 -70 -12 C -50 0 -30 -6 -26 -20 Z" fill={w("#8a6535")} />
              <path d="M -74 -86 L -32 -86 M -82 -64 L -30 -64 M -80 -42 L -28 -42 M -70 -20 L -28 -20" stroke={w("#5a3f20")} strokeWidth={3} />
              <path d="M -38 -100 C -10 -112 16 -86 20 -56" stroke={w("#8b3f36")} strokeWidth={8} fill="none" />
            </g>
          ) : null}
          <g transform={`translate(0 ${bahu * 4})`}>
            <path d={dBadan} fill={atasan} />
            {spek.perut ? <ellipse cx={17 * lb} cy={-36} rx={20 * lb} ry={31} fill={atasan} /> : null}
            {!bayang && n !== "hartono" && n !== "dirman" ? <path d={`M ${-13 * lb} ${-112 - nafas} Q ${2 * lb} ${-106 - nafas} ${16 * lb} ${-110 - nafas}`} stroke={w(spek.atasan, 0.32)} strokeWidth={4} fill="none" strokeLinecap="round" /> : null}
            {!bayang ? (
              n === "karti" || n === "yem" || n === "warga2" || n === "ratmi" || n === "darsih" || n === "endang" || n === "yati" || n === "wulan" || n === "ibu" ? (
                <path d={`M ${2 * lb} -108 C ${18 * lb} -86 ${22 * lb} -50 ${18 * lb} -8`} stroke={w(spek.atasan, 0.3)} strokeWidth={3} fill="none" />
              ) : n === "suryo" ? (
                <g stroke={w(spek.atasan, 0.3)} strokeWidth={2} fill="none">
                  <path d={`M ${16 * lb} -108 L ${25 * lb} 2 M ${-6 * lb} -74 h ${22 * lb} M ${-4 * lb} -34 h ${24 * lb}`} />
                  <rect x={-2 * lb} y={-74} width={20} height={20} />
                  <rect x={2} y={-82} width={11} height={13} fill={w("#7a3a2a")} stroke="none" />
                </g>
              ) : n === "haji" || n === "rani" ? (
                <g>
                  <path d={`M ${14 * lb} -108 C ${30 * lb} -76 ${34 * lb} -40 ${24 * lb} 2`} stroke={w(spek.atasan, 0.3)} strokeWidth={2} fill="none" />
                  {[-86, -66, -46, -26].map((cy) => <circle key={cy} cx={(n === "haji" ? 30 : 22) * lb} cy={cy} r={2.4} fill={w(spek.atasan, 0.45)} />)}
                  {n === "rani" ? <path d="M 4 -108 L 20 -88 L 14 -76 Z" fill={w("#b93a32")} /> : null}
                </g>
              ) : n === "dirman" ? (
                <g>
                  <path d={`M ${-22 * lb} -16 L ${-12 * lb} -2 L ${-6 * lb} -18 L ${4 * lb} 3 L ${-22 * lb} 3 Z M ${18 * lb} -70 L ${28 * lb} -58 L ${22 * lb} -46 Z`} fill={kulit} />
                  <path d="M -14 -112 C 6 -122 22 -112 26 -96 L 30 -52 L 18 -54 L 12 -96 C 4 -104 -6 -106 -16 -102 Z" fill={w("#d8d2c0")} />
                </g>
              ) : n === "hartono" ? (
                <path d={`M ${-4 * lb} -112 C ${2 * lb} -88 ${20 * lb} -90 ${18 * lb} -110 Z`} fill={kulit} />
              ) : null
            ) : null}
            {vol ? <Sabit id={`${uid}sb`} d={dBadan} dx={terangDari * 12 * lb} dy={-6} /> : null}
            {vol === 2 ? (
              <>
                {/* bayangan lengan jatuh ke badan */}
                <clipPath id={`${uid}cb`}><path d={dBadan} /></clipPath>
                <g clipPath={`url(#${uid}cb)`} opacity={0.3}>
                  <g transform={`translate(${-terangDari * 8} 7)`}>
                    <Ruas a={dekat.pangkal} b={dekat.siku} r1={13 * Math.sqrt(lb)} r2={11 * Math.sqrt(lb)} isi={TEDUH} />
                    <Ruas a={dekat.siku} b={dekat.ujung} r1={10 * Math.sqrt(lb)} r2={7} isi={TEDUH} />
                  </g>
                </g>
                <Pendar id={`${uid}pb`} x={terangDari * 10 * lb} y={-78} rx={18 * lb} ry={30} warna="#ffd9a8" op={0.22} />
              </>
            ) : null}
          </g>
          <path d={`M ${-26 * lb} -12 L ${24 * lb} -12 L ${27 * lb} ${18 - 12 * duduk} C 0 ${26 - 14 * duduk} ${-14 * lb} ${24 - 12 * duduk} ${-29 * lb} ${20 - 12 * duduk} Z`} fill={bawahan} />
          {/* celemek Karti, kantong berisi kelereng hijau */}
          {n === "karti" && !pose.sujud ? (
            <g transform={`rotate(${-condong * 0.85} 0 -20)`}>
              <path d="M -6 -22 L 24 -22 L 30 54 L 0 58 Z" fill={w("#c9bfa8", 0.08)} />
              <path d="M -26 -20 L 24 -22" stroke={w("#8f8470")} strokeWidth={4} />
              <path d="M 4 10 L 26 8 L 27 30 L 6 33 Z" fill={w("#aea48c")} />
              {!bayang ? [10, 17, 23].map((cx, i) => <circle key={cx} cx={cx} cy={11 - (i % 2) * 3} r={3.6} fill={w(HIJAU)} />) : null}
            </g>
          ) : null}
          {n === "suryo" ? <path d={`M ${-26 * lb} -10 L ${25 * lb} -10`} stroke={w("#2a1f16")} strokeWidth={6} /> : null}
          <g transform={`translate(${kepalaT[0]} ${kepalaT[1]}) rotate(${(pose.kepala ?? 0) + bahu * 5 - (pose.sujud ?? 0) * 26} -4 24) translate(-4 24) scale(${spek.kepala}) translate(4 -24)`}>
            <path d={bentukKepala(buka, n === "haji" ? 1.5 : 0)} fill={kulit} />
            {vol ? <Sabit id={`${uid}sh`} d={bentukKepala(buka, n === "haji" ? 1.5 : 0)} dx={terangDari * 8} dy={-7} op={0.36} /> : null}
            {vol === 2 ? (
              <g>
                <clipPath id={`${uid}ck`}><path d={bentukKepala(buka, n === "haji" ? 1.5 : 0)} /></clipPath>
                <g clipPath={`url(#${uid}ck)`}>
                  <Pendar id={`${uid}p1`} x={14} y={6} rx={13} ry={12} warna="#ffcf9a" op={0.4} />
                  <Pendar id={`${uid}p2`} x={11} y={-19} rx={16} ry={9} warna="#ffd9a8" op={0.4} />
                  <Pendar id={`${uid}p3`} x={28} y={1} rx={4} ry={3} warna="#ffe2bd" op={0.4} />
                  <Pendar id={`${uid}l1`} x={6} y={16} rx={spek.wajah.cekung ? 12 : 16} ry={spek.wajah.cekung ? 6 : 7} warna={TEDUH} op={spek.wajah.cekung ? 0.24 : 0.14} />
                  <Pendar id={`${uid}l2`} x={19} y={-6} rx={10} ry={8} warna={TEDUH} op={0.3} />
                  {/* bayangan rambut di dahi */}
                  <g transform={`translate(${-terangDari * 2} 4)`} opacity={0.35}><Rambut n={n} w={() => TEDUH} rambut={TEDUH} /></g>
                </g>
              </g>
            ) : null}
            {!bayang ? <Wajah id={`${uid}m`} m={mimik} bicara={mulut} t={t} ciri={spek.wajah} kulit={kulit} warna={(c) => w(c, -0.08)} /> : null}
            <Rambut n={n} w={w} rambut={spek.rambut} />
          </g>
          {Lengan(dekat, false)}
          {pose.pegang ? (
            <g transform={`translate(${dekat.ujung[0]} ${dekat.ujung[1]}) rotate(${-condong})`}>
              <Benda jenis={pose.pegang} w={bayang ? () => isi : w} t={t} />
            </g>
          ) : null}
        </g>
      </>
    );
  };

  const sk = s * spek.tinggi;
  const baring = pose.baring ?? 0;
  const badan = (
    <>
      {rim ? (
        <g transform={`translate(${(rimDari * arah * rimTebal) / s} ${-2 / s})`} opacity={0.6}>
          {gambar(true, rim)}
        </g>
      ) : null}
      {gambar(false, isiTokoh)}
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${arah * sk} ${sk})`}>
      {/* berbaring: seluruh badan diputar; titik asal tetap di kaki, kepala ke belakang, wajah ke atas */}
      {baring > 0 ? <g transform={`translate(0 ${-32 * baring}) rotate(${-90 * baring})`}>{badan}</g> : badan}
    </g>
  );
};
