// Adegan 6-11.
import { staticFile } from "remotion";
import { P } from "../gestur";
import { SiKecil } from "../SiKecil";
import { M } from "../wajah";
import { Orang, DIRMAN, JOYO, KARTI } from "../tokoh";
import { Adegan, Aktor, antara, bidik, Lapis, skala } from "./dasar";
import { api, asap, Benda, benda, cahaya, depanGelap, gabung, gulir, jejak, kabut, Kelereng, obor, sisipan } from "./efek";
import { kerumunan } from "./kerumunan";
import { genggam, raih } from "./raih";
import { dirman, haji, hartono, joyo, karti, rani, suryo, w1, w2, yem } from "./kru";

const staticSelimut = staticFile("wengi/penglaris/benda/selimut_malam.png");
const teplok = (a = 0.8) => cahaya(1272, 500, 620, a);
const S9 = skala("L1", 815);
const taruh = (hx: number) => raih({ spek: KARTI, pose: { jongkok: 1, condong: 30, kepala: 4 }, x: 455, y: 815, s: S9, arah: -1 }, [hx, 786]);
const S11 = skala("L4", 850);
const sodor = raih({ spek: JOYO, pose: { simpuh: 1, condong: 8, kepala: 8, tangan2: [36, -30] }, x: 1850, y: 850, s: S11, arah: -1 }, [1752, 718]);

const hartonoBaring = hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.kosong });

export const A6: Adegan = {
  no: "6", lokasi: "L2", waktu: "malam",
  shots: [
    { id: "6.1", baris: [43], min: 5, masuk: "fade", kam: [720, 760, 3.4],
      lapis: [benda("mangkuk_susu", 700, 800, 76, { gelap: 1 })],
      depan: gabung(teplok(0.6), gulir(850, 762, 802, 10, 0.1, 0.5)) },
    { id: "6.2", baris: [44], min: 5.5, kam: [800, 700, 2.5],
      aktor: [karti(960, 852, { arah: -1, s: 1.2, baris: [44], pose: { jongkok: 0.95, condong: 34, tangan: [92, -6], tangan2: [70, -10], kepala: -12 }, mimik: M.memohon })],
      lapis: [benda("mangkuk_susu", 700, 800, 76, { gelap: 1 })],
      belakang: ({ t, p }) => <SiKecil x={antara(520, 620, p)} y={780} t={t} s={0.72} pose="jongkok" bayang={0.25} />,
      depan: gabung(teplok(), jejak([[500, 795, 0.7], [545, 792, 0.7], [590, 790, 0.7], [635, 792, 0.7]], 0.05, 0.6), ({ p }) => <Kelereng x={755} y={792} r={10} putar={p * 30} />) },
    { id: "6.3", baris: [45], min: 7.5, kam: [[900, 640, 1.8], [1720, 620, 1.8]],
      aktor: [
        karti(960, 852, { arah: -1, s: 1.2, pose: { jongkok: 0.95, condong: 30, tangan: [80, -10], kepala: -8 }, mimik: M.cemas }),
        rani(1760, 758, { s: 1.25, arah: -1, baris: [45], pose: [[0.4, { duduk: 1, tangan: [18, -6] }], [0.65, P.rDudukTunjuk]], mimik: [[0.4, M.lelah], [0.65, M.kaget]] }),
      ],
      depan: gabung(teplok(), jejak([[1080, 832, 1], [1160, 838, 1], [1240, 834, 1], [1320, 840, 1], [1400, 836, 1], [1480, 842, 1], [1560, 838, 1]], 0.05, 0.55)) },
    { id: "6.4", baris: [46, 47], kam: [1620, 650, 1.65],
      aktor: [
        karti([[0.05, 1400], [0.3, 1500]], 852, { s: 1.2, baris: [46], pose: [[0.3, {}], [0.45, { tangan: [48, -40], condong: 10, kepala: 4 }]], mimik: [[0, M.melirik], [0.3, M.senyumKaku]] }),
        rani(1760, 758, { s: 1.25, arah: -1, baris: [47], pose: [[0.55, { duduk: 1, tangan: [26, -20], kepala: 4 }], [0.7, { duduk: 1, tangan: [26, -20], kepala: -10 }]], mimik: [[0, M.cemas], [0.6, M.curiga]] }),
      ],
      depan: gabung(teplok(), jejak([[1400, 836, 1], [1480, 842, 1], [1560, 838, 1]], 0, 0.01)) },
    { id: "6.5", baris: [48, 49], kam: [1690, 590, 2.4],
      aktor: [
        karti(1610, 852, { s: 1.2, baris: [49], pose: [[0.45, {}], [0.62, { tangan: [88, -86], condong: 14, kepala: 8 }], [0.75, { tangan: [100, -96], condong: 16, kepala: 10 }], [0.9, { tangan: [86, -84], condong: 14, kepala: 8 }]], mimik: [[0, M.cemas], [0.65, M.terpejam], [0.85, M.lelah]] }),
        rani(1760, 758, { s: 1.25, arah: -1, baris: [48], pose: [[0.1, { duduk: 1, kepala: -10 }], [0.35, { duduk: 1, kepala: 6 }]], mimik: [[0, M.cemas], [0.3, M.melirik], [0.65, M.takut]] }),
      ],
      depan: teplok() },
  ],
};

