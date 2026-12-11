import React from "react";

// Rig siluet profil "Panggilan Ketiga" (turunan rig Kebun Cemara + berlutut, bersimpuh, terduduk).
// Titik asal = di antara kaki, menghadap +x (arah 1). Tinggi berdiri ±330 pada s = 1 (dikali `tinggi`).
// Merah sengaja TIDAK dipakai di sini: merah milik Laras.

export type Titik = [number, number];
export type Spek = { nama: "sumirah" | "bayu" | "warsi" | "darmo" | "laras" | "laraskecil" | "ningsih" | "tetangga" | "petugas"; tinggi: number; badan: number; bungkuk: number; kepala: number };
export const SUMIRAH: Spek = { nama: "sumirah", tinggi: 0.98, badan: 0.9, bungkuk: 1, kepala: 1 };
export const BAYU: Spek = { nama: "bayu", tinggi: 0.64, badan: 0.92, bungkuk: 2, kepala: 1.24 };
export const WARSI: Spek = { nama: "warsi", tinggi: 0.87, badan: 0.98, bungkuk: 22, kepala: 1 };
export const DARMO: Spek = { nama: "darmo", tinggi: 1.02, badan: 1.34, bungkuk: 0, kepala: 1.02 };

// Khusus kilas balik: Laras semasa hidup (hamil), Laras kecil, dan Ningsih ibunya. Gelang merah = penanda Laras.
export const LARAS_HIDUP: Spek = { nama: "laras", tinggi: 0.96, badan: 0.88, bungkuk: 0, kepala: 1 };
export const LARAS_KECIL: Spek = { nama: "laraskecil", tinggi: 0.55, badan: 0.9, bungkuk: 0, kepala: 1.28 };
export const NINGSIH: Spek = { nama: "ningsih", tinggi: 0.97, badan: 0.94, bungkuk: 3, kepala: 1 };

export const TETANGGA: Spek = { nama: "tetangga", tinggi: 0.93, badan: 1.08, bungkuk: 7, kepala: 1 };
export const PETUGAS: Spek = { nama: "petugas", tinggi: 1.05, badan: 1.02, bungkuk: 0, kepala: 1 };

export const AKSEN = {
  tetanggaKain: "#51662f", tetanggaSelendang: "#8a9a5b", petugasLencana: "#d8c26a",
  larasDaster: "#cfc7d6", gelang: "#e0262b", ningsihKain: "#6d4f86",
  sumirahKain: "#1f8a86", sumirahMotif: "#c9b56a", sumirahKunci: "#e0b84e", // jarik toska + kancing kuningan tas
  bayuKaos: "#e8e6da", bantal: "#d9c9a2",
  warsiKain: "#9a5a22", warsiMotif: "#f0d28a", warsiTitik: "#3a1f0e", // batik sogan kawung: satu-satunya warna Warsi
  darmoKain: "#24406e", darmoMotif: "#e3cf9a", // batik parang biru tua
  bayuGaris: "#2f6f9e",
};
export const SILUET = "#07080c";

export type PolaBayu = "belang" | "kotak" | "bintik";
export type Pegang = "tas" | "bantal" | "lampu" | "cangkul" | "golok";
export type Pose = {
  tangan?: Titik; tangan2?: Titik; // relatif pinggul, ikut condong; kepala di sekitar (8,-142)
  kepala?: number; condong?: number; bahu?: number;
  duduk?: number; // kursi / dipan
  jongkok?: number;
  lutut?: number; // 0..1 berlutut
  simpuh?: number; // 0..1 bersimpuh di tumit
  lesehan?: number; // 0..1 terduduk di tanah
  langkah?: number;
  pegang?: Pegang;
  mata?: number; // titik mata terlihat (Bayu tidur mata terbuka)
};
export const ISTIRAHAT: Titik = [6, 22];
export const ISTIRAHAT2: Titik = [-4, 20];

