import React from "react";
import { JANGKAU, Laras } from "../Hantu";
import { P } from "../gestur";
import { TanganLaras } from "../TanganLaras";
import { WajahKejut } from "../WajahKejut";
import { BAYU, DARMO, Orang, Pose, SUMIRAH, Titik, WARSI } from "../tokoh";
import { DuaGelang, GaliDekat, Gelang, Gundukan, Lubang, Pintu, Selimut, TasMeja, Teplok } from "./benda";
import { campur, fase, halus, Jadwal, ke, L, susun } from "./dasar";
import { kataDi, LAMA_VO } from "./kata";
import { Bidik, bicara, Cahaya, kamera, Kabut, Panggung, useDetik } from "./panggung";
import { BayangJendela, LANTAI, S, umum } from "./rumah";
import { KilasHalaman, KilasJendela, KilasKamar, KilasPalang, KilasPapasan } from "./kilas";
import { Ditahan, KilasHadang, KilasMotif } from "./sisipan";

// ================= 8: galian, malam gelap =================
// Bagian A (baris 61-64) baru; bagian B (65-70) = koreografi adegan uji yang sudah disetujui,
// dipasang utuh lewat satu transformasi ke latar 21:9 (koordinat lama -> dunia baru).
const K = 1.1;
const GX = (x: number) => 1480 + K * (x - 863);
const GY = (y: number) => 900 + K * (y - 864);
const POS = {
  warsi: { x: 709, y: 799, s: 0.88 },
  darmo: { x: 863, y: 864, s: 1.08 },
  sumirah: { x: 1328, y: 923, s: 1.26 },
  bayu: { x: 1505, y: 977, s: 1.43 },
};
const A8 = susun([{ jeda: 2.2 }, 61, 62, 63, { jeda: 3.4, nama: "gali" }, 64, { jeda: 1.2 }]);
const B = A8.lama;
const UJI: Record<number, [number, number]> = { 65: [2.8, 4.6], 66: [5.3, 8.6], 67: [9.3, 13.1], 68: [13.9, 18.0], 69: [19.0, 22.0], 70: [31.2, 33.0] };
export const J8: Jadwal = {
  lama: +(B + 41.3).toFixed(2),
  titik: A8.titik,
  baris: { ...A8.baris, ...Object.fromEntries(Object.entries(UJI).map(([n, [a, z]]) => [n, [a + B, a + B + (LAMA_VO[n] ?? z - a)]])) },
};
const KEJUT = 34.0;
const TARIK = KEJUT + 0.6;
const HANTU = { x: 1610, y: 770, s: 1.15 };
const KEPALA = { x: HANTU.x - JANGKAU.p[0] * HANTU.s, y: HANTU.y + JANGKAU.p[1] * HANTU.s };
const Z0 = 18;
const Z1 = 1.15;
const lama2baru = (t: number, cx: number, cy: number, z: number, dorong = 0.018): Bidik => ({ t, cx: GX(cx), cy: GY(cy), z: z / K, dorong });
const BIDIK_B: Bidik[] = [
  lama2baru(0, 1080, 650, 1.18), lama2baru(2.5, 905, 600, 2.4), lama2baru(5.0, 735, 700, 3.0), lama2baru(9.0, 1300, 625, 2.3),
  lama2baru(13.5, 890, 590, 2.6), lama2baru(18.5, 1210, 690, 1.65, 0.03), lama2baru(22.0, 1100, 660, 1.45, 0.012),
  lama2baru(24.4, 868, 590, 3.2, 0.022), lama2baru(30.4, 915, 625, 2.8, 0.02), lama2baru(31.2, 870, 655, 2.2, 0.015), lama2baru(33.0, 825, 580, 3.1, 0.03),
];