export const A7: Adegan = {
  no: "7", lokasi: "L1", waktu: "pagi",
  shots: [
    { id: "7.1", baris: [50], min: 6, masuk: "fade", kam: bidik("L1", 1500, 815, "setengah"),
      aktor: [yem(1500, 815, { baris: [50], arah: [[0, 1], [0.35, -1]], pose: [[0, { pegang: undefined, tangan: [70, -50], tangan2: [60, -56], kepala: 14 }], [0.25, { tangan: [78, -60], tangan2: [66, -64], kepala: 14 }], [0.4, { tangan: [60, -150], tangan2: [-20, -146], condong: -10 }]], mimik: [[0, M.netral], [0.3, M.teriak], [0.8, M.kaget]] })],
      lapis: [{ dasar: 816, gambar: ({ p }) => <Benda n="kaleng" x={1580} y={p < 0.3 ? 690 : 812} l={56} putar={p < 0.3 ? 180 : 24} gelap={1} /> }] },
    { id: "7.2", baris: [51], min: 5.5, kam: [[1586, 560, 1.12], [1100, 570, 1.2]],
      aktor: [
        dirman(980, 850, { baris: [], pose: { tangan: [10, 16] }, mimik: [[0, M.netral], [0.3, M.kaget]] }),
        w1(1420, 880, { arah: [[0, 1], [0.15, -1]], baris: [51], pose: [[0.15, {}], [0.3, P.wTunjuk]], mimik: M.menuduh }),
        w2(1580, 868, { arah: [[0, 1], [0.22, -1]], mimik: M.curiga }),
        w1(1700, 850, { arah: [[0, 1], [0.3, -1]], mimik: M.marah }),
      ],
      lapis: [kerumunan("pagi", 1640, 790, 520, true)] },
    { id: "7.3", baris: [52, 53], kam: [1240, 670, 1.8],
      aktor: [
        suryo(1330, 880, { arah: -1, baris: [52], pose: [[0.05, {}], [0.2, P.sTenang]], mimik: M.dingin }),
        dirman([[0.25, 980], [0.6, 1180]], 885, { baris: [53], pose: [[0.6, { tangan: [20, 0] }], [0.75, { tangan: [30, -4], tangan2: [-20, 4], condong: -6 }]], mimik: M.marah }),
      ],
      lapis: [kerumunan("pagi", 1600, 790, 520, true)] },
  ],
};

