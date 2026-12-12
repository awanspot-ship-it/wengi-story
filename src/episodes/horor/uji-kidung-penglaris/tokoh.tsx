import React from "react";

// Rig siluet profil "Kebun Cemara" (turunan rig Flannan: IK dua ruas, rahang kecil, cahaya tepi).
// Titik asal = di antara kaki, menghadap +x (arah 1). Tinggi berdiri ±330 pada s = 1.
// Tokoh: Bayu (kurus, gondrong, hoodie, HP), Mbah Darmo (gemuk pendek, blangkon bermondolan, sarung, tasbih),
// Pak Harjo (tegap lelah, kopiah, tas selempang, HP jadul).

export type Titik = [number, number];

export type Spek = {
  nama: "bayu" | "mbah" | "harjo" | "wawan" | "polisi" | "sosok" | "suryo" | "dirman" | "haji" | "yem";
  gaya?: "kerudung" | "panjang" | "pendek" | "botak" | "peci" | "caping"; // variasi kepala sosok/warga
  tinggi: number;
  badan: number;
  bungkuk: number;
};
export const BAYU: Spek = { nama: "bayu", tinggi: 1, badan: 0.9, bungkuk: 3 };
export const MBAH: Spek = { nama: "mbah", tinggi: 0.86, badan: 1.42, bungkuk: 2 };
export const HARJO: Spek = { nama: "harjo", tinggi: 1.02, badan: 1.08, bungkuk: 5 };
export const WAWAN: Spek = { nama: "wawan", tinggi: 1.03, badan: 1.05, bungkuk: 2 };
export const POLISI: Spek = { nama: "polisi", tinggi: 1.04, badan: 1.12, bungkuk: 0 };
// sembilan sosok arwah: variasi tinggi, kerudung, rambut, bahu (hanya Harjo berkopiah & bertas)
// ---- cast Penglaris (uji gaya Kidung): siluet hitam, tiap tokoh beda bentuk + satu-dua aksen warna ----
export const SURYO: Spek = { nama: "suryo", tinggi: 1.03, badan: 0.98, bungkuk: 1 }; // tegak, rapi, peci, kunci brankas
export const DIRMAN: Spek = { nama: "dirman", tinggi: 1.0, badan: 1.22, bungkuk: 7 }; // kuli: bahu lebar, bungkuk, rambut kusut, handuk
export const HAJI: Spek = { nama: "haji", tinggi: 0.97, badan: 1.3, bungkuk: 0 }; // gempal tenang, peci haji putih, tasbih
export const YEM: Spek = { nama: "yem", tinggi: 0.86, badan: 0.95, bungkuk: 6 }; // bakul jamu, kain panjang, sanggul
export const WARGA: Spek[] = [
  { nama: "sosok", gaya: "peci", tinggi: 1.0, badan: 1.0, bungkuk: 2 },
  { nama: "sosok", gaya: "kerudung", tinggi: 0.9, badan: 0.96, bungkuk: 3 },
  { nama: "sosok", gaya: "botak", tinggi: 1.06, badan: 1.15, bungkuk: 3 },
  { nama: "sosok", gaya: "caping", tinggi: 0.95, badan: 0.9, bungkuk: 5 },
  { nama: "sosok", gaya: "pendek", tinggi: 0.98, badan: 1.05, bungkuk: 1 },
  { nama: "sosok", gaya: "kerudung", tinggi: 0.93, badan: 1.02, bungkuk: 2 },
];
export const SOSOK: Spek[] = [
  { nama: "sosok", gaya: "pendek", tinggi: 1.0, badan: 1.0, bungkuk: 8 },
  { nama: "sosok", gaya: "kerudung", tinggi: 0.92, badan: 1.05, bungkuk: 9 },
  { nama: "sosok", gaya: "botak", tinggi: 1.04, badan: 1.12, bungkuk: 6 },
  { nama: "sosok", gaya: "kerudung", tinggi: 0.9, badan: 0.95, bungkuk: 10 },
  { nama: "sosok", gaya: "pendek", tinggi: 0.97, badan: 0.92, bungkuk: 7 },
  { nama: "sosok", gaya: "panjang", tinggi: 0.93, badan: 0.98, bungkuk: 9 },
  { nama: "sosok", gaya: "botak", tinggi: 1.0, badan: 1.18, bungkuk: 8 },
  { nama: "sosok", gaya: "kerudung", tinggi: 0.95, badan: 1.0, bungkuk: 10 },
];

