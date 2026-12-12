// Adegan 12-18.
import { staticFile } from "remotion";
import { P } from "../gestur";
import { SiKecil } from "../SiKecil";
import { Pose } from "../tokoh";
import { M } from "../wajah";
import { Adegan, antara, bidik, Lapis, skala } from "./dasar";
import { Benda, benda, cahaya, gabung, gulir, hujan, jejak, kabut, Kelereng, obor, sisipan } from "./efek";
import { kerumunan } from "./kerumunan";
import { raih } from "./raih";
import { SURYO } from "../tokoh";
import { dirman, haji, hartono, karti, rani, suryo, w1, w2, yem } from "./kru";

const hitung = (hx: number) => raih({ spek: SURYO, pose: { jongkok: 0.6, condong: 20, kepala: 14, pegang: "uang" }, x: 880, y: 730, s: skala("L1", 730), arah: -1 }, [hx, hx < 840 ? 622 : 640]);

// ---------- 12: balai pasar ----------
const balai = [kerumunan("sore", 2260, 740, 420)];
export const A12: Adegan = {
  no: "12", lokasi: "L1", waktu: "sore",
  shots: [
    { id: "12.1", min: 6, masuk: "kabut", kam: [[960, 620, 1.1], [1800, 660, 1.45]],
      aktor: [haji(2140, 830, { arah: -1, pose: P.hTasbih }), suryo(1900, 850, { pose: { pegang: "buku", tangan: [40, -50] } }), w1(2000, 800, { pose: { tangan: [24, -10] } }), yem(1800, 850), w2(2300, 850, { arah: -1 })],
      lapis: balai },
    { id: "12.2", baris: [86], kam: bidik("L1", 2120, 835, "penuh"),
      aktor: [haji(2140, 835, { arah: -1, baris: [86], pose: [[0, P.hTasbih], [0.2, P.hBuka], [0.55, P.hTasbih], [0.7, P.hBuka]], mimik: M.ramah }), w1(1990, 820), w2(2320, 815, { arah: -1 })],
      lapis: balai },
    { id: "12.3", baris: [87], kam: bidik("L1", 1900, 850, "setengah"),
      aktor: [suryo(1890, 850, { baris: [87], pose: [[0, { pegang: "buku", tangan: [46, -54], kepala: 14 }], [0.25, { pegang: "buku", tangan: [44, -50], tangan2: [48, -52], kepala: -4 }]], mimik: M.cemas })],
      lapis: balai },
    { id: "12.4", baris: [88], kam: bidik("L1", 2040, 840, "penuh"),
      aktor: [
        haji(2110, 840, { arah: -1, baris: [88], pose: [[0.05, P.hTasbih], [0.25, { tangan: [92, -92], condong: 8, kepala: 8 }]], mimik: M.ramah }),
        w1(1950, 845, { pose: [[0.55, {}], [0.65, { kepala: 16 }], [0.75, { kepala: -2 }], [0.85, { kepala: 16 }]], mimik: M.cemas }),
      ],
      lapis: balai },
    { id: "12.5", baris: [89, 90], kam: bidik("L1", 1880, 860, "setengah"),
      aktor: [yem(1850, 860, { baris: [89], pose: [[0, { tangan: [20, -20] }], [0.1, P.yTunjuk], [0.45, { tangan: [50, -60], condong: -4 }], [0.6, P.yTunjuk]], mimik: [[0, M.marah], [0.2, M.menuduh], [0.9, M.marah]] })],
      lapis: [benda("karung", 1700, 862, 110, { dasar: 859, gelap: 0.9 }), ...balai] },
    { id: "12.5b", min: 3, kam: bidik("L1", 2180, 850, "setengah"),
      aktor: [w2(2200, 850, { arah: -1, pose: [[0, {}], [0.3, P.wTutupTelinga]], mimik: [[0, M.cemas], [0.35, { alis: -0.4, mata: 0, senyum: -0.8 }]] })],
      lapis: balai },
    { id: "12.6", baris: [91], kam: [bidik("L1", 1920, 860, "setengah"), [1925, 660, 3.1]],
      aktor: [suryo(1900, 860, { baris: [91], pose: [[0, { pegang: "buku", tangan: [42, -40] }], [0.2, { pegang: "buku", tangan: [46, -66], kepala: -4, condong: -3 }]], mimik: [[0, M.cemas], [0.25, M.marah]] })],
      lapis: balai },
  ],
};