export const A8: Adegan = {
  no: "8", lokasi: "L1", waktu: "malam",
  shots: [
    { id: "8.1", baris: [54], min: 6, masuk: "fade", kam: [[1360, 600, 1.05], [1383, 560, 1.6]],
      aktor: [
        suryo([[0, 1280], [1, 1330]], [[0, 850], [1, 700]], { pose: P.sObor }),
        dirman([[0, 1460], [1, 1430]], [[0, 840], [1, 696]], { pose: P.wObor }),
      ],
      depan: gabung((k) => obor(1330 + k.p * 30, 690 - k.p * 90)(k), kabut(790, 0.25), depanGelap("depan_tiang", "malam", 420, 1200, -340)) },
    { id: "8.2", baris: [55], min: 5, kam: bidik("L1", 1380, 870, "setengah"),
      aktor: [dirman(1340, 870, { baris: [55], pose: [[0, P.wObor], [0.3, { pegang: "obor", tangan: [50, -70], bahu: 0.9, kepala: -6, condong: -6 }]], mimik: [[0, M.netral], [0.28, M.takut]] })],
      belakang: ({ t, p }) => (p > 0.1 && p < 0.55 ? <SiKecil x={antara(1500, 1640, (p - 0.1) / 0.45)} y={660} t={t} s={0.9} bayang={0.75} /> : null),
      depan: obor(1420, 640) },
    { id: "8.3", baris: [56], min: 4.5, kam: bidik("L1", 1300, 870, "setengah"),
      aktor: [suryo(1270, 872, { baris: [56], pose: [[0, P.sObor], [0.35, { pegang: "obor", tangan: [86, -96], condong: 8 }]], mimik: M.curiga })],
      depan: (k) => cahaya(antara(1340, 1560, k.p), 620, 170, 0.9, "#ffb866")(k) },
    { id: "8.4", baris: [57, 58], kam: [[1360, 690, 1.85], [1370, 660, 2.25]],
      aktor: [
        suryo(1240, 880, { baris: [57], pose: { pegang: "obor", tangan: [80, -60], condong: 6 }, mimik: M.dingin }),
        dirman([[0.45, 1440], [0.7, 1500]], 880, { arah: -1, baris: [58], pose: [[0.25, {}], [0.55, { tangan: [50, -130], tangan2: [20, -126], condong: -10 }]], mimik: [[0, M.cemas], [0.4, M.takut]] }),
      ],
      lapis: [{ dasar: 881, gambar: ({ p }) => (p < 0.55 ? <Benda n="amplop" x={1425} y={680} l={52} putar={-28} gelap={1} /> : null) }],
      depan: obor(1350, 640) },
    { id: "8.5", baris: [59], min: 7, kam: [[1383, 620, 1.6], [1330, 560, 1.05]],
      aktor: [
        suryo(1150, 880, { pose: [[0, { pegang: "obor", tangan: [50, -60] }], [0.1, { tangan: [70, -40], condong: 10 }], [0.15, { tangan: [46, -80] }], [0.2, { tangan: [70, -40], condong: 10 }], [0.25, { tangan: [46, -80] }], [0.3, { tangan: [70, -40], condong: 10 }]], mimik: M.marah }),
        dirman(1330, 875, { arah: -1, pose: { tangan: [40, -100], tangan2: [20, -94], bahu: 0.6 }, mimik: M.takut }),
        w1([[0.2, 1420], [0.85, 1560]], [[0.2, 690], [0.85, 885]], { arah: -1, baris: [59], pose: [[0, P.wObor], [0.85, P.wTunjuk]], mimik: M.menuduh }),
        w2([[0.3, 1360], [0.95, 1700]], [[0.3, 660], [0.95, 850]], { arah: -1, mimik: M.marah }),
        w1([[0.25, 1400], [0.9, 1000]], [[0.25, 670], [0.9, 820]], { arah: 1, pose: P.wObor, mimik: M.marah }),
      ],
      lapis: [benda("kentongan", 1190, 800, 90, { dasar: 881, gelap: 1 })],
      depan: gabung(obor(1500, 650), obor(1100, 640), kabut(820, 0.2)) },
  ],
};

