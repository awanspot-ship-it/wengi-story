// Blocking: satu panggung tetap per adegan. Antar shot yang berubah hanya kamera.
// Tokoh berpindah hanya lewat `pindah` (berjalan di layar), lalu TETAP di tempat barunya.
// Semua tokoh yang hadir ikut digambar di tiap shot, walau shot itu tidak menyebutnya.
import { P } from "../gestur";
import { Pose } from "../tokoh";
import { M } from "../wajah";
import { Adegan, Aktor, antara, Jalur, Kam, Lapis, Shot } from "./dasar";
import { kerumunan } from "./kerumunan";
import { dirman, haji, joyo, karti, rani, suryo, w1, w2, yem } from "./kru";

type Pindah = Partial<Pick<Aktor, "x" | "y" | "arah" | "pose" | "mimik">>;
type Tokoh = { id: string; a: Aktor; dari?: string };
type Aturan = { pindah?: Record<string, Pindah>; kamTetap?: boolean; tanpaKerumunan?: boolean };
type Panggung = { tokoh: Tokoh[]; kerumunan?: Lapis[]; shot?: Record<string, Aturan> };

const t = (id: string, a: Aktor, dari?: string): Tokoh => ({ id, a, dari });
const jalan = (x0: number, x1: number, a = 0, b = 1): Jalur<number> => [[a, x0], [b, x1]];
const sembunyi: Pose = { jongkok: 1, condong: 30, kepala: -22, tangan: [46, -90] };
const ikat: Pose = P.dDituntun;