export const Adegan8: React.FC = () => {
  const T = useDetik();
  const a = J8.baris;
  const bagianB = T >= B;
  const t = T - B; // waktu koreografi uji (negatif selama bagian A)
  const u = { t: T, rim: "#8394e0", redup: 0.35 };

  // kamera
  let kam: { cx: number; cy: number; z: number };
  if (!bagianB) {
    kam = kamera(T, [
      { t: 0, cx: 1850, cy: 700, z: 1.35 },
      { t: a[61][0] - 0.2, cx: GX(740), cy: GY(660), z: 2.2 },
      { t: a[62][0] - 0.3, cx: GX(1300), cy: GY(660), z: 2.1 },
      { t: a[63][0] - 0.3, cx: GX(720), cy: GY(700), z: 2.4 },
      { t: J8.titik.gali, cx: GX(1230), cy: GY(740), z: 1.7, dorong: 0.03 },
    ]);
  } else if (t < TARIK) {
    kam = kamera(t, BIDIK_B);
  } else {
    const k = Math.min(1, (t - TARIK) / 0.8);
    const e = 1 - (1 - k) ** 3;
    const z = Z0 * (Z1 / Z0) ** e * (1 + Math.max(0, t - TARIK - 0.8) * 0.012);
    const f = Math.max(0, Math.min(1, (1 / z - 1 / Z0) / (1 / Z1 - 1 / Z0)));
    const zz = z / K;
    kam = {
      z: zz,
      cx: Math.min(2546 - 960 / zz, L(GX(KEPALA.x), GX(1180), f)),
      cy: Math.max(540 / zz, L(GY(KEPALA.y), GY(540), f)),
    };
  }

  // ---- Pak Lurah (koreografi uji) ----
  const dx = t < 2.4 ? L(690, POS.darmo.x, Math.max(0, t) / 2.4) : L(POS.darmo.x, 800, ke(t, 31.4, 32.4));
  const golok: Pose = { ...P.dGolok };
  const beku: Pose = { pegang: "golok", tangan: [70, -96], tangan2: [30, -30], condong: -2, kepala: -3, bahu: 0.6 };
  const ditahan: Pose = { pegang: "golok", tangan: [82, -56], tangan2: [30, -30], condong: 8, kepala: 0, bahu: 0.5 };
  const kaget: Pose = { tangan: [56, -96], tangan2: [44, -80], condong: -12, kepala: 8, bahu: 0.7 };
  let darmo: Pose = campur(golok, beku, ke(t, 26.8, 29.0));
  darmo = campur(darmo, ditahan, ke(t, 30.5, 30.9));
  darmo = campur(darmo, kaget, ke(t, 31.4, 31.9));
  if (t < 2.4) darmo = { ...golok, langkah: fase(dx - 690, 356) };
  darmo = { ...darmo, mata: ke(t, 27.0, 27.6) };
  const jatuh = ke(t, 31.1, 31.7);

  const JALUR: [number, number, number, number, number][] = [
    [24.8, 610, 650, -10, 0.1], [27.0, 818, 604, -18, 0.15], [28.2, 826, 602, -34, 0.35], [29.8, 828, 606, -24, 0.2],
    [30.5, 834, 602, -2, 0.5], [30.9, 922, 645, 14, 1], [31.5, 905, 648, 14, 1], [32.8, 610, 640, -5, 0.3],
  ];
  const seg = Math.max(0, Math.min(JALUR.length - 2, JALUR.findIndex((j) => j[0] > t) - 1));
  const [p, q] = [JALUR[seg], JALUR[seg + 1]];
  const v = ke(t, p[0], q[0]);
  const tangan = { p: [L(p[1], q[1], v), L(p[2], q[2], v)] as Titik, arah: L(p[3], q[3], v), lengkung: L(p[4], q[4], v) };

  // ---- Sumirah ----
  const ayun = halus((Math.sin(T * 3.6) + 1) / 2);
  const gali = campur(P.sCangkul, { ...P.sCangkul, tangan: [60, -76], tangan2: [26, -88], condong: 10 }, ayun);
  const tegak: Pose = { pegang: "cangkul", tangan: [38, -52], tangan2: [28, -92], kepala: -2 };
  const menggali = T < a[62][0] - 0.4 || (T >= J8.titik.gali && T < J8.titik.gali + 1.6) || (bagianB && t < 2.5);
  let sum: Pose = menggali ? gali : tegak;
  if (T >= J8.titik.gali + 1.6 && T < B) sum = { lutut: 1, tangan: [60, -30], tangan2: [48, -38], kepala: 14, condong: 12 };
  if (bagianB) {
    sum = t < 2.5 ? gali : campur(gali, tegak, ke(t, 2.5, 3.1));
    sum = campur(sum, P.sRentang, ke(t, 18.6, 19.3));
  }
  const sx = bagianB ? L(POS.sumirah.x, 1285, ke(t, 18.5, 19.6)) : POS.sumirah.x;

  // ---- Mbok Warsi: datang berlari dari kiri, lalu merosot simpuh ----
  const datang = ke(T, 0.4, a[61][0] + 0.6);
  const wx = L(330, POS.warsi.x, datang);
  const wy = L(790, POS.warsi.y, datang);
  let w: Pose = datang < 1 ? { ...P.wLari, langkah: fase(wx - 330, 300) } : { condong: 8, tangan: [62, -92], tangan2: [30, -40], kepala: -6, bahu: 0.5 };
  if (T >= a[63][0] - 0.4) w = campur(w, P.wSimpuh, ke(T, a[63][0] - 0.4, a[63][0] + 0.6));
  if (bagianB) w = campur(P.wSimpuh, P.wMukaTutup, ke(t, 8.6, 9.2));

  const gelap = bagianB ? 0.34 * ke(t, 22.4, 24.0) : 0;
  const lampu = t < 33.2 ? 1 : t < 33.8 ? (Math.sin(T * 47) > 0 ? 0.9 : 0.15) : t < KEJUT ? 0.08 : 0.45;
  const tanah = T > J8.titik.gali + 1.8 && T < a[64][1] + 1.2;
  const gelangDua = T > a[64][0] && tanah;

  return (
    <Panggung latar="L5_malam-gelap" waktu="malam-gelap" t={T} jadwal={J8} terang={1.45} bidik={BIDIK_B} kam={kam} keluar={0.5}
      atas={<>
        {tanah ? <GaliDekat singkap={ke(T, J8.titik.gali + 1.8, J8.titik.gali + 3)} /> : null}
        {gelangDua ? <DuaGelang dekat={ke(T, a[64][0], a[64][1])} /> : null}
        {t >= KEJUT - 0.1 && t < KEJUT ? <rect width={1920} height={1080} fill="#000" /> : null}
        {t >= KEJUT && t < TARIK ? (
          <g>
            <rect width={1920} height={1080} fill="#030306" />
            <g transform={`translate(${960 + Math.sin(t * 190) * 26} ${540 + Math.cos(t * 157) * 20}) rotate(${Math.sin(t * 83) * 2.5 - 4}) scale(${L(0.55, 1.28, ke(t, KEJUT, KEJUT + 0.2)) + (t - KEJUT) * 0.22})`}>
              <WajahKejut buka={ke(t, KEJUT, KEJUT + 0.25)} />
            </g>
          </g>
        ) : null}
        {t >= KEJUT && t < KEJUT + 0.1 ? <rect width={1920} height={1080} fill="#eef4ff" opacity={0.85 * (1 - (t - KEJUT) / 0.1)} /> : null}
      </>}>
      <rect width={2546} height={1080} fill="#01020a" opacity={gelap} />
      <g transform={`translate(1480 900) scale(${K}) translate(-863 -864)`}>
        <Lubang x={1135} y={851} />
        <Cahaya x={1470} y={760} r={240} a={lampu} t={T} />
        {t >= TARIK ? (
          <g>
            <rect x={-600} y={-300} width={3200} height={1700} fill="#030306" opacity={1 - ke(t, TARIK, TARIK + 0.3)} />
            <g style={{ filter: `brightness(${L(0.75, 0.42, ke(t, TARIK + 0.5, TARIK + 1.4))})` }}>
              <Laras x={HANTU.x} y={HANTU.y} s={HANTU.s} arah={-1} t={T} leher={3} jangkau={1 + ke(t, 36.5, 40.0) * 0.06 + ke(t, 40.3, 40.6) * 0.12} />
            </g>
            {t < TARIK + 0.65 ? (
              <g opacity={1 - ke(t, TARIK + 0.35, TARIK + 0.65)} transform={`translate(${KEPALA.x} ${KEPALA.y}) rotate(-4) scale(${1.41 / Z0})`}>
                <WajahKejut buka={1} />
              </g>
            ) : null}
            <Kabut t={T} y={790} warna="#8fa0d8" a={0.45} v={20} />
          </g>
        ) : null}
        <Orang spek={WARSI} pose={w} x={wx} y={wy} s={POS.warsi.s} arah={1} mulut={bicara(T, J8, 61, 63, 66)} {...u} />
        {bagianB ? (
          <Orang spek={DARMO} pose={jatuh > 0 ? { ...darmo, pegang: undefined } : darmo} x={dx} y={POS.darmo.y} s={POS.darmo.s} arah={t < 33.3 ? 1 : -1} mulut={bicara(T, J8, 65, 68, 70)} {...u} />
        ) : null}
        {bagianB && jatuh > 0 ? (
          <g transform={`translate(${L(968, 1000, jatuh)} ${L(652, POS.darmo.y + 6, jatuh * jatuh)}) rotate(${L(-30, 172, jatuh)}) scale(1.15)`} fill="#05060a" stroke="#8394e0" strokeWidth={1.4}>
            <rect x={-12} y={-4} width={22} height={8} rx={3} />
            <path d="M 8 -5 L 70 -9 C 84 -6 84 4 74 9 L 8 5 Z" />
            <path d="M 12 4 L 74 7" stroke="#dfe8f5" strokeWidth={3} />
          </g>
        ) : null}
        {t > 24.8 && t < 32.8 ? <TanganLaras pangkal={[430, 700]} pergelangan={tangan.p} arah={tangan.arah} lengkung={tangan.lengkung} t={T} /> : null}
        <Orang spek={SUMIRAH} bekas={0.9} pose={sum} x={sx} y={POS.sumirah.y} s={POS.sumirah.s} arah={-1} mulut={bicara(T, J8, 62, 64, 67, 69)} {...u} />
        <Orang spek={BAYU} pose={t < 19 ? P.bLampu : { ...P.bLampu, kepala: -10, bahu: 0.4 }} x={POS.bayu.x} y={POS.bayu.y} s={POS.bayu.s} arah={-1} lampu={lampu} {...u} rim="#c98a45" />
        <Kabut t={T} y={POS.sumirah.y + 20} warna="#8fa0d8" a={0.4} v={26} />
      </g>
    </Panggung>
  );
};

