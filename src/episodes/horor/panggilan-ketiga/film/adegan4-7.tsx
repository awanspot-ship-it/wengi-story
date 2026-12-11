import React from "react";
import { Laras } from "../Hantu";
import { P } from "../gestur";
import { BAYU, DARMO, Orang, Pose, SUMIRAH, TETANGGA } from "../tokoh";
import { KelambuDipan, Koper, LenganDekat, Pintu, Selimut, Teplok } from "./benda";
import { campur, fase, ke, L, susun } from "./dasar";
import { kataDi } from "./kata";
import { bicara, Cahaya, Panggung, useDetik } from "./panggung";
import { KilasSenter } from "./sisipan";
import { BayangJendela, LANTAI, S, umum } from "./rumah";

// ================= 4: jalan desa, sore =================
export const J4 = susun([{ jeda: 3 }, 28, 29, 30, 31, 32, 33, 34, "34a", { jeda: 2 }, 35, { jeda: 2.4, nama: "pergi" }, "35a", "35b", "35c", "35d", "35e", { jeda: 2 }]);

export const Adegan4: React.FC = () => {
  const t = useDetik();
  const b = J4.baris;
  const u = umum(t, "sore");
  const datang = ke(t, 0, 2.8);
  const sx = L(760, 1100, datang);
  const pergi = J4.titik.pergi;
  const dx = t < pergi ? L(1900, 1480, ke(t, 0.4, 3)) : L(1480, 1330, ke(t, pergi, pergi + 2));
  const gelang: Pose = { tangan: [26, -34], tangan2: [12, -30], kepala: 6 };
  let s: Pose = t < 2.8 ? { ...P.sTas, langkah: fase(sx - 760, 400) } : { ...P.sTas };
  if (t >= b[31][0]) s = { ...P.sTas, tangan2: [40, -54], condong: 6, kepala: -4 };
  if (t >= b[33][0]) s = campur({ ...P.sTas }, { ...gelang, pegang: "tas" }, ke(t, b[33][0], b[33][0] + 0.8));
  let d: Pose = t < 3 ? { ...P.dSedekap, langkah: fase(1900 - dx, 400) } : P.dSedekap;
  if (t >= b[32][0]) d = { tangan: [44, -44], tangan2: [4, 12], condong: 4, kepala: -2 };
  if (t >= b[34][0]) d = P.dSedekap;
  if (t >= b[35][0] - 0.8) d = { ...P.dSedekap, condong: 14, kepala: 8 };
  if (t >= pergi) d = { tangan: [10, 14], langkah: fase(1480 - dx, 400) };
  const tetangga = t >= b["35a"][0] - 0.4;
  const datangT = ke(t, b["35a"][0] - 0.4, b["35a"][0] + 0.8);
  const tx = L(1720, 1430, datangT);
  let tg: Pose = datangT < 1 ? { tangan: [24, -30], condong: 10, langkah: fase(1720 - tx, 340) } : { tangan: [30, -112], tangan2: [20, -30], condong: 12, kepala: 4 };
  if (t > b["35c"][0] - 0.2) tg = { tangan: [26, -50], tangan2: [20, -44], kepala: 18, bahu: 0.6 };
  if (t > b["35e"][0] - 0.2) tg = { tangan: [18, 4], condong: 8, kepala: -6 };
  if (t > b["35a"][0]) s = { ...P.sTas, kepala: t > b["35e"][0] + 0.8 ? 22 : -2, bahu: t > b["35e"][0] + 0.8 ? 0.8 : 0 };
  if (t >= b["35c"][0] - 0.2 && t < b["35d"][1] + 0.3) return <KilasSenter t={t} mulai={b["35c"][0] - 0.2} keliling={b["35d"][0]} jadwal={J4} />;
  const Tg = { cx: 1420, cy: 720, z: 2.5 };
  const Sm = { cx: 1110, cy: 720, z: 2.5 };
  const D = { cx: 1475, cy: 700, z: 2.5 };
  const dua = { cx: 1290, cy: 720, z: 1.8 };
  return (
    <Panggung latar="L2_sore" waktu="sore" t={t} jadwal={J4} bidik={[
      { t: 0, cx: 1270, cy: 640, z: 1.12, dorong: 0.02 },
      { t: b[28][0] - 0.2, ...D },
      { t: b[29][0] - 0.3, ...Sm },
      { t: b[30][0] - 0.3, ...D },
      { t: b[31][0] - 0.3, ...Sm },
      { t: b[32][0] - 0.3, ...D },
      { t: b[33][0] - 0.3, ...Sm },
      { t: b[34][0] - 0.3, ...D, cx: 1470, cy: 660, z: 3.2, dorong: 0.03 },
      { t: b["34a"][0] - 0.2, ...Sm, z: 3.0 },
      { t: b["34a"][1] + 0.3, ...D, cx: 1470, cy: 660, z: 3.4, dorong: 0.04 },
      { t: b[35][0] - 0.3, ...D, cx: 1450, cy: 680, z: 2.8 },
      { t: pergi, ...dua, z: 1.6 },
      { t: b["35a"][0] - 0.4, ...dua },
      { t: b["35b"][0] - 0.2, ...Sm },
      { t: b["35c"][0] - 0.2, ...Tg },
      { t: b["35e"][0] - 0.2, ...Tg, z: 3.0 },
      { t: b["35e"][0] + 1.2, ...Sm, z: 3.0, dorong: 0.03 },
    ]}>
      <Orang spek={SUMIRAH} pose={s} x={sx} y={925} s={1.2} arah={1} mulut={bicara(t, J4, 29, 31, 33, "34a", "35b")} {...u} />
      {tetangga ? (
        <Orang spek={TETANGGA} pose={tg} x={tx} y={930} s={1.2} arah={-1} mulut={bicara(t, J4, "35a", "35c", "35e")} {...u} />
      ) : (
        <Orang spek={DARMO} pose={d} x={dx} y={930} s={1.2} arah={-1} mulut={bicara(t, J4, 28, 30, 32, 34, 35)} {...u} />
      )}
    </Panggung>
  );
};

