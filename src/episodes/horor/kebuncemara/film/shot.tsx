import React from "react";
import { antara, Bibit, Buntalan, jepitKam, Kam, Lubang, Sinar } from "../benda";
import { campur, P, rangkai } from "../gestur";
import { BAYU, HARJO, keDunia, Lentera, MBAH, Orang, POLISI, Pose, SOSOK, Spek, WARNA, WAWAN } from "../tokoh";
import { Gundukan, JendelaKelambu, Selimut, Tandu, UangMainan } from "./benda2";
import { Benda } from "./benda3";
import { Ojek } from "./ojek";
import { Semak } from "./semak";
import { LATAR, LatarId, LEBAR, skala, Waktu, WARNA_WAKTU } from "./dasar";
import { BIRU_ARWAH, IsiLayar } from "./layar";
import { WAKTU_KATA } from "./kata";

// Konteks satu shot. T = detik film, t = detik lokal shot, d = lama shot, w(no) = waktu baris (lokal shot).
export type Ctx = { T: number; t: number; d: number; w: (no: string) => { a: number; b: number } };
export type Shot = {
  id: string;
  baris: string[];
  min?: number; // lama minimum (detik)
  latar: LatarId;
  kam: (c: Ctx) => Kam;
  isi?: (c: Ctx) => React.ReactNode; // lapis dunia (SVG, koordinat dunia)
  layar?: (c: Ctx) => { isi: IsiLayar; kilas?: number } | null; // close-up HP (ruang layar)
  atas?: (c: Ctx) => React.ReactNode; // ruang layar (HTML)
  masuk?: "cut" | "hitam" | "kabut";
  gelap?: (c: Ctx) => number; // lapisan gelap 0..1 (lampu padam, malam turun)
  kabut?: number; // kekuatan kabut tanah kode (0 = tanpa)
  malam?: boolean;
};

// ---------- bantuan ----------
const K = (L: LatarId, cx: number, cy: number, z: number): Kam => jepitKam({ cx, cy, z }, LEBAR);
const KG = (a: Kam, b: Kam, u: number): Kam => antara(a, b, u, LEBAR);
const u01 = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.max(0, Math.min(1, k));
// potong antar kamera di dalam satu shot (cut, bukan geser): mulai dari `awal`, ganti saat detik tertentu
// atau 0,3 dtk sebelum baris diucapkan (pembicara sudah di layar saat mulai bicara)
type Bingkai = [number, number, number];
const potong = (L: LatarId, c: Ctx, awal: Bingkai, ganti: [string | number, number, number, number][]): Kam => {
  let k = awal;
  for (const [kapan, cx, cy, z] of ganti) {
    const t = typeof kapan === "number" ? kapan : c.w(kapan).a - 0.3;
    if (c.t >= t) k = [cx, cy, z];
  }
  return K(L, k[0], k[1], k[2]);
};

// LIPUTAN ala film: satu tempat, banyak bingkai, posisi tokoh tetap (kontinuitas).
// buka = bingkai lebar pembuka; tiap baris -> bingkai pembicara (cut 0,3 dtk sebelum bicara);
// sela = bingkai berdua saat jeda antar-baris > 1 dtk; tutup = bingkai sesudah baris terakhir.
// Tiap potongan hidup: dorong pelan (zoom +1,8%/dtk) dan geser kecil bergantian arah.
type Liputan = { buka?: Bingkai; sela?: Bingkai; tutup?: Bingkai; baris: [string, Bingkai][] };
const liputan = (L: LatarId, c: Ctx, o: Liputan): Kam => {
  const seg: [number, Bingkai][] = [];
  if (o.buka) seg.push([0, o.buka]);
  o.baris.forEach(([no, b], i) => {
    const w = c.w(no);
    seg.push([Math.max(o.buka ? 0.8 : 0, w.a - 0.3), b]);
    const lanjut = o.baris[i + 1];
    if (o.sela && lanjut && c.w(lanjut[0]).a - w.b > 1.0) seg.push([w.b + 0.25, o.sela]);
  });
  const akhir = o.baris.length ? c.w(o.baris[o.baris.length - 1][0]).b : 0;
  if (o.tutup && c.d - akhir > 1.0) seg.push([akhir + 0.3, o.tutup]);
  let i = 0;
  seg.forEach(([t], j) => {
    if (c.t >= t) i = j;
  });
  const [t0, [cx, cy, z]] = seg[i];
  const dt = Math.max(0, c.t - t0);
  return K(L, cx + (i % 2 ? -1 : 1) * 5 * dt, cy, z * (1 + 0.018 * dt));
};
const RIM_BULAN = WARNA_WAKTU.malam.rim;
const RIM_MALAM = WARNA_WAKTU.malam.rim;
const wk = (L: LatarId): Waktu => LATAR[L].waktu;
const RIM_LENTERA = "#ffb64a";

// rahang: buka-tutup berirama, hanya selama kata terdengar di rekaman (WAKTU_KATA dari Suara);
// baris tanpa transkrip kata: sepanjang baris seperti semula
const bicara = (c: Ctx, ...no: string[]) => {
  for (const n of no) {
    const { a, b } = c.w(n);
    if (c.t < a || c.t > b) continue;
    const kata = WAKTU_KATA[n.split("@")[0]];
    const r = c.t - a;
    if (kata?.length && !kata.some(([, s, e]) => r >= s - 0.04 && r <= e + 0.04)) return 0;
    return Math.max(0, Math.sin(r * 13)) * 0.75 * Math.min(1, (b - c.t) * 4);
  }
  return 0;
};

type Opsi = { rim?: string; rimDari?: 1 | -1; mulut?: number; layar?: number; warnaLayar?: string; lentera?: number; rimTebal?: number };
// langkah: fase kaki dihitung dari JARAK yang ditempuh (satu siklus = 0,85 x tinggi tokoh), bukan dari waktu,
// jadi kaki tidak tergelincir dan kecepatan jalan terlihat wajar. Nilai `langkah` dari shot hanya penanda "sedang jalan".
const fase = (L: LatarId, spek: Spek, x: number, y: number, arah: 1 | -1) => ((arah * x) / (0.85 * 330 * skala(L, y, spek.tinggi) * spek.tinggi)) * 2 * Math.PI;
const O = (L: LatarId, spek: Spek, pose: Pose, x: number, y: number, arah: 1 | -1, c: Ctx, o: Opsi = {}) => (
  <Orang spek={spek} pose={pose.langkah !== undefined ? { ...pose, langkah: fase(L, spek, x, y, arah) } : pose} x={x} y={y} s={skala(L, y, spek.tinggi)} arah={arah} t={c.T} rim={o.rim ?? WARNA_WAKTU[wk(L)].rim} rimDari={o.rimDari ?? -1} rimTebal={o.rimTebal ?? 3.4} mulut={o.mulut} layar={o.layar} warnaLayar={o.warnaLayar} lentera={o.lentera} isiTokoh={WARNA_WAKTU[wk(L)].siluet} redup={spek.nama === "sosok" ? 1 : WARNA_WAKTU[wk(L)].redup} />
);
// tokoh rebah (kepala ke kanan) di kasur: kaki di (x, y)
const Rebah: React.FC<{ L: LatarId; spek: Spek; x: number; y: number; s: number; t: number; meringkuk?: boolean }> = ({ L, spek, x, y, s, t, meringkuk }) => (
  <g transform={`translate(${x} ${y}) rotate(90)`}>
    <Orang spek={spek} pose={meringkuk ? { tangan: [10, 10], tangan2: [0, 12], kepala: 18 } : { tangan: [10, 10], tangan2: [0, 12] }} x={0} y={0} s={s} arah={1} t={t} isiTokoh={WARNA_WAKTU[wk(L)].siluet} rim={WARNA_WAKTU[wk(L)].rim} rimDari={-1} redup={WARNA_WAKTU[wk(L)].redup} />
  </g>
);
// cahaya layar HP di tangan
const CahayaHP = (pos: [number, number], r: number, o: number, id: string, biru = false) => <Sinar x={pos[0]} y={pos[1]} r={r} o={o} id={id} warna={biru ? BIRU_ARWAH : "#eef0f0"} />;
const tangan = (L: LatarId, spek: Spek, pose: Pose, x: number, y: number, arah: 1 | -1, T: number) => keDunia(spek, pose, T, { x, y, s: skala(L, y, spek.tinggi), arah }, (r) => r.dekat.ujung);