// ---------- 13: jebakan biji sawi ----------
const sawi = (n: number): Lapis => ({
  dasar: 1,
  gambar: () => (
    <g fill="#cbb47c">
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={757 + Math.cos(i * 0.21) * (86 + (i % 5) * 3)} cy={712 + Math.sin(i * 0.21) * (17 + (i % 3))} r={1.8} />)}
    </g>
  ),
});
export const A13: Adegan = {
  no: "13", lokasi: "L1", waktu: "malam",
  shots: [
    { id: "13.1", min: 9, masuk: "fade", kam: [1280, 620, 1.3],
      aktor: [
        yem([[0.42, 790], [0.95, 1680]], [[0.42, 735], [0.95, 850]], { pose: [[0, { jongkok: 0.6, condong: 24, tangan: [66, -24] }], [0.15, { jongkok: 0.6, condong: 24, tangan: [46, -30] }], [0.3, { jongkok: 0.6, condong: 24, tangan: [72, -22] }], [0.45, {}]] }),
        suryo(1850, 858, { arah: -1, pose: { jongkok: 0.4, condong: 10 } }),
      ],
      lapis: [{ dasar: 1, gambar: (k) => sawi(Math.floor(Math.min(1, k.p / 0.4) * 90)).gambar(k) }],
      depan: cahaya(882, 430, 300, 0.6) },
    { id: "13.2", baris: [92], min: 4, kam: bidik("L1", 1720, 850, "setengah"),
      aktor: [yem(1690, 850, { arah: -1, baris: [92], pose: P.ySstt, mimik: M.curiga })] },
    { id: "13.3", baris: [93], min: 7, kam: [1250, 630, 1.35],
      aktor: [
        yem(1720, 858, { arah: -1, pose: { jongkok: 0.85, condong: 24, kepala: -14 } }),
        suryo(1880, 862, { arah: -1, pose: { jongkok: 0.9, condong: 24, kepala: -16 } }),
      ],
      lapis: [sawi(90)],
      belakang: (k) => <SiKecil x={790} y={antara(790, 715, Math.min(1, k.p * 4))} t={k.t} s={0.62} pose="jongkok" arah={-1} />,
      depan: cahaya(790, 660, 220, 0.6, "#a9c4ff") },
    { id: "13.4", baris: [94], min: 5, kam: [bidik("L1", 1830, 858, "setengah"), [1810, 650, 3]],
      aktor: [suryo(1850, 858, { arah: -1, baris: [94], pose: [[0, { jongkok: 0.7, condong: 18, tangan: [52, -52], kepala: -12 }], [0.3, { jongkok: 0.6, condong: 6, tangan: [56, -48], kepala: -16, bahu: 0.6 }]], mimik: M.takut })] },
    { id: "13.5", baris: [95], min: 4.5, kam: [1760, 680, 2.6],
      aktor: [
        yem(1700, 852, { arah: -1, baris: [95], pose: [[0, { jongkok: 0.6, condong: 14, tangan: [-60, -60], kepala: -4 }], [0.3, { jongkok: 0.6, condong: 14, tangan: [-60, -60], kepala: 10 }], [0.5, { jongkok: 0.6, condong: 14, tangan: [-60, -60], kepala: -8 }], [0.7, { jongkok: 0.6, condong: 14, tangan: [-60, -60], kepala: 8 }]], mimik: M.tenang }),
        suryo(1860, 858, { arah: -1, pose: { jongkok: 0.6, condong: 10, kepala: -10 }, mimik: M.takut }),
      ] },
    { id: "13.6", baris: [96, 97], min: 9, masuk: "kabut", lokasi: "L2", kam: [[1500, 620, 1.4], [1600, 570, 2.4]],
      aktor: [
        karti(1600, 758, { s: 1.25, baris: [97], pose: [[0, { duduk: 1, pegang: "kelereng", tangan: [40, -36], kepala: 14 }], [0.12, { duduk: 1, pegang: "kelereng", tangan: [40, -48], kepala: 12 }], [0.2, { duduk: 1, pegang: "kelereng", tangan: [40, -34], kepala: 14 }], [0.3, { duduk: 1, pegang: "kelereng", tangan: [40, -48], kepala: 12 }], [0.55, { duduk: 1, pegang: "kelereng", tangan: [40, -36], kepala: -8 }]], mimik: [[0, M.cemas], [0.55, { alis: 1, mata: 1.2, lirik: 1, senyum: -0.4, gemetar: 0.5 }]] }),
      ],
      depan: cahaya(1272, 500, 620, 0.55) },
    { id: "13.7", min: 4, lokasi: "L2", kam: [[1645, 605, 3.2], [1645, 608, 3.6]],
      aktor: [karti(1600, 758, { s: 1.25, pose: { duduk: 1, pegang: "kelereng", tangan: [40, -40], kepala: 16 }, mimik: M.cemas })],
      depan: cahaya(1272, 500, 620, 0.55) },
  ],
};

// ---------- 13B: gang belakang pasar ----------
const jejakGang: [number, number, number][] = Array.from({ length: 16 }, (_, i) => [760 + i * 92, 905 - (i % 2) * 6 - i * 3, 0.95]);
export const A13B: Adegan = {
  no: "13B", lokasi: "L2b", waktu: "pagigelap", keadaan: { rumah: "tutup" },
  shots: [
    { id: "13B.1", baris: [98], min: 10, masuk: "fade", kam: [[800, 640, 1.3], [1746, 660, 1.3]],
      aktor: [
        suryo([[0, 640], [1, 1560]], 925, { pose: P.sLentera, mimik: M.curiga }),
        yem([[0, 480], [1, 1380]], 915, { mimik: M.cemas }),
      ],
      depan: gabung(jejak(jejakGang, 0, 0.75), kabut(720, 0.45)) },
    { id: "13B.2", min: 4, kam: [2090, 850, 3], depan: gabung(jejak([[1950, 890, 1], [2020, 872, 0.95], [2085, 884, 0.9], [2140, 852, 0.85], [2185, 838, 0.8]], 0.05, 0.6), kabut(880, 0.25)) },
    { id: "13B.3", baris: [99], min: 5, kam: bidik("L2b", 1600, 915, "setengah"),
      aktor: [
        yem(1540, 915, { baris: [99], arah: [[0, 1], [0.35, 1]], pose: [[0.15, {}], [0.3, { tangan: [86, -66], condong: 4, kepala: -8 }]], mimik: M.cemas }),
        suryo(1650, 925, { pose: { tangan: [6, 22] }, mimik: M.curiga }),
      ],
      depan: kabut(800, 0.25) },
    { id: "13B.4", baris: [100], min: 7, kam: [[2040, 620, 1.6], [2100, 580, 1.95]],
      aktor: [karti(2200, 845, { arah: -1, baris: [100], pose: { tangan: [40, -96], tangan2: [8, 6] }, mimik: [[0, M.kaget], [0.45, M.senyumKaku]] })],
      keadaan: { rumah: "buka" } },
    { id: "13B.5", baris: [101], min: 5, kam: bidik("L2b", 1780, 925, "setengah"),
      aktor: [suryo([[0.55, 1790], [0.75, 1730]], 925, { baris: [101], pose: [[0.05, {}], [0.2, { tangan: [56, -96], condong: 12, kepala: 14 }], [0.5, { tangan: [30, -40], condong: -4 }]], mimik: [[0, M.curiga], [0.2, M.senyumKaku]] })],
      keadaan: { rumah: "buka" } },
    { id: "13B.6", min: 5, kam: [[1900, 620, 1.8], [1746, 640, 1.2]],
      aktor: [
        karti(2200, 845, { arah: -1, pose: { tangan: [40, -96] }, mimik: M.senyumKaku }),
        suryo(1760, 925, { mimik: M.curiga }),
        yem(1620, 915, { mimik: M.cemas }),
      ],
      depan: jejak([[1700, 898, 0.9], [1850, 892, 0.85], [2000, 884, 0.8], [2130, 852, 0.75]], 0, 0.01, true),
      keadaan: { rumah: "buka" } },
  ],
};