// ================= 5: malam kedua =================
export const J5 = susun([{ jeda: 0.8 }, 36, { jeda: 1.2 }, 37, 38, { jeda: 0.6 }, 39, { jeda: 3.2, nama: "tunggu" }, 40, { jeda: 0.6 }, 41, 42, 43, { jeda: 2.6, nama: "pagi" }]);

export const Adegan5: React.FC = () => {
  const t = useDetik();
  const b = J5.baris;
  const u = umum(t, "malam");
  const terjaga = ke(t, b[37][0], b[37][0] + 0.7);
  let s: Pose = campur({ duduk: 1, tangan: [30, -8], tangan2: [24, -10], kepala: 12 }, { duduk: 1, tangan: [34, -20], tangan2: [26, -18], kepala: -8, bahu: 0.5 }, terjaga);
  const tutup: Pose = { duduk: 1, pegang: "bantal", tangan: [14, -134], tangan2: [-10, -134], kepala: 16, bahu: 1, condong: 10 };
  const k = ke(t, b[38][0] - 0.5, b[38][0] + 0.2);
  if (k > 0) s = campur(s, tutup, k);
  if (t >= b[42][0]) s = campur(tutup, { duduk: 1, tangan: [40, -26], tangan2: [30, -30], kepala: 10 }, ke(t, b[42][0] - 0.2, b[42][0] + 0.5));
  const leher = ke(t, J5.titik.tunggu + 0.3, J5.titik.tunggu + 2.6);
  const bayang = ke(t, b[37][0] - 0.2, b[37][0] + 0.8) * (1 - ke(t, J5.titik.pagi, J5.titik.pagi + 0.8));
  const bangun = ke(t, b[41][0] - 0.8, b[41][0]);
  const bayu: Pose = campur({ lesehan: 1, tangan: [30, -20], tangan2: [24, -22], kepala: 30, condong: -10 }, { lesehan: 1, tangan: [30, -22], tangan2: [24, -24], kepala: -8 }, bangun);
  const pagi = ke(t, J5.titik.pagi, J5.titik.pagi + 2);
  const dekat = t > b[40][0] + kataDi("40", "bantal", 3.2) - 0.15 && t < b[40][1];
  return (
    <Panggung latar="L1_malam" waktu="malam" t={t} jadwal={J5} terang={1.12} bidik={[
      { t: 0, cx: 1280, cy: 560, z: 1.1, dorong: 0.014 },
      { t: b[37][0] - 0.2, cx: 1340, cy: 440, z: 1.9, dorong: 0.02 },
      { t: b[38][0] - 0.6, cx: 700, cy: 650, z: 2.1 },
      { t: b[39][0] - 0.2, cx: 1340, cy: 420, z: 1.8, dorong: 0.01 },
      { t: J5.titik.tunggu, cx: 1340, cy: 380, z: 1.65, dorong: 0.025 },
      { t: b[40][0] - 0.2, cx: 640, cy: 650, z: 2.5 },
      { t: b[41][0] - 0.8, cx: 440, cy: 680, z: 2.3 },
      { t: b[42][0] - 0.3, cx: 570, cy: 660, z: 1.9 },
      { t: b[43][0] - 0.3, cx: 1100, cy: 560, z: 1.15, dorong: 0.018 },
    ]} atas={<>
      {dekat ? <LenganDekat kain="#2c6b66" naik={0.62} /> : null}
      {pagi > 0 ? <rect width={1920} height={1080} fill="#f4ecd6" opacity={pagi * 0.9} /> : null}
    </>}>
      {bayang > 0 ? <BayangJendela t={t} a={bayang * 0.85} leher={leher} /> : null}
      {pagi > 0 ? <rect x={1192} y={232} width={304} height={333} fill="#ffe9b8" opacity={pagi} /> : null}
      <Pintu warna="#0c1022" />
      <Teplok x={1190} y={615} t={t} nyala={0.5} r={260} />
      <KelambuDipan t={t} geser={1} a={0.18} />
      <Orang spek={BAYU} pose={bayu} x={390} y={790} s={S} arah={1} mulut={bicara(t, J5, 41)} {...u} />
      <Selimut x={380} y={786} lebar={190} naik={1 - bangun} />
      <Orang spek={SUMIRAH} pose={s} x={660} y={LANTAI} s={S} arah={t > b[41][0] - 0.2 && t < b[43][0] ? -1 : 1} mulut={bicara(t, J5, 38, 42)} {...u} />
    </Panggung>
  );
};