export type Pegang = "hp" | "hpJadul" | "lentera" | "cangkul" | "tasbih" | "tikar" | "kunci" | "karung" | "bakul";

export type Pose = {
  // letak tangan relatif ke PINGGUL, di bingkai badan (ikut condong). Kepala di sekitar (8,-142), mulut (32,-128).
  tangan?: Titik; // lengan dekat
  tangan2?: Titik; // lengan jauh
  kepala?: number; // derajat, + menunduk
  balik?: number; // 0..1 kepala menoleh ke belakang
  condong?: number; // derajat, + ke depan
  bahu?: number; // 0..1 bahu turun
  duduk?: number; // 0..1
  jongkok?: number; // 0..1 lutut ditekuk (mengintip, menggali)
  langkah?: number; // fase jalan (radian); undefined = diam
  pegang?: Pegang; // benda di tangan dekat (tikar & cangkul: digenggam dua tangan)
};

export const ISTIRAHAT: Titik = [6, 22];
export const ISTIRAHAT2: Titik = [-4, 20];

export const WARNA = {
  siluet: "#07080c",
  layarHp: "#eef0f0", // putih netral (kunci warna)
  lentera: "#ffbf5a", // kuning hangat (kunci warna)
};

const rad = (d: number) => (d * Math.PI) / 180;

// AKSEN WARNA per tokoh (gaya Flannan: badan siluet, satu-dua benda berwarna). Diredupkan ke warna siluet waktu itu (`redup`).
export const AKSEN = {
  mbahKain: "#5e3417", // blangkon batik sogan
  mbahMotif: "#d2a24c", // garis lereng + titik emas
  harjoTas: "#7a3a1a", // tas selempang kulit
  bayuHoodie: "#2fbf5a", // tudung, tali, ujung lengan, ujung hoodie: hijau (pilihan user 10 Des)
  wawanJaket: "#8e2433", // kerah + ujung jaket merah marun (hijau dipakai Bayu)
  polisiTopi: "#7d5a33", // topi pet + sabuk cokelat
  suryoSafari: "#bfa878", // kemeja safari krem (kerah, saku, ujung)
  dirmanHanduk: "#a8362e", // handuk merah pudar di pundak
  dirmanKaos: "#4b4f5a", // kaos sobek abu
  hajiKoko: "#d8d2c0", // baju koko + peci putih
  yemSelendang: "#2f8a80", // selendang toska
  yemBakul: "#9a7640", // bakul anyaman
  karung: "#b39a62", // karung beras
  caping: "#8a7440",
};
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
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

