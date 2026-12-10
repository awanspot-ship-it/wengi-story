import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { BARISAN, Bibit, Buntalan, GambarDunia, jepitKam, KabutDepan, KabutTanah, Kam, KamarSementara, antara, LATAR_L4, Lubang, POHON_L4, Sinar, skalaDi, svgKam, Teks } from "./benda";
import { campur, ke, P, rangkai } from "./gestur";
import { BAYU, keDunia, Lentera, MBAH, Orang, Pose, WARNA } from "./tokoh";

// UJI adegan 5 "Kebun Cemara" (titik kejut), Visual v2, 9 Des 2026.
// Latar L4 = kandidat gaya A (wayang) + pohon depan terpisah; kabut tanah, lentera, tokoh, lubang, bibit = kode.
// BELUM ada rekaman: waktu tiap baris diperkirakan dari jumlah kata (±2,2 kata/dtk + jeda naskah). Tanpa suara.
// 5.1 memakai kamar SEMENTARA dari kode (L5 belum dibuat di Flow).
const FPS = 30;

export const NASKAH = [
  { no: 21, siapa: "NARATOR", a: 0.6, d: 4.1, teks: "Bayu tidak bisa tidur. Lalu terdengar bunyi itu." },
  { no: 22, siapa: "NARATOR", a: 13.4, d: 5.45, teks: "Bayu tidak perlu mendekat untuk mengetahui ukuran buntalan itu." },
  { no: 23, siapa: "MBAH DARMO", a: 29.9, d: 1.4, teks: "Sopo kuwi?" },
  { no: 24, siapa: "NARATOR", a: 35.0, d: 9.5, teks: "Bayu menahan napas hingga dadanya terasa sakit. Tasbih itu berbunyi satu kali. Lalu cangkul itu kembali bekerja." },
];
const SHOT = [0, 6.6, 12.6, 21.0, 28.5, 32.0];
export const DURASI = 45.5;

// posisi dunia (denah L4): cemara tua kiri depan, lubang tengah-kanan depan, barisan cemara muda kanan-tengah
const BAYU_INTIP = { x: 318, y: 1052 };
const LUBANG = { x: 1190, y: 985 };
const LENTERA_TANAH = { x: 1318, y: 982 };
const RIM_BULAN = "#cfd5d8";
const RIM_LENTERA = "#ffb64a";

const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.max(0, Math.min(1, k));

const kalimatAktif = (T: number) => {
  for (const b of NASKAH) {
    if (T < b.a - 0.05 || T > b.a + b.d + 0.3) continue;
    const bagian = b.teks.split(/(?<=[.?!])\s+/);
    const total = bagian.reduce((n, x) => n + x.length, 0);
    let a = b.a;
    for (const x of bagian) {
      const d = (b.d * x.length) / total;
      if (T < a + d + 0.2 || x === bagian[bagian.length - 1]) return { teks: x, siapa: b.siapa, o: Math.min(1, (T - b.a + 0.05) / 0.2, (b.a + b.d + 0.3 - T) / 0.2) };
      a += d;
    }
  }
  return null;
};

// rahang SEMENTARA (tanpa wav): buka-tutup berirama selama baris diucapkan; diganti bacaMulut saat rekaman ada
const rahang = (T: number, no: number) => {
  const b = NASKAH.find((x) => x.no === no)!;
  if (T < b.a || T > b.a + b.d) return 0;
  return Math.max(0, Math.sin((T - b.a) * 13)) * 0.8 * Math.min(1, (b.a + b.d - T) * 4);
};

type Mbah = { x: number; y: number; arah: 1 | -1; pose: Pose; lentera: "tangan" | "tanah" };