const PANGGUNG: Record<string, Panggung> = {
  "2": {
    tokoh: [
      t("suryo", suryo(1100, 852, { arah: 1, mimik: M.cemas })),
      t("w1", w1(1440, 862, { arah: 1, mimik: M.menuduh })),
      t("w2", w2(1580, 856, { arah: 1, mimik: M.curiga })),
      t("dirman", dirman(1740, 858, { arah: -1, pose: P.dKarung, mimik: M.cemas })),
      t("yem", yem(1300, 808, { arah: -1, mimik: M.curiga })),
      t("karti", karti(1960, 792, { arah: -1, pose: P.kGenggamUang, mimik: M.cemas })),
      t("haji", haji(960, 855, { arah: 1, pose: P.hTasbih, mimik: M.ramah }), "2.4"),
    ],
    kerumunan: [], // tanpa orang latar: tokoh cerita saja sudah cukup ramai
    shot: {
      "2.3": { pindah: { w2: { arah: -1 } }, kamTetap: true },
      "2.4": { pindah: { haji: { x: jalan(520, 960, 0.1, 0.55) }, w2: { arah: 1 } } },
    },
  },
  "4": {
    tokoh: [
      t("suryo", suryo(930, 800, { arah: 1, pose: { pegang: "buku", tangan: [46, -56] }, mimik: M.tenang })),
      t("yem", yem(1110, 830, { arah: -1, mimik: M.curiga })),
      t("karti", karti(1330, 900, { arah: 1, pose: { bakul: true, tangan: [40, -36] }, mimik: M.cemas })),
      t("dirman", dirman(1480, 896, { arah: -1, mimik: M.netral })),
    ],
    shot: { "4.5": { pindah: { karti: { x: jalan(1330, 1800) } } } },
  },
  "5": {
    tokoh: [
      t("haji", haji(1372, 885, { s: 1.3, arah: 1, pose: P.hTasbih, mimik: M.ramah })),
      t("karti", karti(1745, 885, { s: 1.3, arah: -1, mimik: M.cemas })),
    ],
    shot: { "5.1": { pindah: { karti: { x: jalan(2300, 1745, 0.05, 0.8) } }, kamTetap: true } },
  },
  "7": {
    tokoh: [
      t("yem", yem(1500, 815, { arah: -1, mimik: M.kaget })),
      t("dirman", dirman(980, 850, { arah: 1, mimik: M.cemas })),
      t("w1", w1(1420, 880, { arah: -1, mimik: M.menuduh })),
      t("w2", w2(1580, 868, { arah: -1, mimik: M.curiga })),
      t("w1b", w1(1700, 850, { arah: -1, mimik: M.marah })),
      t("suryo", suryo(1330, 880, { arah: -1, mimik: M.dingin }), "7.2"),
    ],
    kerumunan: [], // tanpa orang latar: tokoh cerita saja sudah cukup ramai
    shot: { "7.3": { pindah: { dirman: { x: jalan(980, 1150, 0.25, 0.6) } } } },
  },
  "8": {
    tokoh: [
      t("suryo", suryo(1250, 876, { arah: 1, pose: P.sObor, mimik: M.curiga })),
      t("dirman", dirman(1420, 874, { arah: -1, pose: P.wObor, mimik: M.cemas })),
      t("w1", w1(1560, 885, { arah: -1, mimik: M.menuduh }), "8.5"),
      t("w2", w2(1700, 850, { arah: -1, mimik: M.marah }), "8.5"),
      t("w1b", w1(1000, 820, { arah: 1, pose: P.wObor, mimik: M.marah }), "8.5"),
    ],
    shot: {
      "8.1": { kamTetap: true, pindah: { suryo: { x: jalan(1330, 1250), y: jalan(700, 876) }, dirman: { x: jalan(1430, 1420), y: jalan(696, 874), arah: 1 } } },
      "8.2": { pindah: { dirman: { arah: -1 } } },
      "8.5": {
        pindah: {
          w1: { x: jalan(1420, 1560, 0.2, 0.85), y: jalan(690, 885, 0.2, 0.85) },
          w2: { x: jalan(1360, 1700, 0.3, 0.95), y: jalan(660, 850, 0.3, 0.95) },
          w1b: { x: jalan(1400, 1000, 0.25, 0.9), y: jalan(670, 820, 0.25, 0.9) },
        },
      },
    },
  },
  "9": {
    tokoh: [
      t("dirman", dirman(620, 790, { arah: 1, pose: P.dTiang, mimik: M.cemas })),
      t("w1", w1(800, 835, { arah: -1, mimik: M.marah })),
      t("w2", w2(960, 815, { arah: -1, mimik: M.curiga })),
      t("w1b", w1(1120, 852, { arah: -1, mimik: M.marah })),
      t("karti", karti(1290, 862, { arah: -1, pose: { condong: 8, kepala: 22, tangan: [22, -34], tangan2: [26, -32] }, mimik: M.cemas })),
      t("haji", haji(720, 874, { arah: 1, pose: P.hTasbih, mimik: M.dingin }), "9.6"),
    ],
    kerumunan: [], // tanpa orang latar: tokoh cerita saja sudah cukup ramai
    shot: { "9.6": { pindah: { haji: { x: jalan(330, 720, 0, 0.25) } } } },
  },
  "11": {
    tokoh: [
      t("karti", karti(880, 870, { arah: 1, pose: P.kSujud, mimik: M.sedih })),
      t("joyo", joyo(1860, 850, { arah: -1, pose: P.jDuduk, mimik: M.tenang })),
    ],
  },
  "12": {
    tokoh: [
      t("yem", yem(1780, 866, { arah: 1, mimik: M.marah })),
      t("suryo", suryo(1890, 856, { arah: 1, pose: { pegang: "buku", tangan: [42, -44] }, mimik: M.cemas })),
      t("w1", w1(2000, 822, { arah: 1, mimik: M.cemas })),
      t("haji", haji(2120, 838, { arah: -1, pose: P.hTasbih, mimik: M.ramah })),
      t("w2", w2(2320, 818, { arah: -1, mimik: M.cemas })),
    ],
  },
  "13": {
    tokoh: [
      t("yem", yem(1700, 855, { arah: -1, pose: { jongkok: 0.6, condong: 14 }, mimik: M.curiga })),
      t("suryo", suryo(1860, 860, { arah: -1, pose: { jongkok: 0.6, condong: 10 }, mimik: M.takut })),
    ],
    shot: { "13.1": { kamTetap: true, pindah: { yem: { x: jalan(790, 1700, 0.42, 0.95), y: jalan(735, 855, 0.42, 0.95), arah: 1 } } } },
  },
  "13B": {
    tokoh: [
      t("suryo", suryo(1650, 925, { arah: 1, mimik: M.curiga })),
      t("yem", yem(1540, 915, { arah: 1, mimik: M.cemas })),
      t("karti", karti(2200, 845, { arah: -1, pose: { tangan: [40, -96] }, mimik: M.senyumKaku }), "13B.4"),
    ],
    shot: { "13B.1": { kamTetap: true, pindah: { suryo: { x: jalan(640, 1650) }, yem: { x: jalan(480, 1540) } } } },
  },
  "14": {
    tokoh: [
      t("suryo", suryo(1360, 875, { arah: 1, pose: { pegang: "buku", tangan: [20, -20] }, mimik: M.tenang })),
      t("haji", haji(1880, 870, { arah: -1, pose: P.hTasbih, mimik: M.ramah })),
      t("karti", karti(2040, 885, { arah: -1, pose: P.kMohon, mimik: M.memohon }), "14.6"),
    ],
    shot: {
      "14.1": { pindah: { haji: { x: jalan(1990, 1880, 0.1, 0.75), y: jalan(800, 870, 0.1, 0.75) } } },
      "14.4": { pindah: { haji: { x: [[0, 1880], [0.12, 1780], [0.55, 1780], [0.92, 2120]] }, suryo: { x: [[0, 1360], [0.5, 1620], [0.9, 2300]], y: 885 } } },
      // Suryo kembali menyelinap dari pintu samping, lalu bersembunyi sampai akhir adegan
      "14.5": { pindah: { haji: { x: 1230, y: 790, arah: 1 }, suryo: { x: jalan(300, 990, 0.1, 0.65), y: jalan(870, 796, 0.1, 0.65), pose: sembunyi, mimik: M.takut } } },
      "14.6": { pindah: { haji: { x: jalan(1230, 1800, 0.05, 0.45), y: jalan(790, 885, 0.05, 0.45) }, karti: { x: jalan(2290, 2040, 0, 0.3) } } },
      "14.7": { pindah: { haji: { arah: 1 } } },
      "14.8": { pindah: { karti: { x: jalan(2040, 2075, 0.3, 0.6) } } },
    },
  },
  "15": {
    tokoh: [
      t("haji", haji(2080, 852, { arah: -1, pose: P.hTasbih, mimik: M.dingin })),
      t("dirman", dirman(1950, 858, { arah: 1, pose: ikat, mimik: M.lelah })),
      t("w1", w1(1400, 862, { arah: 1, pose: P.wObor, mimik: M.marah })),
      t("w2", w2(1110, 850, { arah: 1, mimik: M.curiga })),
      t("w1b", w1(940, 850, { arah: 1, pose: P.wObor, mimik: M.marah })),
      t("karti", karti(1600, 862, { arah: 1, pose: { tangan: [30, -76] }, mimik: M.cemas }), "15.4a"),
      t("rani", rani(1490, 866, { arah: 1, pose: { tangan: [46, -10] }, mimik: M.cemas }), "15.4a"),
      t("suryo", suryo(1215, 888, { arah: 1, mimik: M.cemas }), "15.5"),
      t("yem", yem(2220, 852, { arah: -1, mimik: M.kaget }), "15.10"),
    ],
    kerumunan: [kerumunan("malamgelap", 1300, 760, 520)],
    shot: {
      "15.1": {
        kamTetap: true, tanpaKerumunan: true,
        pindah: {
          haji: { x: jalan(1320, 2080), arah: 1 }, dirman: { x: jalan(1190, 1950) }, w1: { x: jalan(640, 1400) },
          w2: { x: jalan(350, 1110) }, w1b: { x: jalan(180, 940) },
        },
      },
      "15.2": { pindah: { haji: { arah: -1 } } },
      "15.4a": { pindah: { karti: { x: jalan(1150, 1600, 0, 0.55) }, rani: { x: jalan(1040, 1490, 0, 0.55) }, dirman: { arah: -1 } } },
      "15.5": { pindah: { suryo: { x: jalan(960, 1215, 0.1, 0.85) } } },
      // Haji merebut buku dari Suryo: sesudahnya Haji tetap di dekat Suryo
      "15.8": { pindah: { haji: { x: jalan(2080, 1350, 0.05, 0.5) } } },
      "15.10": { pindah: { yem: { x: jalan(2200, 2240, 0.35, 0.6) } } },
    },
  },
  "16": {
    tokoh: [
      t("suryo", suryo(620, 870, { arah: 1, mimik: M.cemas })),
      t("w2", w2(900, 855, { arah: 1, mimik: M.menuduh })),
      t("w1b", w1(1240, 866, { arah: 1, pose: { tangan: [70, -84] }, mimik: M.marah })),
      t("haji", haji(1360, 865, { arah: 1, mimik: M.takut })),
      t("karti", karti(1500, 868, { arah: 1, mimik: M.menangis })),
      t("rani", rani(1590, 866, { arah: 1, mimik: M.takut })),
      t("w1", w1(1980, 862, { arah: -1, mimik: M.cemas })),
      t("dirman", dirman(2090, 860, { arah: -1, pose: ikat, mimik: M.lelah })),
    ],
    kerumunan: [kerumunan("malamgelap", 1300, 760, 520)],
    shot: {
      "16.3": { pindah: { rani: { x: jalan(1590, 1530, 0.3, 0.55), arah: 1 } } },
      "16.4": { pindah: { karti: { x: jalan(1500, 1650, 0, 0.2) } } },
      "16.6": { pindah: { haji: { x: jalan(1360, 1180, 0.35, 1) }, w1b: { x: jalan(1240, 1070, 0.35, 1) } } },
      "16.7": { pindah: { haji: { x: jalan(1180, 1000), arah: 1 }, w1b: { x: jalan(1070, 870) }, w2: { x: jalan(900, 760) } } },
      // warga menggiring Haji ke lorong; Suryo maju memungut buku
      "16.8": {
        kamTetap: true,
        pindah: {
          haji: { x: jalan(1000, 1383), y: jalan(865, 610) }, w1b: { x: jalan(870, 1345), y: jalan(866, 616) },
          w2: { x: jalan(760, 1420), y: jalan(855, 620) }, suryo: { x: jalan(620, 1420, 0, 0.45), y: 885, arah: -1 },
        },
      },
    },
  },
  "18": {
    tokoh: [
      t("suryo", suryo(880, 730, { arah: -1, pose: { jongkok: 0.6, condong: 20, pegang: "uang", tangan: [56, -36] }, mimik: M.tenang })),
      t("yem", yem(1045, 790, { arah: -1, mimik: M.cemas })),
    ],
    kerumunan: [], // tanpa orang latar: tokoh cerita saja sudah cukup ramai
  },
};