const Kepala: React.FC<{ spek: Spek; isi: string; balik: number; buka: number; ak?: (w: string) => string; idB?: string }> = ({ spek, isi, balik, buka, ak, idB }) => {
  const kain = ak && idB ? `url(#${idB})` : isi;
  const c = Math.cos(balik * Math.PI);
  const sx = (c >= 0 ? 1 : -1) * Math.max(0.55, Math.abs(c));
  return (
    <g transform={`scale(${sx} 1)`}>
      <path d={buka > 0.02 ? kepalaBuka(buka) : KEPALA} fill={isi} />
      {spek.nama === "bayu" ? (
        // rambut agak gondrong: jatuh sampai tengkuk, poni ke depan
        <path d="M -27 -2 C -32 -34 2 -42 20 -31 C 26 -27 29 -20 28 -14 C 20 -19 10 -19 2 -15 C -4 -8 -8 2 -10 12 C -14 20 -22 24 -30 22 C -30 14 -29 6 -27 -2 Z" fill={isi} />
      ) : spek.nama === "mbah" ? (
        <>
          {/* blangkon rapat di kepala + mondolan bulat jelas di belakang */}
          <path d="M -26 -4 C -31 -36 4 -42 18 -33 C 26 -28 29 -19 28 -11 C 12 -13 -8 -10 -26 -4 Z" fill={kain} />
          <ellipse cx={-30} cy={-6} rx={11} ry={10} fill={kain} />
          <path d="M -36 2 L -46 10 L -40 12 L -33 6 Z" fill={kain} />
        </>
      ) : spek.nama === "wawan" ? (
        // rambut cepak + kerah jaket berdiri
        <path d="M -26 -4 C -30 -30 0 -38 18 -31 C 25 -27 28 -20 27 -15 C 12 -20 -6 -18 -16 -8 C -20 -2 -23 2 -26 -4 Z" fill={isi} />
      ) : spek.nama === "polisi" ? (
        // topi pet polisi: puncak bulat + lidah ke depan
        <>
          <path d="M -26 -14 C -30 -40 20 -46 28 -18 Z" fill={ak ? ak(AKSEN.polisiTopi) : isi} />
          <path d="M -28 -16 L 30 -18 L 30 -11 L -27 -9 Z" fill={isi} />
          <path d="M 24 -14 C 36 -14 44 -10 44 -6 C 36 -7 30 -7 24 -8 Z" fill={isi} />
        </>
      ) : spek.nama === "dirman" ? (
        // rambut cepak kusut, mencuat
        <path d="M -26 -4 C -31 -30 -4 -42 10 -38 L 14 -47 L 19 -37 L 27 -42 L 26 -30 C 29 -24 28 -18 27 -14 C 12 -19 -6 -17 -16 -8 C -20 -2 -23 2 -26 -4 Z" fill={isi} />
      ) : spek.nama === "haji" ? (
        // peci haji putih: tinggi, bulat
        <path d="M -25 -8 C -28 -26 -20 -41 1 -43 C 19 -43 28 -29 27 -11 C 8 -15 -10 -15 -25 -8 Z" fill={ak ? ak(AKSEN.hajiKoko) : isi} />
      ) : spek.nama === "yem" ? (
        // rambut rapat + sanggul besar di belakang
        <>
          <path d="M -26 -4 C -30 -34 4 -40 18 -32 C 25 -27 27 -20 26 -14 C 10 -16 -8 -12 -26 -4 Z" fill={isi} />
          <ellipse cx={-31} cy={-8} rx={12} ry={11} fill={isi} />
        </>
      ) : spek.nama === "sosok" ? (
        spek.gaya === "peci" ? (
          <path d="M -26 -10 C -27 -20 -26 -30 -23 -33 L 24 -33 C 27 -28 28 -20 27 -12 C 8 -16 -8 -16 -26 -10 Z" fill={isi} />
        ) : spek.gaya === "caping" ? (
          <path d="M -44 -12 C -22 -22 -8 -46 4 -48 C 16 -46 30 -22 50 -12 C 30 -10 -22 -10 -44 -12 Z" fill={ak ? ak(AKSEN.caping) : isi} />
        ) : spek.gaya === "kerudung" ? (
          <path d="M -30 0 C -36 -36 4 -46 22 -32 C 30 -24 32 -10 30 4 C 26 16 18 28 10 34 C -2 44 -24 46 -36 36 C -38 22 -34 10 -30 0 Z" fill={isi} />
        ) : spek.gaya === "panjang" ? (
          <path d="M -27 -2 C -32 -34 2 -42 20 -31 C 26 -27 29 -20 28 -14 C 18 -19 8 -18 0 -12 C -6 8 -8 30 -12 52 C -20 60 -32 58 -36 50 C -34 30 -30 10 -27 -2 Z" fill={isi} />
        ) : spek.gaya === "pendek" ? (
          <path d="M -26 -2 C -30 -32 4 -38 18 -31 C 24 -27 27 -21 26 -16 C 14 -20 0 -18 -10 -10 C -16 -4 -20 4 -24 6 C -27 2 -27 0 -26 -2 Z" fill={isi} />
        ) : null
      ) : (
        // kopiah: silinder pendek berpuncak datar
        <path d="M -26 -10 C -27 -20 -26 -30 -23 -33 L 24 -33 C 27 -28 28 -20 27 -12 C 8 -16 -8 -16 -26 -10 Z" fill={isi} />
      )}
    </g>
  );
};

