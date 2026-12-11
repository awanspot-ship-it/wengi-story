// Adegan sisipan revisi 11 Des: teras (3A), rumah kosong (3B), kelahiran Laras, senter Pak Lurah, motif Darmo, penangkapan.
import React from "react";
import { P } from "../gestur";
import { BAYU, DARMO, LARAS_HIDUP, NINGSIH, Orang, PETUGAS, Pose, SUMIRAH, TETANGGA, WARSI } from "../tokoh";
import { Gelang, Pintu, Teplok } from "./benda";
import { campur, fase, Jadwal, ke, L } from "./dasar";
import { kataDi } from "./kata";
import { Dulu, dulu, Jendela, mulutDi } from "./kilas";
import { bicara, Panggung } from "./panggung";
import { LANTAI, S, umum } from "./rumah";

type P_ = { t: number; mulai: number; jadwal: Jadwal };

// 4a: "Laras, anak Ningsih, lahir di tangan Sumirah sendiri."
const Bayi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 4 C -34 -20 8 -24 30 -10 C 42 -2 36 18 18 20 C -8 24 -34 22 -34 4 Z" fill="#e6ddc6" />
    <circle cx={-24} cy={-4} r={12} fill="#9a6a50" />
    <path d="M -10 -14 C 4 0 6 10 0 21" stroke="#b9ae92" strokeWidth={3} fill="none" />
  </g>
);

export const KilasLahir: React.FC<P_> = ({ t, mulai, jadwal }) => {
  const u = dulu(t);
  const angkat = ke(t, mulai + 0.6, mulai + 3);
  const pose = campur({ lutut: 1, tangan: [58, -50], tangan2: [48, -58], condong: 12, kepala: 12 }, { lutut: 1, tangan: [52, -76], tangan2: [42, -80], condong: 6, kepala: 14 }, angkat);
  return (
    <Dulu latar="L3_pagi" waktu="pagi" t={t} mulai={mulai} jadwal={jadwal} bidik={[{ t: mulai, cx: 700, cy: 690, z: 2.1, dorong: 0.025 }]}>
      <Orang spek={NINGSIH} pose={{ duduk: 1, condong: -24, tangan: [34, -20], tangan2: [26, -18], kepala: 14 }} x={430} y={870} s={1.5} arah={1} {...u} />
      <Orang spek={SUMIRAH} pose={pose} x={880} y={LANTAI} s={S} arah={-1} {...u} />
      <Bayi x={L(772, 780, angkat)} y={L(750, 700, angkat)} s={1.25} />
    </Dulu>
  );
};