// ---------- posisi tetap (denah, dunia 2546 x 1080) ----------
// L2 pertigaan
const HALTE_BANGKU: [number, number] = [300, 812];
const BUS_HENTI = 1366; // tengah bus berhenti, alas y 776
const BUS_W = 486;
// L3 teras Mbah
const TERAS = 648; // lantai teras
const BANGKU_X = 1261; // tengah bangku gambar (lebar 305)
const BANGKU_TERAS: [number, number] = [1190, TERAS]; // tempat duduk Harjo
const MBAH_TERAS: [number, number] = [1370, TERAS];
const PINTU: [number, number] = [1548, TERAS];
const PETI: [number, number] = [1755, TERAS];
const PETI_W = 153;
const HALAMAN_BAYU: [number, number] = [1000, 800];
// bingkai kamera teras (cx, cy, z)
// Harjo duduk kiri bangku menghadap kanan, Mbah kanan menghadap kiri, Bayu di halaman kiri: bingkai dekat diberi ruang pandang
const LEBAR_TERAS: Bingkai = [1300, 580, 1.6];
const DUA: Bingkai = [1180, 560, 2.0]; // Bayu (bahu depan) + teras
const DUA_BANGKU: Bingkai = [1360, 540, 2.4]; // Harjo + Mbah (bangku atau pintu)
const C_BAYU: Bingkai = [1040, 600, 2.8];
const C_HARJO: Bingkai = [1240, 530, 3.8];
const C_MBAH_DUDUK: Bingkai = [1335, 530, 3.8];
const C_MBAH_PINTU: Bingkai = [1510, 515, 3.6];
const JENDELA = { x: 1837, y: 420, w: 90, h: 127 };
const BangkuTeras = ({ L }: { L: LatarId }) => <Benda nama="bangku" waktu={wk(L)} x={BANGKU_X} y={TERAS} w={305} />;
// L4 kebun
const POHON_BAYU: [number, number] = [470, 1045];
// semak di pojok kiri bawah tempat Bayu mengintip: menutupi badan sampai dada, kepala dan bahu terlihat
const SemakIntip = ({ t }: { t: number }) => <Semak x={POHON_BAYU[0] + 60} y={1110} w={720} h={360} t={t} isi={WARNA_WAKTU.malam.siluet} rim={RIM_BULAN} rimDari={1} seed={4} />;
const LUBANG: [number, number] = [1450, 965];
const BARISAN: [number, number, number][] = [
  [2210, 872, 46], [2130, 882, 50], [2045, 892, 54], [1960, 903, 58], [1875, 915, 62], [1790, 926, 66], [1705, 938, 70], [1620, 950, 74],
];
const BAYU_KEBUN: [number, number] = [1230, 1010];
// L5 kamar
const KASUR: [number, number] = [1880, 890];
const MEJA: [number, number] = [1648, 836]; // tengah alas meja; lebar 171, lampu di (1648, 579)
const MEJA_W = 171;
const LAMPU: [number, number] = [1648, 585];
const HP_KASUR: [number, number] = [2150, 700];
const HP_MEJA: [number, number] = [1572, 634]; // HP tergeletak di meja, kiri lampu
const LAMPU_TIDUR = "#ff4a3a"; // merah hangat: kontras dengan malam indigo, beda dari lentera amber dan arwah biru (permintaan user 10 Des)
const REBAH: [number, number, number] = [1790, 700, 1.5]; // kaki x, garis badan y, skala
const MejaKamar = ({ laci = 0, nyala = 0 }: { laci?: number; nyala?: number }) => (
  <>
    {nyala > 0 ? <Sinar x={LAMPU[0]} y={LAMPU[1]} r={460} o={0.85 * nyala} id={`ml${Math.round(laci * 10)}`} warna={LAMPU_TIDUR} /> : null}
    {laci > 0.5 ? <Benda nama="meja-buka" waktu="malam" x={MEJA[0] - MEJA_W / 2} y={MEJA[1]} w={(MEJA_W * 399) / 340} dasarKiri /> : <Benda nama="meja-tutup" waktu="malam" x={MEJA[0]} y={MEJA[1]} w={MEJA_W} />}
    {nyala > 0 ? <path d={`M ${LAMPU[0] - 30} ${LAMPU[1] + 12} L ${LAMPU[0] + 30} ${LAMPU[1] + 12} L ${LAMPU[0] + 19} ${LAMPU[1] - 30} L ${LAMPU[0] - 19} ${LAMPU[1] - 30} Z`} fill={LAMPU_TIDUR} opacity={0.75 * nyala} style={{ mixBlendMode: "screen" }} /> : null}
  </>
);

const NAMA9 = ["Pak Karto", "Bu Warsih", "Pak Slamet", "Bu Tini", "Mas Joko", "Bu Sri", "Pak Sugeng", "Bu Ratmi"];

// barisan cemara muda + gundukan (malam: hanya terbaca di cahaya; pagi: jelas)
const Barisan: React.FC<{ gundukan?: boolean; termuda?: boolean }> = ({ gundukan, termuda = true }) => (
  <g>
    {BARISAN.map(([x, y, h]) => (
      <g key={x}>
        {gundukan ? <Gundukan x={x} y={y + 3} s={skala("L4m", y) * 0.75} /> : null}
        <Bibit x={x} y={y} h={h} />
      </g>
    ))}
    {termuda ? (
      <g>
        {gundukan ? <Gundukan x={LUBANG[0]} y={LUBANG[1] + 3} s={skala("L4m", LUBANG[1]) * 0.8} /> : null}
        <Bibit x={LUBANG[0]} y={LUBANG[1] + 2} h={64} />
      </g>
    ) : null}
  </g>
);