// kerangka tokoh pada pose tertentu (dipakai gambar dan posisi benda di dunia)
export const rangka = (spek: Spek, pose: Pose, t: number) => {
  const lb = spek.badan;
  const duduk = pose.duduk ?? 0;
  const jongkok = pose.jongkok ?? 0;
  const jalan = pose.langkah !== undefined;
  const p = pose.langkah ?? 0;
  const bahu = pose.bahu ?? 0;
  const nafas = Math.sin(t * 1.7 + (spek.nama === "mbah" ? 1.1 : 0)) * 1.4;
  const pinggul: Titik = [-10 * duduk, -150 + 68 * duduk + 46 * jongkok + (jalan ? -Math.abs(Math.sin(p)) * 5 : 0)];
  const condong = (pose.condong ?? (jalan ? 4 : 0)) + spek.bungkuk + bahu * 3;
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
    const berdiri: Titik = [dx * 1.3 + jongkok * 10, -8];
    const dudukT: Titik = [56 + dx, -8];
    const sasaran: Titik = jalan
      ? [Math.sin(p + fase) * 32, -8 - Math.max(0, Math.cos(p + fase)) * 16]
      : [berdiri[0] + (dudukT[0] - berdiri[0]) * duduk, -8];
    const pangkal: Titik = [pinggul[0] + dx * 0.6, pinggul[1]];
    const j = sendi(pangkal, sasaran, 72, 71, (q) => q[0]);
    return { pangkal, lutut: j.s, ujung: j.ujung };
  };
  return { lb, duduk, pinggul, condong, bahu, nafas, bahuT, kepalaT, dekat, jauh, kDekat: kaki(0, -6), kJauh: kaki(Math.PI, 7) };
};

// titik di bingkai badan (ikut condong) -> koordinat dunia
export const keDunia = (spek: Spek, pose: Pose, t: number, o: { x: number; y: number; s: number; arah: 1 | -1 }, titik: (r: ReturnType<typeof rangka>) => Titik): Titik => {
  const r = rangka(spek, pose, t);
  const [bx, by] = titik(r);
  const c = rad(r.condong);
  const lx = r.pinggul[0] + Math.cos(c) * bx - Math.sin(c) * by;
  const ly = r.pinggul[1] + Math.sin(c) * bx + Math.cos(c) * by;
  const sk = o.s * spek.tinggi;
  return [o.x + o.arah * sk * lx, o.y + sk * ly];
};