// ---------- 14: toko Haji ----------
const tanpaBuku: Lapis = {
  dasar: 831,
  gambar: () => (
    <g>
      <clipPath id="tanpa-buku"><polygon points="1446,572 1500,562 1558,582 1546,608 1486,624 1444,608" /></clipPath>
      <g clipPath="url(#tanpa-buku)">
        <svg x={1442} y={560} width={118} height={66} viewBox="1554 560 26 66" preserveAspectRatio="none">
          <image href={staticFile("wengi/penglaris/latar/L3_sore.jpg")} x={0} y={0} width={2546} height={1080} preserveAspectRatio="none" />
        </svg>
      </g>
    </g>
  ),
};
const gelas = (x: number, y: number): Lapis => benda("gelas", x, y, 34, { dasar: 900, gelap: 1 });
export const A14: Adegan = {
  no: "14", lokasi: "L3", waktu: "sore",
  shots: [
    { id: "14.1", min: 6, masuk: "fade", kam: [[1500, 600, 1.2], [1540, 600, 1.28]],
      keadaan: { tirai: "sibak" },
      aktor: [
        suryo(1360, 875, { pose: { pegang: "buku", tangan: [20, -20] }, mimik: M.tenang }),
        haji([[0.1, 1990], [0.75, 1880]], [[0.1, 800], [0.75, 870]], { arah: -1, pose: P.hTasbih, mimik: M.ramah }),
      ] },
    { id: "14.2", baris: [102], min: 7, kam: [960, 540, 1], layar: sisipan("sisipan_buku", 1.6, 2.3, 0.62, 0.3) },
    { id: "14.3", min: 6, kam: [1420, 620, 2.4],
      aktor: [suryo(1340, 868, { pose: [[0, { tangan: [70, -40], condong: 16, kepala: 14 }], [0.3, { tangan: [20, -56], condong: 4, kepala: 6 }], [0.5, { tangan: [72, -36], condong: 16, kepala: 12 }], [0.75, { tangan: [30, -30], kepala: -4 }]], arah: 1, mimik: [[0, M.curiga], [0.7, M.takut]] })],
      lapis: [tanpaBuku] },
    { id: "14.4", baris: [103, 104], min: 10, kam: [1920, 620, 1.55],
      keadaan: { tirai: "sibak", pdepan: "buka", bukuHilang: true },
      aktor: [
        haji([[0, 1900], [0.12, 1780], [0.55, 1780], [0.92, 2120]], 875, { baris: [103], arah: [[0, -1], [0.55, 1]], pose: [[0, { pegang: undefined, tangan: [62, -60] }], [0.4, { tangan: [50, -50] }], [0.6, P.hTasbih]], mimik: M.ramah }),
        suryo([[0.55, 1620], [0.9, 2300]], 885, { baris: [104], arah: 1, pose: [[0.3, {}], [0.4, { tangan: [50, -56], kepala: 8 }], [0.52, { kepala: 18 }], [0.56, {}]], mimik: [[0, M.melirik], [0.45, M.tenang]] }),
      ],
      lapis: [tanpaBuku, { dasar: 900, gambar: (k) => (k.p < 0.45 ? gelas(1690, 650).gambar(k) : null) }] },
    { id: "14.5", blur: false, min: 8, kam: [880, 560, 1.1],
      keadaan: { psamping: "celah", bukuHilang: true },
      aktor: [
        haji(1230, 790, { arah: 1, pose: { tangan: [50, -110], tangan2: [30, -100], kepala: -6 } }),
        suryo([[0.1, 300], [0.65, 985]], [[0.1, 870], [0.65, 795]], { s: 1.05, pose: [[0.1, { jongkok: 0.45, condong: 26 }], [0.65, { jongkok: 0.6, condong: 28 }], [0.85, { jongkok: 1, condong: 30, kepala: -22 }]], mimik: M.takut }),
      ],
      lapis: [tanpaBuku] },
    { id: "14.6", baris: [105], min: 7, kam: [1860, 630, 1.6],
      keadaan: { pdepan: "buka", bukuHilang: true },
      aktor: [
        karti([[0, 2290], [0.3, 2040]], 885, { arah: -1, baris: [105], pose: [[0, { condong: 10 }], [0.35, P.kMohon]], mimik: [[0, M.cemas], [0.35, M.memohon]] }),
        haji([[0.05, 1300], [0.45, 1800]], [[0.05, 860], [0.45, 885]], { arah: 1, pose: P.hTasbih, mimik: M.dingin }),
      ],
      lapis: [tanpaBuku] },
    { id: "14.7", baris: [106], min: 5, kam: bidik("L3", 1810, 885, "setengah"), keadaan: { bukuHilang: true },
      aktor: [haji(1800, 885, { baris: [106], pose: { tangan: [-34, -30], tangan2: [-28, -26], condong: -3 }, mimik: M.dingin })] },
    { id: "14.8", baris: [107], min: 5, kam: bidik("L3", 2030, 885, "setengah"), keadaan: { pdepan: "buka", bukuHilang: true },
      aktor: [karti([[0.3, 2020], [0.6, 2075]], 885, { arah: -1, baris: [107], pose: [[0.15, P.kMohon], [0.35, { tangan: [34, -120], tangan2: [38, -114], condong: -10, bahu: 0.5 }]], mimik: [[0, M.memohon], [0.3, M.takut]] })] },
    { id: "14.9", baris: [108], min: 6, kam: [bidik("L3", 1860, 885, "setengah"), [1875, 560, 3.1]], keadaan: { bukuHilang: true },
      aktor: [haji(1810, 885, { baris: [108], pose: [[0, { tangan: [-34, -30] }], [0.25, { ...P.hBisik, condong: 18, tangan: [-30, -24] }]], mimik: M.dingin })] },
    { id: "14.10", blur: false, baris: [109], min: 6, kam: [[960, 650, 2.5], [965, 640, 2.9]], keadaan: { psamping: "celah", bukuHilang: true },
      aktor: [suryo(992, 796, { s: 1.05, pose: { jongkok: 1, condong: 30, kepala: -22, tangan: [46, -90] }, mimik: M.takut })],
      lapis: [tanpaBuku] },
  ],
};