const mbahDi = (T: number, shot: number): Mbah | null => {
  if (shot === 2) {
    // jauh di kanan: titik lentera kecil bergerak (Mbah datang dari arah rumah)
    const k = (T - SHOT[1]) / (SHOT[2] - SHOT[1]);
    return { x: lerp(1840, 1610, k), y: 872, arah: -1, pose: { ...P.mLentera, langkah: T * 4.4 }, lentera: "tangan" };
  }
  if (shot === 3) {
    const k = ke(T, SHOT[2] + 0.2, 18.6);
    const jalan = k > 0 && k < 1;
    return { x: lerp(1590, LUBANG.x + 70, k), y: lerp(905, LUBANG.y - 8, k), arah: -1, pose: { ...P.mSeret, langkah: jalan ? T * 3.6 : undefined }, lentera: "tanah" };
  }
  if (shot === 4) {
    const t = T;
    let pose: Pose;
    if (t < 24.3) {
      const ayun = (Math.sin((t - 21) * 3.4 - Math.PI / 2) + 1) / 2; // tiap ayunan ±1,85 dtk
      pose = campur(P.mCangkulNaik, P.mCangkulTurun, ayun);
    } else {
      pose = rangkai(t, [
        [24.3, P.mTancap],
        [25.9, { ...P.mTancap, tangan: [80, 40] }],
        [26.5, P.mAngkatLentera],
      ]);
      // ayunan lentera ke samping: kanan -> kiri
      const sapu = ke(t, 27.0, 28.4);
      if (t > 26.8) pose = { ...pose, tangan: [lerp(118, 34, sapu), lerp(-92, -112, sapu)] };
    }
    const pegangLentera = t > 26.2;
    return { x: LUBANG.x - 104, y: LUBANG.y - 4, arah: 1, pose: { ...pose, pegang: pegangLentera ? "lentera" : pose.pegang }, lentera: pegangLentera ? "tangan" : "tanah" };
  }
  if (shot === 5) {
    // berhenti, kepala menoleh ke cemara tua (ke kiri), tubuh kaku
    const toleh = ke(T, 28.9, 29.6);
    return { x: LUBANG.x - 104, y: LUBANG.y - 4, arah: 1, pose: { ...P.mAngkatLentera, tangan: [44, -108], balik: toleh, kepala: -2 - 4 * toleh }, lentera: "tangan" };
  }
  return null;
};

const bayuDi = (T: number, shot: number): { x: number; y: number; arah: 1 | -1; pose: Pose } | null => {
  if (shot === 2) {
    const k = ke(T, SHOT[1] + 0.1, SHOT[2] - 0.6);
    const jalan = k > 0 && k < 1;
    return { x: lerp(-60, BAYU_INTIP.x, k), y: lerp(1068, BAYU_INTIP.y, k), arah: 1, pose: campur({ langkah: jalan ? T * 4.2 : undefined, condong: 6, bahu: 0.3 }, P.bIntip, ke(T, SHOT[2] - 1.0, SHOT[2] - 0.2)) };
  }
  if (shot === 3 || shot === 4 || shot === 5) return { ...BAYU_INTIP, arah: 1, pose: P.bIntip };
  if (shot === 6) {
    // napas tertahan: tangan menutup mulut, dada naik turun makin kecil
    const p = rangkai(T, [
      [32.0, P.bIntip],
      [32.4, P.bTutupMulut],
      [37.5, P.bTahan],
      [43.5, P.bTutupMulut],
    ]);
    return { ...BAYU_INTIP, arah: 1, pose: { ...p, bahu: (p.bahu ?? 0) + Math.sin(T * 5.5) * 0.12 * (1 - ke(T, 36, 40)) } };
  }
  return null;
};

const KAMERA = (T: number, shot: number): Kam => {
  const u = (a: number, b: number) => (T - a) / (b - a);
  switch (shot) {
    case 2:
      return antara({ cx: 640, cy: 690, z: 1.3 }, { cx: 820, cy: 700, z: 1.3 }, u(SHOT[1], SHOT[2]));
    case 3:
      return { cx: 960, cy: 540, z: 1 };
    case 4:
      return jepitKam({ cx: 1290, cy: 800, z: 1.32 });
    case 5: {
      const s = skalaDi(LUBANG.y - 4, MBAH.tinggi) * MBAH.tinggi;
      return jepitKam({ cx: LUBANG.x - 70, cy: LUBANG.y - 4 - 215 * s, z: 2.5 });
    }
    case 6: {
      const s = skalaDi(BAYU_INTIP.y);
      const wajah = { cx: BAYU_INTIP.x + 30 * s, cy: BAYU_INTIP.y - 262 * s };
      return antara({ ...wajah, z: 2.6 }, { ...wajah, z: 3.5 }, u(32.0, 44.0));
    }
    default:
      return { cx: 960, cy: 540, z: 1 };
  }
};

