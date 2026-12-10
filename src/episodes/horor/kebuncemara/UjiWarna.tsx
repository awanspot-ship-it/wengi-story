import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { BARISAN, Bibit, GambarDunia, KabutTanah, Kam, POHON_L4, Sinar, skalaDi, svgKam } from "./benda";
import { P } from "./gestur";
import { BAYU, HARJO, keDunia, MBAH, Orang, Pose } from "./tokoh";

// UJI WARNA Kebun Cemara (9 Des 2026): satu gambar L4 diwarnai ulang per waktu (skrip warna_waktu.py),
// lalu aksen kunci warna dari kode: layar HP putih netral, lentera kuning, biru pucat arwah, senter putih.
// Tiap frame = satu varian (frame 0..5). Hanya untuk dinilai user, bukan bagian film.
const BIRU_ARWAH = "#a9dcf5";
const PUTIH = "#f3f4f2";

type Varian = { judul: string; latar: string; kabut: [string, string, string]; kabutKuat: number };
const V: Varian[] = [
  { judul: "SIANG berkabut (adegan 1-2): layar HP putih netral", latar: "L4_siang", kabut: ["#ecebe4", "#dddcd4", "#b9b8b0"], kabutKuat: 0.9 },
  { judul: "SENJA (1.4, adegan 4): amber pudar, lentera dari jauh", latar: "L4_senja", kabut: ["#d9c2a6", "#bba892", "#8a7d70"], kabutKuat: 0.8 },
  { judul: "MALAM (adegan 5): lentera kuning menyapu barisan", latar: "L4_malam_uji", kabut: ["#d9d8cf", "#c9c8bf", "#9c9b93"], kabutKuat: 1 },
  { judul: "MALAM (adegan 6-8): layar biru pucat = arwah", latar: "L4_malam_uji", kabut: ["#d9d8cf", "#c9c8bf", "#9c9b93"], kabutKuat: 1 },
  { judul: "MALAM (adegan 8): senter HP putih vs lentera kuning", latar: "L4_malam_uji", kabut: ["#d9d8cf", "#c9c8bf", "#9c9b93"], kabutKuat: 1 },
  { judul: "PAGI dingin (adegan 9): tanpa amber, tanpa biru", latar: "L4_pagi", kabut: ["#dde3e8", "#c9d0d6", "#9aa3aa"], kabutKuat: 0.85 },
];

const Senter: React.FC<{ dari: [number, number]; ke: [number, number]; lebar: number }> = ({ dari, ke, lebar }) => {
  const q = Math.atan2(ke[1] - dari[1], ke[0] - dari[0]);
  const nx = -Math.sin(q) * lebar;
  const ny = Math.cos(q) * lebar;
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id="wSenter" gradientUnits="userSpaceOnUse" x1={dari[0]} y1={dari[1]} x2={ke[0]} y2={ke[1]}>
          <stop offset="0" stopColor={PUTIH} stopOpacity={0.75} />
          <stop offset="1" stopColor={PUTIH} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={`M ${dari[0]} ${dari[1]} L ${ke[0] + nx} ${ke[1] + ny} L ${ke[0] - nx} ${ke[1] - ny} Z`} fill="url(#wSenter)" />
    </g>
  );
};

