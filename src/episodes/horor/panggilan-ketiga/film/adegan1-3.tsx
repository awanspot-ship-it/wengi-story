import React from "react";
import { Laras } from "../Hantu";
import { P } from "../gestur";
import { TanganLaras } from "../TanganLaras";
import { BAYU, Orang, Pose, SUMIRAH, WARSI } from "../tokoh";
import { Gelang, KelambuDipan, LenganDekat, Pintu, TasMeja, Teplok, Tungku } from "./benda";
import { campur, fase, ke, L, susun } from "./dasar";
import { kataDi } from "./kata";
import { KilasKecil } from "./kilas";
import { KilasLahir, SisipanSetahunLalu } from "./sisipan";
import { bicara, Cahaya, Panggung, useDetik } from "./panggung";
import { BayangJendela, LANTAI, S, umum } from "./rumah";

// ================= 1: rumah bidan, magrib =================
export const J1 = susun([{ jeda: 0.6 }, 1, 2, 3, 4, "4a", 5, 6, 7, 8, 9, { jeda: 0.6 }, 10, { jeda: 1.5 }]);

export const Adegan1: React.FC = () => {
  const t = useDetik();
  const b = J1.baris;
  const u = umum(t, "magrib");
  const lahir = b["4a"][0] + kataDi("4a", "laras", 1.6) - 0.2;
  const jalanKe = (dari: number, ke_: number, a: number, z: number) => L(dari, ke_, Math.max(0, Math.min(1, (t - a) / (z - a))));
  // posisi Sumirah: meja -> palang pintu -> meja -> pintu -> keluar
  let x = 1625, y = LANTAI, s = S, arah: 1 | -1 = -1;
  let pose: Pose = { tangan: [80, -80], tangan2: [48, -50], condong: 10, kepala: 8 };
  if (t > b[1][0] + 0.8) pose = campur(pose, { tangan: [64, -62], tangan2: [20, -20], kepala: -4, bahu: 0.5 }, ke(t, b[1][0] + 0.8, b[1][0] + 1.3));
  if (t >= b[4][0]) pose = { tangan: [8, 16], kepala: 10, bahu: 0.4 };
  if (t >= b[5][0]) {
    arah = 1;
    x = jalanKe(1625, 1765, b[5][0], b[5][0] + 1.2);
    pose = t < b[5][0] + 1.2 ? { langkah: fase(x - 1625, 520) } : campur({ tangan: [70, -110], tangan2: [62, -104] }, { tangan: [72, -52], tangan2: [64, -46], condong: 8 }, ke(t, b[5][0] + 1.4, b[5][0] + 2.4));
  }
  if (t >= b[6][0]) { x = 1625; arah = -1; pose = { tangan: [8, 16], kepala: -6, bahu: 0.4 }; }
  if (t >= b[7][0]) {
    const tutup: Pose = { tangan: [-8, -134], tangan2: [30, -136], kepala: 14, condong: 6, bahu: 0.8 };
    pose = campur(campur(pose, tutup, ke(t, b[7][0], b[7][0] + 0.5)), { tangan: [16, -10], tangan2: [10, -8], kepala: 14 }, ke(t, b[7][0] + 1.0, b[7][0] + 1.6));
  }
  if (t >= b[8][0]) pose = { tangan: [14, 10], kepala: -4, bahu: 0.3 };
  const ambil = b[9][0];
  if (t >= ambil) pose = campur({ tangan: [82, -78], tangan2: [20, -20], condong: 14 }, P.sTas, ke(t, ambil + 0.5, ambil + 1.1));
  const jalan = b[9][1] - 0.3;
  if (t >= jalan) {
    arah = 1;
    const k = ke(t, jalan, b[10][1] + 0.6);
    x = L(1625, 1850, k); y = L(LANTAI, 806, k); s = L(S, 1.32, k);
    pose = { ...P.sTas, langkah: fase(k * 330, 460) };
  }
  const bayu: Pose = { lesehan: 1, pegang: "bantal", tangan: [38, -50], tangan2: t > b[3][0] ? [30, -66] : [36, -72], kepala: t > b[3][0] && t < b[3][1] ? -8 : 10 };
  const buka = ke(t, b[10][0] - 0.5, b[10][0] + 0.5);
  const goyang = t > b[6][0] && t < b[7][0] ? 0.55 + 0.45 * Math.abs(Math.sin(t * 17)) : 1;
  const hilang = ke(t, b[10][1] + 0.2, b[10][1] + 0.9);
  if (t >= lahir && t < b["4a"][1] + 0.35) return <KilasLahir t={t} mulai={lahir} jadwal={J1} />;
  return (
    <Panggung latar="L1_magrib" waktu="magrib" t={t} jadwal={J1} masuk={0} bidik={[
      { t: 0, cx: 1500, cy: 570, z: 3.1, dorong: 0.01 },
      { t: b[2][0] - 0.2, cx: 1100, cy: 580, z: 1.12, dorong: 0.016 },
      { t: b[3][0] - 0.3, cx: 470, cy: 690, z: 2.2 },
      { t: b[4][0] - 0.3, cx: 1560, cy: 560, z: 2.1 },
      { t: b[5][0] - 0.2, cx: 1820, cy: 540, z: 2.2 },
      { t: b[6][0] - 0.2, cx: 1330, cy: 470, z: 1.7, dorong: 0.025 },
      { t: b[7][0] - 0.3, cx: 1480, cy: 560, z: 1.9 },
      { t: b[8][0] - 0.2, cx: 1360, cy: 460, z: 1.8 },
      { t: b[9][0] - 0.3, cx: 1620, cy: 590, z: 1.7, gx: 18 },
      { t: b[10][0] - 0.4, cx: 1830, cy: 560, z: 1.8, dorong: 0.035 },
    ]}>
      {t > b[6][0] && t < b[9][0] ? <BayangJendela t={t} a={ke(t, b[6][0], b[6][0] + 0.6) * 0.8} /> : null}
      <Pintu buka={buka} palang={ke(t, b[5][0] + 1.4, b[5][0] + 2.4)} warna="#1a0812" />
      <Teplok x={1190} y={615} t={t} nyala={goyang} />
      {t < ambil + 0.7 ? <TasMeja x={1480} y={617} /> : null}
      <KelambuDipan t={t} geser={1} a={0.18} />
      <Orang spek={BAYU} pose={bayu} x={420} y={790} s={S} arah={1} mulut={bicara(t, J1, 3)} {...u} />
      <g opacity={1 - hilang}>
        <Orang spek={SUMIRAH} pose={t < ambil + 0.7 && pose.pegang ? { ...pose, pegang: undefined } : pose} x={x} y={y} s={s} arah={arah} mulut={bicara(t, J1, 4, 7, 9)} {...u} />
      </g>
    </Panggung>
  );
};