// ---------- 15-16: Jumat Kliwon ----------
const oborDi = (...x: [number, number][]) => gabung(...x.map(([a, b]) => obor(a, b, 0.7)));
const ikat: Pose = P.dDituntun;
const warga = [kerumunan("malamgelap", 1420, 760, 520)];
export const A15: Adegan = {
  no: "15", lokasi: "L1", waktu: "malamgelap",
  shots: [
    { id: "15.1", min: 8, masuk: "fade", kam: [[1000, 620, 1.25], [1746, 640, 1.25]],
      aktor: [
        haji([[0, 1120], [1, 2000]], 850, { pose: P.hTasbih }),
        dirman([[0, 940], [1, 1820]], 858, { pose: ikat, mimik: M.lelah }),
        w1([[0, 800], [1, 1660]], 870, { pose: P.wObor, mimik: M.marah }),
        w2([[0, 660], [1, 1500]], 850, { mimik: M.curiga }),
        w1([[0, 520], [1, 1340]], 880, { pose: P.wObor, mimik: M.marah }),
      ],
      lapis: [{ dasar: 780, gambar: ({ p }) => <g transform={`translate(${p * 760} 0)`}>{kerumunan("malamgelap", 720, 780, 520, false, true).gambar({ t: p * 9, p, dur: 1, lama: () => 0, mulai: () => 0 })}</g> }],
      depan: ({ t, p, dur, lama, mulai }) => <>{obor(860 + p * 860, 600)({ t, p, dur, lama, mulai })}{obor(580 + p * 820, 610)({ t, p, dur, lama, mulai })}</> },
    { id: "15.2", baris: [110], min: 5, kam: bidik("L1", 1970, 850, "penuh"),
      aktor: [haji(1920, 850, { baris: [110], pose: [[0.1, P.hTasbih], [0.3, P.hTunjuk]], mimik: M.dingin }), dirman(1760, 858, { pose: ikat, mimik: M.takut })],
      lapis: warga, depan: oborDi([1800, 600], [2150, 620]) },
    { id: "15.3", baris: [111, 112], kam: bidik("L1", 1860, 855, "setengah"),
      aktor: [
        dirman(1820, 858, { baris: [112], pose: [[0.55, { ...ikat, langkah: undefined, kepala: 16 }], [0.75, { ...ikat, langkah: undefined, kepala: 34 }], [0.95, { ...ikat, langkah: undefined, kepala: 26 }]], mimik: [[0, M.takut], [0.5, M.lelah]] }),
        haji(2000, 852, { arah: -1, baris: [111], pose: [[0, {}], [0.15, P.hBisik], [0.55, P.hBisik], [0.75, { condong: 8, tangan: [30, -34] }]], mimik: M.curiga }),
      ],
      depan: oborDi([1700, 580]) },
    { id: "15.4a", baris: [113], min: 4, kam: [1650, 660, 1.6],
      aktor: [
        karti([[0, 1260], [0.55, 1580]], 862, { baris: [113], pose: [[0.5, { condong: 4 }], [0.7, { tunjuk: true, tangan: [92, -80] }], [0.9, { tangan: [30, -76] }]], mimik: M.marah }),
        rani([[0, 1150], [0.55, 1470]], 866, { pose: { tangan: [46, -10] }, mimik: M.cemas }),
        dirman(1800, 858, { arah: -1, pose: ikat, mimik: M.kaget }),
        haji(1930, 852, { arah: -1, pose: P.hTasbih, mimik: M.curiga }),
      ],
      lapis: warga, depan: oborDi([1420, 580], [2100, 600]) },
    { id: "15.4b", baris: [113], min: 9, awal: 0.2, kam: [bidik("L1", 1660, 862, "setengah"), [1665, 640, 3]],
      aktor: [karti(1640, 862, { baris: [113], pose: [[0, { tangan: [30, -76], kepala: -6 }], [0.55, { tangan: [30, -76], kepala: -2 }], [0.75, { tangan: [30, -72], kepala: 14, condong: 8 }], [0.9, { tangan: [30, -76], kepala: -4 }]], mimik: [[0, { alis: 1, mata: 1.1, basah: 0.6, gemetar: 0.6 }], [0.7, M.menangis]] })],
      depan: oborDi([1480, 560]) },
    { id: "15.5", baris: [114], min: 4, kam: [1450, 640, 1.35],
      aktor: [
        karti(1640, 862, { pose: { tangan: [30, -76] }, mimik: M.cemas }),
        w1(1420, 860, { baris: [114], pose: [[0, { kepala: -4 }], [0.2, { tangan: [50, -90], condong: -6 }]], mimik: M.kaget }),
        w2(1310, 850, { mimik: M.kaget }),
        suryo([[0.1, 960], [0.85, 1180]], 865, { pose: {}, mimik: M.cemas }),
      ],
      lapis: warga, depan: oborDi([1250, 580], [1800, 600]) },
    { id: "15.5a", baris: [115], min: 6, kam: bidik("L1", 1250, 865, "setengah"),
      aktor: [suryo(1220, 865, { baris: [115], pose: [[0, { tangan: [60, -50] }], [0.3, { tangan: [78, -66], kepala: 2 }], [0.55, { tangan: [40, -40] }], [0.85, { tangan: [16, 0], kepala: 26, condong: 10, bahu: 0.5 }]], mimik: [[0, M.cemas], [0.75, M.sedih]] })],
      lapis: warga, depan: oborDi([1080, 570]) },
    { id: "15.6", baris: [116], min: 5, kam: [bidik("L1", 1800, 858, "setengah"), [1790, 630, 3]],
      aktor: [dirman(1800, 858, { arah: -1, baris: [116], pose: [[0, { ...ikat, langkah: undefined, kepala: 30 }], [0.45, { ...ikat, langkah: undefined, kepala: -4 }]], mimik: [[0, M.lelah], [0.45, { alis: 1, mata: 1, basah: 1, gemetar: 0.8, senyum: -0.8 }]] })],
      depan: oborDi([1960, 580]) },
    { id: "15.7", baris: [117, 118], kam: bidik("L1", 1300, 865, "setengah"),
      aktor: [suryo(1260, 865, { baris: [117, 118], pose: [[0, { tangan: [20, -20] }], [0.08, P.sAngkatBuku], [0.55, { ...P.sAngkatBuku, tangan: [80, -104], condong: 8 }], [0.8, P.sAngkatBuku]], mimik: M.menuduh })],
      lapis: warga, depan: oborDi([1150, 560], [1500, 580]) },
    { id: "15.7b", min: 3, kam: bidik("L1", 1900, 852, "setengah"),
      aktor: [haji([[0.1, 1860], [0.4, 1925]], 852, { arah: -1, pose: [[0, P.hTasbih], [0.3, { tangan: [50, -90], condong: -12, bahu: 0.4 }]], mimik: [[0, M.dingin], [0.3, M.kaget]] })],
      depan: oborDi([2080, 580]) },
    { id: "15.8", baris: [119], min: 5, kam: [1600, 660, 1.75],
      aktor: [
        suryo(1390, 865, { pose: [[0, P.sAngkatBuku], [0.45, { ...P.sAngkatBuku, tangan: [80, -110] }], [0.6, { tangan: [96, -90], condong: 10 }]], mimik: [[0, M.marah], [0.55, M.kaget]] }),
        haji([[0.05, 1860], [0.5, 1530]], 858, { arah: -1, baris: [119], pose: [[0, { tangan: [40, -80] }], [0.45, { ...P.hRebut, pegang: undefined }], [0.6, P.hRebut], [0.85, { pegang: "buku", tangan: [40, -120], tangan2: [20, -90], condong: -8 }]], mimik: M.teriak }),
      ],
      lapis: warga, depan: oborDi([1250, 580], [1800, 600]) },
    { id: "15.9", baris: [120], min: 6, kam: [[1650, 700, 2.4], [1700, 790, 3.2]],
      aktor: [karti(1600, 862, { baris: [120], pose: [[0, { jongkok: 0.3, condong: 16, tangan: [40, -40], pegang: "kelereng" }], [0.3, { jongkok: 0.95, condong: 34, tangan: [92, -10], kepala: -10 }]], mimik: M.sedih })],
      depan: ({ p, t, dur, lama, mulai }) => (p > 0.34 ? <>{gulir(1690, 1760, 866, 11, 0.34, 0.85)({ p, t, dur, lama, mulai })}</> : null) },
    { id: "15.10", baris: [121], min: 4.5, kam: bidik("L1", 2060, 852, "setengah"),
      aktor: [yem([[0.35, 2070], [0.6, 2120]], 852, { arah: -1, baris: [121], pose: [[0.05, {}], [0.4, P.yTutupMulut]], mimik: [[0, { alis: 1, mata: 1.4, tunduk: 1, senyum: -0.5 }], [0.6, { alis: 1, angkat: 0.6, mata: 1.5, tunduk: 1, senyum: -0.7, gemetar: 0.6 }]] })],
      depan: oborDi([1960, 570]) },
  ],
};