// ---------- 3A: sore setahun lalu, Laras datang ke pintu Sumirah ----------
const Teras: React.FC<{ t: number; jadwal: Jadwal; mulai: number }> = ({ t, jadwal, mulai }) => {
  const b = jadwal.baris;
  const u = dulu(t);
  const datang = ke(t, mulai, b["27a"][1]);
  const lx = L(2040, 1850, datang);
  const tawar = ke(t, b["27h"][0] - 0.2, b["27h"][0] + 0.6) * (1 - ke(t, b["27i"][1] - 0.6, b["27i"][1]));
  const tutup = ke(t, b["27l"][0] + 0.9, b["27l"][1] + 0.2);
  let l: Pose = { tangan: [30, -34], tangan2: [-4, 18], kepala: 8 };
  if (datang < 1) l = { ...l, langkah: fase(2040 - lx, 420) };
  if (t > b["27d"][0]) l = { tangan: [30, -34], tangan2: [22, -30], kepala: 16, bahu: 0.5 };
  if (t > b["27e"][0]) l = { tangan: [30, -34], tangan2: [-4, 18], kepala: -6 };
  l = campur(l, { tangan: [72, -66], tangan2: [24, -32], kepala: -4, condong: 5 }, tawar);
  if (t > b["27j"][0]) l = { tangan: [52, -78], tangan2: [28, -32], kepala: -8, condong: 8 };
  let s: Pose = { tangan: [14, 8], tangan2: [-4, 20], kepala: -2 };
  if (t > b["27c"][0]) s = { tangan: [46, -70], tangan2: [8, 14], kepala: -6, condong: 4 };
  if (t > b["27d"][0]) s = { tangan: [14, 8], kepala: 6 };
  if (t > b["27f"][0]) s = { tangan: [70, -92], tangan2: [8, 14], condong: -6, kepala: -2 };
  if (t > b["27g"][0]) s = { tangan: [14, 8], kepala: 14 };
  if (t > b["27i"][0]) s = { tangan: [62, -64], tangan2: [8, 14], kepala: 16 };
  if (t > b["27k"][0]) s = { tangan: [14, 8], kepala: 18 };
  if (t > b["27l"][0] + 0.4) s = { tangan: [78, -96], tangan2: [58, -80], condong: 8, kepala: 16 };
  // Sumirah menengok ke belakang (takut dilihat orang) saat menyuruh diam
  const tengok = t > b["27c"][0] + 0.2 && t < b["27c"][0] + 1.1;
  const bayuMulai = b["27g"][0] - 0.1;
  const Lm = { cx: 1820, cy: 580, z: 2.2 };
  const Sm = { cx: 1650, cy: 590, z: 2.2 };
  const dua = { cx: 1740, cy: 600, z: 1.75 };
  const tangan = { cx: 1745, cy: 560, z: 3.4 };
  return (
    <Dulu latar="L1_magrib" waktu="magrib" t={t} mulai={mulai} jadwal={jadwal} terang={1.5} bidik={[
      { t: mulai, cx: 1600, cy: 580, z: 1.5, dorong: 0.014 },
      { t: b["27b"][0] - 0.2, ...Lm },
      { t: b["27c"][0] - 0.2, ...Sm },
      { t: b["27d"][0] - 0.2, ...Lm },
      { t: b["27e"][0] - 0.2, ...Lm, z: 2.7, dorong: 0.03 },
      { t: b["27f"][0] - 0.1, ...Sm },
      { t: bayuMulai, cx: 450, cy: 680, z: 2.2 },
      { t: bayuMulai + 1.5, ...dua },
      { t: b["27h"][0] - 0.2, ...tangan, dorong: 0.025 },
      { t: b["27i"][0] - 0.2, ...dua },
      { t: b["27j"][0] - 0.2, ...Lm, z: 2.7, dorong: 0.03 },
      { t: b["27k"][0] - 0.2, ...Sm, z: 2.7 },
      { t: b["27l"][0] - 0.2, ...dua, z: 1.6, dorong: 0.03 },
    ]}>
      <Teplok x={1190} y={615} t={t} nyala={0.6} r={250} />
      <Orang spek={BAYU} pose={{ lesehan: 1, pegang: "bantal", tangan: [38, -50], tangan2: [36, -72], kepala: 8 }} x={420} y={790} s={S} arah={1} {...u} />
      <Orang spek={LARAS_HIDUP} pose={l} x={lx} y={850} s={1.46} arah={-1} mulut={bicara(t, jadwal, "27b", "27d", "27e", "27h", "27j")} {...u} rim="#ffe6c4" />
      {tawar > 0.6 ? <><Gelang x={1738} y={566} r={17} manik={4.6} /><Gelang x={1752} y={584} r={17} manik={4.6} /></> : null}
      {tutup > 0 ? <Pintu buka={1 - tutup} palang={0} warna="#1b1218" /> : null}
      <Orang spek={SUMIRAH} pose={s} x={1630} y={LANTAI} s={S} arah={tengok ? -1 : 1} mulut={bicara(t, jadwal, "27c", "27f", "27g", "27i", "27k")} {...u} />
    </Dulu>
  );
};

// ---------- 3B: rumah Laras, siang ----------
const BajuGantung: React.FC<{ x: number; y: number; warna: string }> = ({ x, y, warna }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 -26 L 0 -8 M -34 6 L 0 -8 L 34 6" stroke="#1a120c" strokeWidth={5} fill="none" />
    <path d="M -34 4 L -62 46 L -42 56 L -30 34 L -48 150 L 48 150 L 30 34 L 42 56 L 62 46 L 34 4 C 14 18 -14 18 -34 4 Z" fill={warna} />
  </g>
);

