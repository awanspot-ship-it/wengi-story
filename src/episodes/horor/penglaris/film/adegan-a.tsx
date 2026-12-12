// Adegan 1-5 (lembar shot draft 6). Koordinat diukur ulang dari lukisan:
// kantor x 580-1090 (brankas 757, meja 908, tiang 600 dan 962), titik hilang 1383, jamu 1625, lapak Karti 1850, lapak 13 2060.
import { P } from "../gestur";
import { SiKecil } from "../SiKecil";
import { M } from "../wajah";
import { Adegan, bidik, skala } from "./dasar";
import { Benda, benda, cahaya, depanGelap, gabung, gulir, jejak, kabut, petromaks } from "./efek";
import { kerumunan } from "./kerumunan";
import { genggam, raih } from "./raih";
import { HAJI, KARTI, SURYO, YEM } from "../tokoh";
import { dirman, haji, hartono, karti, rani, suryo, w1, w2, yem } from "./kru";

// pose yang tangannya diarahkan ke benda
const S14 = skala("L1", 718);
const engsel = (hx: number, hy: number) => raih({ spek: SURYO, pose: { jongkok: 0.35, condong: 14, kepala: 4 }, x: 896, y: 718, s: S14, arah: -1 }, [hx, hy]);
const S15 = skala("L1", 704);
const pungut = raih({ spek: SURYO, pose: { jongkok: 1, condong: 36, kepala: 10 }, x: 884, y: 704, s: S15, arah: -1 }, [840, 696]);
const sawiYem = { tangan: [70, -56] as [number, number], tangan2: [30, -30] as [number, number], kepala: 12 };
const S52 = skala("L3", 885);
const geser = (hx: number) => raih({ spek: KARTI, pose: { condong: 8, kepala: 12 }, x: 1745, y: 885, s: S52, arah: -1 }, [hx, 604]);
const S56 = skala("L3", 885);
const ketuk = (hy: number) => raih({ spek: HAJI, pose: { condong: 6, kepala: 10, tunjuk: true }, x: 1372, y: 885, s: S56, arah: 1 }, [1466, hy]);

export const A1: Adegan = {
  no: "1", lokasi: "L1", waktu: "pagigelap",
  keadaan: { petromaks: "ayun" },
  shots: [
    { id: "1.1", baris: [1], min: 8, awal: 2.2, masuk: "potong",
      kam: [[1300, 600, 1.05], [1090, 610, 1.3]],
      aktor: [suryo([[0.12, 1350], [1, 880]], [[0.12, 660], [1, 722]], { pose: { tangan: [8, 20] } })],
      belakang: petromaks("pagigelap"),
      depan: gabung(kabut(800, 0.3), depanGelap("depan_tiang", "pagigelap", 380, 1180, -260)) },
    { id: "1.2", baris: [2], kam: bidik("L1", 880, 722, "penuh"),
      keadaan: { petromaks: "ayun" },
      aktor: [suryo(880, 722, { pose: [[0.1, { tangan: [30, -40] }], [0.3, { tangan: [30, -66], kepala: -8 }], [0.45, { tangan: [30, -54] }], [0.6, P.sPuas]], mimik: [[0, M.tenang], [0.6, M.puas]] })],
      belakang: petromaks("pagigelap") },
    { id: "1.3", blur: false, baris: [3, 4], min: 6, kam: bidik("L1", 860, 718, "penuh"),
      aktor: [suryo(890, 718, { arah: -1, baris: [3, 4], pose: [[0.2, { jongkok: 0.6, condong: 24, tangan: [66, -52], kepala: 6 }], [0.45, { jongkok: 0.6, condong: 18, tangan: [50, -56] }]], mimik: [[0.15, M.tenang], [0.3, M.kaget], [0.7, M.cemas]] })],
      keadaan: { brankas: "kosong" } },
    { id: "1.4", blur: false, baris: [5], min: 5, kam: [[842, 590, 2.7], [838, 580, 3.2]], keadaan: { brankas: "kosong" },
      aktor: [suryo(896, 718, { arah: -1, s: S14, pose: [[0, engsel(834, 560)], [0.25, engsel(830, 548)], [0.45, engsel(836, 570)], [0.65, engsel(830, 552)], [0.85, engsel(836, 562)]], mimik: M.cemas })] },
    { id: "1.5", blur: false, baris: [6], min: 6, kam: [[830, 630, 2.6], [845, 620, 2.9]], keadaan: { brankas: "kosong" },
      aktor: [suryo(884, 704, { baris: [6], arah: -1, s: S15, pose: [[0, {}], [0.55, {}], [0.76, pungut], [0.86, pungut], [1, { jongkok: 0.6, condong: 20, pegang: "kelereng", tangan: [44, -66], kepala: 14 }]], mimik: [[0, M.netral], [0.35, M.kaget], [0.9, M.curiga]] })],
      depan: (k) => (k.p < 0.8 ? gulir(742, 838, 700, 9, 0.02, 0.45)(k) : null) },
    { id: "1.6", baris: [7], min: 6.5, kam: [[870, 640, 2], [1250, 610, 1.45]], keadaan: { brankas: "kosong" },
      aktor: [suryo([[0.25, 860], [1, 1300]], [[0.25, 790], [1, 690]], { pose: P.sLentera, mimik: M.curiga })],
      depan: gabung(jejak([[830, 800, 1.1], [905, 792, 1], [975, 775, 0.92], [1045, 755, 0.84], [1115, 734, 0.76], [1185, 710, 0.68], [1250, 685, 0.6], [1310, 660, 0.5], [1350, 635, 0.4]], 0.04, 0.6), kabut(640, 0.55)) },
  ],
};