// ================= 9: pengakuan =================
export const J9 = susun([{ jeda: 3 }, 71, 72, { jeda: 0.6 }, "72h", { jeda: 2 }, "72i", { jeda: 0.8 }, "72a", "72b", "72c", "72d", "72e", "72f", "72g", 73, 74, 75, { jeda: 2.2 }, 76, 77, { jeda: 1.4 }, 78, 79, { jeda: 2.2 }, 80, "80a", { jeda: 2 }]);

export const Adegan9: React.FC = () => {
  const t = useDetik();
  const b = J9.baris;
  // kilas balik malam itu: gambar menunjukkan apa yang diceritakan (suara tetap dari masa kini)
  const kamar = b[71][0] + kataDi("71", "dia", 1.46) - 0.2;
  const halaman = b[72][0] - 0.2;
  const teriak = b[73][0] + kataDi("73", "teriak", 0.6);
  const keluar = b[73][0] + kataDi("73", "pak", 4.44);
  const papasan = b[75][0] - 0.15;
  const palang = b[75][0] + kataDi("75", "memanggil", 3.06) - 0.3;
  const jendela = b[75][0] + kataDi("75", "kalau", 4.9) - 0.15;
  const padam = b[75][0] + kataDi("75", "hidup", 8.14);
  if (t >= kamar && t < halaman) return <KilasKamar t={t} mulai={kamar} jadwal={J9} />;
  if (t >= halaman && t < b["72h"][0] - 0.3) return <KilasHalaman t={t} mulai={halaman} jadwal={J9} teriak={b[72][1] + 1.4} keluar={b[72][1] + 1.5} />;
  if (t >= b["72a"][0] - 0.2 && t < b["72d"][0] - 0.2) return <KilasMotif t={t} mulai={b["72a"][0] - 0.2} jadwal={J9} />;
  if (t >= b["72d"][0] - 0.2 && t < b["72g"][1] + 0.4) return <KilasHadang t={t} mulai={b["72d"][0] - 0.2} jadwal={J9} />;
  if (t >= b[73][0] - 0.2 && t < b[73][1] + 0.3) return <KilasHalaman t={t} mulai={b[73][0] - 0.2} jadwal={J9} teriak={teriak} keluar={keluar} />;
  if (t >= papasan && t < palang) return <KilasPapasan t={t} mulai={papasan} jadwal={J9} />;
  if (t >= palang && t < jendela) return <KilasPalang t={t} mulai={palang} jadwal={J9} />;
  if (t >= jendela && t < b[76][0] - 0.4) return <KilasJendela t={t} mulai={jendela} jadwal={J9} padam={padam} />;
  if (t > b[76][0] - 0.4 && t < b[77][1] + 0.6) {
    const u = { t, rim: "#c8cde0", redup: 0.2, pudar: true };
    const m = b[76][0] - 0.4;
    return (
      <Panggung latar="L1_malam" waktu="malam" t={t} jadwal={J9} terang={1.25} saring="grayscale(0.85) sepia(0.2)" masuk={0} keluar={0}
        bidik={[{ t: m, cx: 640, cy: 660, z: 1.9 }]}
        atas={<rect width={1920} height={1080} fill="#dfe3ee" opacity={0.12 + 0.5 * (1 - ke(t, m, m + 0.5))} />}>
        <BayangJendela t={t} a={0.9} />
        <Pintu warna="#15161c" />
        <Teplok x={1190} y={615} t={t} nyala={0.5} r={240} />
        <Orang spek={BAYU} pose={{ lesehan: 1, tangan: [30, -22], tangan2: [24, -24], kepala: -8 }} x={430} y={790} s={S} arah={1} mulut={bicara(t, J9, 76)} {...u} />
        <Orang spek={SUMIRAH} bekas={0.9} pose={{ duduk: 1, tangan: [30, -12], tangan2: [22, -14], kepala: t > b[77][0] ? 18 : -6 }} x={700} y={LANTAI} s={S} arah={t > b[77][0] - 0.2 ? -1 : 1} mulut={bicara(t, J9, 77)} {...u} />
      </Panggung>
    );
  }
  const u = { t, rim: "#7686cc", redup: 0.38 };
  const lari = ke(t, b[79][0] + 0.7, b[79][1] + 2.1);
  const wx = L(1230, 280, lari);
  let w: Pose = campur(P.wMukaTutup, { ...P.wSimpuh, kepala: 10 }, ke(t, b[71][0] - 1, b[71][0]));
  if (t > b[72][0]) w = { ...P.wSimpuh, tangan: [34, -40], tangan2: [24, -42], kepala: 16, bahu: 0.6 };
  if (t > b[79][0] - 0.4) w = { condong: 8, tangan: [14, 10], kepala: 4 };
  if (lari > 0) w = { ...P.wLari, langkah: fase(1230 - wx, 320) };
  const lutut: Pose = { lutut: 1, tangan: [38, -26], tangan2: [30, -30], kepala: 12 };
  let s = lutut;
  if (t > b["72h"][1] - 0.4) s = { lutut: 1, tangan: [22, -116], tangan2: [30, -30], kepala: 6, bahu: 0.5 };
  if (t > b[74][0]) s = { lutut: 1, tangan: [18, -54], tangan2: [10, -50], kepala: 20, bahu: 0.7 };
  if (t > b[78][0] - 0.6) s = { tangan: [52, -70], tangan2: [8, 14], kepala: -4 };
  const Wm = { cx: 1260, cy: 740, z: 2.3 };
  const Sm = { cx: 1920, cy: 730, z: 2.2 };
  const semua = { cx: 1700, cy: 700, z: 1.3 };
  return (
    <Panggung latar="L5_malam-gelap" waktu="malam-gelap" t={t} jadwal={J9} terang={1.5} masuk={t < 1 ? 0.8 : 0} bidik={[
      { t: 0, ...semua, dorong: 0.012 },
      { t: b[71][0] - 0.2, ...Wm },
      { t: b[72][0] - 0.2, ...Wm, z: 2.8 },
      { t: b["72h"][0] - 0.3, ...Wm, z: 2.8 },
      { t: b["72h"][1] + 0.2, cx: 1450, cy: 780, z: 2.8, dorong: 0.035 },
      { t: b["72i"][0] - 0.2, ...Wm, z: 2.8, dorong: 0.025 },
      { t: b[73][1], ...Sm },
      { t: b[77][1] + 0.6, ...semua },
      { t: b[78][0] - 0.2, ...Sm },
      { t: b[79][0] - 0.3, ...Wm, cx: 1200, z: 1.8, gx: -60 },
      { t: b[80][0] - 0.4, cx: 1450, cy: 780, z: 2.5, dorong: 0.022 },
      { t: b["80a"][0] - 0.2, ...Sm, z: 2.6, dorong: 0.03 },
    ]}>
      <Lubang x={1780} y={890} />
      <Cahaya x={2060} y={800} r={280} t={t} a={0.9} />
      <Orang spek={WARSI} pose={w} x={wx} y={865} s={1.04} arah={lari > 0 ? -1 : 1} mulut={bicara(t, J9, 71, 72, "72h", "72i", 79)} {...u} />
      <Orang spek={DARMO} pose={{ ...P.dTerduduk, kepala: t > b[80][0] ? 14 : 24 }} x={1450} y={908} s={1.18} arah={1} mulut={bicara(t, J9, 80)} {...u} />
      <Orang spek={SUMIRAH} bekas={0.9} pose={s} x={1950} y={958} s={1.3} arah={-1} mulut={bicara(t, J9, 74, 75, 78, "80a")} {...u} />
      <Orang spek={BAYU} pose={P.bLampu} x={2140} y={1004} s={1.4} arah={-1} lampu={0.9} {...u} rim="#c98a45" />
    </Panggung>
  );
};