// baju bayi dengan sulaman nama (gambar dekat, koordinat layar)
const BajuBayi: React.FC<{ nama: number }> = ({ nama }) => (
  <g>
    <rect width={1920} height={1080} fill="#2a211a" />
    <path d="M 330 260 C 700 180 1320 190 1620 300 C 1680 520 1660 760 1560 900 C 1180 980 700 970 360 880 C 270 700 260 440 330 260 Z" fill="#6b5a44" />
    <path d="M 760 300 C 830 370 1090 370 1160 300 L 1420 400 L 1350 560 L 1220 520 L 1250 880 C 1060 910 860 910 670 880 L 700 520 L 570 560 L 500 400 Z" fill="#efe7d2" stroke="#b7aa8a" strokeWidth={6} />
    <path d="M 760 300 C 830 370 1090 370 1160 300" stroke="#b7aa8a" strokeWidth={26} fill="none" />
    <g opacity={nama}>
      <text x={960} y={470} textAnchor="middle" fontSize={104} fontFamily="serif" fontStyle="italic" fill="#c02a2e">Mirah</text>
      <path d="M 830 502 C 900 520 1020 488 1096 504" stroke="#c02a2e" strokeWidth={5} strokeDasharray="14 12" fill="none" />
    </g>
    <path d="M 1096 504 C 1180 560 1240 640 1330 690 L 1420 620" stroke="#c02a2e" strokeWidth={4} fill="none" />
    <path d="M 1380 660 L 1470 580" stroke="#9aa0a8" strokeWidth={8} strokeLinecap="round" />
    <path d="M 0 880 C 240 800 420 820 560 760 C 610 740 650 770 610 810 C 520 900 300 1000 0 1080 Z" fill="#7a4e36" />
    <path d="M 1920 900 C 1700 830 1560 840 1430 800 C 1380 785 1350 820 1390 850 C 1500 930 1700 1010 1920 1080 Z" fill="#7a4e36" />
  </g>
);

const RumahKosong: React.FC<{ t: number; jadwal: Jadwal; mulai: number }> = ({ t, jadwal, mulai }) => {
  const b = jadwal.baris;
  const u = { t, rim: "#f2d9a8", redup: 0.2 };
  const masuk = ke(t, mulai, b["27m"][1] - 0.4);
  const x = L(2230, 1660, masuk);
  let s: Pose = masuk < 1 ? { ...P.sTas, tangan: [10, 14], pegang: undefined, langkah: fase(2230 - x, 420) } : { tangan: [10, 14], kepala: -4 };
  if (t > b["27n"][0]) s = { tangan: [58, -76], tangan2: [8, 14], kepala: -2 };
  if (t > b["27o"][0] - 0.2) s = { lutut: 1, tangan: [58, -50], tangan2: [48, -58], condong: 12, kepala: 14 };
  if (t > b["27p"][0] - 0.2) s = { lutut: 1, tangan: [18, -62], tangan2: [26, -66], condong: 4, kepala: 20, bahu: 0.7 };
  const insert = b["27o"][0] + kataDi("27o", "baju", 1.2) - 0.2;
  const nama = b["27o"][0] + kataDi("27o", "tersulam", 4.8);
  return (
    <Panggung latar="L4_malam" waktu="pagi" t={t} jadwal={jadwal} terang={2.1} saring="grayscale(1) sepia(0.55)" masuk={0.6} keluar={0} bidik={[
      { t: mulai, cx: 1500, cy: 640, z: 1.2, dorong: 0.016 },
      { t: b["27n"][0] - 0.2, cx: 1560, cy: 590, z: 2.0 },
      { t: b["27o"][0] - 0.2, cx: 1300, cy: 720, z: 1.8, dorong: 0.03 },
      { t: b["27p"][0] - 0.2, cx: 1640, cy: 720, z: 2.5, dorong: 0.03 },
    ]} atas={t >= insert && t < b["27p"][0] - 0.2 ? <BajuBayi nama={ke(t, nama - 0.3, nama + 0.5)} /> : undefined}>
      <path d="M 1560 150 L 1900 150 L 1640 960 L 1180 960 Z" fill="#ffe9b4" opacity={0.2} />
      <path d="M 1300 380 L 1760 366" stroke="#1a120c" strokeWidth={4} />
      <BajuGantung x={1380} y={404} warna="#b9a6bd" />
      <BajuGantung x={1500} y={402} warna="#8c9a76" />
      <path d="M 1810 900 C 1810 840 1850 826 1880 838 C 1920 824 1962 848 1958 902 C 1930 922 1840 922 1810 900 Z" fill="#5a3d2c" />
      <path d="M 1868 838 L 1856 806 M 1884 838 L 1906 810" stroke="#5a3d2c" strokeWidth={12} strokeLinecap="round" />
      <Orang spek={SUMIRAH} pose={s} x={x} y={955} s={1.5} arah={-1} mulut={bicara(t, jadwal, "27n", "27p")} {...u} />
      {t >= b["27p"][0] - 0.2 ? (
        <path d={`M ${x - 66} 758 L ${x - 26} 748 L ${x} 770 L ${x - 14} 782 L ${x - 20} 772 L ${x - 18} 824 L ${x - 62} 826 L ${x - 58} 774 L ${x - 68} 784 L ${x - 82} 772 Z`} fill="#efe7d2" />
      ) : null}
    </Panggung>
  );
};