// nilai jalur pada bagian p dari durasi shot
const di = (j: Jalur<number>, p: number) => {
  if (!Array.isArray(j)) return j;
  let i = 0;
  while (i < j.length - 1 && p > j[i + 1][0]) i++;
  const [a, b] = [j[i], j[Math.min(i + 1, j.length - 1)]];
  return antara(a[1], b[1], Math.max(0, Math.min(1, (p - a[0]) / (b[0] - a[0] || 1))));
};
const akhir = (j: Jalur<number>) => (Array.isArray(j) ? j[j.length - 1][1] : j);

export const terapkan = (adegan: Adegan): Adegan => {
  const pg = PANGGUNG[adegan.no];
  if (!pg) return adegan;
  const kini = new Map(pg.tokoh.map((k) => [k.id, { ...k.a }]));
  const hadir = new Set(pg.tokoh.filter((k) => !k.dari).map((k) => k.id));

  const shots: Shot[] = adegan.shots.map((s) => {
    // shot di lokasi lain atau kilas balik berdiri sendiri
    if ((s.lokasi && s.lokasi !== adegan.lokasi) || s.sepia) return s;
    const atur = pg.shot?.[s.id] ?? {};
    pg.tokoh.forEach((k) => k.dari === s.id && hadir.add(k.id));
    const sisa = [...(s.aktor ?? [])];
    const geser: { lama: Aktor; baru: Aktor }[] = [];
    const aktor: Aktor[] = [];
    for (const k of pg.tokoh) {
      if (!hadir.has(k.id)) continue;
      const i = sisa.findIndex((a) => a.siapa.nama === k.a.siapa.nama);
      const asli = i >= 0 ? sisa.splice(i, 1)[0] : undefined;
      const tempat = kini.get(k.id)!;
      const pindah = atur.pindah?.[k.id] ?? {};
      const x = pindah.x ?? tempat.x, y = pindah.y ?? tempat.y;
      // tokoh yang sedang berjalan menghadap arah jalannya
      const arah = pindah.arah ?? (Array.isArray(pindah.x) ? undefined : Array.isArray(asli?.arah) ? asli.arah : tempat.arah);
      const dasar: Aktor = asli ?? { siapa: k.a.siapa, x: 0, y: 0, pose: pindah.pose ?? tempat.pose, mimik: pindah.mimik ?? tempat.mimik };
      const baru: Aktor = { ...dasar, x, y, arah, s: k.a.s };
      aktor.push(baru);
      if (asli) geser.push({ lama: asli, baru });
      kini.set(k.id, { ...tempat, x: akhir(x), y: akhir(y), arah: pindah.arah ?? tempat.arah, pose: pindah.pose ?? tempat.pose, mimik: pindah.mimik ?? tempat.mimik });
    }
    aktor.push(...sisa);

    // kamera mengikuti: digeser sejauh pergeseran tokoh yang tadinya ada di bidikan
    const ikut = (k: Kam, p: number): Kam => {
      const dekat = geser.filter((g) => Math.abs(di(g.lama.x, p) - k[0]) < (960 / k[2]) * 0.85);
      if (atur.kamTetap || !dekat.length) return k;
      const rata = (f: (g: (typeof geser)[number]) => number) => dekat.reduce((n, g) => n + f(g), 0) / dekat.length;
      return [k[0] + rata((g) => di(g.baru.x, p) - di(g.lama.x, p)), k[1] + rata((g) => di(g.baru.y, p) - di(g.lama.y, p)), k[2]];
    };
    const kam: Shot["kam"] = Array.isArray(s.kam[0]) ? [ikut((s.kam as [Kam, Kam])[0], 0), ikut((s.kam as [Kam, Kam])[1], 1)] : ikut(s.kam as Kam, 0.5);
    const lapis = pg.kerumunan && !atur.tanpaKerumunan ? [...(s.lapis ?? []).filter((l) => !l.jauh), ...pg.kerumunan] : s.lapis;
    return { ...s, kam, aktor, lapis };
  });
  return { ...adegan, shots };
};