export const UjiWarna: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.min(V.length - 1, Math.floor(f / 30));
  const v = V[i];
  const T = 3 + (f % 30) / 30;
  const kam: Kam = { cx: 960, cy: 540, z: 1 };

  const bayu = (x: number, y: number, pose: Pose, arah: 1 | -1 = 1, layar = 0, warnaLayar = PUTIH) => (
    <Orang spek={BAYU} pose={pose} x={x} y={y} s={skalaDi(y)} arah={arah} t={T} layar={layar} warnaLayar={warnaLayar} rim={i >= 2 && i <= 4 ? "#cfd5d8" : undefined} rimDari={1} />
  );
  const tangan = (spek: typeof BAYU, pose: Pose, x: number, y: number, arah: 1 | -1) => keDunia(spek, pose, T, { x, y, s: skalaDi(y, spek.tinggi), arah }, (r) => r.dekat.ujung);

  let isi: React.ReactNode = null;
  if (i === 0) {
    const pb = P.bHp;
    const ph = P.hKetik;
    const hb = tangan(BAYU, pb, 820, 1010, 1);
    const hh = tangan(HARJO, ph, 1080, 1000, -1);
    isi = (
      <>
        {bayu(820, 1010, pb, 1, 1)}
        <Orang spek={HARJO} pose={ph} x={1080} y={1000} s={skalaDi(1000, HARJO.tinggi)} arah={-1} t={T} layar={1} />
        <Sinar x={hb[0] + 8} y={hb[1] - 8} r={40} o={0.5} id="w0a" warna={PUTIH} />
        <Sinar x={hh[0] - 8} y={hh[1] - 8} r={30} o={0.4} id="w0b" warna={PUTIH} />
      </>
    );
  } else if (i === 1) {
    const pm: Pose = { ...P.mLentera, langkah: T * 4 };
    const hm = tangan(MBAH, pm, 1560, 880, -1);
    isi = (
      <>
        <Orang spek={MBAH} pose={pm} x={1560} y={880} s={skalaDi(880, MBAH.tinggi)} arah={-1} t={T} rim="#ffb64a" rimDari={-1} />
        <Sinar x={hm[0]} y={hm[1] + 14} r={150} o={0.8} id="w1" />
        {bayu(520, 1030, { langkah: T * 4, condong: 5 })}
      </>
    );
  } else if (i === 2) {
    const pm: Pose = { ...P.mAngkatLentera, tangan: [96, -98] };
    const hm = tangan(MBAH, pm, 1090, 980, 1);
    isi = (
      <>
        <Sinar x={hm[0]} y={hm[1] + 18} r={420} o={0.85} id="w2" />
        {BARISAN.map(([x, y, h]) => (
          <Bibit key={x} x={x} y={y} h={h} />
        ))}
        <Orang spek={MBAH} pose={pm} x={1090} y={980} s={skalaDi(980, MBAH.tinggi)} arah={1} t={T} rim="#ffb64a" rimDari={1} rimTebal={4} />
        <Sinar x={hm[0]} y={hm[1] + 18} r={110} o={0.9} id="w2b" />
        {bayu(318, 1052, P.bIntip)}
      </>
    );
  } else if (i === 3) {
    const pb = P.bHp;
    const hb = tangan(BAYU, pb, 700, 1040, 1);
    isi = (
      <>
        {BARISAN.map(([x, y, h]) => (
          <Bibit key={x} x={x} y={y} h={h} />
        ))}
        {/* sosok kesembilan: Pak Harjo, tertunduk di cemara termuda, tanpa benda */}
        <Orang spek={HARJO} pose={{ kepala: 22, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }} x={1210} y={958} s={skalaDi(958, HARJO.tinggi)} arah={-1} t={T} />
        <Bibit x={1260} y={962} h={62} />
        {bayu(700, 1040, pb, 1, 1, BIRU_ARWAH)}
        <Sinar x={hb[0] + 8} y={hb[1] - 10} r={150} o={0.75} id="w3" warna={BIRU_ARWAH} />
      </>
    );
  } else if (i === 4) {
    const pb: Pose = { tangan: [70, -70], tangan2: [20, 10], kepala: 2, condong: 4, pegang: "hp" };
    const hb = tangan(BAYU, pb, 640, 1040, 1);
    const pm: Pose = { ...P.mLentera, langkah: T * 3.4 };
    const hm = tangan(MBAH, pm, 1720, 900, -1);
    isi = (
      <>
        {BARISAN.map(([x, y, h]) => (
          <Bibit key={x} x={x} y={y} h={h} />
        ))}
        <Senter dari={[hb[0] + 10, hb[1] - 6]} ke={[1380, 930]} lebar={150} />
        <Orang spek={MBAH} pose={pm} x={1720} y={900} s={skalaDi(900, MBAH.tinggi)} arah={-1} t={T} rim="#ffb64a" rimDari={-1} />
        <Sinar x={hm[0]} y={hm[1] + 14} r={170} o={0.85} id="w4" />
        {bayu(640, 1040, pb, 1, 1)}
      </>
    );
  } else {
    isi = (
      <>
        {BARISAN.map(([x, y, h]) => (
          <Bibit key={x} x={x} y={y} h={h} />
        ))}
        <Bibit x={1210} y={962} h={62} />
        {bayu(860, 1030, { tangan: [118, -150], tangan2: ISTIRAHAT_JAUH, kepala: -4, bahu: 0.5 })}
        <Orang spek={HARJO} pose={{ tangan: [6, 22], tangan2: [-4, 20], kepala: 4 }} x={640} y={1050} s={skalaDi(1050, HARJO.tinggi)} arah={1} t={T} />
      </>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <GambarDunia berkas={`wengi/kebun-cemara/latar/${v.latar}.jpg`} kam={kam} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={svgKam(kam)}>
          <KabutTanah t={T} id="wk" warna={v.kabut} kuat={v.kabutKuat} />
          {isi}
        </g>
      </svg>
      <GambarDunia berkas={POHON_L4} kam={kam} />
      <div style={{ position: "absolute", left: 40, top: 30, fontFamily: "sans-serif", fontSize: 34, fontWeight: 700, color: "#fff", textShadow: "0 2px 8px #000" }}>
        {i + 1}. {v.judul}
      </div>
    </AbsoluteFill>
  );
};
const ISTIRAHAT_JAUH: [number, number] = [-4, 20];
export const Pratinjau = UjiWarna;

export const KebunCemaraUjiWarnaComposition = () => <Composition id="Wengi-KebunCemara-UjiWarna" component={UjiWarna} durationInFrames={180} fps={30} width={1920} height={1080} />;