const SK = 1760; // titik Si Kecil naik
export const A16: Adegan = {
  no: "16", lokasi: "L1", waktu: "malamgelap",
  shots: [
    { id: "16.1", min: 5, kam: [1760, 800, 3.2],
      lapis: [{ dasar: 866, gambar: ({ t, p }) => (
        <g>
          <ellipse cx={SK} cy={866} rx={20 + p * 60} ry={5 + p * 12} fill="#000" opacity={0.85} />
          <Kelereng x={SK} y={855} r={11} redup={Math.sin(t * 9) * 0.2 + p * 0.4} />
          <ellipse cx={SK} cy={866 - p * 34} rx={26 * p} ry={40 * p} fill="#04040a" opacity={p * 0.95} style={{ filter: "blur(5px)" }} />
        </g>
      ) }],
      depan: ({ t }) => <rect x={1400} y={500} width={900} height={500} fill="#000" opacity={Math.max(0, Math.sin(t * 7) * Math.sin(t * 17)) * 0.35} /> },
    { id: "16.2", min: 8, kam: [[1760, 750, 1.9], [1760, 760, 2.5]],
      aktor: [],
      lapis: [{ dasar: 866, gambar: ({ t }) => <SiKecil x={SK} y={866} t={t} s={1} toleh={1} rim="#ffa352" /> }],
      depan: oborDi([1600, 620], [1940, 640]) },
    { id: "16.3", baris: [122], min: 6, kam: [1690, 730, 2.4],
      aktor: [rani([[0.3, 1590], [0.55, 1530]], 866, { baris: [122], pose: [[0.3, {}], [0.5, P.rMundur]], mimik: [[0, M.takut], [0.35, M.teriak]] })],
      lapis: [{ dasar: 866, gambar: ({ t, p }) => <SiKecil x={SK} y={866} t={t} s={1} arah={-1} toleh={0.35} pose={p > 0.2 ? "ulur" : "berdiri"} rim="#ffa352" /> }],
      depan: oborDi([1500, 620]) },
    { id: "16.4", baris: [123], min: 9, kam: [[1650, 700, 1.9], [1660, 690, 2.2]],
      aktor: [
        rani(1540, 866, { pose: { tangan: [30, -40], condong: -8 }, mimik: M.menangis }),
        karti([[0, 1520], [0.2, 1650]], 868, { baris: [123], pose: [[0.1, {}], [0.25, P.kRentang], [0.75, P.kRentang], [0.9, { tangan: [60, -66], tangan2: [40, -60], condong: 8, kepala: 14 }]], mimik: [[0, M.takut], [0.25, { alis: 1, mata: 1.2, basah: 0.7, senyum: -0.3 }], [0.8, M.menangis]] }),
      ],
      lapis: [{ dasar: 867, gambar: ({ t }) => <SiKecil x={1790} y={866} t={t} s={1} arah={-1} toleh={0.2} rim="#ffa352" /> }],
      depan: oborDi([1480, 620], [1900, 640]) },
    { id: "16.5", min: 7, kam: [1680, 660, 2],
      aktor: [karti(1660, 868, { pose: [[0, { condong: 6, kepala: 14 }], [0.6, { condong: 12, bahu: 0.6, kepala: -6 }]], mimik: [[0, M.menangis], [0.55, M.kosong]] })],
      lapis: [{ dasar: 869, gambar: ({ t, p }) => {
        const f = Math.max(0, Math.min(1, (p - 0.15) / 0.45));
        return <SiKecil x={antara(1790, 1638, f)} y={antara(866, 668, f) - Math.sin(f * Math.PI) * 90} t={t} s={antara(1, 0.62, f)} pose={f > 0.9 ? "duduk" : "berdiri"} toleh={1} rim="#ffa352" />;
      } }],
      depan: oborDi([1500, 620]) },
    { id: "16.6", baris: [124, 125], min: 8, kam: [[1660, 660, 1.8], [1640, 620, 1.12]],
      aktor: [
        karti(1660, 868, { pose: { condong: 10, bahu: 0.5 }, mimik: M.kosong }),
        w1(1960, 862, { arah: -1, pose: { jongkok: 0.2, condong: 18, tangan: [70, -50] }, mimik: M.cemas }),
        dirman(2060, 860, { arah: -1, pose: [[0.3, { ...P.dDituntun, langkah: undefined }], [0.45, P.dLepas]], mimik: [[0, M.lelah], [0.45, M.sedih]] }),
        haji([[0.35, 1360], [1, 1180]], 865, { arah: 1, pose: { tangan: [60, -90], tangan2: [-40, -60], condong: -14, langkah: 1 }, mimik: M.takut }),
        w1([[0.35, 1250], [1, 1070]], 866, { arah: 1, pose: { tangan: [70, -84] }, mimik: M.marah }),
      ],
      lapis: [
        { dasar: 869, gambar: ({ t }) => <SiKecil x={1638} y={668} t={t} s={0.62} pose="duduk" toleh={1} rim="#ffa352" /> },
        { dasar: 861, gambar: ({ p }) => (p < 0.42 ? null : <path d="M 2040 866 q 30 -8 60 0 q 20 10 50 2" stroke="#c8a86a" strokeWidth={5} fill="none" />) },
        ...warga,
      ],
      depan: oborDi([1300, 600], [2000, 610]) },
    { id: "16.7", baris: [126], min: 6, kam: [[1700, 700, 1.9], [1420, 710, 1.9]],
      aktor: [
        haji([[0, 1750], [1, 1330]], 868, { arah: 1, baris: [126], pose: [[0, P.hMohon], [1, { ...P.hMohon, lutut: 0.8 }]], mimik: M.takut }),
        w1([[0, 1620], [1, 1200]], 870, { arah: 1, pose: { tangan: [80, -80], langkah: 1 }, mimik: M.marah }),
        w2([[0, 1540], [1, 1110]], 855, { arah: -1, pose: { tangan: [40, -70] }, mimik: M.menuduh }),
      ],
      lapis: [{ dasar: 900, gambar: ({ p }) => {
        const f = Math.max(0, Math.min(1, (p - 0.3) / 0.25));
        if (p < 0.3) return <Benda n="buku_tutup" x={antara(1180, 1150, p / 0.3) + 60} y={760} l={62} gelap={0.9} />;
        return <Benda n="buku_buka" x={1300} y={antara(760, 884, f * f)} l={110} putar={(1 - f) * 120} gelap={0.95} />;
      } }],
      depan: oborDi([1500, 600]) },
    { id: "16.8", baris: [127, 128], min: 10, kam: [1383, 620, 1.15],
      aktor: [
        haji([[0, 1360], [1, 1383]], [[0, 850], [1, 610]], { pose: { tangan: [60, -110], tangan2: [-40, -90], langkah: 1 }, mimik: M.takut }),
        w1([[0, 1240], [1, 1345]], [[0, 866], [1, 616]], { pose: P.wObor, baris: [128], mimik: M.menuduh }),
        w2([[0, 1500], [1, 1420]], [[0, 860], [1, 620]], { arah: -1, pose: { tangan: [40, -60], langkah: 2 }, mimik: M.marah }),
        suryo(1720, 885, { arah: -1, pose: [[0.45, { jongkok: 0.3, condong: 20 }], [0.65, { jongkok: 0.9, condong: 34, tangan: [86, -6], kepala: 6 }], [0.85, { pegang: "buku", tangan: [46, -52], kepala: 10 }]], mimik: M.sedih }),
      ],
      lapis: [{ dasar: 935, gambar: ({ p }) => (p < 0.7 ? <Benda n="buku_buka" x={1300} y={894} l={110} gelap={0.95} /> : null) }],
      depan: (k) => <>{obor(1340, 780 - k.p * 260)(k)}</> },
  ],
};