// lentera: titik asal = genggaman di gagang
export const Lentera: React.FC<{ isi: string; nyala: number }> = ({ isi, nyala }) => (
  <g>
    <path d="M -9 0 C -9 -12 9 -12 9 0" stroke={isi} strokeWidth={2.6} fill="none" />
    <rect x={-11} y={2} width={22} height={5} rx={1.5} fill={isi} />
    <rect x={-9} y={7} width={18} height={22} rx={3} fill={nyala > 0 ? WARNA.lentera : isi} opacity={nyala > 0 ? 0.55 + 0.45 * nyala : 1} />
    <path d="M -9 7 L -9 29 M 9 7 L 9 29 M 0 7 L 0 29" stroke={isi} strokeWidth={2} />
    <rect x={-12} y={28} width={24} height={6} rx={1.5} fill={isi} />
  </g>
);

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
  rimTebal?: number;
  mulut?: number; // 0..1 rahang terbuka
  layar?: number; // 0..1 nyala layar HP (warna dari `warnaLayar`)
  warnaLayar?: string;
  lentera?: number; // 0..1 nyala lentera di tangan
  isiTokoh?: string; // warna/gradien badan (bawaan hitam siluet); latar realistis: url(#gradien) bercahaya atas
  redup?: number; // 0..1 seberapa jauh warna aksen dicampur ke warna siluet (malam lebih redup); 1 = tanpa aksen
}> = ({ spek, pose = {}, x, y, s = 1, arah = 1, t, rim, rimDari = -1, rimTebal = 3.4, mulut = 0, layar = 0, warnaLayar = WARNA.layarHp, lentera = 1, isiTokoh = WARNA.siluet, redup = 0.3 }) => {
  const pakaiAksen = redup < 1 && isiTokoh.startsWith("#");
  const ak = (w: string) => campurWarna(w, isiTokoh, redup);
  const idB = `batik${Math.round(redup * 100)}${isiTokoh.slice(1)}`;
  const r = rangka(spek, pose, t);
  const { lb, duduk, pinggul, condong, bahu, nafas, kepalaT, dekat, jauh, kDekat, kJauh } = r;
  const mb = spek.nama === "mbah";
  const rok = mb || spek.nama === "yem";
  const bertasbih = mb || spek.nama === "haji";

  const gambar = (isi: string, bayang: boolean) => {
    const Kaki = (k: typeof kDekat) => (
      <>
        <Ruas a={k.pangkal} b={k.lutut} r1={13 * lb} r2={9.5 * lb} isi={isi} />
        <Ruas a={k.lutut} b={k.ujung} r1={10.5 * lb} r2={8 * Math.sqrt(lb)} isi={isi} />
        {spek.nama === "bayu" ? (
          // sepatu kets
          <path transform={`translate(${k.ujung[0]} ${k.ujung[1]})`} d="M -10 -10 L 8 -10 C 18 -8 28 -2 28 4 L 28 9 L -11 9 Z" fill={isi} />
        ) : (
          // sandal / selop
          <path transform={`translate(${k.ujung[0]} ${k.ujung[1]})`} d="M -9 -9 L 8 -9 C 16 -6 24 0 25 5 L 25 9 L -10 9 Z" fill={isi} />
        )}
      </>
    );
    const Lengan = (l: typeof dekat) => (
      <>
        <Ruas a={l.pangkal} b={l.siku} r1={12 * Math.sqrt(lb)} r2={9 * Math.sqrt(lb)} isi={isi} />
        <Ruas a={l.siku} b={l.ujung} r1={9.5 * Math.sqrt(lb)} r2={7} isi={isi} />
        {spek.nama === "bayu" && !bayang && pakaiAksen ? (
          // ujung lengan hoodie berwarna
          <Ruas a={[l.siku[0] + (l.ujung[0] - l.siku[0]) * 0.72, l.siku[1] + (l.ujung[1] - l.siku[1]) * 0.72]} b={[l.siku[0] + (l.ujung[0] - l.siku[0]) * 0.86, l.siku[1] + (l.ujung[1] - l.siku[1]) * 0.86]} r1={8.6 * Math.sqrt(lb)} r2={8} isi={ak(AKSEN.bayuHoodie)} />
        ) : null}
        <circle cx={l.ujung[0]} cy={l.ujung[1]} r={8} fill={isi} />
      </>
    );
    // sarung Mbah: menyelubungi kedua kaki dari pinggul sampai mata kaki, ikut langkah dan duduk
    const sarung = () => {
      const k = [kDekat, kJauh];
      const ks = k.map((q) => q.lutut);
      const ms = k.map((q): Titik => [q.ujung[0], q.ujung[1] - 18]);
      const kanan = Math.max(...ks.map((q) => q[0]), ...ms.map((q) => q[0])) + 14;
      const kiri = Math.min(...ks.map((q) => q[0]), ...ms.map((q) => q[0])) - 14;
      const bawah = Math.max(...ms.map((q) => q[1]));
      const hy = pinggul[1];
      return <path d={`M ${pinggul[0] - 30 * lb} ${hy - 12} L ${pinggul[0] + 28 * lb} ${hy - 12} C ${kanan + 6} ${hy + 30} ${kanan} ${bawah - 30} ${kanan - 2} ${bawah} L ${kiri + 2} ${bawah} C ${kiri} ${bawah - 30} ${kiri - 6} ${hy + 30} ${pinggul[0] - 30 * lb} ${hy - 12} Z`} fill={isi} />;
    };
    const benda = () => {
      const g = pose.pegang;
      if (g === "hp" || g === "hpJadul") {
        const jadul = g === "hpJadul";
        return (
          <g transform={`translate(${dekat.ujung[0] + 6} ${dekat.ujung[1] - 6}) rotate(-62)`}>
            <rect x={-8} y={-15} width={16} height={jadul ? 26 : 30} rx={jadul ? 4 : 3} fill={isi} />
            {!bayang && layar > 0 ? <rect x={-6} y={-13} width={12} height={jadul ? 11 : 25} rx={1.5} fill={warnaLayar} opacity={layar} /> : null}
          </g>
        );
      }
      if (g === "lentera") {
        return (
          <g transform={`translate(${dekat.ujung[0]} ${dekat.ujung[1]}) rotate(${-condong})`}>
            <Lentera isi={isi} nyala={bayang ? 0 : lentera} />
          </g>
        );
      }
      if (g === "kunci") {
        // gantungan kunci: cincin + tiga anak kunci menjuntai dari tangan dekat
        return (
          <g transform={`translate(${dekat.ujung[0]} ${dekat.ujung[1]})`}>
            <circle cx={0} cy={8} r={6} fill="none" stroke={isi} strokeWidth={2.4} />
            <path d="M -4 12 L -6 30 M 0 13 L 1 33 M 4 12 L 7 29" stroke={isi} strokeWidth={3} strokeLinecap="round" />
            <circle cx={-6} cy={32} r={3} fill={isi} /><circle cx={1} cy={35} r={3} fill={isi} /><circle cx={7} cy={31} r={3} fill={isi} />
          </g>
        );
      }
      if (g === "cangkul") {
        // gagang dari tangan jauh melewati tangan dekat, mata cangkul di ujung bawah
        const a = jauh.ujung;
        const b = dekat.ujung;
        const q = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const ujung: Titik = [a[0] + Math.cos(q) * 150, a[1] + Math.sin(q) * 150];
        return (
          <g>
            <line x1={a[0] - Math.cos(q) * 14} y1={a[1] - Math.sin(q) * 14} x2={ujung[0]} y2={ujung[1]} stroke={isi} strokeWidth={6} strokeLinecap="round" />
            <g transform={`translate(${ujung[0]} ${ujung[1]}) rotate(${(q * 180) / Math.PI})`}>
              <path d="M -6 -4 L 4 -4 L 6 30 C 2 36 -10 36 -16 30 Z" fill={isi} />
            </g>
          </g>
        );
      }
      return null;
    };
    const tasbih = () => {
      if (!bertasbih || pose.pegang === "cangkul" || pose.pegang === "tikar") return null;
      const h = jauh.ujung;
      return (
        <g>
          {Array.from({ length: 13 }, (_, i) => {
            const u = i / 12;
            return <circle key={i} cx={h[0] + Math.sin(u * Math.PI) * 9 - 2} cy={h[1] + 6 + u * 34 + Math.sin(t * 2 + i) * 0.4} r={3.3} fill={isi} />;
          })}
        </g>
      );
    };
    return (
      <>
        {rok ? (
          <>
            {Kaki(kJauh)}
            {Kaki(kDekat)}
            {sarung()}
          </>
        ) : (
          Kaki(kJauh)
        )}
        <g transform={`translate(${pinggul[0]} ${pinggul[1]}) rotate(${condong})`}>
          {Lengan(jauh)}
          {tasbih()}
          {/* badan */}
          <g transform={`translate(0 ${bahu * 4})`}>
            <path d={`M ${-22 * lb} ${-106 - nafas} C ${-33 * lb} -76 ${-29 * lb} -34 ${-25 * lb} 4 L ${23 * lb} 4 C ${(mb ? 36 : 28) * lb} -36 ${33 * lb} ${-80 - nafas} ${21 * lb} ${-105 - nafas} C ${8 * lb} -117 ${-9 * lb} -117 ${-22 * lb} ${-106 - nafas} Z`} fill={isi} />
            {mb ? <ellipse cx={20 * lb} cy={-38} rx={20 * lb} ry={30} fill={isi} /> : null}
            {spek.nama === "bayu" ? (
              // tudung hoodie terkumpul di tengkuk + ujung hoodie yang longgar
              <>
                <path d={`M ${-24 * lb} ${-114 - nafas} C ${-36 * lb} -110 ${-36 * lb} -94 ${-27 * lb} -88 C ${-20 * lb} -94 ${-14 * lb} -104 ${-6 * lb} ${-114 - nafas} Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.bayuHoodie) : isi} />
                <path d={`M ${-27 * lb} -14 L ${26 * lb} -14 L ${28 * lb} 12 L ${-29 * lb} 12 Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.bayuHoodie) : isi} />
                {!bayang && pakaiAksen ? (
                  // tali hoodie menjuntai di dada
                  <path d={`M ${12 * lb} ${-108 - nafas} L ${15 * lb} -72 M ${6 * lb} ${-109 - nafas} L ${8 * lb} -76`} stroke={ak(AKSEN.bayuHoodie)} strokeWidth={2.6} strokeLinecap="round" fill="none" />
                ) : null}
              </>
            ) : null}
            {spek.nama === "wawan" ? (
              // jaket ojek: badan lebih tebal, kerah, ujung jaket
              <>
                <path d={`M ${-24 * lb} ${-116 - nafas} L ${-10 * lb} ${-122 - nafas} L ${-6 * lb} ${-104 - nafas} Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.wawanJaket) : isi} />
                <path d={`M ${-30 * lb} -16 L ${28 * lb} -16 L ${30 * lb} 14 L ${-32 * lb} 14 Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.wawanJaket) : isi} />
              </>
            ) : null}
            {spek.nama === "polisi" ? (
              // sabuk + tas pinggang
              <>
                <rect x={-27 * lb} y={-12} width={52 * lb} height={9} fill={!bayang && pakaiAksen ? ak(AKSEN.polisiTopi) : isi} />
                <rect x={-34 * lb} y={-20} width={14} height={20} rx={2} fill={isi} />
              </>
            ) : null}
            {spek.nama === "harjo" ? (
              // tali tas selempang menyilang dada + tas di pinggul belakang
              <>
                <path d={`M ${14 * lb} -108 L ${-30 * lb} -18`} stroke={!bayang && pakaiAksen ? ak(AKSEN.harjoTas) : isi} strokeWidth={7} />
                <rect x={-50 * lb} y={-36} width={30 * lb} height={34} rx={4} fill={!bayang && pakaiAksen ? ak(AKSEN.harjoTas) : isi} />
              </>
            ) : null}
            {spek.nama === "suryo" ? (
              // kemeja safari: kerah, dua saku dada, ujung baju; kunci di ikat pinggang
              <>
                <path d={`M ${-24 * lb} ${-114 - nafas} L ${-6 * lb} ${-118 - nafas} L ${8 * lb} ${-100 - nafas} L ${-4 * lb} ${-96 - nafas} Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.suryoSafari) : isi} />
                <rect x={6 * lb} y={-84} width={13 * lb} height={14} rx={1.5} fill={!bayang && pakaiAksen ? ak(AKSEN.suryoSafari) : isi} />
                <path d={`M ${-28 * lb} -16 L ${26 * lb} -16 L ${29 * lb} 10 L ${-30 * lb} 10 Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.suryoSafari) : isi} />
              </>
            ) : null}
            {spek.nama === "dirman" ? (
              // kaos sobek (ujung bergerigi) + handuk menjuntai di pundak
              <>
                <path d={`M ${-28 * lb} -14 L ${-20 * lb} -4 L ${-14 * lb} -14 L ${-6 * lb} -2 L ${2 * lb} -14 L ${12 * lb} -3 L ${20 * lb} -14 L ${28 * lb} -6 L ${28 * lb} -14 Z`} fill={isi} />
                <path d={`M ${-26 * lb} ${-110 - nafas} C ${-4 * lb} ${-122 - nafas} ${10 * lb} ${-112 - nafas} ${16 * lb} ${-100 - nafas} L ${22 * lb} -50 L ${10 * lb} -48 L ${6 * lb} ${-92 - nafas} C ${-6 * lb} ${-98 - nafas} ${-18 * lb} ${-100 - nafas} ${-27 * lb} ${-98 - nafas} Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.dirmanHanduk) : isi} />
              </>
            ) : null}
            {spek.nama === "haji" ? (
              // baju koko: kerah tegak + deret kancing + ujung baju panjang
              <>
                <path d={`M ${-22 * lb} ${-112 - nafas} L ${-4 * lb} ${-118 - nafas} L ${6 * lb} ${-100 - nafas} L ${-6 * lb} ${-96 - nafas} Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.hajiKoko) : isi} />
                <path d={`M ${-30 * lb} -22 L ${30 * lb} -22 L ${33 * lb} 14 L ${-33 * lb} 14 Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.hajiKoko) : isi} />
              </>
            ) : null}
            {spek.nama === "yem" ? (
              // selendang menyilang dada
              <path d={`M ${16 * lb} ${-110 - nafas} L ${-30 * lb} -22 L ${-20 * lb} -14 L ${24 * lb} ${-94 - nafas} Z`} fill={!bayang && pakaiAksen ? ak(AKSEN.yemSelendang) : isi} />
            ) : null}
            {pose.pegang === "karung" ? (
              // karung beras dipanggul di pundak
              <g transform={`translate(${-24 * lb} ${-92 - nafas}) rotate(-26)`}>
                <rect x={-46} y={-24} width={96} height={46} rx={18} fill={!bayang && pakaiAksen ? ak(AKSEN.karung) : isi} />
                <path d="M 44 -14 L 58 -22 L 56 -4 Z" fill={!bayang && pakaiAksen ? ak(AKSEN.karung) : isi} />
                <path d="M -30 -20 L -26 18 M -6 -22 L -4 20 M 18 -22 L 20 20" stroke={isi} strokeWidth={2} opacity={0.5} />
              </g>
            ) : null}
            {pose.pegang === "bakul" ? (
              // bakul jamu digendong di punggung
              <g transform={`translate(${-40 * lb} -44) rotate(6)`}>
                <path d="M -26 -30 L 26 -30 L 34 36 C 20 44 -20 44 -34 36 Z" fill={!bayang && pakaiAksen ? ak(AKSEN.yemBakul) : isi} />
                <path d="M -24 -30 C -20 -50 20 -50 24 -30" stroke={isi} strokeWidth={4} fill="none" />
                <path d="M -30 -4 L 30 -4 M -32 14 L 32 14" stroke={isi} strokeWidth={2.4} opacity={0.55} />
              </g>
            ) : null}
          </g>
          <path d={`M ${-26 * lb} -12 L ${24 * lb} -12 L ${28 * lb} ${22 - 14 * duduk} C 0 ${30 - 16 * duduk} ${-16 * lb} ${28 - 14 * duduk} ${-30 * lb} ${24 - 14 * duduk} Z`} fill={isi} />
          {/* leher */}
          <Ruas a={[0, -104]} b={[kepalaT[0] - 2, kepalaT[1] + 16]} r1={11 * lb} r2={10 * Math.sqrt(lb)} isi={isi} />
          <g transform={`translate(${kepalaT[0]} ${kepalaT[1]}) rotate(${(pose.kepala ?? 0) + bahu * 5} -4 24)`}>
            <Kepala spek={spek} isi={isi} balik={pose.balik ?? 0} buka={mulut} ak={!bayang && pakaiAksen ? ak : undefined} idB={!bayang && pakaiAksen && mb ? idB : undefined} />
          </g>
          {Lengan(dekat)}
          {benda()}
        </g>
        {rok ? null : Kaki(kDekat)}
      </>
    );
  };

  const sk = s * spek.tinggi;
  return (
    <g transform={`translate(${x} ${y})`}>
      {mb && pakaiAksen ? (
        <defs>
          {/* batik lereng: garis miring emas di dasar sogan + titik-titik */}
          <pattern id={idB} patternUnits="userSpaceOnUse" width={9} height={9} patternTransform="rotate(-40)">
            <rect width={9} height={9} fill={ak(AKSEN.mbahKain)} />
            <rect width={9} height={2.4} y={1} fill={ak(AKSEN.mbahMotif)} />
            <circle cx={4.5} cy={6.2} r={1.1} fill={ak(AKSEN.mbahMotif)} />
          </pattern>
        </defs>
      ) : null}
      <g transform={`scale(${arah * sk} ${sk})`}>
        {rim ? (
          <g transform={`translate(${(rimDari * arah * rimTebal) / s} ${-2 / s})`} opacity={0.6}>
            {gambar(rim, true)}
          </g>
        ) : null}
        {gambar(isiTokoh, false)}
      </g>
    </g>
  );
};