// ================= 6: teras, sore =================
export const J6 = susun([{ jeda: 1.8 }, 44, 45, 46, { jeda: 2 }, 47, 48, 49, 50, 51, { jeda: 1.6 }]);

export const Adegan6: React.FC = () => {
  const t = useDetik();
  const b = J6.baris;
  const u = umum(t, "sore");
  let s: Pose = { tangan: [10, 16], tangan2: [4, 16] };
  if (t >= b[45][0]) s = { tangan: [36, -40], tangan2: [6, 16], condong: 5, kepala: -4 };
  if (t >= b[46][0]) s = { tangan: [10, 16] };
  if (t >= b[47][0] - 1.8) s = campur(s, { tangan: [20, -2], tangan2: [14, -4], kepala: 20, bahu: 0.5 }, ke(t, b[47][0] - 1.8, b[47][0] - 0.8));
  if (t >= b[48][0]) s = { tangan: [22, -60], tangan2: [6, 16], kepala: -2 };
  if (t >= b[49][0]) s = { tangan: [10, 16], kepala: 10, bahu: 0.4 };
  const peluk = ke(t, b[51][0] - 0.3, b[51][0] + 0.5);
  if (t >= b[51][0] - 0.3) s = campur({ tangan: [10, 16] }, { jongkok: 0.5, tangan: [48, -34], tangan2: [40, -52], condong: 10, kepala: 10 }, peluk);
  const bayu: Pose = { pegang: "bantal", tangan: [26, -30], tangan2: [18, -48], kepala: t > b[50][0] && t < b[51][1] ? -16 : 8, bahu: 0.4 };
  let d: Pose = P.dSedekap;
  if (t >= b[46][0]) d = { tangan: [30, -34], tangan2: [4, 12], kepala: -8, condong: 4 };
  if (t >= b[49][0]) d = { tangan: [52, -62], tangan2: [4, 12], kepala: -6 };
  const Sm = { cx: 800, cy: 660, z: 2.7 };
  const D = { cx: 1120, cy: 700, z: 2.7 };
  const semua = { cx: 930, cy: 680, z: 1.75 };
  return (
    <Panggung latar="L2_sore" waktu="sore" t={t} jadwal={J6} saring="saturate(0.92)" bidik={[
      { t: 0, ...semua },
      { t: b[44][0] - 0.2, ...D },
      { t: b[45][0] - 0.3, ...Sm },
      { t: b[46][0] - 0.3, ...D },
      { t: b[46][1] + 0.2, ...Sm, cx: 760, cy: 640, z: 3.2, dorong: 0.035 },
      { t: b[48][0] - 0.2, ...semua, z: 2.1 },
      { t: b[49][0] - 0.3, ...D },
      { t: b[50][0] - 0.3, cx: 760, cy: 670, z: 3 },
      { t: b[51][1] + 0.2, ...semua, z: 1.55 },
    ]}>
      <Koper x={612} y={762} s={0.9} />
      <Koper x={905} y={766} s={0.8} />
      <Orang spek={BAYU} pose={bayu} x={700} y={760} s={0.8} arah={1} mulut={bicara(t, J6, 50)} {...u} />
      <Orang spek={SUMIRAH} pose={s} x={820} y={758} s={0.8} arah={t >= b[51][0] - 0.3 ? -1 : 1} mulut={bicara(t, J6, 45, 47, 48, 51)} {...u} />
      <Orang spek={DARMO} pose={d} x={1130} y={885} s={1.08} arah={-1} mulut={bicara(t, J6, 44, 46, 49)} {...u} />
    </Panggung>
  );
};