export const A2: Adegan = {
  no: "2", lokasi: "L1", waktu: "pagi",
  keadaan: { brankas: "kosong" },
  shots: [
    { id: "2.1", baris: [8, 9], masuk: "fade", kam: [bidik("L1", 1300, 860, "setengah"), [1350, 640, 1.2]],
      aktor: [
        w1(1260, 860, { baris: [8], pose: [[0, { tangan: [30, -60] }], [0.12, P.wTunjuk]], mimik: M.menuduh }),
        w2(1390, 850, { arah: -1, baris: [9], pose: [[0.4, {}], [0.55, { kepala: -4, tangan: [34, -96] }]], mimik: [[0, M.kaget], [0.5, M.curiga]] }),
        dirman(1800, 850, { arah: -1, pose: P.dKarung, mimik: M.cemas }),
        suryo(940, 790, { mimik: M.cemas }),
      ],
      lapis: [kerumunan("pagi", 1520, 800, 620)] },
    { id: "2.2", baris: [10, 11, 12], kam: bidik("L1", 1575, 860, "setengah"),
      aktor: [
        dirman(1700, 858, { arah: -1, baris: [10, 12], pose: [[0, P.dKarung], [0.14, P.dTolak], [0.6, { tangan: [56, -112], tangan2: [20, -80], condong: -8 }]], mimik: [[0, M.kaget], [0.5, M.marah]] }),
        w1(1440, 862, { baris: [11], pose: P.wTunjuk, mimik: M.menuduh }),
      ],
      lapis: [kerumunan("pagi", 1700, 760, 560, true), benda("karung", 1770, 866, 100, { gelap: 0.85 })] },
    { id: "2.3", baris: [13, 14], min: 7, kam: [[1200, 540, 1.12], [1586, 560, 1.12]],
      aktor: [
        w1(1240, 862, { baris: [13], pose: { condong: 12, tangan: [40, -100], kepala: 6 }, mimik: M.cemas }),
        w2(1405, 856, { arah: -1, baris: [14], pose: { condong: 8, kepala: 12, tangan: [20, -40] }, mimik: M.curiga }),
        karti(1800, 770, { arah: -1, pose: P.kGenggamUang, mimik: M.senyumKaku }),
      ],
      lapis: [kerumunan("pagi", 1730, 815, 330)] },
    { id: "2.4", baris: [15, 16], kam: [1000, 660, 1.75],
      aktor: [
        suryo(1100, 850, { arah: [[0, 1], [0.45, -1]], baris: [15], pose: [[0, P.sTenang], [0.4, P.sTenang], [0.55, {}]], mimik: [[0, M.netral], [0.6, M.tenang]] }),
        haji([[0.1, 520], [0.55, 960]], 855, { baris: [16], pose: [[0.55, P.hTasbih], [0.75, { pegang: "tasbih", tangan: [56, -70] }]], mimik: M.ramah }),
      ],
      lapis: [kerumunan("pagi", 1500, 790, 560)] },
    { id: "2.5", baris: [17], min: 4, kam: bidik("L1", 1500, 815, "setengah"),
      aktor: [yem(1500, 815, { arah: -1, baris: [17], pose: { tangan: [44, -114], kepala: -2 }, mimik: M.curiga })] },
    { id: "2.6", baris: [18], kam: bidik("L1", 1050, 860, "penuh"),
      aktor: [
        suryo(1120, 862, { arah: -1, baris: [18], pose: { tangan: [46, -62], tangan2: [52, -60], condong: 8, kepala: 8 }, mimik: [[0, M.tenang], [0.4, M.terpejam], [0.7, M.tenang]] }),
        haji(960, 855, { pose: [[0, P.hTasbih], [0.45, { ...P.hTasbih, kepala: 14 }], [0.7, P.hTasbih]], mimik: M.ramah }),
      ],
      lapis: [kerumunan("pagi", 1500, 790, 560)] },
  ],
};