export const SisipanSetahunLalu: React.FC<{ t: number; jadwal: Jadwal }> = ({ t, jadwal }) =>
  t < jadwal.titik.kosong ? <Teras t={t} jadwal={jadwal} mulai={jadwal.titik.teras} /> : <RumahKosong t={t} jadwal={jadwal} mulai={jadwal.titik.kosong} />;

// ---------- 35c-35d: malam itu, Pak Lurah keliling membawa senter ----------
export const KilasSenter: React.FC<P_ & { keliling: number }> = ({ t, mulai, jadwal, keliling }) => {
  const u = dulu(t);
  const jalan = ke(t, keliling, keliling + 6);
  const dx = L(820, 1330, jalan);
  const ancam = keliling + kataDi("35d", "siapa", 3.4);
  const diam = t >= ancam;
  const warga = [[1500, 872, 1.0], [1690, 888, 1.06]];
  const masuk = ke(t, ancam + 0.8, ancam + 3);
  const arahSorot = diam ? 12 : 4 + Math.sin(t * 2.2) * 5;
  return (
    <Dulu latar="L5_malam" waktu="malam" t={t} mulai={mulai} jadwal={jadwal} bidik={[
      { t: mulai, cx: 640, cy: 610, z: 3.2, dorong: 0.03 },
      { t: keliling - 0.15, cx: 1150, cy: 700, z: 1.7, dorong: 0.012, gx: 30 },
      { t: ancam - 0.15, cx: 1500, cy: 700, z: 2.0, dorong: 0.02 },
    ]}>
      <Jendela t={t} nyala={1}>
        <Orang spek={LARAS_HIDUP} pose={{ tangan: [58, -112], tangan2: [30, -36], kepala: -12, condong: 8 + Math.sin(t * 5) * 5 }} x={622} y={742} s={0.64} arah={1} mulut={mulutDi(t * 0.7)} {...u} rim="#fff0cf" />
      </Jendela>
      {t >= keliling - 0.15 ? (
        <g>
          <g transform={`translate(${dx + 62} 722) rotate(${arahSorot})`}>
            <path d="M 0 -7 L 460 -90 L 460 120 L 0 7 Z" fill="#ffefb8" opacity={0.2} />
            <rect x={-26} y={-8} width={30} height={16} rx={4} fill="#07080c" />
          </g>
          <Orang spek={DARMO} pose={jalan < 1 ? { tangan: [58, -62], tangan2: [-6, 18], langkah: fase(dx - 820, 380) } : { tangan: [58, -62], tangan2: [34, -96], condong: 5 }} x={dx} y={870} s={1.0} arah={1} mulut={diam ? mulutDi(t) : 0} {...u} />
          {warga.map(([x, y, s], i) => (
            <Orang key={i} spek={i ? NINGSIH : TETANGGA} pose={masuk > 0 && masuk < 1 ? { langkah: fase(masuk * 220, 360), kepala: 16 } : { kepala: masuk >= 1 ? 20 : -4 }} x={x + masuk * 220} y={y} s={s} arah={masuk > 0 ? 1 : -1} {...u} redup={0.6} />
          ))}
        </g>
      ) : null}
    </Dulu>
  );
};