export type SumberLatar = "flow" | "flow2"; // flow = kandidat A + pohon PNG; flow2 = prompt bertekstur (pohon di dalam gambar)
const LATAR_L4_V2 = "wengi/kebun-cemara/latar/L4_malam_v2.jpg"; // hasil prompt bertekstur (pohon tua sudah di dalam gambar)

export const Adegan5: React.FC<{ T: number; latar?: SumberLatar }> = ({ T, latar = "flow" }) => {
  const shot = 1 + SHOT.slice(1).filter((s) => T >= s).length;

  if (shot === 1) {
    // 5.1 kamar (sementara): duduk di tepi kasur, menoleh ke jendela kiri, berdiri
    const kam: Kam = jepitKam({ cx: 1130, cy: 600, z: 1.12 });
    const pose = rangkai(T, [
      [0, { duduk: 1, tangan: [46, -22], tangan2: [40, -26], kepala: 10, bahu: 0.4 }],
      [2.6, { duduk: 1, tangan: [46, -22], tangan2: [40, -26], kepala: -6, condong: 6 }],
      [4.9, { condong: 4, kepala: -4, tangan: [10, 18] }],
    ]);
    return (
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <g transform={svgKam(kam)}>
            <KamarSementara t={T} />
            <Orang spek={BAYU} pose={pose} x={1290} y={880} s={1.25} arah={-1} t={T} rim="#d8d4c6" rimDari={-1} />
          </g>
        </svg>
      </AbsoluteFill>
    );
  }

  const kam = KAMERA(T, shot);
  const m = mbahDi(T, shot);
  const b = bayuDi(T, shot);
  const sM = m ? skalaDi(m.y, MBAH.tinggi) : 1;
  const sB = b ? skalaDi(b.y) : 1;
  const tanganLentera = m ? keDunia(MBAH, m.pose, T, { x: m.x, y: m.y, s: sM, arah: m.arah }, (r) => r.dekat.ujung) : null;
  const posLentera = m?.lentera === "tangan" && tanganLentera ? { x: tanganLentera[0], y: tanganLentera[1] + 22 * sM } : LENTERA_TANAH;
  const tutup = shot >= 5 ? 1 : shot === 4 ? ke(T, 21.4, 24.2) : 0;
  const bibit = shot >= 5 ? 1 : shot === 4 ? ke(T, 24.8, 25.6) : 0;
  // barisan cemara muda hanya terbaca di dalam cahaya lentera, mulai 5.4
  const terang = shot >= 4 ? ke(T, 26.4, 27.2) : 0;
  const rTerang = 180 + 260 * terang;
  const seret = shot === 3 && m && T < 19.4;
  const tanganSeret = m ? keDunia(MBAH, m.pose, T, { x: m.x, y: m.y, s: sM, arah: m.arah }, (r) => r.dekat.ujung) : null;

  return (
    <AbsoluteFill>
      <GambarDunia berkas={latar === "flow2" ? LATAR_L4_V2 : LATAR_L4} kam={kam} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="kTerang">
            <stop offset="0" stopColor="#fff" stopOpacity={1} />
            <stop offset="0.55" stopColor="#fff" stopOpacity={0.55} />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <mask id="kMasker" maskUnits="userSpaceOnUse" x={-500} y={-500} width={2920} height={2080}>
            <rect x={-500} y={-500} width={2920} height={2080} fill="#fff" opacity={0.04} />
            <circle cx={posLentera.x} cy={posLentera.y} r={rTerang} fill="url(#kTerang)" opacity={terang} />
          </mask>
        </defs>
        <g transform={svgKam(kam)}>
          <KabutTanah t={T} id="kt" kuat={latar === "flow2" ? 0.5 : 1} />
          <Sinar x={posLentera.x} y={posLentera.y} r={260 + 160 * terang} o={0.85} id="kSinar" />
          {/* barisan cemara muda: tersembunyi di kabut, terbaca saat disapu lentera */}
          <g mask="url(#kMasker)">
            {BARISAN.map(([x, y, h]) => (
              <Bibit key={x} x={x} y={y} h={h} />
            ))}
          </g>
          <Lubang x={LUBANG.x} y={LUBANG.y} s={skalaDi(LUBANG.y) * 1.05} tutup={tutup} />
          {bibit > 0 ? <Bibit x={LUBANG.x} y={LUBANG.y + 2} h={62 * bibit} /> : null}
          {seret && tanganSeret ? <Buntalan x={tanganSeret[0] + 4} y={m!.y - 18 * sM} s={sM * 1.15} arah={1} miring={-6} /> : null}
          {shot === 3 && T >= 19.4 ? <Buntalan x={LUBANG.x - 90} y={LUBANG.y - 6 + 30 * ke(T, 19.4, 20.2)} s={skalaDi(LUBANG.y) * 1.0} arah={1} miring={0} /> : null}
          {m?.lentera === "tanah" ? (
            <g transform={`translate(${LENTERA_TANAH.x} ${LENTERA_TANAH.y - 34 * skalaDi(LENTERA_TANAH.y)}) scale(${skalaDi(LENTERA_TANAH.y) * 1.1})`}>
              <Lentera isi={WARNA.siluet} nyala={1} />
            </g>
          ) : null}
          {m ? (
            <Orang
              spek={MBAH}
              pose={m.pose}
              x={m.x}
              y={m.y}
              s={sM}
              arah={m.arah}
              t={T}
              rim={RIM_LENTERA}
              rimDari={posLentera.x > m.x ? 1 : -1}
              rimTebal={4}
              mulut={rahang(T, 23)}
            />
          ) : null}
          {shot === 4 || shot === 5 ? <Sinar x={posLentera.x} y={posLentera.y} r={120} o={0.9} id="kInti" /> : null}
        </g>
      </svg>
      {latar === "flow" ? <GambarDunia berkas={POHON_L4} kam={kam} f={1} /> : null}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {/* Bayu di depan batang cemara tua, terbaca lewat cahaya tepi bulan */}
        <g transform={svgKam(kam)}>{b ? <Orang spek={BAYU} pose={b.pose} x={b.x} y={b.y} s={sB} arah={b.arah} t={T} rim={RIM_BULAN} rimDari={1} rimTebal={3.6} /> : null}</g>
        <g transform={svgKam(kam, 1.15)}>
          <KabutDepan t={T} id="kd" o={shot === 6 ? 0.5 : 1} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Uji5: React.FC<{ latar?: SumberLatar }> = ({ latar = "flow" }) => {
  const T = useCurrentFrame() / FPS;
  const k = kalimatAktif(T);
  const gelap = Math.max(1 - Math.min(1, T / 0.5), Math.min(1, Math.max(0, (T - (DURASI - 1.2)) / 1.2)));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Adegan5 T={T} latar={latar} />
      {k ? <Teks teks={k.teks} siapa={k.siapa} o={Math.max(0, k.o)} /> : null}
      {gelap > 0 ? <AbsoluteFill style={{ background: "#000", opacity: gelap }} /> : null}
    </AbsoluteFill>
  );
};
export const Pratinjau = () => <Uji5 latar="flow" />;
export const PratinjauFlow2 = () => <Uji5 latar="flow2" />;

export const KebunCemaraUji5Composition = () => (
  <>
    <Composition id="Wengi-KebunCemara-Uji5" component={Uji5} durationInFrames={Math.round(DURASI * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ latar: "flow" as SumberLatar }} />
    <Composition id="Wengi-KebunCemara-Uji5-V2" component={Uji5} durationInFrames={Math.round(DURASI * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ latar: "flow2" as SumberLatar }} />
  </>
);