// ================= 2: rumah kosong, malam =================
export const J2 = susun([{ jeda: 0.8 }, 11, { jeda: 0.8, nama: "dalam" }, 12, 13, 14, { jeda: 0.5 }, 15, { jeda: 2, nama: "sunyi" }, 16, 17, 18, { jeda: 1.2 }]);

const Belimbing: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[[1840, 300], [1900, 190], [1975, 330], [2050, 215], [2120, 320], [2180, 180], [2250, 300], [2010, 130], [2280, 380], [1860, 420], [2140, 250]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y + Math.sin(t * 0.8 + i) * 2})`}>
        <ellipse rx={20} ry={30} fill="#e0b53a" opacity={0.12} />
        <path d="M 0 -17 C 11 -12 11 12 0 17 C -11 12 -11 -12 0 -17 Z" fill="#c9a032" opacity={0.85} />
        <path d="M 0 -16 L 0 16" stroke="#7d6418" strokeWidth={2} />
      </g>
    ))}
  </g>
);

export const Adegan2: React.FC = () => {
  const t = useDetik();
  const b = J2.baris;
  const dalam = J2.titik.dalam;
  const u = umum(t, "malam");
  if (t < dalam) {
    const x = L(200, 1130, t / dalam);
    return (
      <Panggung latar="L5_malam" waktu="malam" t={t} jadwal={J2} keluar={0} bidik={[{ t: 0, cx: 1250, cy: 600, z: 1.15, gx: 55, dorong: 0.012 }]}>
        <Belimbing t={t} />
        <Orang spek={SUMIRAH} pose={{ ...P.sTas, langkah: fase(x - 200, 390) }} x={x} y={905} s={1.14} arah={1} {...u} />
      </Panggung>
    );
  }
  const setelah = t > J2.titik.sunyi + 1.6; // dari gambar tangan ke setengah badan
  const dorong = t > b[14][0] && t < b[14][1] ? 1 : 0;
  const sum: Pose = campur({ ...P.sLutut, tangan: [58, -50], tangan2: [48, -62] }, { ...P.sLutut, tangan: [66, -78], condong: 14 }, dorong ? ke(t, b[14][0], b[14][0] + 0.4) : 0);
  const tegang: Pose = { lutut: 1, tangan: [40, -34], tangan2: [30, -40], condong: -6, kepala: -6, bahu: 0.6 };
  const genggam = ke(t, b[15][0] + kataDi("15", "tangan", 4.26) - 0.2, b[15][0] + kataDi("15", "tangan", 4.26) + 1.2) * (1 - ke(t, J2.titik.sunyi + 1.5, J2.titik.sunyi + 1.9));
  const napas = Math.sin(t * 3.4) * 3;
  const dekat = ke(t, b[16][0], b[18][1]);
  return (
    <Panggung latar="L4_malam" waktu="malam" t={t} jadwal={J2} masuk={0} terang={1.05} bidik={[
      { t: dalam, cx: 1230, cy: 680, z: 1.45 },
      { t: b[13][0] - 0.3, cx: 980, cy: 640, z: 2.0 },
      { t: b[14][0] - 0.3, cx: 1400, cy: 720, z: 1.9 },
      { t: b[15][0] - 0.2, cx: 1230, cy: 690, z: 1.4 },
      { t: b[15][0] + kataDi("15", "tangan", 4.26) - 0.2, cx: 1465, cy: 762, z: 2.9, dorong: 0.03 },
      { t: J2.titik.sunyi + 1.7, cx: 1390, cy: 660, z: 1.9 },
      { t: b[18][0] - 0.2, cx: 1250, cy: 580, z: 2.1, dorong: 0.03 },
    ]}>
      <clipPath id="kelambu"><path d="M 600 245 L 1300 235 L 1345 885 L 560 880 Z" /></clipPath>
      <Cahaya x={setelah ? L(960, 1170, dekat) : 960} y={setelah ? 640 : 700} r={setelah ? 330 : 380} a={0.9} t={0} warna="#9fb2ee" />
      <g clipPath="url(#kelambu)" opacity={0.92}>
        {!setelah ? (
          <g transform={`translate(1140 ${725 + napas}) rotate(-80)`}>
            <Laras x={0} y={0} s={1.35} t={t} mode="bayangan" warna="#04060e" />
          </g>
        ) : (
          <Laras x={L(960, 1170, dekat)} y={880} s={L(1.35, 1.6, dekat)} t={t} condong={10 * dekat} leher={0.35 * dekat} mode="bayangan" warna="#04060e" />
        )}
      </g>
      <Orang spek={SUMIRAH} pose={setelah ? tegang : sum} x={1560} y={965} s={1.55} arah={-1} mulut={bicara(t, J2, 12, 14, 17)} {...u} />
      {genggam > 0 ? (
        <g transform={`translate(${L(1330, 1474, genggam)} 757) scale(1.45)`}>
          <TanganLaras pangkal={[-200, 14]} pergelangan={[0, 0]} arah={6} lengkung={genggam} t={t} />
        </g>
      ) : null}
    </Panggung>
  );
};

// ================= 3: pagi, teras lalu rumah Warsi =================
export const J3 = susun([{ jeda: 1.5 }, 19, { jeda: 1.6, nama: "gelang" }, { jeda: 0.8, nama: "warsi" }, 20, 21, 22, 23, 24, "24a", "24b", 25, 26, 27, { jeda: 1.4 }, { jeda: 0.8, nama: "teras" }, "27a", "27b", "27c", "27d", "27e", "27f", "27g", "27h", "27i", "27j", "27k", "27l", { jeda: 1.8 }, { jeda: 0.6, nama: "kosong" }, "27m", "27n", "27o", "27p", { jeda: 1.8 }]);

export const Adegan3: React.FC = () => {
  const t = useDetik();
  const b = J3.baris;
  const warsi = J3.titik.warsi;
  const u = umum(t, "pagi");
  if (t >= J3.titik.teras) return <SisipanSetahunLalu t={t} jadwal={J3} />;
  if (t < warsi) {
    const bangun = ke(t, 0.6, 1.6);
    const pose = campur({ duduk: 1, tangan: [44, -22], tangan2: [38, -26], kepala: 26, bahu: 0.6, condong: 8 }, { duduk: 1, tangan: [52, -40], tangan2: [40, -34], kepala: 16 }, bangun);
    const dekat = t > b[19][0] + 1.7;
    return (
      <Panggung latar="L2_pagi" waktu="pagi" t={t} jadwal={J3} keluar={0} masuk={1} bidik={[{ t: 0, cx: 740, cy: 610, z: 2.1, dorong: 0.02 }]}
        atas={dekat ? <LenganDekat kain="#2c6b66" gelang={ke(t, J3.titik.gelang - 0.2, J3.titik.gelang + 0.5)} /> : undefined}>
        <Orang spek={SUMIRAH} pose={{ ...pose, pegang: "tas" }} x={690} y={712} s={0.76} arah={1} {...u} />
      </Panggung>
    );
  }
  // "Anak Ningsih. Dari kecil..." -> kilas balik Laras kecil
  const kecil = b[24][0] + kataDi("24", "anak", 1.4) - 0.2;
  if (t >= kecil && t < b[24][0] + kataDi("24", "pergi", 5.8) - 0.15) return <KilasKecil t={t} mulai={kecil} jadwal={J3} />;
  const masukK = ke(t, warsi, b[20][0] + 0.2);
  const sx = L(1880, 1460, masukK);
  const kaget = ke(t, b[21][0] - 0.4, b[21][0] + 0.4);
  const angkat: Pose = { tangan: [70, -112], tangan2: [10, 14], kepala: -2 };
  const singkap: Pose = { tangan: [60, -84], tangan2: [38, -78], kepala: 8 };
  let sum: Pose = t < b[20][0] ? { langkah: fase(1880 - sx, 520) } : angkat;
  if (t >= b[22][0]) sum = { tangan: [30, -30], tangan2: [8, 16], kepala: -2 };
  if (t >= b[24][0]) sum = { tangan: [46, -66], tangan2: [8, 16], condong: 6, kepala: -4 };
  if (t >= b[26][0]) sum = campur({ tangan: [8, 16] }, singkap, ke(t, b[26][0], b[26][0] + 0.5));
  const gemetar = Math.sin(t * 31) * 2.5;
  let w: Pose = campur(P.wTungku, { ...P.wMundur, tangan: [56 + gemetar, -112], tangan2: [46 - gemetar, -86] }, kaget);
  if (t >= b[23][0]) w = campur(w, { condong: 6, tangan: [44 + gemetar, -60], tangan2: [30, -56], kepala: 12, bahu: 0.5 }, ke(t, b[23][0], b[23][0] + 0.6));
  if (t >= b[27][0]) w = { condong: 14, tangan: [24 + gemetar, -128], tangan2: [34, -60], kepala: 16, bahu: 0.8 };
  const wx = L(1090, 1030, kaget);
  const lengan = t > b[26][0] + 1.0 && t < b[26][1] + 0.3;
  const W = { cx: 1100, cy: 580, z: 1.95 };
  const Sm = { cx: 1400, cy: 550, z: 1.95 };
  const dua = { cx: 1190, cy: 600, z: 1.45 };
  return (
    <Panggung latar="L3_pagi" waktu="pagi" t={t} jadwal={J3} masuk={0.4} bidik={[
      { t: warsi, ...dua, cx: 1240 },
      { t: b[20][0] - 0.2, ...Sm },
      { t: b[21][0] - 0.3, ...W },
      { t: b[22][0] - 0.3, ...Sm },
      { t: b[23][0] - 0.3, ...W },
      { t: b[24][0] - 0.3, ...Sm },
      { t: b["24a"][0] - 0.2, ...Sm, z: 2.4 },
      { t: b["24b"][0] - 0.2, ...W, z: 2.3, dorong: 0.025 },
      { t: b[25][0] - 0.3, ...W },
      { t: b[25][0] + kataDi("25", "sudah", 3.3) - 0.15, ...dua },
      { t: b[26][0] - 0.3, ...Sm },
      { t: b[27][0] - 0.3, ...W, z: 2.2, dorong: 0.025 },
    ]} atas={lengan ? <LenganDekat kain="#2c6b66" naik={0.55} /> : undefined}>
      <Tungku x={860} y={885} t={t} />
      <Orang spek={WARSI} pose={w} x={wx} y={LANTAI} s={S} arah={t < b[20][0] - 0.3 ? -1 : 1} mulut={bicara(t, J3, 21, 23, "24b", 25, 27)} {...u} />
      <Orang spek={SUMIRAH} pose={sum} x={sx} y={LANTAI} s={S} arah={-1} mulut={bicara(t, J3, 20, 22, 24, "24a", 26)} {...u} />
      {t >= b[20][0] && t < b[22][0] ? <Gelang x={sx - 70 * 1.59} y={LANTAI - 262 * 1.59 + 14} r={20} manik={5.5} /> : null}
    </Panggung>
  );
};