export const A9: Adegan = {
  no: "9", lokasi: "L1", waktu: "pagi",
  shots: [
    { id: "9.1", min: 6, masuk: "fade", kam: [860, 610, 1.3],
      aktor: [
        dirman(620, 790, { pose: P.dTiang, mimik: M.lelah }),
        w1(780, 830, { arah: -1, pose: { tangan: [40, -46] }, mimik: M.marah }),
        w2(900, 810, { arah: -1, mimik: M.curiga }),
        karti(1180, 860, { arah: -1, pose: { condong: 8, kepala: 22, tangan: [22, -34], tangan2: [26, -32] }, mimik: M.cemas }),
      ],
      lapis: [kerumunan("pagi", 960, 760, 430)],
      depan: depanGelap("depan_karung", "pagi", 420, 300, -90, 1130) },
    { id: "9.2", baris: [60], min: 5.5, kam: [960, 540, 1],
      layar: sisipan("sisipan_ttd", 1.0, 1.2, 0.48, 0.5) },
    { id: "9.3", baris: [61], min: 5, kam: [bidik("L1", 660, 800, "setengah"), [665, 640, 3.4]],
      aktor: [dirman(630, 800, { baris: [61], pose: [[0, P.dTiang], [0.25, { ikat: "belakang", condong: 22, kepala: -8, bahu: 0.4 }]], mimik: M.memohon })] },
    { id: "9.4", baris: [62], min: 6, kam: [bidik("L1", 1170, 860, "setengah"), [1165, 660, 3]],
      aktor: [karti(1180, 860, { arah: -1, baris: [62], pose: [[0, { tangan: [20, -40], kepala: 14 }], [0.2, { tangan: [30, -108], tangan2: [24, -34], kepala: 10, bahu: 0.5 }], [0.55, { tangan: [30, -108], kepala: -2, bahu: 0.5 }], [0.7, { tangan: [30, -108], kepala: 14, bahu: 0.5 }]], mimik: [[0, { alis: 1, tunduk: 1, gemetar: 1, senyum: -0.4 }], [0.5, M.senyumKaku], [0.8, { alis: 1, tunduk: 1, gemetar: 1 }]] })] },
    { id: "9.5", baris: [63], min: 4, kam: [860, 610, 1.35],
      aktor: [
        dirman(620, 790, { pose: P.dTiang, mimik: M.takut }),
        w1(830, 840, { arah: -1, baris: [63], pose: [[0, {}], [0.12, P.wTunjuk]], mimik: M.menuduh }),
        w2(980, 815, { arah: -1, pose: [[0.05, {}], [0.18, P.wTunjuk]], mimik: M.menuduh }),
        w1(1140, 855, { arah: -1, pose: [[0.1, {}], [0.24, P.wTunjuk]], mimik: M.marah }),
      ],
      lapis: [kerumunan("pagi", 960, 760, 430)] },
    { id: "9.6", baris: [64, 65], min: 7, kam: [900, 660, 1.65],
      aktor: [
        dirman(620, 790, { pose: P.dTiang, mimik: M.cemas }),
        haji([[0, 330], [0.25, 780]], 860, { baris: [64], pose: [[0.22, P.hTasbih], [0.34, P.hBuka], [0.62, P.hTasbih]], mimik: [[0, M.tenang], [0.4, M.dingin]] }),
        karti(1180, 860, { arah: -1, baris: [], pose: [[0.5, { kepala: 14, condong: 8 }], [0.75, { kepala: 34, condong: 14, bahu: 0.8 }]], mimik: [[0.4, M.cemas], [0.7, M.terpejam]] }),
      ],
      lapis: [kerumunan("pagi", 1000, 760, 430)] },
  ],
};