const teplok = (a = 0.8) => cahaya(1272, 500, 620, a);
const uang = (x: number, y: number) => ({ dasar: y, gambar: () => <><Benda n="gulungan_uang" x={x} y={y} l={70} gelap={1} /><Benda n="gulungan_uang" x={x + 40} y={y + 6} l={58} putar={16} gelap={0.9} /></> });

export const A3: Adegan = {
  no: "3", lokasi: "L2", waktu: "malam",
  shots: [
    { id: "3.1", min: 10, masuk: "fade", kam: [[640, 710, 3], [1270, 610, 1.3]],
      aktor: [hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.kosong }), rani(1720, 628, { s: 1.25, arah: -1, pose: { baring: 1 }, mimik: M.terpejam })],
      depan: gabung(teplok(0.7), gulir(520, 700, 770, 10, 0.02, 0.55)) },
    { id: "3.2", baris: [19], min: 6, kam: [890, 590, 1.9],
      aktor: [
        karti(900, 765, { s: 1.22, baris: [], pose: [[0.55, { duduk: 1, tangan: [26, -20], kepala: -2 }], [0.85, { duduk: 1, condong: 16, tangan: [46, -12], kepala: 24 }]], mimik: [[0, M.lelah], [0.6, M.cemas]] }),
        hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.kosong }),
        rani(1720, 628, { s: 1.25, arah: -1, pose: { baring: 1 }, mimik: M.terpejam }),
      ],
      depan: teplok() },
    { id: "3.3", baris: [20, 21], kam: [[720, 690, 2.4], [690, 725, 2.9]],
      aktor: [karti(880, 850, { arah: -1, s: 1.2, baris: [20, 21], pose: [[0, P.kKolong], [0.6, P.kKolong], [0.72, { jongkok: 0.55, condong: 30, tangan: [40, -120], kepala: -4 }]], mimik: [[0, M.marah], [0.45, M.takut]] })],
      lapis: [uang(640, 790)],
      belakang: ({ t }) => <SiKecil x={560} y={755} t={t} s={0.75} pose="jongkok" bayang={0.3} />,
      depan: teplok() },
    { id: "3.4", baris: [22], min: 4.5, kam: [640, 700, 3.4],
      belakang: ({ t }) => <SiKecil x={630} y={775} t={t} s={0.85} pose="jongkok" toleh={0.2} rim="#8fa8d8" />,
      lapis: [uang(735, 790)],
      depan: gabung(teplok(0.6), jejak([[470, 795, 0.7], [520, 790, 0.7], [570, 785, 0.7]], 0, 0.4)) },
    { id: "3.5", baris: [23], kam: [760, 640, 1.85],
      aktor: [
        karti(850, 850, { arah: -1, s: 1.2, baris: [23], pose: [[0, P.kKolong], [0.25, P.kKolong], [0.45, { jongkok: 0.45, condong: 18, tangan: [50, -46], kepala: -18 }]], mimik: M.menangis }),
        hartono(940, 632, { s: 1.25, pose: { ...P.tBaring, kepala: 14 }, mimik: { alis: 0.3, mata: 1.45 } }),
      ],
      lapis: [{ dasar: 796, gambar: ({ p }) => <><Benda n="gulungan_uang" x={690} y={796} l={66} gelap={1} />{p > 0.2 ? <Benda n="kain_basah" x={705} y={802} l={130} gelap={0.8} /> : null}</> }],
      depan: teplok() },
    { id: "3.6", baris: [24, 25], min: 8, kam: [[1270, 620, 1.6], [1270, 560, 1.1]],
      aktor: [
        karti([[0, 850], [0.25, 1270]], 860, { s: 1.22, baris: [25], pose: [[0.4, P.kGenggamUang], [0.8, { ...P.kGenggamUang, bahu: 1, kepala: 16 }]], mimik: [[0, M.cemas], [0.6, M.lelah]] }),
        hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.kosong }),
        rani(1720, 628, { s: 1.25, arah: -1, pose: { baring: 1 }, mimik: M.terpejam }),
      ],
      belakang: ({ t }) => <SiKecil x={640} y={772} t={t} s={0.7} pose="jongkok" toleh={1} />,
      depan: teplok() },
  ],
};