// ---------- 17: montase ----------
const teplok = cahaya(1272, 500, 620, 0.6);
const sakit = { alis: 1, mata: 0.5, senyum: -0.6 };
const diDada = (x: number, y: number, s = 0.55): Lapis => ({ dasar: 901, gambar: ({ t }) => <SiKecil x={x} y={y} t={t} s={s} pose="duduk" toleh={0.9} rim="#9bb4e0" /> });
export const A17: Adegan = {
  no: "17", lokasi: "L1", waktu: "pagi", keadaan: { lapak13: "simpul" },
  shots: [
    { id: "17.1", baris: [129], min: 9, masuk: "fade", kam: [1760, 620, 1.35],
      aktor: [
        karti([[0.05, 1300], [0.95, 1760]], 885, { pose: P.kTongkat, mimik: M.lelah }),
        w1(2050, 800, { arah: -1, pose: [[0.3, {}], [0.55, { tangan: [50, -110], condong: -6 }]], mimik: [[0, M.netral], [0.4, M.takut]] }),
        w2(2230, 830, { arah: -1, pose: { condong: -10, kepala: 10 }, mimik: M.takut }),
      ],
      depan: (k) => {
        const f = Math.max(0, Math.min(1, (k.p - 0.05) / 0.9));
        const x = antara(1300, 1760, f * f * (3 - 2 * f));
        return <SiKecil x={x - 6} y={720} t={k.t} s={0.46} pose="duduk" toleh={1} />;
      } },
    { id: "17.2", baris: [130], min: 8, lokasi: "L2", waktu: "malam", kam: [1880, 570, 2.5],
      aktor: [karti(1650, 634, { s: 1.22, arah: -1, pose: [[0, P.kBaring], [0.45, P.kBaring], [0.5, { ...P.kBaring, bahu: -0.7, kepala: 14 }], [0.56, P.kBaring], [0.62, { ...P.kBaring, bahu: -0.7, kepala: 12 }], [0.7, P.kBaring]], mimik: M.sakit })],
      lapis: [diDada(1880, 600)], depan: teplok },
    { id: "17.3", baris: [131], min: 7, lokasi: "L2", waktu: "malam", kam: [[1840, 600, 1.9], [1860, 600, 2.15]],
      aktor: [
        karti(1650, 634, { s: 1.22, arah: -1, baris: [131], pose: [[0, P.kBaring], [0.25, P.kUlur]], mimik: { alis: 1, mata: 0.6, senyum: -0.3, basah: 0.8 } }),
        rani(1500, 852, { s: 1.25, pose: { tangan: [20, -10], kepala: 14 }, mimik: M.sedih }),
      ],
      depan: teplok },
    { id: "17.4a", min: 6, lokasi: "L2b", waktu: "pagigelap", kam: [1700, 620, 1.3],
      keadaan: { rumah: "buka" },
      aktor: [dirman([[0, 1100], [1, 2350]], 918, { pose: {}, mimik: M.netral })],
      depan: kabut(760, 0.3) },
    { id: "17.4", baris: [132, 133], min: 8, lokasi: "L2", waktu: "malam", kam: [1800, 610, 1.9],
      aktor: [
        karti(1650, 634, { s: 1.22, arah: -1, baris: [133], pose: [[0.55, P.kBaring], [0.65, { ...P.kBaring, kepala: -20 }], [0.75, { ...P.kBaring, kepala: 6 }], [0.85, { ...P.kBaring, kepala: -18 }]], mimik: [[0, sakit], [0.6, M.terpejam]] }),
        yem(1700, 760, { s: 1.15, baris: [132], pose: { duduk: 1, pegang: "sendok", tangan: [66, -44], condong: 14, kepala: 8 }, mimik: M.sedih }),
      ],
      depan: teplok },
    { id: "17.5", min: 6, lokasi: "L2", waktu: "malam", kam: [620, 570, 2.2],
      aktor: [hartono(940, 632, { s: 1.25, pose: [[0, P.tBaring], [0.3, { ...P.tBaring, kepala: 18 }], [0.55, { baring: 1, tangan: [50, -56], tangan2: [36, -44], kepala: 20 }], [0.65, { baring: 1, tangan: [54, -48], tangan2: [36, -44], kepala: 20 }], [0.75, { baring: 1, tangan: [50, -58], tangan2: [36, -44], kepala: 20 }]], mimik: { alis: 1, mata: 1.45, basah: 1 } })],
      depan: teplok },
    { id: "17.5a", min: 6, lokasi: "L2", waktu: "malam", kam: [720, 760, 3], depan: gabung(gulir(880, 640, 800, 11, 0.1, 0.85), cahaya(1272, 500, 620, 0.4)) },
    { id: "17.6", baris: [134, 135], min: 8, lokasi: "L2", waktu: "malam", kam: [1540, 620, 1.55],
      aktor: [
        karti(1650, 634, { s: 1.22, arah: -1, baris: [134], pose: [[0, P.kBaring], [0.12, { baring: 1, tangan: [120, -80], bahu: -0.6, kepala: 16 }], [0.3, { baring: 1, tangan: [110, -70], bahu: 0.2, kepala: 8 }], [0.45, { baring: 1, tangan: [120, -80], bahu: -0.6, kepala: 16 }]], mimik: M.sakit }),
        rani([[0.15, 1420], [0.4, 1490]], 852, { s: 1.25, arah: [[0, -1], [0.4, 1]], baris: [135], pose: [[0.05, { tangan: [50, -60], condong: 10 }], [0.3, { tangan: [50, -60], condong: 10 }], [0.45, { tangan: [20, -40], condong: -6 }]], mimik: [[0, M.netral], [0.35, M.cemas], [0.7, M.menangis]] }),
      ],
      lapis: [{ dasar: 1, gambar: () => <Kelereng x={1300} y={556} r={9} /> }], depan: teplok },
    { id: "17.7", baris: [136], min: 10, lokasi: "L2", waktu: "malam", kam: [[1650, 560, 1.15], [1860, 590, 1.65]],
      aktor: [karti(1650, 634, { s: 1.22, arah: -1, pose: { baring: 1, tangan: [10, 10], kepala: 24 }, mimik: [[0, { alis: 0.5, mata: 1.1, tunduk: 1, senyum: -0.2 }], [0.6, M.kosong]] })],
      depan: gabung(cahaya(1272, 500, 620, 0.3), (k) => (
        <g><clipPath id="pintu-hujan"><rect x={2278} y={110} width={170} height={800} /></clipPath><g clipPath="url(#pintu-hujan)" transform="translate(0 0)"><g transform="translate(470 0)">{hujan(0.8)(k)}</g></g></g>
      )),
      layar: hujan(0.16) },
    { id: "17.8", baris: [137], min: 9, lokasi: "L2", waktu: "malam", kam: [760, 610, 2.2],
      aktor: [
        hartono(940, 632, { s: 1.25, pose: P.tBaring, mimik: M.lelah }),
        rani(880, 764, { s: 1.25, arah: -1, pose: [[0, { duduk: 1, pegang: "sendok", tangan: [60, -30] }], [0.3, { duduk: 1, pegang: "sendok", tangan: [92, -52], condong: 12 }], [0.55, { duduk: 1, pegang: "sendok", tangan: [60, -30] }], [0.8, { duduk: 1, pegang: "sendok", tangan: [92, -52], condong: 12 }]], mimik: M.lelah }),
      ],
      depan: cahaya(1272, 500, 620, 0.45), layar: hujan(0.16) },
  ],
};