// Dirman di dalam gudang: digambar hanya di bukaan daun pintu, rantai tetap melintang di depannya.
const BUKAAN = "232,424 316,436 316,776 232,772";
const diDalam = (kepala: [number, number][], mimik: Aktor["mimik"], baris: number[]): Lapis => ({
  dasar: 790,
  gambar: (k) => {
    const [a, b] = [kepala[0], kepala[kepala.length - 1]];
    const f = Math.max(0, Math.min(1, (k.p - a[0]) / Math.max(0.01, b[0] - a[0])));
    const bicara = baris.length > 0 && k.lama(baris[0]) > 0 && k.t >= k.mulai(baris[0]) && k.t <= k.mulai(baris[baris.length - 1]) + k.lama(baris[baris.length - 1]) - 0.4;
    const mulut = bicara ? 0.15 + 0.85 * Math.abs(Math.sin(k.t * 13) * Math.sin(k.t * 5.3 + 0.6)) : 0;
    const m = Array.isArray(mimik) ? [...mimik].reverse().find(([q]) => k.p >= q)?.[1] ?? mimik[0][1] : mimik;
    return (
      <g>
        <clipPath id="bukaan-gudang"><polygon points={BUKAAN} /></clipPath>
        <g clipPath="url(#bukaan-gudang)">
          <rect x={230} y={410} width={96} height={380} fill="#0e0907" />
          <Orang spek={DIRMAN} pose={{ ...P.dGudang, kepala: a[1] + (b[1] - a[1]) * f }} mimik={m} mulut={mulut} x={262} y={800} s={0.95} arah={1} t={k.t} rim="#ffae68" redup={0.3} />
          <rect x={232} y={420} width={20} height={360} fill="#000" opacity={0.35} />
        </g>
        <polygon points={BUKAAN} fill="none" stroke="#1a100a" strokeWidth={5} />
        <path d="M 226 676 Q 273 712 322 672" fill="none" stroke="#2a211b" strokeWidth={9} strokeDasharray="12 5" strokeLinecap="round" />
        <path d="M 226 676 Q 273 712 322 672" fill="none" stroke="#8a7a68" strokeWidth={3} strokeDasharray="12 5" strokeLinecap="round" />
      </g>
    );
  },
});

export const A9B: Adegan = {
  no: "9B", lokasi: "L1", waktu: "sore",
  shots: [
    { id: "9B.1", blur: false, min: 7, masuk: "fade", kam: [[960, 590, 1.05], [440, 610, 1.8]],
      aktor: [karti([[0.05, 920], [0.82, 400]], 815, { arah: -1, pose: { pegang: "lentera", tangan: [52, -36], tangan2: [30, -30], condong: 10 }, mimik: M.cemas })],
      lapis: [benda("bungkusan", 400, 700, 50, { dasar: 816, gelap: 1 })] },
    { id: "9B.2", baris: [66], min: 5, kam: [290, 640, 2.8], keadaan: { gudang: "celah" },
      lapis: [diDalam([[0, 22], [0.3, -6]], M.memohon, [66])] },
    { id: "9B.3", blur: false, baris: [67], min: 4.5, kam: [[370, 700, 2.6], [365, 705, 2.85]], keadaan: { gudang: "celah" },
      aktor: [karti(455, 815, { arah: -1, s: S9, pose: [[0, taruh(382)], [0.6, taruh(330)], [0.72, taruh(330)], [1, taruh(385)]], mimik: M.sedih })],
      lapis: [diDalam([[0, 22]], M.lelah, []), { dasar: 816, gambar: ({ p }) => {
        const f = Math.min(1, p / 0.6);
        return <Benda n="nasi" x={382 - f * f * (3 - 2 * f) * 60 - 18} y={798} l={58} gelap={1} />;
      } }] },
    { id: "9B.4", baris: [68, 69], kam: [290, 660, 2.8], keadaan: { gudang: "celah" },
      lapis: [diDalam([[0.3, 24], [0.42, -4]], [[0, M.lelah], [0.4, M.curiga], [0.7, M.sedih]], [68, 69]), benda("nasi", 322, 800, 62, { dasar: 801, gelap: 1 })] },
    { id: "9B.5", blur: false, baris: [70], min: 5.5, kam: [420, 660, 2.4],
      aktor: [karti(430, 820, { arah: 1, baris: [70], pose: [[0, { kepala: 22, condong: 8, bahu: 0.8, tangan: [30, -100] }], [0.25, { kepala: 26, condong: 10, bahu: 1.2, tangan: [30, -100] }], [0.4, { kepala: 22, condong: 8, bahu: 0.6, tangan: [30, -100] }], [0.6, { kepala: 26, condong: 10, bahu: 1.2, tangan: [30, -100] }], [0.8, { kepala: 24, condong: 8, bahu: 0.7, tangan: [30, -100] }]], mimik: M.menangis })],
 },
    { id: "9B.6", blur: false, baris: [71, 72], min: 8, kam: [[420, 660, 2.2], [600, 650, 1.6]], keadaan: { gudang: "celah" },
      aktor: [karti([[0.05, 430], [0.45, 600]], 830, { arah: 1, pose: [[0.45, { kepala: 20, condong: 8 }], [0.7, { kepala: 26, condong: 10, bahu: 0.6 }]], mimik: M.menangis })],
      lapis: [diDalam([[0, 4]], M.sedih, [71]), benda("nasi", 322, 800, 62, { dasar: 801, gelap: 1 })] },
  ],
};