export const A3B: Adegan = {
  no: "3B", lokasi: "L2", waktu: "pagigelap",
  shots: [
    { id: "3B.1", baris: [26], min: 7, masuk: "fade", kam: [1000, 620, 1.6],
      aktor: [
        hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.lelah }),
        rani(1720, 628, { s: 1.25, arah: -1, pose: { baring: 1 }, mimik: M.terpejam }),
      ],
      depan: gabung(teplok(0.35), ({ p }) => <rect x={430 + p * 90} y={-20} width={46} height={1120} fill="#05060a" opacity={0.85} style={{ filter: "blur(7px)" }} />) },
    { id: "3B.2", baris: [27, 28], kam: [720, 610, 2.5],
      aktor: [
        karti(860, 765, { arah: -1, s: 1.22, baris: [27, 28], pose: [[0, { duduk: 1, pegang: "lap", tangan: [96, -44], condong: 14, kepala: 8 }], [0.2, { duduk: 1, pegang: "lap", tangan: [112, -58], condong: 18, kepala: 10 }], [0.4, { duduk: 1, pegang: "lap", tangan: [96, -40], condong: 14, kepala: 8 }], [0.6, { duduk: 1, pegang: "lap", tangan: [60, -30], condong: 6, kepala: 18 }]], mimik: [[0, M.lelah], [0.55, M.sedih], [0.8, M.menangis]] }),
        hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.lelah }),
      ],
      depan: teplok(0.4) },
    { id: "3B.3", baris: [29], min: 4.5, kam: [[720, 610, 2.5], [720, 605, 3]],
      aktor: [
        karti(860, 765, { arah: [[0, -1], [0.55, 1]], s: 1.22, baris: [29], pose: { duduk: 1, tangan: [30, -24], kepala: 10, bahu: 0.3 }, mimik: [[0, M.cemas], [0.6, M.terpejam]] }),
        hartono(940, 632, { s: 1.25, pose: [[0, P.tBaring], [0.25, { ...P.tBaring, kepala: -16 }], [0.55, { ...P.tBaring, kepala: 12 }]], mimik: [[0, { mata: 1.1, tunduk: 1 }], [0.55, { mata: 1.5, alis: -0.3 }]] }),
      ],
      depan: teplok(0.35) },
  ],
};