// ================= 10: pagi pemakaman, lalu panggilan baru =================
export const J10 = susun([{ jeda: 1.2 }, 81, "81a", "81b", { jeda: 3, nama: "lengan" }, 82, 83, { jeda: 1.2, nama: "malam" }, { jeda: 1 }, 84, 85, { jeda: 1.2 }, 86, 87, 88, { jeda: 3, nama: "pergi" }, 89, { jeda: 2.2, nama: "tutup" }, { jeda: 1 }, 90, { jeda: 2 }]);

const NenekDiCelah: React.FC<{ t: number; a: number }> = ({ t, a }) => (
  <g opacity={a}>
    <rect x={1900} y={258} width={84} height={545} fill="#223055" />
    <clipPath id="celahPintu"><rect x={1900} y={258} width={84} height={545} /></clipPath>
    <g clipPath="url(#celahPintu)">
      <g transform={`translate(1952 ${803 + Math.sin(t * 1.4) * 2})`} fill="#04060e" stroke="#a9dcf5" strokeWidth={2.2} strokeLinejoin="round">
        <path d="M -34 -150 L -44 0" stroke="#04060e" strokeWidth={9} />
        <path d="M 4 0 C 30 -90 44 -190 26 -250 C 12 -290 -16 -300 -36 -286 C -48 -262 -30 -230 -22 -190 C -26 -120 -30 -60 -28 0 Z" />
        <circle cx={-16} cy={-312} r={16} />
        <path d="M -40 -326 C -62 -322 -66 -296 -58 -286 L -62 -278 L -50 -274 C -48 -262 -34 -262 -24 -272 C -2 -282 -4 -330 -22 -336 C -30 -338 -36 -334 -40 -326 Z" />
        <path d="M -36 -230 L -48 -170 L -34 -146" fill="none" stroke="#04060e" strokeWidth={13} />
      </g>
    </g>
  </g>
);