export const A10: Adegan = {
  no: "10", lokasi: "L2", waktu: "malam",
  shots: [
    { id: "10.1", baris: [73], min: 8, masuk: "fade", kam: [[1400, 560, 1.1], [1750, 560, 1.55]],
      aktor: [hartonoBaring, rani(1720, 628, { s: 1.25, arah: -1, pose: { baring: 1 }, mimik: M.terpejam })],
      belakang: ({ t, p }) => (
        <g style={{ filter: "blur(5px)" }} opacity={0.75}>
          <SiKecil x={antara(1400, 1640, p)} y={700} t={t} s={antara(1.2, 2.7, p)} bayang={1} />
        </g>
      ),
      depan: teplok(0.5) },
    { id: "10.2", min: 4, kam: [1850, 580, 3.2],
      aktor: [rani(1720, 628, { s: 1.25, arah: -1, pose: { baring: 1 }, mimik: M.terpejam })],
      lapis: [{ dasar: 900, gambar: ({ p }) => {
        const f = Math.max(0, Math.min(1, (p - 0.2) / 0.6));
        return <image href={staticSelimut} x={1660} y={580 - f * 46} width={300} height={66 + f * 44} preserveAspectRatio="none" />;
      } }],
      depan: teplok(0.5) },
    { id: "10.3", min: 4, kam: [1600, 790, 3.4], depan: gabung(gulir(1470, 1650, 815, 11, 0.02, 0.65), teplok(0.4)) },
    { id: "10.4", baris: [74], min: 5, kam: [[1000, 620, 1.6], [1700, 620, 1.6]],
      aktor: [
        karti([[0.02, 1000], [0.55, 1680]], 852, { s: 1.22, baris: [74], pose: [[0, { condong: 12, tangan: [60, -70] }], [0.55, { condong: 14, tangan: [86, -70], tangan2: [90, -90] }], [0.72, { jongkok: 0.35, condong: 16, tangan: [52, -70], tangan2: [58, -92], kepala: 10 }]], mimik: M.teriak }),
        rani([[0.55, 1790], [0.75, 1760]], [[0.55, 758], [0.75, 852]], { s: 1.25, arah: -1, pose: [[0.55, { duduk: 1 }], [0.75, { tangan: [40, -60], condong: 8 }]], mimik: M.takut }),
        hartonoBaring,
      ],
      depan: teplok(0.6) },
    { id: "10.5", baris: [75], min: 5.5, kam: [640, 560, 2.6],
      aktor: [hartono(940, 632, { s: 1.25, baris: [75], pose: [[0.1, P.tBaring], [0.35, { baring: 1, tangan: [60, -60], bahu: -0.6, kepala: 14 }], [0.75, { ...P.tUlur, kepala: 18 }]], mimik: [[0, M.kosong], [0.3, M.memohon]] })],
      depan: teplok(0.5) },
    { id: "10.6", baris: [76], min: 4.5, kam: [[1760, 630, 1.6], [1946, 630, 1.6]],
      aktor: [
        karti(1660, 852, { s: 1.22, baris: [76], pose: [[0, { jongkok: 0.5, condong: 10, tangan: [-30, -60] }], [0.25, { jongkok: 0.65, condong: 30, tangan: [96, -20] }]], mimik: M.takut }),
        rani(1560, 852, { s: 1.25, pose: { tangan: [40, -40], condong: 10 }, mimik: M.takut }),
      ],
      belakang: ({ t, p }) => <SiKecil x={1890} y={800} t={t} s={0.95} bayang={0.55} arah={p > 0.45 ? 1 : -1} />,
      depan: gabung(gulir(1780, 2270, 830, 11, 0.25, 0.9), teplok(0.5)) },
    { id: "10.7", baris: [77], min: 6, kam: [[2000, 700, 2.4], [2000, 700, 3]],
      belakang: ({ t, p }) => <SiKecil x={1960} y={820} t={t} s={1} arah={p > 0.5 ? -1 : 1} toleh={Math.max(0, p - 0.45) * 1.8} />,
      depan: () => <Kelereng x={2110} y={815} r={11} /> },
  ],
};