export const A4: Adegan = {
  no: "4", lokasi: "L1", waktu: "pagi",
  shots: [
    { id: "4.1", baris: [30, 31, 32], masuk: "kabut", kam: [1150, 710, 1.55],
      aktor: [
        karti(1250, 900, { baris: [30, 32], pose: [[0, { bakul: true, tangan: [40, -40] }], [0.2, { bakul: true, pegang: "amplop", tangan: [86, -56], kepala: -4 }], [0.75, { bakul: true, tangan: [40, -36] }]], mimik: [[0, M.melirik], [0.5, M.cemas]] }),
        dirman(1450, 896, { arah: -1, baris: [31], pose: [[0.25, {}], [0.45, { pegang: "amplop", tangan: [70, -52], kepala: 12 }]], mimik: [[0, M.netral], [0.35, M.curiga]] }),
        suryo(880, 775, { pose: { pegang: "buku", tangan: [46, -56], kepala: 8 }, mimik: M.tenang }),
        yem(1040, 800, { arah: -1, mimik: M.curiga }),
      ] },
    { id: "4.2", baris: [33], min: 5, kam: [[1150, 660, 1.9], [930, 650, 2.2]],
      aktor: [
        suryo(875, 780, { baris: [33], arah: [[0, -1], [0.4, 1]], pose: [[0.15, { pegang: "buku", tangan: [46, -56], kepala: 8 }], [0.45, P.sTunjukBuku], [0.8, { tangan: [52, -104], tunjuk: true, kepala: -2 }]], mimik: M.dingin }),
        yem([[0.1, 1100], [0.55, 1015]], 805, { arah: -1, mimik: M.cemas }),
      ] },
    { id: "4.3", baris: [34, 35], kam: [945, 660, 2.2],
      aktor: [
        yem(1020, 805, { arah: -1, baris: [34], pose: [[0, {}], [0.12, P.yDahi], [0.3, { tunjuk: true, tangan: [60, -10], condong: 14 }], [0.45, P.yDahi]], mimik: [[0, M.kaget], [0.5, M.curiga]] }),
        suryo(880, 782, { baris: [35], pose: [[0.45, {}], [0.6, { tangan: [70, -60], bahu: 0.6 }], [0.72, { tangan: [34, -30], bahu: 0.6 }], [0.85, { tangan: [70, -56], bahu: 0.6 }]], mimik: [[0.45, M.netral], [0.65, M.terpejam], [0.85, M.lelah]] }),
      ] },
    { id: "4.4", baris: [36], min: 5, kam: [[1055, 680, 2.9], [1050, 672, 3.2]],
      aktor: [yem(1110, 830, { arah: -1, baris: [36], pose: sawiYem, mimik: M.tenang })],
      depan: ({ p }) => {
        const [hx, hy] = genggam({ spek: YEM, pose: sawiYem, x: 1110, y: 830, s: skala("L1", 830), arah: -1 });
        return (
          <g>
            <Benda n="kantong_biji" x={hx + 26} y={hy + 4} l={40} gelap={1} />
            {Array.from({ length: Math.floor(p * 40) }, (_, i) => <circle key={i} cx={hx - 8 + Math.cos(i * 2.4) * Math.sqrt(i) * 2.4} cy={hy - 4 + Math.sin(i * 2.4) * Math.sqrt(i) * 1.1} r={1.5} fill="#d9c89a" />)}
          </g>
        );
      } },
    { id: "4.5", baris: [37], min: 7, kam: [1100, 620, 1.2],
      aktor: [
        karti([[0, 620], [0.55, 1150], [1, 1420]], 900, { baris: [], pose: [[0, { bakul: true, condong: 8 }], [0.45, { bakul: true, condong: 8, kepala: 4 }], [0.6, { bakul: true, condong: 6, kepala: -16 }]], mimik: [[0, M.netral], [0.5, M.curiga]] }),
        suryo(880, 775, { pose: { tangan: [40, -60] }, baris: [] }),
        yem(1010, 795, { arah: -1 }),
      ] },
  ],
};