export const Adegan10: React.FC = () => {
  const t = useDetik();
  const b = J10.baris;
  const { malam, tutup } = J10.titik;

  if (t < malam) {
    const dibawa = b[81][0] + kataDi("81", "pak", 3.6) - 0.2;
    if (t >= dibawa && t < b["81b"][1] + 0.6) return <Ditahan t={t} mulai={dibawa} jadwal={J10} />;
    const u = umum(t, "pagi");
    const tunduk: Pose = { tangan: [16, -6], tangan2: [10, -8], kepala: 20 };
    return (
      <Panggung latar="L6_pagi" waktu="pagi" t={t} jadwal={J10} masuk={1} keluar={0} bidik={[
        { t: 0, cx: 1500, cy: 640, z: 1.15, dorong: 0.02 },
        { t: J10.titik.lengan + 0.6, cx: 1840, cy: 770, z: 2.8, dorong: 0.02 },
        { t: b[82][0] - 0.3, cx: 1260, cy: 720, z: 2.3 },
        { t: b[83][0] - 0.3, cx: 1750, cy: 700, z: 2.3 },
      ]}>
        <Gundukan x={1470} y={890} lebar={230} />
        <Gundukan x={1620} y={930} lebar={110} />
        <Orang spek={WARSI} pose={{ ...P.wSimpuh, kepala: t > b[82][0] ? 8 : 20 }} x={1240} y={915} s={1.18} arah={1} mulut={bicara(t, J10, 82)} {...u} />
        <Orang spek={SUMIRAH} pose={t > b[83][0] ? { ...tunduk, kepala: 14 } : tunduk} x={1790} y={920} s={1.2} arah={-1} bekas={0.9 * (1 - ke(t, J10.titik.lengan + 1.3, J10.titik.lengan + 2.4))} mulut={bicara(t, J10, 83)} {...u} />
        <Orang spek={BAYU} pose={{ tangan: [10, 8], kepala: 12 }} x={1910} y={945} s={1.25} arah={-1} bekas={0.45 * (1 - ke(t, J10.titik.lengan + 1.3, J10.titik.lengan + 2.4))} {...u} />
      </Panggung>
    );
  }

  if (t < tutup) {
    const u = umum(t, "malam");
    const buka = ke(t, b[88][1] - 0.4, b[88][1] + 0.6);
    const celah = ke(t, b[86][0] - 0.3, b[86][0] + 1);
    const jalan = ke(t, b[88][1], b[89][0] + 1.2);
    const bangun = ke(t, b[87][0] - 0.8, b[87][0]);
    const bayu: Pose = campur({ lesehan: 1, tangan: [30, -20], tangan2: [24, -22], kepala: 28, condong: -10 }, { lesehan: 1, tangan: [30, -22], tangan2: [24, -24], kepala: -8 }, t < b[85][0] ? 1 - ke(t, b[84][1], b[85][0]) : bangun);
    let s: Pose = { duduk: 1, tangan: [40, -26], tangan2: [30, -30], kepala: 10 };
    if (t > b[86][0] + 1) s = { duduk: 1, tangan: [22, -10], tangan2: [16, -12], kepala: -10, bahu: 0.5 };
    if (t > b[88][0]) s = { jongkok: 0.2, tangan: [58, -44], tangan2: [10, 10], condong: 8 };
    const berangkat = t > b[88][1] - 0.2;
    const sx = berangkat ? L(1560, 1860, jalan) : t > b[88][0] ? 640 : 660;
    const sy = berangkat ? L(LANTAI, 808, ke(jalan, 0.45, 1)) : LANTAI;
    const ss = berangkat ? L(S, 1.32, ke(jalan, 0.45, 1)) : S;
    const hilang = ke(t, b[89][1] - 0.6, b[89][1]);
    const gelangDekat = t > b[89][1] + 0.1;
    return (
      <Panggung latar="L1_malam" waktu="malam" t={t} jadwal={J10} terang={1.12} masuk={0} bidik={[
        { t: malam, cx: 900, cy: 620, z: 1.3 },
        { t: b[84][0] - 0.2, cx: 450, cy: 680, z: 2.3 },
        { t: b[85][0] - 0.3, cx: 620, cy: 660, z: 2.0 },
        { t: b[86][0] - 0.2, cx: 1840, cy: 540, z: 1.7, dorong: 0.022 },
        { t: b[87][0] - 0.8, cx: 440, cy: 680, z: 2.5 },
        { t: b[88][0] - 0.2, cx: 640, cy: 660, z: 2.1 },
        { t: b[88][1], cx: 1700, cy: 600, z: 1.5, dorong: 0.02 },
        { t: b[89][1] + 0.1, cx: 1840, cy: 800, z: 3.4, dorong: 0.02 },
      ]}>
        <Pintu buka={Math.max(buka, celah * 0.28)} palang={1} warna="#0c1022" />
        {celah > 0 && buka < 0.2 ? <NenekDiCelah t={t} a={celah} /> : null}
        <Teplok x={1190} y={615} t={t} nyala={0.55} r={270} />
        {t < b[88][1] - 0.2 ? <TasMeja x={1480} y={617} /> : null}
        {gelangDekat ? <Gelang x={1840} y={806} r={26} manik={7} /> : null}
        {!berangkat ? (
          <g>
            <Orang spek={BAYU} pose={bayu} x={410} y={790} s={S} arah={1} mulut={bicara(t, J10, 84, 87)} {...u} />
            <Selimut x={400} y={786} lebar={190} naik={1 - bangun} />
            <Orang spek={SUMIRAH} pose={s} x={sx} y={LANTAI} s={S} arah={-1} mulut={bicara(t, J10, 85, 88)} {...u} />
          </g>
        ) : !gelangDekat ? (
          <g opacity={1 - hilang}>
            <Orang spek={SUMIRAH} pose={{ ...P.sTas, langkah: fase(sx - 1560, 460) }} x={sx} y={sy} s={ss} arah={1} mulut={bicara(t, J10, 88)} {...u} />
            <Orang spek={BAYU} pose={{ tangan: [30, -30], kepala: -4, langkah: fase(sx - 1560, 320) }} x={sx - 150} y={sy + 6} s={ss} arah={1} {...u} />
          </g>
        ) : null}
      </Panggung>
    );
  }

  return (
    <Panggung latar="L1_malam" waktu="malam" t={t} jadwal={J10} terang={0} masuk={0} keluar={1} bidik={[{ t: tutup, cx: 1273, cy: 540, z: 1 }]}
      atas={<rect width={1920} height={1080} fill="#000" />} />
  );
};