const bara = gabung(api(516, 690, 0.8), asap(1662, 748, 0.4));
const sujud = karti(880, 870, { pose: P.kSujud, mimik: M.terpejam });
export const A11: Adegan = {
  no: "11", lokasi: "L4", waktu: "sore",
  shots: [
    { id: "11.1", baris: [78], min: 6, masuk: "fade", kam: [1250, 590, 1.12],
      aktor: [sujud, joyo(1860, 850, { arah: -1, pose: P.jDuduk, mimik: M.tenang })], depan: bara },
    { id: "11.2", baris: [79], min: 7, masuk: "kabut", waktu: "sepia", sepia: true, kam: [[1330, 640, 1.65], [1360, 660, 1.95]],
      aktor: [
        karti(1200, 870, { pose: { lutut: 1, tangan: [62, -60], tangan2: [52, -56], kepala: 14 }, mimik: M.cemas }),
        joyo(1520, 866, { arah: -1, baris: [79], pose: [[0.2, P.jDuduk], [0.55, { ...P.jBeri, tangan: [110, -62], condong: 10 }]], mimik: M.tenang }),
      ],
      belakang: ({ t, p }) => <g opacity={Math.min(1, p * 2)}><SiKecil x={1370} y={antara(990, 790, Math.min(1, Math.max(0, p - 0.4) * 2))} t={t} s={0.9} bayang={0.3} /></g>,
      depan: bara },
    { id: "11.3", baris: [80], min: 5.5, masuk: "kabut", kam: [970, 800, 2.5],
      aktor: [karti(880, 870, { baris: [80], pose: [[0, P.kSujud], [0.5, { ...P.kSujud, bahu: 0.8 }], [0.75, P.kSujud]], mimik: M.menangis })], depan: bara },
    { id: "11.4", baris: [81, 82], kam: bidik("L4", 1820, 850, "setengah"),
      aktor: [joyo(1860, 850, { arah: -1, baris: [81, 82], pose: P.jDuduk, mimik: M.tenang })], depan: bara },
    { id: "11.5", baris: [83], min: 8, masuk: "kabut", waktu: "sepia", sepia: true, kam: [[1745, 670, 2.7], [1740, 675, 3]],
      aktor: [joyo(1850, 850, { arah: -1, s: S11, baris: [83], pose: sodor, mimik: M.tenang })],
      lapis: [{ dasar: 851, gambar: ({ p }) => {
        const [hx, hy] = genggam({ spek: JOYO, pose: sodor, x: 1850, y: 850, s: S11, arah: -1 });
        return (
          <g>
            <Benda n="mangkuk_susu" x={1738} y={800} l={84} gelap={1} />
            <Kelereng x={hx - 6 - Math.sin(p * 2) * 3} y={hy - 9} r={11} putar={p * 40} />
          </g>
        );
      } }] },
    { id: "11.6", baris: [84, 85], masuk: "kabut", kam: [1370, 660, 1.75],
      aktor: [
        karti(1150, 870, { baris: [84], pose: [[0, P.kSujud], [0.2, { lutut: 1, tangan: [30, -30], condong: 6, kepala: -8 }]], mimik: [[0, M.sedih], [0.2, M.cemas]] }),
        joyo(1600, 860, { arah: -1, baris: [85], pose: [[0.55, P.jDuduk], [0.65, { ...P.jDuduk, kepala: -18 }], [0.75, { ...P.jDuduk, kepala: 0 }], [0.85, { ...P.jDuduk, kepala: -16 }]], mimik: M.dingin }),
      ],
      depan: bara },
  ],
};