// lintasan motor di 2.3: mulai pelan dari tempat Harjo naik, makin cepat, lurus ke kanan sampai keluar bingkai
const JALAN_Y = 825; // lajur dekat jalan raya L2 (aspal y 740-855); Harjo dan motor di kedalaman yang sama -> ukuran sama
const JALUR_OJEK: [number, number][] = [[1250, JALAN_Y], [2900, JALAN_Y]]; // lurus di jalan raya
const jalurOjek = (t: number) => {
  const u = Math.pow(u01(t, 0.3, 5.3), 1.6);
  const seg = JALUR_OJEK.slice(1).map((p, i) => Math.hypot(p[0] - JALUR_OJEK[i][0], p[1] - JALUR_OJEK[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let d = u * total;
  let i = 0;
  while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
  const f = Math.min(1, d / seg[i]);
  const [a, b] = [JALUR_OJEK[i], JALUR_OJEK[i + 1]];
  return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, u, jarak: u * total };
};

// ======================================================================
export const SHOT: Shot[] = [
  // ---------------- KAIL PEMBUKA (cold open) ----------------
  {
    // potongan adegan 4.6 sebagai kail: bayangan Mbah menyodorkan gelas di balik kelambu, Harjo bertanya, minum,
    // terkulai, lampu padam, hitam. Lalu CUT ke unggahan (1.2). Suara: rekaman 19a + 19b dipakai ulang di sini.
    id: "0.1", baris: ["19a@kail", "19b@kail"], min: 12, latar: "L3m", malam: true, kabut: 0.3,
    kam: (c) => KG({ cx: 1780, cy: 505, z: 2.4 }, { cx: 1882, cy: 486, z: 4.0 }, c.t / c.d),
    gelap: (c) => 0.25 + 0.75 * u01(c.t, c.d - 1.1, c.d - 0.6),
    isi: (c) => {
      const tanya = c.w("19a@kail");
      const jawab = c.w("19b@kail");
      const sodor = u01(c.t, tanya.a, tanya.a + 1.2);
      const minum = u01(c.t, jawab.b + 0.1, jawab.b + 1.1);
      const kulai = u01(c.t, jawab.b + 1.1, c.d - 1.3);
      const nyala = 1 - u01(c.t, c.d - 1.3, c.d - 1.15);
      return (
        <>
          <Sinar x={JENDELA.x + JENDELA.w / 2} y={JENDELA.y + JENDELA.h / 2} r={170} o={0.7 * nyala} id="s01" />
          <JendelaKelambu {...JENDELA} nyala={nyala} sodor={sodor} minum={minum} kulai={kulai} id="jk01" />
        </>
      );
    },
  },
  // ---------------- ADEGAN 1 ----------------
  {
    id: "1.2", baris: ["2"], latar: "L2", kam: () => K("L2", 700, 640, 1.2),
    layar: (c) => ({ isi: { jenis: "fb", teks: "Mahar puluhan juta, pulang bawa miliaran." } }),
  },
  {
    id: "1.3", baris: ["3"], latar: "L2", kabut: 0.5, kam: () => K("L2", 950, 640, 1.35),
    isi: (c) => {
      const bus = lerp(3000, BUS_HENTI, u01(c.t, 0, 2.2) ** 0.6);
      const turun = u01(c.t, 3.0, 6.0);
      // Harjo turun dari bus lalu berjalan ke kiri di garis yang sama dengan Bayu (sedikit di belakangnya), tidak mendekat ke kamera
      const hx = lerp(BUS_HENTI - BUS_W * 0.3, 860, turun);
      const hy = lerp(780, HALTE_BANGKU[1] - 6, turun);
      const harjo: Pose = turun > 0 && turun < 1 ? { ...P.hBerdiri, langkah: c.t * 4 } : { ...P.hBerdiri, kepala: Math.sin(c.t * 1.6) * 6 - 4 };
      const bangkit = u01(c.t, 2.6, 3.2);
      const jalan = u01(c.t, 3.2, 6.0);
      const bx = lerp(HALTE_BANGKU[0], 640, jalan);
      const bayu: Pose = bangkit < 1 ? campur({ duduk: 1, tangan: [44, -24], tangan2: [40, -26], pegang: "hp" }, {}, bangkit) : jalan < 1 ? { langkah: c.t * 4.2 } : { tangan: [60, -190], tangan2: [-4, 20], kepala: -3 };
      return (
        <>
          <Benda nama="bus" waktu="sore" x={bus} y={776} w={BUS_W} />
          {turun > 0 ? O("L2", HARJO, harjo, hx, hy, -1, c) : null}
          {O("L2", BAYU, bayu, bx, HALTE_BANGKU[1], 1, c)}
        </>
      );
    },
  },
  {
    id: "1.4", baris: ["4"], latar: "L1", kabut: 0,
    kam: (c) => KG({ cx: 1000, cy: 760, z: 1.5 }, { cx: 2083, cy: 410, z: 2.6 }, c.t / c.d),
    isi: (c) => <Sinar x={2060} y={428} r={50} o={u01(c.t, 1, 2.5) * 0.9} id="s14" />,
  },
  // ---------------- ADEGAN 2 ----------------
  {
    id: "2.1", baris: ["5"], latar: "L2", kabut: 0.5, kam: () => K("L2", 1160, 730, 2.4),
    isi: (c) => {
      // Harjo berjalan ke motor lalu naik; motor + pengendara + pembonceng satu unit kode (ojek.tsx)
      const jalan = u01(c.t, 1.0, 3.4);
      const sm = skala("L2", JALAN_Y); // motor menunggu di lajur dekat jalan raya
      const w = WARNA_WAKTU[wk("L2")];
      const bayu = { spek: BAYU, pose: { tangan2: (jalan < 1 ? [-50, -100] : [78, -60]) as [number, number], balik: 0.45 * (1 - jalan), kepala: -2 }, mulut: bicara(c, "5") };
      return (
        <>
          {jalan < 1 ? O("L2", HARJO, { ...P.hBerdiri, langkah: jalan > 0 ? 0 : undefined }, lerp(930, 1250 - 75 * sm, jalan), JALAN_Y, 1, c) : null}
          <Ojek x={1250} y={JALAN_Y} s={sm} t={c.T} isi={w.siluet} rim={w.rim} pengendara={bayu} pembonceng={jalan >= 1 ? { spek: HARJO } : undefined} />
        </>
      );
    },
  },
  {
    // Sesudah Harjo naik: CUT ke motor melaju lurus ke kanan di pinggir jalan raya, kamera mengikuti,
    // lalu motor keluar bingkai kanan. (Menggantikan drone motor di jalan berkelok L1: ditolak user 10 Des.)
    // id tetap "2.3" supaya bunyi motor Suara S("2.3") ikut.
    id: "2.3", baris: [], min: 5.5, latar: "L2", kabut: 0.5,
    kam: (c) => {
      const m = jalurOjek(c.t);
      return K("L2", m.x - 80, 730, 2.2);
    },
    isi: (c) => {
      const m = jalurOjek(c.t);
      const sm = skala("L2", m.y);
      const w = WARNA_WAKTU[wk("L2")];
      const goyang = Math.sin(c.t * 9) * 1.2 * sm * u01(m.u, 0.02, 0.1);
      return <Ojek x={m.x} y={m.y + goyang} s={sm} t={c.T} isi={w.siluet} rim={w.rim} putar={(m.jarak / (58 * Math.max(sm, 0.05))) * 57.3} pengendara={{ spek: BAYU, pose: { condong: 14 } }} pembonceng={{ spek: HARJO, pose: { condong: 8 } }} />;
    },
  },
  {
    id: "2.2", baris: ["6"], latar: "L2", kam: () => K("L2", 1150, 690, 1.5),
    layar: (c) => ({ isi: { jenis: "catatan", nama: NAMA9.slice(0, 8), ketik: { teks: "Pak Harjo", u: u01(c.t, 0.6, 2.4) } } }),
  },
  {
    id: "2.4", baris: ["7", "8"], latar: "L3s", kabut: 0.45, kam: (c) => liputan("L3s", c, { buka: LEBAR_TERAS, baris: [["7", DUA], ["8", C_MBAH_DUDUK]], tutup: DUA_BANGKU }),
    isi: (c) => {
      const masuk = u01(c.t, 0, 1.8);
      const bx = lerp(760, HALAMAN_BAYU[0], masuk);
      const sodor = u01(c.t, c.w("8").a + 0.4, c.w("8").a + 1.2);
      return (
        <>
          <BangkuTeras L="L3s" />
          <Benda nama="peti-tutup" waktu="sore" x={PETI[0]} y={PETI[1]} w={PETI_W} />
          {O("L3s", HARJO, { ...P.hDuduk, kepala: 16 }, BANGKU_TERAS[0], BANGKU_TERAS[1], 1, c)}
          {O("L3s", MBAH, { duduk: 1, tangan: lerp(20, 80, sodor) > 21 ? [lerp(30, 86, sodor), lerp(-30, -70, sodor)] : [30, -30], tangan2: [30, -44], kepala: 4 }, MBAH_TERAS[0], MBAH_TERAS[1], -1, c, { mulut: bicara(c, "8") })}
          {O("L3s", BAYU, masuk < 1 ? { langkah: c.t * 4 } : { condong: 6, tangan: [30, -10] }, bx, HALAMAN_BAYU[1], 1, c, { mulut: bicara(c, "7") })}
        </>
      );
    },
  },
  {
    id: "2.5", baris: ["9", "9a"], latar: "L3s", kabut: 0.4, kam: (c) => liputan("L3s", c, { baris: [["9", C_BAYU], ["9a", C_MBAH_DUDUK]], sela: DUA, tutup: DUA }),
    isi: (c) => {
      const angkat = u01(c.t, c.w("9").a + 1.2, c.w("9").a + 1.8);
      const kibas = Math.sin((c.t - c.w("9a").a) * 9) * u01(c.t, c.w("9a").a, c.w("9a").a + 0.3) * (1 - u01(c.t, c.w("9a").b - 0.2, c.w("9a").b));
      return (
        <>
          <BangkuTeras L="L3s" />
          <Benda nama="peti-tutup" waktu="sore" x={PETI[0]} y={PETI[1]} w={PETI_W} />
          {O("L3s", MBAH, { duduk: 1, tangan: [60 + kibas * 22, -70 - kibas * 10], tangan2: [30, -44] }, MBAH_TERAS[0], MBAH_TERAS[1], -1, c, { mulut: bicara(c, "9a") })}
          {O("L3s", BAYU, campur({ condong: 4 }, { tangan: [70, -170], tangan2: [-4, 20], pegang: "hp" }, angkat), HALAMAN_BAYU[0], HALAMAN_BAYU[1], 1, c, { mulut: bicara(c, "9"), layar: angkat })}
        </>
      );
    },
  },
  {
    id: "2.6", baris: ["9b"], latar: "L5", masuk: "hitam", malam: true, kam: () => K("L5", 1700, 600, 1.4),
    layar: (c) => ({ isi: { jenis: "fb", teks: "Mahar puluhan juta, pulang bawa miliaran.", komentar: "Ibu saya ke mana, Mas? Tolong jawab.", hapus: c.w("9b").a + 2.6 } }),
  },
  {
    id: "2.7", baris: ["10"], latar: "L5", malam: true, kam: () => K("L5", 1800, 600, 1.8),
    gelap: (c) => 0.15 + 0.2 * u01(c.t, 3.4, 3.6),
    isi: (c) => {
      const laci = u01(c.t, 0.8, 1.4) * (1 - u01(c.t, 2.2, 2.7));
      const rebah = c.t > 4.0;
      return (
        <>
          <MejaKamar laci={laci} nyala={1 - u01(c.t, 3.4, 3.5)} />
          {rebah ? (
            <Rebah L="L5" spek={BAYU} x={REBAH[0]} y={REBAH[1]} s={REBAH[2]} t={c.T} />
          ) : (
            O("L5", BAYU, rangkai(c.t, [[0, { duduk: 1, tangan: [40, -40], tangan2: [30, -30] }], [0.6, { duduk: 1, condong: 30, tangan: [110, 30], tangan2: [30, -30] }], [2.4, { duduk: 1, condong: 20, tangan: [100, -30] }], [3.0, { duduk: 1, tangan: [40, -40] }]]), KASUR[0], KASUR[1], -1, c, { rim: RIM_MALAM, rimDari: -1 })
          )}
        </>
      );
    },
  },
  // ---------------- ADEGAN 3 ----------------
  {
    id: "3.1", baris: ["11"], latar: "L5", malam: true, kam: () => K("L5", 1880, 600, 1.8), gelap: () => 0.5,
    isi: (c) => {
      const getar = Math.sin(c.t * 60) * 3 * (c.t < 3.2 ? 1 : 0);
      const bangun = c.t > 3.0;
      return (
        <>
          <MejaKamar />
          {!bangun ? (
            <>
              <Rebah L="L5" spek={BAYU} x={REBAH[0]} y={REBAH[1]} s={REBAH[2]} t={c.T} />
              <rect x={HP_KASUR[0] + getar} y={HP_KASUR[1]} width={44} height={14} fill="#e9ebea" />
              {CahayaHP([HP_KASUR[0] + 22, HP_KASUR[1]], 140, 0.8, "s31")}
            </>
          ) : (
            O("L5", BAYU, campur({ duduk: 1, condong: 30, tangan: [40, -40] }, { ...P.bHp, duduk: 1 }, u01(c.t, 3.0, 4.0)), KASUR[0], KASUR[1], -1, c, { layar: 1, rim: RIM_MALAM, rimDari: -1 })
          )}
        </>
      );
    },
  },
  {
    id: "3.2", baris: ["12"], latar: "L5", malam: true, kam: () => K("L5", 1750, 600, 1.4),
    layar: (c) => ({ isi: { jenis: "chat", dari: "Bu Ratmi", pesan: [{ teks: "Mas, uangku sudah jadi?", masuk: true, t: 0.6, arwah: true }] }, kilas: u01(c.t, 0.5, 0.7) * (1 - u01(c.t, 1.3, 1.9)) }),
  },
  {
    id: "3.3", baris: ["13"], latar: "L5", malam: true, kam: () => K("L5", 1810, 560, 2.3), gelap: () => 0.35,
    isi: (c) => {
      const ketik = Math.sin(c.t * 18) * 4;
      const pos = tangan("L5", BAYU, { ...P.bHp, duduk: 1 }, KASUR[0], KASUR[1], -1, c.T);
      return (
        <>
          {CahayaHP(pos, 180, 0.7, "s33")}
          {O("L5", BAYU, { ...P.bHp, duduk: 1, tangan: [44 + ketik, -64] }, KASUR[0], KASUR[1], -1, c, { layar: 1, mulut: bicara(c, "13"), rim: RIM_MALAM, rimDari: -1 })}
        </>
      );
    },
  },
  {
    id: "3.4", baris: ["13a"], latar: "L5", malam: true, kam: () => K("L5", 1750, 600, 1.4),
    layar: (c) => ({
      isi: { jenis: "chat", dari: "Bu Ratmi", pesan: [{ teks: "Mas, uangku sudah jadi?", masuk: true, t: -1 }, { teks: "Bu? Ibu di mana sekarang?", masuk: false, t: -1, centang: 1 }, { teks: "Aku belum sampai rumah, Mas.", masuk: true, t: 1.0, arwah: true }] },
      kilas: u01(c.t, 0.9, 1.1) * (1 - u01(c.t, 1.7, 2.3)),
    }),
  },
  {
    id: "3.5", baris: ["13b"], latar: "L5", malam: true, kam: () => K("L5", 1810, 560, 2.3), gelap: () => 0.35,
    isi: (c) => {
      const geleng = Math.sin((c.t - c.w("13b").a) * 7) * 8 * u01(c.t, c.w("13b").a, c.w("13b").a + 0.3);
      return O("L5", BAYU, campur({ ...P.bHp, duduk: 1 }, { duduk: 1, tangan: [40, -30], tangan2: [30, -30], pegang: "hp", kepala: geleng }, u01(c.t, 0.2, 1.0)), KASUR[0], KASUR[1], -1, c, { layar: 1 - u01(c.t, 1, 1.5), mulut: bicara(c, "13b"), rim: RIM_MALAM, rimDari: -1 });
    },
  },
  {
    id: "3.6", baris: ["14"], latar: "L5", malam: true, gelap: (c) => 0.45 + 0.15 * u01(c.t, 0, 1),
    kam: (c) => KG({ cx: 1790, cy: 520, z: 2.3 }, { cx: 1790, cy: 520, z: 3.0 }, c.t / c.d),
    isi: (c) => O("L5", BAYU, { duduk: 1, tangan: [40, -30], tangan2: [30, -30], kepala: 6, bahu: 0.3 + Math.sin(c.t * 2) * 0.05 }, KASUR[0], KASUR[1], -1, c, { rim: RIM_MALAM, rimDari: -1 }),
  },
  // ---------------- ADEGAN 4 ----------------
  {
    id: "4.1", baris: ["14a"], latar: "L3o", masuk: "hitam", kabut: 0.45,
    // jalan di halaman, lalu CUT: Harjo sudah duduk di bangku (naik tangga tidak diperlihatkan)
    kam: (c) => potong("L3o", c, [1150, 600, 1.7], [[2.2, ...C_HARJO]]),
    isi: (c) => {
      const sudah = c.t >= 2.2;
      const x = lerp(700, 1300, u01(c.t, 0, 3.0));
      const duduk = u01(c.t, 2.2, 2.7);
      return (
        <>
          <BangkuTeras L="L3o" />
          {sudah
            ? O("L3o", HARJO, campur({ ...P.hDuduk, condong: 10, kepala: 10 }, { ...P.hDuduk, tangan: [40, -36], tangan2: [36, -40] }, duduk), BANGKU_TERAS[0], BANGKU_TERAS[1], 1, c)
            : O("L3o", HARJO, { ...P.hBerdiri, langkah: c.t * 4 }, x, 820, 1, c)}
        </>
      );
    },
  },
  {
    id: "4.2", baris: ["15", "16", "17"], latar: "L3o", kabut: 0.45, kam: (c) => liputan("L3o", c, { buka: LEBAR_TERAS, baris: [["15", C_HARJO], ["16", C_MBAH_PINTU], ["17", C_HARJO]], sela: DUA_BANGKU, tutup: LEBAR_TERAS }),
    isi: (c) => {
      const keluar = u01(c.t, c.w("16").a - 0.8, c.w("16").a);
      return (
        <>
          <BangkuTeras L="L3o" />
          {O("L3o", HARJO, { ...P.hDuduk, tangan: [44, -30 - bicara(c, "15", "17") * 10], tangan2: [36, -40], kepala: -4 }, BANGKU_TERAS[0], BANGKU_TERAS[1], 1, c, { mulut: bicara(c, "15", "17") })}
          <g opacity={keluar}>{O("L3o", MBAH, { tangan: [50, -60], tangan2: [30, -44] }, PINTU[0], PINTU[1], -1, c, { mulut: bicara(c, "16") })}</g>
          {O("L3o", BAYU, { kepala: 4, bahu: 0.3 }, HALAMAN_BAYU[0], HALAMAN_BAYU[1], 1, c)}
        </>
      );
    },
  },
  {
    id: "4.3", baris: ["17a", "17b"], latar: "L3o", kabut: 0.4, kam: (c) => liputan("L3o", c, { baris: [["17a", C_HARJO], ["17b", C_BAYU]], sela: DUA, tutup: DUA }),
    isi: (c) => (
      <>
        <BangkuTeras L="L3o" />
        {O("L3o", HARJO, { ...P.hDuduk, kepala: -8, tangan: [44, -30], tangan2: [36, -40] }, BANGKU_TERAS[0], BANGKU_TERAS[1], 1, c, { mulut: bicara(c, "17a") })}
        {O("L3o", BAYU, { kepala: 4 + 14 * u01(c.t, c.w("17b").b, c.w("17b").b + 0.6), bahu: 0.4 }, HALAMAN_BAYU[0], HALAMAN_BAYU[1], -1, c, { mulut: bicara(c, "17b") })}
      </>
    ),
  },
  {
    id: "4.4", baris: ["18"], latar: "L3o", kam: () => K("L3o", 1190, 560, 2.0),
    layar: (c) => ({ isi: { jenis: "jadul", ke: "Wawan", teks: "Wan, bapak di rumah Mbah Darmo. Lokasinya bapak kirim...", u: u01(c.t, 0.4, c.d - 0.6) } }),
  },
  {
    id: "4.5", baris: ["19"], latar: "L3o", kabut: 0.45, kam: (c) => liputan("L3o", c, { baris: [["19", C_MBAH_PINTU]], tutup: [1380, 560, 2.1] }),
    isi: (c) => {
      const kibas = Math.sin(c.t * 9) * (1 - u01(c.t, 1.2, 1.4));
      const mbahMasuk = u01(c.t, 1.6, 2.6);
      const harjoJalan = u01(c.t, 2.2, 4.4);
      const harjoHilang = u01(c.t, 4.4, 5.0);
      return (
        <>
          <BangkuTeras L="L3o" />
          <g opacity={1 - mbahMasuk}>{O("L3o", MBAH, { tangan: [70 + kibas * 20, -90], tangan2: [30, -44] }, PINTU[0] + 30 * mbahMasuk, PINTU[1], -1, c, { mulut: bicara(c, "19") })}</g>
          <g opacity={1 - harjoHilang}>{O("L3o", HARJO, harjoJalan > 0 ? { ...P.hBerdiri, langkah: harjoJalan < 1 ? c.t * 4 : undefined } : P.hDuduk, lerp(BANGKU_TERAS[0], PINTU[0], harjoJalan), BANGKU_TERAS[1], 1, c)}</g>
          {O("L3o", BAYU, { bahu: 0.4, kepala: 6 }, HALAMAN_BAYU[0], HALAMAN_BAYU[1], 1, c)}
        </>
      );
    },
  },
  {
    id: "4.6", baris: ["19a", "19b", "19c"], latar: "L3m", malam: true, kabut: 0.35,
    kam: (c) => KG({ cx: 1650, cy: 600, z: 1.6 }, { cx: 1860, cy: 500, z: 2.5 }, c.t / c.d), gelap: () => 0.2,
    isi: (c) => {
      const nyala = 1 - u01(c.t, c.d - 1.0, c.d - 0.85);
      const sodor = u01(c.t, c.w("19a").a, c.w("19a").a + 1.2);
      const minum = u01(c.t, c.w("19c").a, c.w("19c").a + 1.2);
      const kulai = u01(c.t, c.w("19c").b, c.d - 1.2);
      return (
        <>
          <Sinar x={JENDELA.x + JENDELA.w / 2} y={JENDELA.y + JENDELA.h / 2} r={170} o={0.7 * nyala} id="s46" />
          <JendelaKelambu {...JENDELA} nyala={nyala} sodor={sodor} minum={minum} kulai={kulai} id="jk46" />
          <BangkuTeras L="L3m" />
          {O("L3m", BAYU, { bahu: 0.5, kepala: -2 }, 1450, 820, 1, c)}
        </>
      );
    },
  },
  {
    id: "4.7", baris: ["20"], latar: "L3m", malam: true, kabut: 0.35, kam: () => K("L3m", 1200, 600, 1.6), gelap: () => 0.3,
    isi: (c) => {
      const a = u01(c.t, 0.8, 3.0);
      const b = u01(c.t, 4.6, 7.5);
      const x = lerp(lerp(1450, 1000, a), 300, b);
      const jalan = (a > 0 && a < 1) || (b > 0 && b < 1);
      return <><BangkuTeras L="L3m" />{O("L3m", BAYU, jalan ? { langkah: c.t * 3.6, bahu: 0.5 } : { bahu: 0.6, kepala: 8 }, x, 820 + 20 * a, -1, c)}</>;
    },
  },
  // ---------------- ADEGAN 5 ----------------
  {
    id: "5.1", baris: ["21"], latar: "L5", malam: true, kam: () => K("L5", 1780, 600, 1.8), gelap: () => 0.4,
    isi: (c) => (
      <>
        <MejaKamar />
        {O("L5", BAYU, rangkai(c.t, [[0, { duduk: 1, tangan: [44, -22], tangan2: [40, -26], kepala: 10, bahu: 0.4 }], [2.6, { duduk: 1, tangan: [44, -22], tangan2: [40, -26], kepala: -6, condong: 6 }], [4.6, { condong: 4, kepala: -4, tangan: [10, 18] }]]), KASUR[0], KASUR[1], -1, c, { rim: RIM_MALAM, rimDari: -1 })}
      </>
    ),
  },
  {
    id: "5.2", baris: [], min: 6, latar: "L4m", malam: true, kabut: 0.45,
    kam: (c) => KG({ cx: 800, cy: 640, z: 1.3 }, { cx: 1000, cy: 640, z: 1.3 }, c.t / c.d),
    isi: (c) => {
      const k = u01(c.t, 0.1, c.d - 0.6);
      const mx = lerp(1560, 1430, c.t / c.d);
      const pm: Pose = { ...P.mLentera, langkah: c.t * 4 };
      const h = tangan("L4m", MBAH, pm, mx, 790, -1, c.T);
      return (
        <>
          {O("L4m", MBAH, pm, mx, 790, -1, c, { rim: RIM_LENTERA, rimDari: -1 })}
          <Sinar x={h[0]} y={h[1] + 8} r={90} o={0.9} id="s52" />
          {O("L4m", BAYU, campur({ langkah: k > 0 && k < 1 ? c.t * 4 : undefined, condong: 6, bahu: 0.3 }, P.bIntip, u01(c.t, c.d - 1, c.d - 0.2)), lerp(-80, POHON_BAYU[0], k), POHON_BAYU[1], 1, c, { rim: RIM_BULAN, rimDari: 1, rimTebal: 3 })}
          <SemakIntip t={c.T} />
        </>
      );
    },
  },
  {
    id: "5.3", baris: ["22"], latar: "L4m", malam: true, kabut: 0.45, kam: () => K("L4m", 1150, 620, 1.1),
    isi: (c) => {
      const k = u01(c.t, 0.2, c.d - 1.8);
      const mx = lerp(2150, LUBANG[0] + 80, k);
      const my = lerp(870, LUBANG[1] - 6, k);
      const pm: Pose = { ...P.mSeret, langkah: k > 0 && k < 1 ? c.t * 3.6 : undefined };
      const s = skala("L4m", my, MBAH.tinggi);
      const h = tangan("L4m", MBAH, pm, mx, my, -1, c.T);
      const jatuh = u01(c.t, c.d - 1.6, c.d - 0.8);
      return (
        <>
          <Lubang x={LUBANG[0]} y={LUBANG[1]} s={skala("L4m", LUBANG[1]) * 1.05} tutup={0} />
          <Sinar x={LUBANG[0] + 150} y={LUBANG[1] - 20} r={260} o={0.85} id="s53" />
          <g transform={`translate(${LUBANG[0] + 150} ${LUBANG[1] - 36 * skala("L4m", LUBANG[1])}) scale(${skala("L4m", LUBANG[1]) * 1.1})`}>
            <Lentera isi={WARNA.siluet} nyala={1} />
          </g>
          {jatuh < 1 ? <Buntalan x={jatuh > 0 ? LUBANG[0] - 90 : h[0] + 4} y={jatuh > 0 ? LUBANG[1] - 6 + 30 * jatuh : my - 18 * s} s={s * 1.15} arah={1} miring={-6 * (1 - jatuh)} /> : null}
          {O("L4m", MBAH, pm, mx, my, -1, c, { rim: RIM_LENTERA, rimDari: 1, rimTebal: 4 })}
          {O("L4m", BAYU, P.bIntip, POHON_BAYU[0], POHON_BAYU[1], 1, c, { rim: RIM_BULAN, rimDari: 1, rimTebal: 3 })}
          <SemakIntip t={c.T} />
        </>
      );
    },
  },
  {
    id: "5.4", baris: [], min: 7.5, latar: "L4m", malam: true, kabut: 0.45, kam: () => K("L4m", 1640, 780, 1.35),
    isi: (c) => {
      let pose: Pose;
      if (c.t < 3.3) pose = campur(P.mCangkulNaik, P.mCangkulTurun, (Math.sin(c.t * 3.4 - Math.PI / 2) + 1) / 2);
      else pose = rangkai(c.t, [[3.3, P.mTancap], [4.9, { ...P.mTancap, tangan: [80, 40] }], [5.5, P.mAngkatLentera]]);
      const pegang = c.t > 5.2;
      if (c.t > 5.8) pose = { ...pose, tangan: [lerp(118, 34, u01(c.t, 6.0, 7.3)), lerp(-92, -112, u01(c.t, 6.0, 7.3))] };
      const mx = LUBANG[0] - 110;
      const my = LUBANG[1] - 4;
      const h = tangan("L4m", MBAH, { ...pose, pegang: "lentera" }, mx, my, 1, c.T);
      const pos = pegang ? { x: h[0], y: h[1] + 18 } : { x: LUBANG[0] + 150, y: LUBANG[1] - 20 };
      const terang = u01(c.t, 5.4, 6.2);
      return (
        <>
          <defs>
            <radialGradient id="t54">
              <stop offset="0" stopColor="#fff" stopOpacity={1} />
              <stop offset="0.6" stopColor="#fff" stopOpacity={0.5} />
              <stop offset="1" stopColor="#fff" stopOpacity={0} />
            </radialGradient>
            <mask id="m54" maskUnits="userSpaceOnUse" x={0} y={0} width={LEBAR} height={1080}>
              <rect x={0} y={0} width={LEBAR} height={1080} fill="#fff" opacity={0.04} />
              <circle cx={pos.x} cy={pos.y} r={260 + 420 * terang} fill="url(#t54)" opacity={terang} />
            </mask>
          </defs>
          <Sinar x={pos.x} y={pos.y} r={300 + 200 * terang} o={0.85} id="s54" />
          <g mask="url(#m54)">
            <Barisan termuda={false} />
          </g>
          <Lubang x={LUBANG[0]} y={LUBANG[1]} s={skala("L4m", LUBANG[1]) * 1.05} tutup={u01(c.t, 0.3, 3.2)} />
          {u01(c.t, 3.7, 4.5) > 0 ? <Bibit x={LUBANG[0]} y={LUBANG[1] + 2} h={64 * u01(c.t, 3.7, 4.5)} /> : null}
          {!pegang ? (
            <g transform={`translate(${LUBANG[0] + 150} ${LUBANG[1] - 36 * skala("L4m", LUBANG[1])}) scale(${skala("L4m", LUBANG[1]) * 1.1})`}>
              <Lentera isi={WARNA.siluet} nyala={1} />
            </g>
          ) : null}
          {O("L4m", MBAH, { ...pose, pegang: pegang ? "lentera" : pose.pegang }, mx, my, 1, c, { rim: RIM_LENTERA, rimDari: 1, rimTebal: 4 })}
          <Sinar x={pos.x} y={pos.y} r={110} o={0.9} id="s54b" />
        </>
      );
    },
  },
  {
    id: "5.5", baris: ["23"], latar: "L4m", malam: true, kabut: 0.45,
    kam: () => K("L4m", LUBANG[0] - 80, LUBANG[1] - 4 - 215 * skala("L4m", LUBANG[1] - 4), 2.5),
    isi: (c) => {
      const toleh = u01(c.t, 0.4, 1.1);
      const pose: Pose = { ...P.mAngkatLentera, tangan: [44, -108], balik: toleh, kepala: -2 - 4 * toleh };
      const mx = LUBANG[0] - 110;
      const my = LUBANG[1] - 4;
      const h = tangan("L4m", MBAH, pose, mx, my, 1, c.T);
      return (
        <>
          <Sinar x={h[0]} y={h[1] + 18} r={380} o={0.85} id="s55" />
          <Barisan termuda />
          {O("L4m", MBAH, pose, mx, my, 1, c, { rim: RIM_LENTERA, rimDari: 1, rimTebal: 4, mulut: bicara(c, "23") })}
          <Sinar x={h[0]} y={h[1] + 18} r={110} o={0.9} id="s55b" />
        </>
      );
    },
  },
  {
    id: "5.6", baris: ["24"], latar: "L4m", malam: true, kabut: 0.3,
    kam: (c) => {
      const s = skala("L4m", POHON_BAYU[1]);
      const w = { cx: POHON_BAYU[0] + 30 * s, cy: POHON_BAYU[1] - 262 * s };
      return KG({ ...w, z: 2.6 }, { ...w, z: 3.4 }, c.t / c.d);
    },
    isi: (c) => {
      const p = rangkai(c.t, [[0, P.bIntip], [0.4, P.bTutupMulut], [4.5, P.bTahan], [c.d - 2, P.bTutupMulut]]);
      return (
        <>
          {O("L4m", BAYU, { ...p, bahu: (p.bahu ?? 0) + Math.sin(c.t * 5.5) * 0.12 * (1 - u01(c.t, 3, 7)) }, POHON_BAYU[0], POHON_BAYU[1], 1, c, { rim: RIM_BULAN, rimDari: 1, rimTebal: 3 })}
          <SemakIntip t={c.T} />
        </>
      );
    },
  },
  // ---------------- ADEGAN 6 ----------------
  {
    id: "6.1", baris: ["25"], latar: "L5", malam: true, masuk: "hitam", kam: () => K("L5", 1880, 600, 1.8), gelap: () => 0.25,
    isi: (c) => {
      const kedip = Math.max(0, Math.sin(c.t * 5)) ** 3;
      return (
        <>
          {/* lampu tidur menyala merah; HP bergetar di meja */}
          <MejaKamar nyala={1} />
          <Rebah L="L5" spek={BAYU} x={REBAH[0]} y={REBAH[1]} s={REBAH[2]} t={c.T} meringkuk />
          <Selimut x={1800} y={716} w={430} tinggi={56} />
          <rect x={HP_MEJA[0] + Math.sin(c.t * 60) * 3} y={HP_MEJA[1]} width={40} height={10} rx={2} fill={kedip > 0.3 ? BIRU_ARWAH : "#e9ebea"} />
          {CahayaHP([HP_MEJA[0] + 20, HP_MEJA[1]], 200, 0.5 + 0.4 * kedip, "s61", kedip > 0.3)}
        </>
      );
    },
  },
  {
    id: "6.2", baris: ["26", "27"], latar: "L5", malam: true, kam: () => K("L5", 1800, 640, 1.45),
    layar: (c) => {
      const p = [
        { dari: "Bu Warsih", teks: "Mas, uangku sudah jadi?", t: c.w("26").a },
        { dari: "Pak Slamet", teks: "Mas, kok aku belum pulang?", t: c.w("27").a },
        { dari: "Mas Joko", teks: "Mas...", t: c.w("27").b - 0.4 },
      ];
      const kilas = Math.max(...p.map((x) => u01(c.t, x.t, x.t + 0.15) * (1 - u01(c.t, x.t + 0.6, x.t + 1.1))));
      return { isi: { jenis: "tumpuk", pesan: p }, kilas };
    },
  },
  {
    id: "6.3", baris: ["27a"], latar: "L5", malam: true, kam: () => K("L5", 1810, 560, 2.3), gelap: () => 0.35,
    isi: (c) => {
      const geleng = Math.sin(c.t * 7) * 9 * u01(c.t, 0.3, 0.6);
      const pos = tangan("L5", BAYU, { ...P.bHp, duduk: 1 }, KASUR[0], KASUR[1], -1, c.T);
      return (
        <>
          {CahayaHP(pos, 180, 0.7, "s63")}
          {O("L5", BAYU, { ...P.bHp, duduk: 1, kepala: 16 + geleng }, KASUR[0], KASUR[1], -1, c, { layar: 1, mulut: bicara(c, "27a"), rim: RIM_MALAM, rimDari: -1 })}
        </>
      );
    },
  },
  {
    id: "6.4", baris: ["28"], latar: "L5", malam: true, kam: () => K("L5", 1800, 640, 1.45),
    layar: (c) => ({ isi: { jenis: "chat", dari: "Pak Sugeng", pesan: [{ teks: "Mas, anakku nyariin.", masuk: true, t: 0.4, arwah: true }] }, kilas: u01(c.t, 0.3, 0.5) * (1 - u01(c.t, 1.1, 1.7)) }),
  },
  {
    id: "6.5", baris: ["28a", "28b"], latar: "L5", malam: true, kam: () => K("L5", 1500, 600, 1.3), gelap: () => 0.4,
    isi: (c) => {
      const bangkit = u01(c.t, 0.2, 1.4);
      const biru = u01(c.t, c.w("28b").a - 0.1, c.w("28b").a + 0.1) * (1 - u01(c.t, c.w("28b").b, c.w("28b").b + 0.5));
      const gemetar = Math.sin(c.t * 40) * 3;
      return (
        <>
          <MejaKamar nyala={1} />
          <rect x={HP_MEJA[0]} y={HP_MEJA[1]} width={40} height={10} rx={2} fill={biru > 0.2 ? BIRU_ARWAH : "#1a1b1d"} />
          {biru > 0 ? CahayaHP([HP_MEJA[0] + 20, HP_MEJA[1]], 300, biru, "s65", true) : null}
          {O("L5", BAYU, bangkit < 1 ? campur({ duduk: 1 }, {}, bangkit) : { tangan: [40 + gemetar, -40], tangan2: [36, -36 + gemetar], kepala: -4 }, lerp(KASUR[0], 1000, u01(c.t, 1.0, 2.2)), lerp(KASUR[1], 960, u01(c.t, 1.0, 2.2)), -1, c, { mulut: bicara(c, "28a"), rim: RIM_MALAM, rimDari: -1 })}
        </>
      );
    },
  },
  {
    id: "6.6", baris: ["29"], latar: "L5", malam: true,
    kam: (c) => (c.t < 5 ? K("L5", 1800, 640, 1.45) : KG({ cx: 1300, cy: 560, z: 1.5 }, { cx: 520, cy: 420, z: 1.9 }, u01(c.t, 5, 8))),
    gelap: () => 0.35,
    layar: (c) => (c.t < 5 ? { isi: { jenis: "catatan", nama: [...NAMA9, "Pak Harjo"], sorot: Math.floor(u01(c.t, 0.5, 4) * 9) } } : null),
    isi: (c) => {
      if (c.t < 5) return null;
      const ketuk = c.t > 9 ? Math.floor((c.t - 9) / 0.55) : -1;
      const g = ketuk >= 0 && ketuk < 9 && (c.t - 9) % 0.55 < 0.08 ? 2 : 0;
      return <rect x={127 + g} y={167} width={273} height={480} fill="none" stroke="#000" strokeWidth={g ? 4 : 0} />;
    },
  },
  // ---------------- ADEGAN 7 ----------------
  {
    id: "7.1", baris: ["30"], latar: "L6", masuk: "hitam", kabut: 0.4, kam: () => K("L6", 1250, 660, 1.5),
    isi: (c) => {
      const k = u01(c.t, 0, 2.6);
      const endus = Math.sin(c.t * 6) * 4 * u01(c.t, 2.6, 3);
      return (
        <>
          {O("L6", MBAH, k < 1 ? { ...P.mTasbih, langkah: c.t * 3.8 } : { ...P.mTasbih, kepala: -14 + endus }, lerp(2350, 1650, k), 1000, -1, c, { mulut: bicara(c, "30") })}
          <g opacity={u01(c.t, 1.5, 2.3)}>{O("L6", BAYU, { kepala: 2 }, 720, 985, 1, c)}</g>
        </>
      );
    },
  },
  {
    id: "7.2", baris: ["31", "31a", "31b"], latar: "L6", kabut: 0.4, kam: (c) => liputan("L6", c, { buka: [1200, 660, 1.6], baris: [["31", [960, 660, 2.4]], ["31a", [1440, 660, 2.4]], ["31b", [960, 660, 2.4]]], sela: [1200, 680, 1.8] }),
    isi: (c) => {
      const gemetar = Math.sin(c.t * 40) * 3 * (c.t > c.w("31b").a ? 1 : 0);
      return (
        <>
          {O("L6", BAYU, { tangan: [50 + gemetar, -60], tangan2: [30, -40], kepala: 4 }, 900, 990, 1, c, { mulut: bicara(c, "31", "31b") })}
          {O("L6", MBAH, { ...P.mTasbih, kepala: -4 }, 1500, 1000, -1, c, { mulut: bicara(c, "31a") })}
        </>
      );
    },
  },
  {
    id: "7.3", baris: ["32"], latar: "L6", kabut: 0.3,
    kam: (c) => {
      const s = skala("L6", 1000, MBAH.tinggi) * MBAH.tinggi;
      const w = { cx: 1500 - 30 * s, cy: 1000 - 250 * s };
      return KG({ ...w, z: 2.2 }, { ...w, z: 3.3 }, c.t / c.d);
    },
    isi: (c) => O("L6", MBAH, { ...P.mTasbih, kepala: -6 }, 1500, 1000, -1, c, { mulut: bicara(c, "32") }),
  },
  {
    id: "7.4", baris: ["33"], latar: "L6", kabut: 0.4, kam: () => K("L6", 820, 620, 1.6), gelap: (c) => 0.75 * u01(c.t, 1, c.d - 1),
    isi: (c) => {
      // duduk di bangku teras yang ada di gambar (x 680-907, lantai teras y 800)
      const pos = tangan("L6", BAYU, { ...P.bHp, duduk: 1 }, 760, 808, 1, c.T);
      return (
        <>
          {CahayaHP(pos, 200, 0.3 + 0.6 * u01(c.t, 2, c.d - 1), "s74")}
          {O("L6", BAYU, { ...P.bHp, duduk: 1 }, 760, 808, 1, c, { layar: 1 })}
        </>
      );
    },
  },
  {
    id: "7.5", baris: ["34", "34a"], latar: "L5", malam: true, kam: () => K("L5", 1700, 600, 1.4),
    layar: (c) => ({ isi: { jenis: "pin", dari: "+62 812-xxxx", teks: ["Mas, bapak saya terakhir di lokasi ini. Mas yang antar, kan?", "Kalau Mas gak jawab, besok saya datang bawa polisi."] } }),
  },
  {
    id: "7.6", baris: ["34b"], latar: "L5", malam: true, kam: () => K("L5", 1850, 600, 1.8), gelap: () => 0.4,
    isi: (c) => {
      const getar = c.w("34b").a + 5.5;
      const biru = u01(c.t, getar, getar + 0.1) * (1 - u01(c.t, getar + 0.9, getar + 1.5));
      const kemas = c.t < getar;
      return (
        <>
          <MejaKamar />
          <rect x={MEJA[0] - 40 + (biru > 0 ? Math.sin(c.t * 60) * 3 : 0)} y={MEJA[1] - 200} width={34} height={10} fill={biru > 0.2 ? BIRU_ARWAH : "#1a1b1d"} />
          {biru > 0 ? CahayaHP([MEJA[0] - 23, MEJA[1] - 195], 260, biru, "s76", true) : null}
          <rect x={2120} y={640} width={150} height={62} rx={12} fill={WARNA_WAKTU.malam.siluet} />
          {O("L5", BAYU, kemas ? { duduk: 1, condong: 24, tangan: [90 + Math.sin(c.t * 3) * 20, 20], tangan2: [70, 10], kepala: 14 } : campur({ duduk: 1, condong: 24, kepala: 14 }, { duduk: 1, kepala: -10, bahu: 0.7, tangan: [40, -20], tangan2: [30, -24] }, u01(c.t, getar, getar + 1.2)), KASUR[0], KASUR[1], -1, c, { rim: RIM_MALAM, rimDari: -1 })}
        </>
      );
    },
  },
  // ---------------- ADEGAN 8 ----------------
  {
    id: "8.1", baris: ["35"], latar: "L4m", malam: true, kabut: 0.45,
    kam: (c) => KG({ cx: 900, cy: 640, z: 1.2 }, { cx: 1250, cy: 640, z: 1.2 }, c.t / c.d),
    isi: (c) => {
      const k = u01(c.t, 0.2, c.d - 1);
      const x = lerp(-80, BAYU_KEBUN[0], k);
      const pb: Pose = { langkah: k > 0 && k < 1 ? c.t * 3.6 : undefined, tangan: [80, -70], tangan2: [10, 14], pegang: "hp" };
      const h = tangan("L4m", BAYU, pb, x, BAYU_KEBUN[1], 1, c.T);
      const nyala = u01(c.t, 0.3, 0.35);
      return (
        <>
          <Senter dari={h} ke={[1850, 930]} lebar={220} o={nyala} />
          <defs>
            <mask id="m81" maskUnits="userSpaceOnUse" x={0} y={0} width={LEBAR} height={1080}>
              <rect width={LEBAR} height={1080} fill="#fff" opacity={0.05} />
              <path d={`M ${h[0]} ${h[1]} L 1850 700 L 2300 1000 L 1600 1080 Z`} fill="#fff" opacity={nyala} />
            </mask>
          </defs>
          <g mask="url(#m81)">
            <Barisan gundukan />
          </g>
          {O("L4m", BAYU, pb, x, BAYU_KEBUN[1], 1, c, { layar: nyala, rim: RIM_BULAN, rimDari: 1 })}
        </>
      );
    },
  },
  {
    id: "8.2", baris: ["35a"], min: 22, latar: "L4m", malam: true, kabut: 0.55, kam: () => K("L4m", 1500, 620, 1.05),
    isi: (c) => {
      const muncul = [1.0, 5.0, 9.0, 10.5, 12.0, 13.5, 15.0, 16.5, 18.0];
      const kilas = Math.max(...muncul.map((m) => u01(c.t, m, m + 0.08) * (1 - u01(c.t, m + 0.4, m + 0.8))));
      const pb: Pose = { tangan: [70, -60], tangan2: [10, 14], pegang: "hp" };
      const h = tangan("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c.T);
      return (
        <>
          <Senter dari={h} ke={[1900, 940]} lebar={220} o={0.8} />
          <Barisan gundukan />
          {muncul.map((m, i) => {
            const o = u01(c.t, m, m + 0.5);
            if (o <= 0) return null;
            if (i === 8) return <g key={i} opacity={o}>{O("L4m", HARJO, { kepala: 22, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }, LUBANG[0] + 46, LUBANG[1], -1, c)}</g>;
            const [x, y] = BARISAN[i];
            return <g key={i} opacity={o}>{O("L4m", SOSOK[i % SOSOK.length], { kepala: 24, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }, x + 34, y, -1, c)}</g>;
          })}
          {CahayaHP([h[0], h[1]], 260 + 300 * kilas, 0.4 + 0.6 * kilas, "s82", kilas > 0.1)}
          {O("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { layar: 1, warnaLayar: kilas > 0.1 ? BIRU_ARWAH : undefined, rim: RIM_BULAN, rimDari: 1 })}
        </>
      );
    },
  },
  {
    id: "8.3", baris: ["35b"], latar: "L4m", malam: true, kabut: 0.6,
    kam: (c) => {
      const s = skala("L4m", LUBANG[1], HARJO.tinggi) * HARJO.tinggi;
      const w = { cx: LUBANG[0] + 46, cy: LUBANG[1] - 220 * s };
      return KG({ ...w, z: 2.4 }, { ...w, z: 3.3 }, c.t / c.d);
    },
    isi: (c) => (
      <>
        <Sinar x={LUBANG[0] + 46} y={LUBANG[1] - 120} r={260} o={0.35} id="s83" warna="#dfe3e4" />
        <Barisan gundukan />
        {O("L4m", HARJO, { kepala: 22, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }, LUBANG[0] + 46, LUBANG[1], -1, c)}
      </>
    ),
  },
  {
    id: "8.4", baris: ["35c"], latar: "L4m", malam: true, kabut: 0.45, kam: () => K("L4m", BAYU_KEBUN[0] + 60, 700, 2.1),
    isi: (c) => {
      const sentak = u01(c.t, 0.2, 0.35);
      return O("L4m", BAYU, campur({ tangan: [70, -60], tangan2: [10, 14], pegang: "hp", kepala: 10 }, { tangan: [40, -40], tangan2: [20, 0], pegang: "hp", kepala: -12, condong: -8 }, sentak), BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { layar: 1, rim: RIM_BULAN, rimDari: 1 });
    },
  },
  {
    id: "8.5", baris: ["36"], latar: "L4m", malam: true, kabut: 0.5, kam: () => K("L4m", 1500, 680, 1.35),
    isi: (c) => (
      <>
        <Barisan gundukan />
        {BARISAN.map(([x, y], i) => <g key={i}>{O("L4m", SOSOK[i % SOSOK.length], { kepala: 24, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }, x + 34, y, -1, c)}</g>)}
        {O("L4m", HARJO, { kepala: 22, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }, LUBANG[0] + 46, LUBANG[1], -1, c)}
        {O("L4m", BAYU, { jongkok: 0.85, condong: 18, tangan: [70, -90], tangan2: [66, -96], kepala: 14, bahu: 0.6 + Math.sin(c.t * 9) * 0.08 }, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { mulut: bicara(c, "36"), rim: RIM_BULAN, rimDari: 1 })}
      </>
    ),
  },
  {
    id: "8.6", baris: ["36a"], latar: "L4m", malam: true, kabut: 0.5, kam: () => K("L4m", 1600, 680, 1.15),
    isi: (c) => {
      const k = u01(c.t, 0.3, c.d - 0.3);
      const mx = lerp(2700, 2050, k);
      const pm: Pose = { ...P.mLentera, langkah: c.t * 3.4 };
      const h = tangan("L4m", MBAH, pm, mx, 930, -1, c.T);
      return (
        <>
          <Sinar x={h[0]} y={h[1] + 14} r={360} o={0.85} id="s86" />
          <Barisan gundukan />
          {O("L4m", MBAH, pm, mx, 930, -1, c, { rim: RIM_LENTERA, rimDari: -1 })}
          {O("L4m", BAYU, { jongkok: 0.85, condong: 18, tangan: [70, -90], tangan2: [66, -96], kepala: 14, bahu: 0.6 }, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { rim: RIM_BULAN, rimDari: 1 })}
          <Sinar x={h[0]} y={h[1] + 14} r={100} o={0.9} id="s86b" />
        </>
      );
    },
  },
  {
    id: "8.7", baris: ["36b"], latar: "L4m", malam: true, kabut: 0.5,
    kam: () => K("L4m", 2030, 930 - 215 * skala("L4m", 930), 2.3),
    isi: (c) => {
      const pm: Pose = { ...P.mAngkatLentera, tangan: [70, -100], kepala: -4 };
      const h = tangan("L4m", MBAH, pm, 2050, 930, -1, c.T);
      return (
        <>
          <Sinar x={h[0]} y={h[1] + 18} r={340} o={0.85} id="s87" />
          {O("L4m", MBAH, pm, 2050, 930, -1, c, { rim: RIM_LENTERA, rimDari: -1, rimTebal: 4, mulut: bicara(c, "36b") })}
          <Sinar x={h[0]} y={h[1] + 18} r={100} o={0.9} id="s87b" />
        </>
      );
    },
  },
  {
    id: "8.8", baris: ["36d"], latar: "L4m", malam: true, kabut: 0.5, kam: () => K("L4m", 1700, 680, 1.25),
    isi: (c) => {
      const mundur = u01(c.t, c.w("36d").b - 0.6, c.d);
      const mx = lerp(1950, 2750, mundur);
      const endus = Math.sin(c.t * 6) * 5 * (1 - mundur);
      const pm: Pose = mundur > 0 ? { ...P.mLentera, langkah: -c.t * 3, kepala: 6 } : { ...P.mAngkatLentera, tangan: [60, -96], kepala: -10 + endus };
      const h = tangan("L4m", MBAH, pm, mx, 930, -1, c.T);
      return (
        <>
          <Sinar x={h[0]} y={h[1] + 16} r={320} o={0.85} id="s88" />
          <Barisan gundukan />
          {O("L4m", MBAH, pm, mx, 930, -1, c, { rim: RIM_LENTERA, rimDari: -1, mulut: bicara(c, "36d") })}
          {O("L4m", BAYU, { jongkok: 0.85, condong: 18, tangan: [70, -90], tangan2: [66, -96], kepala: 14, bahu: 0.6 }, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { rim: RIM_BULAN, rimDari: 1 })}
          <Sinar x={h[0]} y={h[1] + 16} r={100} o={0.9} id="s88b" />
        </>
      );
    },
  },
  {
    id: "8.9", baris: ["36e"], latar: "L4m", malam: true, kabut: 0.45, kam: () => K("L4m", BAYU_KEBUN[0] + 60, 760, 2.1),
    isi: (c) => {
      const mati = u01(c.t, c.w("36e").b - 1.2, c.w("36e").b - 1.15);
      const pb: Pose = { jongkok: 0.85, condong: 10, tangan: [60, -110], tangan2: [40, -80], pegang: "hp", kepala: 14 };
      const h = tangan("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c.T);
      return (
        <>
          <Senter dari={h} ke={[1900, 940]} lebar={220} o={0.8 * (1 - mati)} />
          {O("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { layar: 1, rim: RIM_BULAN, rimDari: 1 })}
        </>
      );
    },
  },
  {
    id: "8.10", baris: ["36f"], latar: "L4m", malam: true, kam: () => K("L4m", BAYU_KEBUN[0], 700, 1.6),
    layar: () => ({ isi: { jenis: "panggil", nama: "Wawan" } }),
  },
  {
    id: "8.11", baris: ["37"], latar: "L4m", malam: true, kabut: 0.6, kam: () => K("L4m", 1350, 720, 1.7),
    isi: (c) => {
      const pb: Pose = { jongkok: 0.85, condong: 10, tangan: [40, -120], tangan2: [30, -90], pegang: "hp", kepala: 2 };
      const h = tangan("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c.T);
      return (
        <>
          <Sinar x={LUBANG[0] + 46} y={LUBANG[1] - 120} r={300} o={0.45} id="s811" warna="#dfe3e4" />
          <Barisan gundukan />
          {O("L4m", HARJO, { kepala: 22, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }, LUBANG[0] + 46, LUBANG[1], -1, c)}
          {CahayaHP(h, 220, 0.7, "s811b")}
          {O("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { layar: 1, rim: RIM_BULAN, rimDari: 1 })}
        </>
      );
    },
  },
  {
    id: "8.12", baris: ["38"], latar: "L4m", malam: true, kabut: 0.4,
    kam: (c) => {
      const s = skala("L4m", BAYU_KEBUN[1]);
      const w = { cx: BAYU_KEBUN[0] + 40 * s, cy: BAYU_KEBUN[1] - 200 * s };
      return KG({ ...w, z: 2.4 }, { ...w, z: 3.3 }, c.t / c.d);
    },
    isi: (c) => {
      const pb: Pose = { jongkok: 0.85, condong: 6, tangan: [30, -150], tangan2: [30, -90], pegang: "hp", kepala: -4 };
      const h = tangan("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c.T);
      return (
        <>
          {CahayaHP(h, 200, 0.7, "s812")}
          {O("L4m", BAYU, pb, BAYU_KEBUN[0], BAYU_KEBUN[1], 1, c, { layar: 1, mulut: bicara(c, "38"), rim: RIM_BULAN, rimDari: 1 })}
        </>
      );
    },
  },
  // ---------------- ADEGAN 9 ----------------
  {
    id: "9.1", baris: ["39"], latar: "L4p", masuk: "kabut", kabut: 0.5, kam: (c) => KG({ cx: 1300, cy: 640, z: 1.1 }, { cx: 1450, cy: 640, z: 1.15 }, c.t / c.d),
    isi: (c) => {
      const k = u01(c.t, 0.4, 4.5);
      const tunjuk = Math.floor(u01(c.t, c.w("39").a, c.w("39").b) * 9);
      const tx = tunjuk < 8 ? BARISAN[tunjuk][0] : LUBANG[0];
      const ang = Math.atan2(-120, tx - 900);
      return (
        <>
          <Barisan gundukan />
          {[0, 1, 2].map((i) => <g key={i}>{O("L4p", POLISI, { langkah: k < 1 ? c.t * 3.8 + i : undefined }, lerp(2800 + i * 120, 1750 + i * 140, k), 990 + i * 12, -1, c)}</g>)}
          {O("L4p", WAWAN, { langkah: k < 1 ? c.t * 3.8 : undefined }, lerp(2700, 1650, k), 1010, -1, c)}
          {O("L4p", BAYU, { tangan: [110 * Math.cos(ang) + 40, -120 + 60 * Math.sin(ang)], tangan2: [-4, 20], kepala: 4, bahu: 0.4 }, 900, 1010, 1, c, { mulut: bicara(c, "39") })}
        </>
      );
    },
  },
  {
    id: "9.2", baris: ["40", "41"], latar: "L4p", kabut: 0.4, kam: () => K("L4p", 1300, 640, 1.7),
    isi: (c) => (
      <>
        <Barisan gundukan />
        {O("L4p", WAWAN, { tangan: [30, -10], tangan2: [20, 0], kepala: 4 }, 1500, 1010, -1, c, { mulut: bicara(c, "40") })}
        {O("L4p", BAYU, c.t > c.w("41").a ? { tangan: [120, -40], tangan2: [-4, 20], kepala: 10 } : { kepala: 8, bahu: 0.4 }, 1100, 1010, 1, c, { mulut: bicara(c, "41") })}
      </>
    ),
  },
  {
    id: "9.3", baris: [], min: 5, latar: "L4p", kabut: 0.4, kam: (c) => KG({ cx: 1500, cy: 720, z: 1.6 }, { cx: LUBANG[0] + 40, cy: 840, z: 2.6 }, c.t / c.d),
    isi: (c) => (
      <>
        <Barisan gundukan />
        {O("L4p", POLISI, { ...campur(P.mCangkulNaik, P.mCangkulTurun, (Math.sin(c.t * 3.2) + 1) / 2), pegang: "cangkul" }, LUBANG[0] + 200, LUBANG[1] + 10, -1, c)}
        {O("L4p", WAWAN, { tangan: [30, -10], tangan2: [20, 0], kepala: 10 }, 1800, 1000, -1, c)}
      </>
    ),
  },
  {
    id: "9.4", baris: ["41a", "41b"], latar: "L4p", kabut: 0.4, kam: () => K("L4p", 1300, 640, 1.7),
    isi: (c) => (
      <>
        <Barisan gundukan />
        {O("L4p", WAWAN, { tangan: [26, 10], tangan2: [20, 8], kepala: -2, condong: 4 }, 1500, 1010, -1, c, { mulut: bicara(c, "41a") })}
        {O("L4p", BAYU, { kepala: 18, bahu: 0.7 }, 1100, 1010, 1, c, { mulut: bicara(c, "41b") })}
      </>
    ),
  },
  {
    id: "9.5", baris: ["42"], latar: "L3p", kabut: 0.4, kam: (c) => potong("L3p", c, [1700, 560, 2.6], [[3.0, 1300, 620, 1.5]]),
    isi: (c) => {
      const buka = u01(c.t, 0.6, 1.4);
      const k = u01(c.t, 3.0, c.d);
      const sP = skala("L3p", TERAS);
      return (
        <>
          <BangkuTeras L="L3p" />
          {/* silang-larut dari peti tertutup ke peti terbuka */}
          {buka > 0.4 ? <Benda nama="peti-buka" waktu="pagi" x={PETI[0]} y={PETI[1]} w={PETI_W * 0.98} o={u01(buka, 0.4, 0.7)} /> : null}
          {buka < 0.8 ? (
            <g opacity={1 - u01(buka, 0.5, 0.8)}><Benda nama="peti-tutup" waktu="pagi" x={PETI[0]} y={PETI[1]} w={PETI_W} /></g>
          ) : null}
          <UangMainan x={PETI[0]} y={PETI[1]} s={sP * 0.5} u={u01(c.t, 1.2, 3.5)} />
          {O("L3p", POLISI, { condong: 20, tangan: [70, -40], tangan2: [60, -50] }, PETI[0] - 90, TERAS, 1, c)}
          {[0, 1].map((i) => <g key={i}>{O("L3p", POLISI, { langkah: c.t * 3.6, tangan: [60, -80], tangan2: [50, -80] }, lerp(2700, 300, k) + i * 360, 960, -1, c)}</g>)}
          <Tandu x={lerp(2700, 300, k) + 180} y={960 - 150 * skala("L3p", 960)} s={skala("L3p", 960) * 1.1} />
        </>
      );
    },
  },
  {
    id: "9.6", baris: ["42a"], latar: "L3p", kabut: 0.4, kam: (c) => K("L3p", lerp(1150, 2300, u01(c.t, 0.3, c.d)), 640, 1.9),
    isi: (c) => {
      const k = u01(c.t, 0.3, c.d);
      const x = lerp(1150, 2300, k);
      return (
        <>
          <BangkuTeras L="L3p" />
          <Benda nama="peti-buka" waktu="pagi" x={PETI[0]} y={PETI[1]} w={PETI_W * 0.98} />
          {O("L3p", POLISI, { langkah: c.t * 3.4 }, x - 170, 900, 1, c)}
          {O("L3p", MBAH, { langkah: c.t * 3.4, tangan: [10, -20], tangan2: [4, -24], kepala: 8 }, x, 900, 1, c, { mulut: bicara(c, "42a") })}
          {O("L3p", POLISI, { langkah: c.t * 3.4 + 1 }, x + 170, 900, 1, c)}
        </>
      );
    },
  },
  {
    id: "9.7", baris: ["43"], latar: "L4p", kabut: 0.45, kam: () => K("L4p", 1300, 640, 1.15),
    isi: (c) => {
      const k = u01(c.t, 0.3, c.d);
      const x = lerp(300, 2600, k);
      return (
        <>
          <Barisan gundukan />
          {O("L4p", POLISI, { langkah: c.t * 3.4 }, x - 180, 1010, 1, c)}
          {O("L4p", BAYU, { langkah: c.t * 3.4, tangan: [10, -20], tangan2: [4, -24], kepala: 14, bahu: 0.6 }, x, 1010, 1, c)}
          {O("L4p", POLISI, { langkah: c.t * 3.4 + 1, tangan: [60, -40], pegang: "hp" }, x + 180, 1010, 1, c, { layar: 0 })}
        </>
      );
    },
  },
  {
    id: "9.8", baris: ["44"], latar: "L3p", kabut: 0.45, kam: (c) => KG({ cx: 1270, cy: 640, z: 1.4 }, { cx: 1270, cy: 600, z: 2.0 }, c.t / c.d),
    isi: (c) => <><BangkuTeras L="L3p" /><Benda nama="peti-buka" waktu="pagi" x={PETI[0]} y={PETI[1]} w={PETI_W * 0.98} />{O("L3p", WAWAN, { tangan: [44, -64], tangan2: [30, -56], kepala: 16, pegang: "hp" }, 1270, 960, 1, c, { layar: 1 })}</>,
  },
  {
    id: "9.9", baris: ["45"], latar: "L3p", kam: () => K("L3p", 1270, 600, 2.0),
    layar: () => ({ isi: { jenis: "pin", dari: "Bapak", teks: ["Wan, bapak di rumah Mbah Darmo. Lokasinya bapak kirim.", "Kalau sampai Jumat bapak gak kabar, datang bawa polisi.", "Bapak cuma mau lunasin utang kita."] } }),
  },
  {
    id: "9.10", baris: ["46"], latar: "L3p", kam: () => K("L3p", 1270, 600, 2.0),
    layar: (c) => ({ isi: c.t < 1.2 ? { jenis: "pin", dari: "Bapak", teks: ["Bapak cuma mau lunasin utang kita."] } : { jenis: "mati" } }),
    gelap: (c) => u01(c.t, 1.4, 2.4),
  },
  {
    // label fiksi di AKHIR, di atas latar adegan terakhir (teras Mbah pagi) yang digelapkan, kamera mundur pelan
    id: "9.11", baris: [], min: 10, latar: "L3p", masuk: "hitam", kabut: 0.4,
    kam: (c) => KG({ cx: 1450, cy: 600, z: 1.6 }, { cx: 1300, cy: 600, z: 1.25 }, c.t / c.d),
    gelap: () => 0.55,
    isi: () => (
      <>
        <BangkuTeras L="L3p" />
        <Benda nama="peti-buka" waktu="pagi" x={PETI[0]} y={PETI[1]} w={PETI_W * 0.98} />
      </>
    ),
    atas: (c) => {
      const o = u01(c.t, 1.0, 2.2);
      return (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: o, fontFamily: "Poppins, sans-serif", textAlign: "center", padding: "0 260px", textShadow: "0 3px 14px rgba(0,0,0,0.95)" }}>
          <div style={{ fontSize: 46, fontWeight: 700, color: "#f2ece0" }}>Cerita ini fiksi, terinspirasi kasus nyata.</div>
          <div style={{ fontSize: 32, color: "#e6e0d4", marginTop: 18 }}>Nama, tempat, dan kejadian gaib di dalamnya dikarang. Tokoh dan perannya dikarang.</div>
          <div style={{ fontSize: 32, color: "#f2c27a", marginTop: 14 }}>Korban dalam kasus aslinya, dan keluarga mereka, nyata.</div>
        </div>
      );
    },
  },
];

// senter HP: kerucut cahaya putih netral
const Senter: React.FC<{ dari: [number, number]; ke: [number, number]; lebar: number; o: number }> = ({ dari, ke: ujung, lebar, o }) => {
  if (o <= 0) return null;
  const q = Math.atan2(ujung[1] - dari[1], ujung[0] - dari[0]);
  const nx = -Math.sin(q) * lebar;
  const ny = Math.cos(q) * lebar;
  const id = `snt${Math.round(dari[0])}`;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={o}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={dari[0]} y1={dari[1]} x2={ujung[0]} y2={ujung[1]}>
          <stop offset="0" stopColor="#f3f4f2" stopOpacity={0.7} />
          <stop offset="1" stopColor="#f3f4f2" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={`M ${dari[0]} ${dari[1]} L ${ujung[0] + nx} ${ujung[1] + ny} L ${ujung[0] - nx} ${ujung[1] - ny} Z`} fill={`url(#${id})`} />
    </g>
  );
};