// ---------- 72a-72c: Pak Lurah mendengar Laras hamil; yang ia pikirkan istrinya dan pemilihan ----------
const Poster: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-95} y={-130} width={190} height={250} fill="#e9dfc4" stroke="#2a1c16" strokeWidth={6} />
    <text y={-98} textAnchor="middle" fontSize={22} fontWeight={700} fontFamily="sans-serif" fill="#2a1c16">PEMILIHAN LURAH</text>
    <path d="M -34 -72 L 34 -72 L 38 -46 L -38 -46 Z M -30 -46 C -36 6 36 6 30 -46 Z M -60 50 C -56 -2 56 -2 60 50 Z" fill="#14110d" />
    <text y={84} textAnchor="middle" fontSize={34} fontWeight={800} fontFamily="sans-serif" fill="#24406e">DARMO</text>
    <text y={110} textAnchor="middle" fontSize={17} fontFamily="sans-serif" fill="#2a1c16">Bersih dan Dipercaya</text>
  </g>
);

export const KilasMotif: React.FC<P_> = ({ t, mulai, jadwal }) => {
  const u = dulu(t);
  const b = jadwal.baris;
  const kaget = ke(t, b["72a"][0] + kataDi("72a", "hamil", 2.4), b["72a"][0] + kataDi("72a", "hamil", 2.4) + 0.6);
  const istri = t > b["72b"][0] + kataDi("72b", "istri", 1.5) - 0.2 && t < b["72c"][0] - 0.2;
  const dx = L(1340, 1450, kaget);
  let d: Pose = campur(P.dSedekap, { tangan: [30, -122], tangan2: [26, -40], condong: -10, kepala: -4, bahu: 0.6 }, kaget);
  if (t > b["72b"][0]) d = { tangan: [64, -70], tangan2: [20, -30], condong: 8, bahu: 0.5, kepala: 4 };
  if (t > b["72c"][0] - 0.2) d = { tangan: [26, -126], tangan2: [18, -30], condong: 4, kepala: 12, bahu: 0.9 };
  return (
    <Dulu latar="L3_pagi" waktu="pagi" t={t} mulai={mulai} jadwal={jadwal} terang={1.1} bidik={[
      { t: mulai, cx: 1230, cy: 640, z: 1.8, dorong: 0.02 },
      { t: b["72b"][0] - 0.2, cx: 1430, cy: 560, z: 2.3 },
      ...(istri ? [{ t: b["72b"][0] + kataDi("72b", "istri", 1.5) - 0.2, cx: 1380, cy: 480, z: 2.1, dorong: 0.03 }] : []),
      { t: b["72c"][0] - 0.2, cx: 1180, cy: 500, z: 2.1, dorong: 0.025 },
    ]}>
      {/* bayangan istri di balik tirai jendela */}
      {t > b["72b"][0] && t < b["72c"][0] ? (
        <g fill="#1d2523" opacity={0.85}>
          <ellipse cx={1352} cy={356} rx={30} ry={36} />
          <circle cx={1322} cy={372} r={18} />
          <path d="M 1290 468 C 1296 396 1408 392 1416 468 Z" />
        </g>
      ) : null}
      <Poster x={1040} y={420} />
      <Orang spek={WARSI} pose={{ condong: 14, tangan: [40, -62], tangan2: [30, -58], kepala: 12, bahu: 0.5 }} x={1040} y={LANTAI} s={S} arah={1} mulut={bicara(t, jadwal, "72a")} {...u} />
      <Orang spek={DARMO} pose={d} x={dx} y={LANTAI} s={S} arah={istri ? 1 : -1} mulut={bicara(t, jadwal, "72b", "72c")} {...u} />
    </Dulu>
  );
};