// ================= 7: malam ketiga =================
export const J7 = susun([{ jeda: 1.6 }, 52, { jeda: 0.9 }, 53, 54, { jeda: 0.7 }, 55, 56, { jeda: 0.7 }, 57, { jeda: 2.2, nama: "hening" }, 58, 59, { jeda: 1.2 }, 60, { jeda: 1.6 }]);

export const Adegan7: React.FC = () => {
  const t = useDetik();
  const b = J7.baris;
  const u = umum(t, "malam");
  const hening = J7.titik.hening;
  const jalan = ke(t, b[57][1] - 0.2, hening + 1.4);
  const bx = L(430, 1150, jalan);
  const by = L(790, LANTAI, ke(jalan, 0, 0.18));
  const duduk: Pose = { lesehan: 1, tangan: [30, -22], tangan2: [24, -24], kepala: -6 };
  const bayu: Pose = t < b[57][1] - 0.2 ? duduk : jalan < 1 ? { tangan: [6, 20], kepala: -4, langkah: fase(bx - 430, 340), mata: 0 } : { tangan: [4, 22], tangan2: [2, 22], kepala: -6 };
  const sx = t < b[55][0] ? 1450 : L(1450, 700, ke(t, b[55][0], b[55][0] + 1.2));
  const peluk: Pose = { duduk: 0.3, lutut: 0.5, tangan: [58, -62], tangan2: [46, -44], condong: 14 };
  let s: Pose = { tangan: [34, -14], tangan2: [28, -18], kepala: 8, condong: 8 };
  if (t >= b[53][0] - 0.6) s = { tangan: [10, 8], tangan2: [24, -76], kepala: -10, bahu: 0.8 };
  if (t >= b[55][0]) s = t < b[55][0] + 1.2 ? { langkah: fase(1450 - sx, 520), tangan: [40, -40] } : peluk;
  const kejar = ke(t, b[59][1], b[60][0]);
  const sx2 = t >= b[57][1] + 0.5 ? L(700, 980, ke(t, b[57][1] + 0.5, hening + 1.6)) : sx;
  if (t >= b[57][1] + 0.5) s = t < hening + 1.6 ? { tangan: [66, -50], tangan2: [52, -40], langkah: fase(sx2 - 700, 520), condong: 12 } : { lutut: 1, tangan: [50, -46], tangan2: [38, -34], kepala: -4, bahu: 0.7 };
  if (t >= b[60][0]) s = campur(s, { lutut: 1, tangan: [26, -52], tangan2: [20, -48], kepala: -10 }, kejar);
  const muncul = ke(t, hening + 0.6, hening + 2);
  const bayang = ke(t, b[52][0] - 0.2, b[52][0] + 0.8) * (1 - muncul);
  const garis = ke(t, 0.2, 1.4) * (1 - ke(t, b[53][0], b[53][0] + 0.5));
  const tanganKecil = t > b[59][0] + 2.4 && t < b[59][1] + 0.6;
  return (
    <Panggung latar="L1_malam" waktu="malam" t={t} jadwal={J7} terang={1.05} bidik={[
      { t: 0, cx: 1840, cy: 720, z: 2.4, dorong: 0.02 },
      { t: b[52][0] + 1.2, cx: 1340, cy: 430, z: 1.8 },
      { t: b[53][0] - 0.6, cx: 1420, cy: 580, z: 2.2 },
      { t: b[54][0] - 0.2, cx: 430, cy: 680, z: 2.3 },
      { t: b[55][0] - 0.2, cx: 800, cy: 660, z: 1.5 },
      { t: b[56][0] - 0.2, cx: 540, cy: 680, z: 2.2 },
      { t: b[57][0] - 0.2, cx: 420, cy: 660, z: 2.9, dorong: 0.02 },
      { t: b[57][1] + 0.1, cx: 900, cy: 640, z: 1.35, dorong: 0.008 },
      { t: hening + 0.6, cx: 640, cy: 620, z: 1.45, dorong: 0.02 },
      { t: b[58][0] - 0.1, cx: 470, cy: 560, z: 2.0, dorong: 0.02 },
      { t: b[59][0] - 0.2, cx: 700, cy: 630, z: 1.35 },
      { t: b[60][0] - 0.3, cx: 980, cy: 640, z: 2.3, dorong: 0.02 },
    ]} atas={tanganKecil ? <LenganDekat anak kain="#dedbd0" /> : undefined}>
      {bayang > 0 ? <BayangJendela t={t} a={bayang * 0.8} /> : null}
      <Pintu warna="#0b0e1e" />
      {garis > 0 ? (
        <g opacity={garis}>
          <rect x={1698} y={800} width={286} height={9} fill="#9fb6e8" />
          <path d={`M 1800 802 L 1890 802 L ${1900 + t * 8} ${900 + t * 14} L ${1760 + t * 6} ${900 + t * 14} Z`} fill="#000" opacity={0.75} />
        </g>
      ) : null}
      <Teplok x={1190} y={615} t={t} nyala={0.45} r={240} />
      <Koper x={1655} y={938} s={1.5} buka={0} />
      <Koper x={1790} y={945} s={1.7} buka={0} />
      <KelambuDipan t={t} geser={0.2} a={0.2} />
      {muncul > 0 ? (
        <g opacity={muncul}>
          <Cahaya x={390} y={560} r={330} a={0.95} t={0} warna="#9fb2ee" />
          <clipPath id="dipanKelambu"><rect x={110} y={322} width={710} height={480} /></clipPath>
          <g clipPath="url(#dipanKelambu)">
            <Laras x={360} y={905} s={1.45} t={t} leher={ke(t, hening + 1, b[59][0])} mode="bayangan" warna="#03050c" />
          </g>
        </g>
      ) : null}
      {muncul > 0 ? <KelambuDipan t={t} geser={0.2} a={0.1 * muncul} /> : null}
      <Orang spek={SUMIRAH} pose={s} x={sx2} y={LANTAI} s={S} arah={t < b[57][1] + 0.5 ? -1 : t < b[58][0] ? 1 : -1} mulut={bicara(t, J7, 53, 55, 60)} {...u} />
      <Orang spek={BAYU} pose={bayu} x={bx} y={by} s={S} arah={1} mulut={bicara(t, J7, 57)} {...u} />
    </Panggung>
  );
};