const rad = (d: number) => (d * Math.PI) / 180;
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const campurHex = (a: string, b: string, f: number) => {
  const [x, y] = [hex(a), hex(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * f).toString(16).padStart(2, "0")).join("");
};
// 60% menuju abu-abu hangat, untuk kilas balik
const pudarkan = (c: string) => {
  const [r, g, b] = hex(c);
  const l = 0.3 * r + 0.59 * g + 0.11 * b;
  return "#" + [r + (l * 1.08 - r) * 0.6, g + (l - g) * 0.6, b + (l * 0.86 - b) * 0.6].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
};
export const campurWarna = (a: string, b: string, f: number) => {
  const [x, y] = [hex(a), hex(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * f)).join(",")})`;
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

const KEPALA = "M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L 32 2 L 27 5 L 28 10 L 26 13 L 27 17 C 24 26 14 30 6 30 C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z";

// rahang bawah berputar di dekat telinga (buka 0..1); rahang KECIL sesuai gaya yang disetujui
const kepalaBuka = (buka: number) => {
  const q = rad(7.5 * buka);
  const r = (x: number, y: number) => `${(x * Math.cos(q) - (y - 4) * Math.sin(q)).toFixed(1)} ${(4 + x * Math.sin(q) + (y - 4) * Math.cos(q)).toFixed(1)}`;
  const sudut = (26.5 - 6 * Math.min(1, buka * 2)).toFixed(1);
  return `M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L 32 2 L 27 5 L 28 10 L ${sudut} 11.5 L ${r(26, 13)} L ${r(27, 17)} C ${r(24, 26)} ${r(14, 30)} ${r(6, 30)} C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z`;
};


// selubung cembung: dipakai kain jarik supaya menutup kaki di semua pose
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

export const rangka = (spek: Spek, pose: Pose, t: number) => {
  const duduk = pose.duduk ?? 0, jongkok = pose.jongkok ?? 0, lutut = pose.lutut ?? 0, simpuh = pose.simpuh ?? 0, lesehan = pose.lesehan ?? 0;
  const jalan = pose.langkah !== undefined;
  const p = pose.langkah ?? 0;
  const bahu = pose.bahu ?? 0;
  const nafas = Math.sin(t * 1.7 + spek.tinggi * 5) * 1.4;
  const l = (a: Titik, b: Titik, f: number): Titik => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  let pinggul: Titik = [-10 * duduk, -150 + 68 * duduk + 46 * jongkok + (jalan ? -Math.abs(Math.sin(p)) * 5 : 0)];
  pinggul = l(l(l(pinggul, [-4, -82], lutut), [-30, -40], simpuh), [-24, -26], lesehan);
  const condong = (pose.condong ?? (jalan ? 4 : 0)) + spek.bungkuk + bahu * 3;
  const bahuT: Titik = [-1, -94 + bahu * 8 - nafas * 0.8];
  const kepalaT: Titik = [8 + bahu * 3, -142 + bahu * 11 - nafas];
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
    lb: spek.badan, duduk, pinggul, condong, bahu, nafas, kepalaT,
    dekat: lengan(pose.tangan ?? ISTIRAHAT, -6), jauh: lengan(pose.tangan2 ?? ISTIRAHAT2, 8),
    kDekat: kaki(0, -6), kJauh: kaki(Math.PI, 7),
  };
};

const Wajah: React.FC<{ spek: Spek; buka: number; warna: (w: string) => string; kulit: string }> = ({ spek, buka, warna, kulit }) => {
  const tua = spek.nama === "warsi" || spek.nama === "darmo" || spek.nama === "sumirah" || spek.nama === "tetangga";
  const gelap = warna("#241008");
  return (
    <g>
      <path d="M 12 -8.5 C 16 -11.5 21 -11 25 -8.4" stroke={gelap} strokeWidth={spek.nama === "darmo" ? 3 : 1.9} fill="none" strokeLinecap="round" />
      <path d="M 14 -3 C 17 -6 21 -5.6 23.5 -2.6 C 20.5 -0.6 17 -0.8 14 -3 Z" fill={warna("#e8ddd0")} />
      <circle cx={20.4} cy={-3} r={1.9} fill={gelap} />
      <path d="M 13.4 -3.4 C 17 -6.8 21.4 -6.2 24 -2.8" stroke={gelap} strokeWidth={1.1} fill="none" strokeLinecap="round" />
      <path d="M 29.5 4.4 C 27.5 3.2 25.6 4.4 25.8 6" stroke={warna("#5a2c18")} strokeWidth={0.9} fill="none" />
      {tua ? <path d="M 14 1.4 C 16 3 18.5 3.4 21 2.8 M 24 7 C 21 10 20 13 20.5 17" stroke={warna("#5a2c18")} strokeWidth={0.7} fill="none" opacity={0.6} /> : null}
      <path d="M 28 9.8 C 25.5 9.6 23 11 21 12.6 L 26.6 13 L 28 10 Z" fill={warna("#7a352b")} />
      <g transform={`rotate(${7.5 * buka} 0 4)`}><path d="M 26.4 13.4 L 21 12.9 C 22.4 15.6 24.6 16.6 27 16.4 Z" fill={warna("#8d443a")} /></g>
      {/* telinga: warna kulit, hanya sedikit lebih gelap */}
      <path d="M -5 -3 C -11 -7 -14 2 -9 7 C -7 9 -4 8 -4 5" fill={kulit} />
      <path d="M -5 -3 C -11 -7 -14 2 -9 7 C -7 9 -4 8 -4 5" fill="#3a1a0e" opacity={0.1} stroke={warna("#4a2313")} strokeWidth={0.8} strokeOpacity={0.8} />
    </g>
  );
};

const Kepala: React.FC<{ spek: Spek; isi: string; buka: number; warna: (w: string) => string; kulit?: string }> = ({ spek, isi, buka, warna, kulit }) => (
  <g>
    <path d={buka > 0.02 ? kepalaBuka(buka) : KEPALA} fill={kulit ?? isi} />
    {spek.nama === "sumirah" ? (
      <>
        {/* rambut disisir rapat + gelung rendah di tengkuk */}
        <path d="M -26 -2 C -30 -34 6 -40 20 -30 C 25 -26 28 -18 26 -12 C 10 -20 -6 -14 -12 4 C -14 14 -20 18 -26 14 Z" fill={isi} />
        <ellipse cx={-30} cy={15} rx={15} ry={13} fill={isi} />
        <path d="M -42 8 L -18 20" stroke={warna(AKSEN.sumirahKunci)} strokeWidth={3} strokeLinecap="round" />
      </>
    ) : spek.nama === "bayu" ? (
      // rambut cepak
      <path d="M -26 -3 C -30 -30 -2 -38 16 -32 C 24 -28 28 -20 27 -14 C 14 -20 -4 -20 -14 -10 C -19 -4 -22 4 -25 5 Z" fill={isi} />
    ) : spek.nama === "warsi" ? (
      // rambut hitam disanggul (konde) agak tinggi, beberapa helai lepas
      <>
        <path d="M -26 -2 C -31 -34 6 -41 20 -30 C 25 -26 28 -18 26 -12 C 10 -21 -6 -15 -13 2 C -15 12 -20 16 -26 12 Z" fill={isi} />
        <circle cx={-28} cy={-6} r={15} fill={isi} />
        <path d="M -34 6 C -40 16 -38 26 -44 34 M -24 10 C -26 20 -22 26 -26 36" stroke={isi} strokeWidth={2.4} strokeLinecap="round" fill="none" />
      </>
    ) : spek.nama === "laras" || spek.nama === "laraskecil" ? (
      // rambut panjang terurai (sama dengan wujud hantunya); si kecil dikuncir
      spek.nama === "laras" ? (
        <path d="M -26 -2 C -30 -36 8 -42 22 -28 C 26 -22 27 -16 26 -10 C 8 -22 -6 -14 -8 6 C -10 34 -16 62 -12 88 L -26 80 L -32 96 L -42 78 C -34 52 -36 24 -26 -2 Z" fill={isi} />
      ) : (
        <>
          <path d="M -26 -2 C -30 -34 6 -40 20 -30 C 25 -26 28 -18 26 -12 C 10 -20 -6 -14 -12 4 C -16 10 -20 12 -26 10 Z" fill={isi} />
          <path d="M -24 -8 C -46 -14 -52 14 -40 32 C -40 14 -34 6 -22 8 Z" fill={isi} />
          <circle cx={-27} cy={-6} r={4.5} fill={warna(AKSEN.gelang)} />
        </>
      )
    ) : spek.nama === "ningsih" ? (
      // rambut dikepang satu di punggung
      <>
        <path d="M -26 -2 C -30 -34 6 -40 20 -30 C 25 -26 28 -18 26 -12 C 10 -20 -6 -14 -12 4 C -14 14 -20 18 -26 14 Z" fill={isi} />
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={-27 - i * 3} cy={16 + i * 15} rx={9 - i * 1.2} ry={11} fill={isi} />
        ))}
      </>
    ) : spek.nama === "tetangga" ? (
      // selendang menutup kepala, ujungnya jatuh di punggung
      <>
        <path d="M -30 4 C -36 -34 4 -48 22 -34 C 28 -28 29 -18 27 -12 C 10 -24 -8 -16 -10 8 C -12 30 -18 46 -30 58 L -46 52 C -34 36 -32 22 -30 4 Z" fill={warna(AKSEN.tetanggaSelendang)} />
        <path d="M -30 0 C -30 -26 -8 -40 12 -36" stroke={isi} strokeWidth={3} fill="none" />
      </>
    ) : spek.nama === "petugas" ? (
      // topi dinas
      <>
        <path d="M -28 -12 C -30 -34 -8 -42 10 -40 C 24 -38 30 -28 29 -16 L 40 -12 L 38 -8 L 22 -12 C 6 -16 -12 -14 -28 -8 Z" fill={isi} />
        <circle cx={14} cy={-26} r={4.5} fill={warna(AKSEN.petugasLencana)} />
      </>
    ) : (
      <>
        {/* peci + kumis tebal */}
        <path d="M -26 -10 C -27 -20 -26 -32 -23 -36 L 22 -36 C 26 -30 28 -20 27 -13 C 8 -17 -8 -17 -26 -10 Z" fill={isi} />
        <path d="M -24 -18 C -8 -23 10 -23 26 -19" stroke={warna(AKSEN.darmoMotif)} strokeWidth={2} fill="none" />
        <path d="M 20 5 C 30 3 37 8 36 15 C 31 11 24 12 18 11 Z" fill={isi} />
      </>
    )}
    {kulit ? <Wajah spek={spek} buka={buka} warna={warna} kulit={kulit} /> : null}
  </g>
);

// lampu teplok: titik asal = genggaman
export const Lampu: React.FC<{ isi: string; nyala: number }> = ({ isi, nyala }) => (
  <g>
    {nyala > 0 ? <circle cx={0} cy={-26} r={34} fill="#ffbf5a" opacity={0.2 * nyala} /> : null}
    <path d="M -13 8 L 13 8 L 8 -4 L -8 -4 Z" fill={isi} />
    <path d="M -8 -4 C -13 -18 -6 -26 -6 -40 L 6 -40 C 6 -26 13 -18 8 -4 Z" fill={isi} />
    {nyala > 0 ? <path d="M 0 -30 C 7 -20 6 -10 0 -8 C -6 -10 -7 -20 0 -30 Z" fill="#ffbf5a" opacity={nyala} /> : null}
  </g>
);

export const Orang: React.FC<{
  spek: Spek; pose?: Pose; x: number; y: number; s?: number; arah?: 1 | -1; t: number;
  rim?: string; rimDari?: 1 | -1; rimTebal?: number; mulut?: number; lampu?: number;
  isiTokoh?: string; redup?: number; pudar?: boolean; pola?: PolaBayu; // motif kaos Bayu
  bekas?: number; // bekas jari hitam di lengan dekat, 0..1 = pergelangan sampai siku
}> = ({ spek, pose = {}, x, y, s = 1, arah = 1, t, rim, rimDari = -1, rimTebal = 3.4, mulut = 0, lampu = 1, isiTokoh = SILUET, redup = 0.3, pudar = false, pola = "belang", bekas = 0 }) => {
  const { lb, duduk, pinggul, condong, bahu, nafas, kepalaT, dekat, jauh, kDekat, kJauh } = rangka(spek, pose, t);
  const n = spek.nama;
  const laras = n === "laras" || n === "laraskecil";
  const perempuan = n === "sumirah" || n === "warsi" || n === "ningsih" || n === "tetangga" || laras;
  const kain = n === "sumirah" ? AKSEN.sumirahKain : n === "warsi" ? AKSEN.warsiKain : n === "ningsih" ? AKSEN.ningsihKain : n === "tetangga" ? AKSEN.tetanggaKain : AKSEN.larasDaster;

  const gambar = (isi: string, bayang: boolean) => {
    const tua = (c: string) => (pudar ? pudarkan(c) : c);
    const warna = (w: string) => (bayang ? isi : campurWarna(tua(w), isiTokoh, redup));
    // baju bermotif: dua versi (lengan jauh lebih gelap)
    const bermotif = !bayang && (n === "bayu" || n === "darmo");
    const lelaki = n === "darmo" || n === "bayu" || n === "petugas";
    // warna ikut waktu: sedikit tercampur warna cahaya tepi
    const w2 = (c: string, tambah = 0) => (bayang ? isi : campurWarna(tua(campurHex(c, rim ?? c, 0.14)), isiTokoh, redup * 0.7 + tambah));
    const kulit = w2("#a96f4c");
    const kulitJauh = w2("#a96f4c", 0.25);
    const kebaya = n === "sumirah" ? "#8f6f78" : n === "warsi" ? "#64607a" : n === "ningsih" ? "#8a7aa0" : n === "tetangga" ? "#9a7a4e" : n === "petugas" ? "#7a6a46" : "#cfc7d6";
    const atasan = w2(kebaya);
    const celana = w2("#35323f");
    const idP = (jauhkah: boolean) => `pola-${n}-${pola}-${pudar ? "p" : "w"}-${Math.round(redup * 100)}-${jauhkah ? "j" : "d"}-${isiTokoh.slice(1)}`;
    const baju = bermotif ? `url(#${idP(false)})` : laras ? warna(AKSEN.larasDaster) : atasan;
    const motif = (jauhkah: boolean) => {
      const w = (c: string) => campurWarna(tua(c), isiTokoh, redup + (jauhkah ? 0.3 : 0));
      return (
        <pattern id={idP(jauhkah)} patternUnits="userSpaceOnUse" width={n === "darmo" ? 22 : 16} height={n === "darmo" ? 22 : pola === "belang" ? 15 : 16} patternTransform={n === "darmo" ? "rotate(-45)" : undefined}>
          <rect width={30} height={30} fill={w(n === "darmo" ? AKSEN.darmoKain : AKSEN.bayuKaos)} />
          {n === "darmo" ? (
            <g fill="none" stroke={w(AKSEN.darmoMotif)}>
              <path d="M 0 6 C 5.5 -1 5.5 13 11 6 C 16.5 -1 16.5 13 22 6" strokeWidth={3.4} />
              <path d="M 0 17 h 22" strokeWidth={1.4} strokeDasharray="3 2.5" />
            </g>
          ) : pola === "belang" ? (
            <rect width={30} height={6.5} fill={w(AKSEN.bayuGaris)} />
          ) : pola === "kotak" ? (
            <g fill={w(AKSEN.bayuGaris)}>
              <rect width={16} height={5} opacity={0.75} />
              <rect width={5} height={16} opacity={0.75} />
            </g>
          ) : (
            <g fill={w(AKSEN.bayuGaris)}>
              <circle cx={4} cy={4} r={2.8} />
              <circle cx={12} cy={12} r={2.8} />
            </g>
          )}
        </pattern>
      );
    };
    const Kaki = (k: typeof kDekat) => (
      <>
        <Ruas a={k.pangkal} b={k.lutut} r1={13 * lb} r2={9.5 * lb} isi={lelaki ? celana : kulit} />
        <Ruas a={k.lutut} b={k.ujung} r1={10.5 * lb} r2={8 * Math.sqrt(lb)} isi={lelaki ? celana : kulit} />
        <path transform={`translate(${k.ujung[0]} ${k.ujung[1]})`} d="M -9 -9 L 8 -9 C 16 -6 24 0 25 5 L 25 9 L -10 9 Z" fill={isi} />
      </>
    );
    const Lengan = (a: typeof dekat, jauhkah: boolean) => {
      // lengan jauh sedikit lebih gelap supaya terbaca di depan badan berwarna
      const w = bermotif ? `url(#${idP(jauhkah)})` : w2(kebaya, jauhkah ? 0.25 : 0.06);
      const kl = jauhkah ? kulitJauh : kulit;
      const ujungBaju: Titik = n === "bayu"
        ? [a.pangkal[0] + (a.siku[0] - a.pangkal[0]) * 0.7, a.pangkal[1] + (a.siku[1] - a.pangkal[1]) * 0.7]
        : a.siku;
      const arahTangan = (Math.atan2(a.ujung[1] - a.siku[1], a.ujung[0] - a.siku[0]) * 180) / Math.PI;
      const k = Math.sqrt(lb);
      const tepi = bayang ? isi : "#1c1014";
      return (
        <>
          {!bayang ? (
            <g opacity={0.45}>
              <Ruas a={a.pangkal} b={a.siku} r1={13.6 * k} r2={11.2 * k} isi={tepi} />
              <Ruas a={a.siku} b={a.ujung} r1={10.9 * k} r2={7.8} isi={tepi} />
            </g>
          ) : null}
          <Ruas a={a.pangkal} b={a.siku} r1={12 * k} r2={9.6 * k} isi={kl} />
          <Ruas a={a.pangkal} b={ujungBaju} r1={12.4 * k} r2={10 * k} isi={w} />
          <Ruas a={a.siku} b={a.ujung} r1={9.6 * k} r2={lelaki ? 6 : 7} isi={lelaki || (!jauhkah && bekas > 0) ? kl : w} />
          {!bayang && !jauhkah && bekas > 0 ? (() => {
            const di = (f: number, geser = 0): Titik => {
              const dx = a.siku[0] - a.ujung[0], dy = a.siku[1] - a.ujung[1], p = Math.hypot(dx, dy) || 1;
              return [a.ujung[0] + dx * f - (dy / p) * geser, a.ujung[1] + dy * f + (dx / p) * geser];
            };
            const garis = (titik: Titik[]) => "M " + titik.map((q) => q.join(" ")).join(" L ");
            const atas = 0.2 + 0.72 * bekas;
            return (
              <g stroke="#150a12" fill="none" strokeLinecap="round">
                {[0.1, 0.22, 0.34].map((f) => <path key={f} d={garis([di(f, -7), di(f + 0.06, 6)])} strokeWidth={3.4} />)}
                <path d={garis([di(0.1, 1), di(atas * 0.5, -3), di(atas * 0.75, 3), di(atas, -1)])} strokeWidth={3} />
              </g>
            );
          })() : null}
          <g transform={`translate(${a.ujung[0]} ${a.ujung[1]}) rotate(${arahTangan})`}>
            <path d="M -6 -6 C 0 -8 6 -7.5 10 -5.5 C 15 -4 17 -1 14.5 0.5 L 9 0 C 12.5 2.5 13 6 8.5 6.5 C 2 8 -3 7 -6 6 Z" fill={kl} />
          </g>
        </>
      );
    };
    const jarik = () => {
      const hy = pinggul[1];
      const titik: Titik[] = [[pinggul[0] - 27 * lb, hy - 14], [pinggul[0] + 24 * lb, hy - 14], [pinggul[0] - 30 * lb, hy + 14]];
      [kDekat, kJauh].forEach((k) => {
        titik.push([k.lutut[0] - 13, k.lutut[1]], [k.lutut[0] + 13, k.lutut[1]], [k.lutut[0], k.lutut[1] + 10]);
        if (!laras) titik.push([k.ujung[0] - 11, k.ujung[1] - 12], [k.ujung[0] + 11, k.ujung[1] - 12]); // daster Laras berhenti di lutut
      });
      const d = selubung(titik);
      const dasar = warna(kain);
      const idK = `jarik-${n}-${Math.round(x)}-${Math.round(y)}`;
      return (
        <g>
          <path d={d} fill={dasar} />
          {!bayang && n === "warsi" ? (
            <g>
              <clipPath id={idK}><path d={d} /></clipPath>
              <g clipPath={`url(#${idK})`}>
                {/* kawung: empat lonjong membentuk bunga, berulang */}
                {Array.from({ length: 12 }, (_, i) =>
                  Array.from({ length: 12 }, (_, j) => {
                    const cx = -110 + i * 21, cy = -180 + j * 21;
                    return (
                      <g key={`${i}-${j}`} transform={`translate(${cx} ${cy}) rotate(45)`}>
                        {[0, 90, 180, 270].map((q) => (
                          <ellipse key={q} cx={7} cy={0} rx={6.4} ry={3.4} transform={`rotate(${q})`} fill={warna(AKSEN.warsiMotif)} />
                        ))}
                        <circle r={2.4} fill={warna(AKSEN.warsiTitik)} />
                      </g>
                    );
                  }),
                )}
              </g>
            </g>
          ) : null}
          {!bayang && n === "sumirah" ? (
            <g>
              <clipPath id={idK}><path d={d} /></clipPath>
              <g clipPath={`url(#${idK})`} stroke={warna(AKSEN.sumirahMotif)} strokeWidth={2.2} strokeDasharray="7 5">
                {Array.from({ length: 22 }, (_, i) => (
                  <line key={i} x1={-110} y1={-130 + i * 13} x2={130} y2={-290 + i * 13} />
                ))}
              </g>
            </g>
          ) : null}
        </g>
      );
    };
    const benda = () => {
      const g = pose.pegang;
      const h = dekat.ujung;
      if (g === "tas")
        return (
          <g transform={`translate(${h[0]} ${h[1]}) rotate(${-condong})`}>
            <path d="M -10 8 C -10 -6 10 -6 10 8" stroke={isi} strokeWidth={4} fill="none" />
            <path d="M -25 10 C -20 4 20 4 25 10 L 29 38 C 14 44 -14 44 -29 38 Z" fill={isi} />
            <path d="M -23 14 L 23 14" stroke={warna(AKSEN.sumirahKunci)} strokeWidth={3} />
            <rect x={-4} y={11} width={8} height={9} rx={1.5} fill={warna(AKSEN.sumirahKunci)} />
          </g>
        );
      if (g === "bantal") {
        const m: Titik = [(h[0] + jauh.ujung[0]) / 2, (h[1] + jauh.ujung[1]) / 2];
        return (
          <g>
            <path transform={`translate(${m[0]} ${m[1]}) rotate(-12)`} d="M -24 -30 C -6 -24 8 -24 24 -32 C 18 -10 18 8 26 28 C 6 22 -8 22 -26 30 C -20 8 -18 -10 -24 -30 Z" fill={warna(AKSEN.bantal)} />
            <circle cx={h[0]} cy={h[1]} r={7} fill={kulit} />
          </g>
        );
      }
      if (g === "lampu")
        return (
          <g transform={`translate(${h[0]} ${h[1]}) rotate(${-condong})`}>
            <Lampu isi={isi} nyala={bayang ? 0 : lampu} />
          </g>
        );
      if (g === "golok") {
        const a = dekat.siku;
        const q = (Math.atan2(h[1] - a[1], h[0] - a[0]) * 180) / Math.PI - 24;
        return (
          <g transform={`translate(${h[0]} ${h[1]}) rotate(${q})`}>
            <rect x={-12} y={-4} width={22} height={8} rx={3} fill={isi} />
            <path d="M 8 -5 L 70 -9 C 84 -6 84 4 74 9 L 8 5 Z" fill={isi} />
            {!bayang ? <path d="M 12 4 L 74 7" stroke="#c9d4de" strokeWidth={2} /> : null}
          </g>
        );
      }
      if (g === "cangkul") {
        const a = jauh.ujung;
        const q = Math.atan2(h[1] - a[1], h[0] - a[0]);
        const u: Titik = [a[0] + Math.cos(q) * 150, a[1] + Math.sin(q) * 150];
        return (
          <g>
            <line x1={a[0] - Math.cos(q) * 14} y1={a[1] - Math.sin(q) * 14} x2={u[0]} y2={u[1]} stroke={isi} strokeWidth={6} strokeLinecap="round" />
            <path transform={`translate(${u[0]} ${u[1]}) rotate(${(q * 180) / Math.PI})`} d="M -6 -4 L 4 -4 L 6 30 C 2 36 -10 36 -16 30 Z" fill={isi} />
          </g>
        );
      }
      return null;
    };
    return (
      <>
        {bermotif ? (
          <defs>
            {motif(false)}
            {motif(true)}
          </defs>
        ) : null}
        {Kaki(kJauh)}
        {Kaki(kDekat)}
        {perempuan ? jarik() : null}
        <g transform={`translate(${pinggul[0]} ${pinggul[1]}) rotate(${condong})`}>
          {Lengan(jauh, true)}
          <g transform={`translate(0 ${bahu * 4})`}>
            <path d={`M ${-22 * lb} ${-106 - nafas} C ${-33 * lb} -76 ${(perempuan ? -18 : -29) * lb} -40 ${-25 * lb} 4 L ${23 * lb} 4 C ${(n === "darmo" ? 34 : perempuan ? 16 : 28) * lb} -36 ${33 * lb} ${-80 - nafas} ${21 * lb} ${-105 - nafas} C ${8 * lb} -117 ${-9 * lb} -117 ${-22 * lb} ${-106 - nafas} Z`} fill={baju} />
            {n === "laras" ? <ellipse cx={17} cy={-36} rx={22} ry={31} fill={baju} /> : null}
            {n === "darmo" ? (
              <>
                <ellipse cx={17 * lb} cy={-36} rx={20 * lb} ry={30} fill={baju} />
                {!bayang ? <path d={`M ${18 * lb} -108 C ${34 * lb} -70 ${40 * lb} -30 ${22 * lb} 2`} stroke={warna(AKSEN.darmoMotif)} strokeWidth={2.4} fill="none" /> : null}
              </>
            ) : null}
          </g>
          <path d={`M ${-26 * lb} -12 L ${24 * lb} -12 L ${27 * lb} ${18 - 12 * duduk} C 0 ${26 - 14 * duduk} ${-14 * lb} ${24 - 12 * duduk} ${-29 * lb} ${20 - 12 * duduk} Z`} fill={n === "darmo" ? baju : n === "bayu" || n === "petugas" ? celana : warna(kain)} />
          <Ruas a={[0, -104]} b={[kepalaT[0] - 2, kepalaT[1] + 16]} r1={11 * lb} r2={10 * Math.sqrt(lb)} isi={kulit} />
          <g transform={`translate(${kepalaT[0]} ${kepalaT[1]}) rotate(${(pose.kepala ?? 0) + bahu * 5} -4 24) translate(-4 24) scale(${spek.kepala}) translate(4 -24)`}>
            <Kepala spek={spek} isi={isi} buka={mulut} warna={warna} kulit={bayang ? undefined : kulit} />
            {!bayang && pose.mata ? <ellipse cx={17} cy={-4} rx={3.4} ry={2.8} fill="#e8f2f4" opacity={pose.mata} /> : null}
          </g>
          {!bayang && n === "petugas" ? <path d={`M ${-26 * lb} -8 L ${24 * lb} -8`} stroke={warna(AKSEN.petugasLencana)} strokeWidth={5} /> : null}
          {Lengan(dekat, false)}
          {benda()}
          {!bayang && laras ? <circle cx={dekat.ujung[0] - (dekat.ujung[0] - dekat.siku[0]) * 0.2} cy={dekat.ujung[1] - (dekat.ujung[1] - dekat.siku[1]) * 0.2} r={9.5} fill="none" stroke={AKSEN.gelang} strokeWidth={5.5} /> : null}
        </g>
      </>
    );
  };

  const sk = s * spek.tinggi;
  return (
    <g transform={`translate(${x} ${y}) scale(${arah * sk} ${sk})`}>
      {rim ? (
        <g transform={`translate(${(rimDari * arah * rimTebal) / s} ${-2 / s})`} opacity={0.6}>
          {gambar(rim, true)}
        </g>
      ) : null}
      {gambar(isiTokoh, false)}
    </g>
  );
};