export const A5: Adegan = {
  no: "5", lokasi: "L3", waktu: "sore",
  shots: [
    { id: "5.1", min: 8, masuk: "fade", kam: [[900, 540, 1.1], [1673, 545, 1.1]],
      aktor: [
        haji(1330, 850, { pose: { pegang: "buku", tangan: [70, -40], tangan2: [62, -36], condong: 14, kepala: 16 }, mimik: M.tenang }),
        karti([[0.45, 2300], [0.95, 2060]], 880, { arah: -1, pose: { bakul: true, tangan: [20, -20], condong: 8 }, mimik: M.cemas }),
      ],
      keadaan: { pdepan: "buka", bukuHilang: false } },
    { id: "5.2", blur: false, min: 4.5, kam: [[1620, 590, 2.6], [1610, 590, 2.8]],
      aktor: [karti(1745, 885, { arah: -1, s: S52, pose: [[0, geser(1690)], [0.55, geser(1600)], [0.72, geser(1600)], [1, geser(1700)]], mimik: M.cemas })],
      lapis: [{ dasar: 884, gambar: ({ p }) => {
        const f = Math.min(1, p / 0.55);
        return (
          <g>
            <Benda n="buku_tutup" x={1500} y={614} l={104} gelap={0.8} />
            <Benda n="amplop" x={1690 - 40 - f * f * (3 - 2 * f) * 90} y={612} l={86} gelap={1} />
          </g>
        );
      } }] },
    { id: "5.3", baris: [38], min: 4.5, kam: bidik("L3", 1330, 850, "setengah"),
      aktor: [haji(1320, 850, { baris: [38], pose: [[0, { pegang: "buku", tangan: [62, -52], kepala: 12 }], [0.25, P.hTasbih], [0.6, { ...P.hTasbih, kepala: 10 }]], mimik: M.ramah })] },
    { id: "5.4", baris: [39], min: 5, kam: bidik("L3", 1900, 880, "setengah"),
      aktor: [karti(1900, 880, { arah: -1, baris: [39], pose: [[0, P.kMohon], [0.5, { tangan: [34, -60], tangan2: [38, -56], condong: 10, kepala: 16, bahu: 0.4 }]], mimik: [[0, M.cemas], [0.6, { alis: 1, tunduk: 1, mata: 0.8, senyum: -0.4 }]] })],
      keadaan: { pdepan: "buka" } },
    { id: "5.5", baris: [40, 41], kam: [1660, 640, 1.7],
      aktor: [
        haji(1400, 880, { baris: [40], pose: [[0, P.hTasbih], [0.15, { ...P.hTasbih, kepala: -10, bahu: -0.4 }], [0.3, P.hTasbih]], mimik: M.ramah }),
        karti([[0.45, 1900], [0.65, 1980]], 880, { arah: -1, baris: [41], pose: { tangan: [30, -50], condong: -8 }, mimik: M.cemas }),
      ] },
    { id: "5.6", blur: false, baris: [42], min: 5, kam: [[1470, 570, 2.5], [1470, 570, 2.9]],
      aktor: [haji(1372, 885, { arah: 1, s: S56, baris: [42], pose: [[0, ketuk(588)], [0.4, ketuk(588)], [0.46, ketuk(604)], [0.53, ketuk(590)], [1, ketuk(590)]], mimik: M.ramah })],
      lapis: [benda("buku_tutup", 1490, 616, 116, { dasar: 884, gelap: 0.8 })] },
  ],
};