// ---------- 18: ekor ----------
export const A18: Adegan = {
  no: "18", lokasi: "L1", waktu: "pagi", keadaan: { brankas: "isi", lapak13: "simpul" },
  shots: [
    { id: "18.1", baris: [138], min: 8, masuk: "fade", kam: [[960, 600, 1.05], [830, 640, 1.9]],
      aktor: [suryo(880, 730, { arah: -1, pose: [[0, { jongkok: 0.6, condong: 20, tangan: [68, -52] }], [0.55, { jongkok: 0.6, condong: 20, tangan: [68, -52] }], [0.75, { pegang: "uang", tangan: [40, -60], kepala: 12 }]], mimik: M.tenang })],
      lapis: [kerumunan("pagi", 1650, 800, 720), kerumunan("pagi", 2200, 770, 420, true)] },
    { id: "18.2", blur: false, min: 4, kam: [[850, 610, 2.8], [846, 608, 3.1]],
      aktor: [suryo(880, 730, { arah: -1, pose: [[0, hitung(824)], [0.14, hitung(856)], [0.28, hitung(824)], [0.42, hitung(856)], [0.56, hitung(824)], [0.7, hitung(856)], [0.84, hitung(824)], [1, hitung(856)]], mimik: M.tenang })] },
    { id: "18.3", baris: [139], min: 5, kam: bidik("L1", 1010, 790, "setengah"),
      aktor: [yem(1040, 790, { arah: -1, baris: [139], pose: [[0, {}], [0.2, { tangan: [84, -76], condong: 8 }]], mimik: M.cemas })] },
    { id: "18.4", blur: false, baris: [140], min: 8, kam: [830, 700, 3.2],
      aktor: [suryo(900, 730, { arah: -1, baris: [140], pose: { jongkok: 0.6, condong: 20, pegang: "uang", tangan: [56, -36], kepala: 24 }, mimik: [[0.4, M.tenang], [0.7, M.takut]] })],
      depan: gulir(730, 862, 730, 9, 0.1, 0.55) },
    { id: "18.5", baris: [141], min: 8, kam: [[960, 640, 1.6], [960, 560, 1.02]],
      aktor: [suryo(900, 730, { arah: -1, pose: { jongkok: 0.6, condong: 20, pegang: "uang", tangan: [56, -36], kepala: 24 }, mimik: M.takut }), yem(1060, 790, { arah: -1, mimik: M.cemas })],
      depan: gabung(() => <Kelereng x={862} y={721} r={9} />, ({ p }) => <rect x={0} y={0} width={2546} height={1080} fill="#000" opacity={p * 0.55} />) },
  ],
};