// ---------- 72d-72g: malam melahirkan, Warsi hendak lari memanggil bidan, Darmo menghadang ----------
export const KilasHadang: React.FC<P_> = ({ t, mulai, jadwal }) => {
  const u = dulu(t);
  const b = jadwal.baris;
  const lari = ke(t, mulai, b["72e"][0] - 0.1);
  const wx = L(900, 1060, lari);
  let w: Pose = lari < 1 ? { ...P.wLari, langkah: fase(wx - 900, 320) } : { condong: -12, tangan: [40, -80], tangan2: [28, -70], kepala: -6, bahu: 0.5 };
  if (t > b["72f"][0] - 0.2) w = { lutut: 1, tangan: [58, -92], tangan2: [50, -86], condong: 4, kepala: -10 };
  let d: Pose = { tangan: [86, -96], tangan2: [-60, -70], condong: 4 };
  if (t > b["72f"][0] - 0.2) d = P.dSedekap;
  if (t > b["72g"][0] - 0.2) d = { tangan: [30, -126], tangan2: [20, -34], condong: 6, kepala: 8, bahu: 0.8 };
  const jeruji = ke(t, b["72g"][0] + kataDi("72g", "saya", 1.4) - 0.2, b["72g"][0] + kataDi("72g", "saya", 1.4) + 0.8);
  return (
    <Dulu latar="L5_malam" waktu="malam" t={t} mulai={mulai} jadwal={jadwal} bidik={[
      { t: mulai, cx: 940, cy: 690, z: 1.8, gx: 25 },
      { t: b["72e"][0] - 0.15, cx: 1180, cy: 650, z: 2.7, dorong: 0.03 },
      { t: b["72f"][0] - 0.15, cx: 1060, cy: 740, z: 2.7 },
      { t: b["72g"][0] - 0.15, cx: 1200, cy: 650, z: 3.0, dorong: 0.035 },
    ]}>
      <Jendela t={t} nyala={1}>
        <Orang spek={LARAS_HIDUP} pose={{ tangan: [58, -112], tangan2: [30, -36], kepala: -12, condong: 8 + Math.sin(t * 5) * 4 }} x={622} y={742} s={0.64} arah={1} mulut={mulutDi(t * 0.7)} {...u} rim="#fff0cf" />
      </Jendela>
      <Orang spek={DARMO} pose={d} x={1200} y={868} s={1.0} arah={-1} mulut={bicara(t, jadwal, "72e", "72g")} {...u} />
      <Orang spek={WARSI} pose={w} x={wx} y={865} s={1.0} arah={1} mulut={bicara(t, jadwal, "72f")} {...u} />
      {/* yang ia takuti: bayangan jeruji jatuh di tubuhnya */}
      {jeruji > 0 ? (
        <g opacity={jeruji * 0.8} stroke="#030305" strokeWidth={11}>
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${1100 + i * 42} 440 L ${1100 + i * 42} 900`} />)}
        </g>
      ) : null}
    </Dulu>
  );
};

// ---------- 81a-81b: penangkapan, warga menunduk ----------
export const Ditahan: React.FC<{ t: number; mulai: number; jadwal: Jadwal }> = ({ t, mulai, jadwal }) => {
  const b = jadwal.baris;
  const u = umum(t, "pagi");
  const jalan = Math.max(0, Math.min(1, (t - mulai) / (b["81b"][1] + 1 - mulai)));
  const x = L(1500, 900, jalan);
  const langkah = (d: number) => fase(1500 - x + d, 380);
  const tunduk: Pose = { tangan: [16, -6], tangan2: [10, -8], kepala: 24, bahu: 0.5 };
  return (
    <Panggung latar="L2_pagi" waktu="pagi" t={t} jadwal={jadwal} masuk={0.6} keluar={0.4} bidik={[
      { t: mulai, cx: 1420, cy: 720, z: 1.8, gx: -35 },
      { t: b["81b"][0] - 0.2, cx: 1830, cy: 730, z: 2.1, dorong: 0.025 },
    ]}>
      <Orang spek={TETANGGA} pose={tunduk} x={1700} y={885} s={1.0} arah={-1} {...u} />
      <Orang spek={NINGSIH} pose={tunduk} x={1850} y={905} s={1.08} arah={-1} {...u} />
      <Orang spek={TETANGGA} pose={tunduk} x={2010} y={890} s={1.02} arah={-1} {...u} />
      <Orang spek={PETUGAS} pose={{ tangan: [34, -30], langkah: langkah(60) }} x={x - 130} y={940} s={1.22} arah={-1} {...u} />
      <Orang spek={DARMO} pose={{ tangan: [34, -22], tangan2: [30, -24], kepala: 24, condong: 8, langkah: langkah(0) }} x={x} y={945} s={1.2} arah={-1} {...u} />
      <Orang spek={PETUGAS} pose={{ tangan: [44, -60], langkah: langkah(140) }} x={x + 135} y={950} s={1.22} arah={-1} {...u} />
    </Panggung>
  );
};
