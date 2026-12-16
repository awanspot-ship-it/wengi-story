import type { Ciri, Pose } from "./rig";

// Pemeran (rig siluet baru) dan gestur dari daftar pose shot.md. Satuan tangan: relatif bahu, rig H = 330.
export const C: Record<string, Ciri> = {
  sekar: { nama: "Sekar", tinggi: 0.96, lebar: 0.9, rambut: "kuncir", bawah: "rok", perempuan: true },
  bagas: { nama: "Bagas", tinggi: 1.04, lebar: 1.0, rambut: "pendek", bawah: "celana" },
  ratmi: { nama: "Bu Ratmi", tinggi: 0.93, lebar: 1.18, rambut: "sanggul", tusukKonde: true, bawah: "jarik", perempuan: true, tua: 0.25 },
  darsih: { nama: "Bu Darsih", tinggi: 0.95, lebar: 0.85, rambut: "gelung", kacamata: true, bawah: "jarik", perempuan: true },
  endang: { nama: "Bu Endang", tinggi: 0.91, lebar: 1.12, rambut: "jilbab", bawah: "rok", perempuan: true },
  yati: { nama: "Bu Yati", tinggi: 0.88, lebar: 0.95, rambut: "kain", bawah: "jarik", perempuan: true, tua: 0.6 },
  ibuA: { nama: "ibu arisan", tinggi: 0.92, lebar: 1.05, rambut: "gelung", bawah: "jarik", perempuan: true },
  ibuB: { nama: "ibu arisan", tinggi: 0.9, lebar: 1.15, rambut: "sanggul", bawah: "jarik", perempuan: true, tua: 0.2 },
  ibuC: { nama: "ibu arisan", tinggi: 0.94, lebar: 0.95, rambut: "jilbab", bawah: "rok", perempuan: true },
  penagih: { nama: "penagih", tinggi: 1.02, lebar: 1.08, rambut: "pendek", bawah: "celana" },
  wulan: { nama: "Wulan", tinggi: 0.96, lebar: 0.82, rambut: "pendek", bawah: "jarik", perempuan: true, lengan: 1.22 },
  ratmiHantu: { nama: "Bu Ratmi (hantu)", tinggi: 0.93, lebar: 1.1, rambut: "sanggul", tusukKonde: true, bawah: "jarik", perempuan: true, lengan: 1.15 },
};

const osc = (t: number, f: number, a: number) => Math.sin(t * f) * a;

// gestur: pose tetap atau fungsi waktu
export const G = {
  berdiri: { tangan: [6, 104], tangan2: [-4, 104] } as Pose,
  jalan: (t: number): Pose => ({ langkah: t * 6.5, tangan: [osc(t, 6.5, 18), 103], tangan2: [-osc(t, 6.5, 18), 103] }),
  lari: (t: number): Pose => ({ langkah: t * 11, condong: 14, tangan: [35 + osc(t, 11, 25), 55], tangan2: [20 - osc(t, 11, 25), 58] }),
  duduk: { duduk: 1, tangan: [48, 92], tangan2: [42, 94] } as Pose,
  dingklik: { duduk: 0.72, condong: 6, tangan: [52, 86], tangan2: [46, 88] } as Pose,
  nampan: { tangan: [58, 48], tangan2: [62, 50], pegang: "nampan" } as Pose,
  kocokGelas: (t: number): Pose => ({ condong: 6, tangan: [52 + osc(t, 30, 6), -8 + osc(t, 33, 5)], tangan2: [46 + osc(t, 30, 6), -2], pegang: "gelas" }),
  tepuk: (t: number, fase = 0): Pose => ({ duduk: 1, tangan: [55 + osc(t + fase, 11, 7), 42], tangan2: [60 - osc(t + fase, 11, 7), 44] }),
  menepukDingklik: (t: number): Pose => ({ duduk: 1, condong: 10, tangan: [-30, 112 + osc(t, 9, 5)], tangan2: [42, 92] }),
  kipasMulut: (t: number): Pose => ({ duduk: 1, kepala: 14, condong: 6 + osc(t, 7, 2), tangan: [30, -36], pegang: "kipas", tangan2: [44, 92] }),
  bacaGulungan: { duduk: 1, kepala: 16, tangan: [52, -22], tangan2: [46, -18], pegang: "gulungan" } as Pose,
  cengkeramTas: (t: number): Pose => ({ duduk: 1, kepala: 14, condong: 8, tangan: [40 + osc(t, 40, 1.5), 86], tangan2: [36, 84], pegang: "tas" }),
  naikTangga: (fase: number): Pose => ({ condong: 8, kaki: fase ? [28, -40] : [-12, 0], kaki2: fase ? [-12, 0] : [28, -40], tangan: [34, 56], tangan2: [-8, 92] }),
  tersandung: { condong: 26, kaki: [42, -28], kaki2: [-38, 0], tangan: [62, 20], tangan2: [50, 30], pegang: "tas" } as Pose,
  berlututPeluk: { berlutut: true, condong: 32, kepala: 18, tangan: [66, 74], tangan2: [60, 76] } as Pose,
  baring: { baring: true, tangan: [6, 104], tangan2: [-4, 104] } as Pose,
  berlututLaci: { berlutut: true, condong: 22, kepala: 12, tangan: [72, 62], tangan2: [64, 66] } as Pose,
  serah: { tangan: [80, 22], tangan2: [-4, 104] } as Pose,
  pelukDiri: { kepala: 10, tangan: [30, 36], tangan2: [34, 32] } as Pose,
  tunjuk: { tangan: [98, -4], tangan2: [-4, 104] } as Pose,
  potret: { kepala: 6, tangan: [56, -12], tangan2: [44, -6], pegang: "ponsel" } as Pose,
  coretKalender: { tangan: [52, -62], tangan2: [-4, 104] } as Pose,
  tuangTeh: { duduk: 1, condong: 10, kepala: 8, tangan: [62, 40], pegang: "teko", tangan2: [48, 92] } as Pose,
  meringkuk: { berlutut: true, condong: 48, kepala: 30, tangan: [34, 82], tangan2: [28, 84] } as Pose,
  peganganTangga: { tangan: [50, 36], tangan2: [-4, 104] } as Pose,
  takut: { kepala: 22, condong: -4, tangan: [22, 70], tangan2: [18, 72] } as Pose,
  menggeleng: (t: number): Pose => ({ kepala: osc(t, 9, 6), tangan: [6, 104], tangan2: [-4, 104] }),
  tepiKasur: { duduk: 1.1, kepala: 18, tangan: [40, 90], tangan2: [34, 92] } as Pose,
  pegangFoto: { kepala: 14, tangan: [50, 18], tangan2: [44, 22], pegang: "foto" } as Pose,
  menyelipkan: { berlutut: true, condong: 30, kepala: 20, tangan: [70, 90], pegang: "gulungan", tangan2: [60, 92] } as Pose,
};

// pose hantu Wulan (rig yang sama, lengan panjang). patah = berganti tanpa transisi.
export const W = {
  dudukMenunduk: { duduk: 1, kepala: 34, tangan: [44, 116], tangan2: [38, 118] } as Pose,
  berdiriMenunduk: { kepala: 30, tangan: [8, 122], tangan2: [-4, 124] } as Pose,
  dekatPintu: { kepala: 26, condong: 6, tangan: [20, 120], tangan2: [4, 122] } as Pose,
  naikA: { kepala: 34, condong: 10, kaki: [28, -40], kaki2: [-12, 0], tangan: [18, 120], tangan2: [2, 122] } as Pose,
  naikB: { kepala: 40, condong: 14, kaki: [-12, 0], kaki2: [28, -40], tangan: [24, 118], tangan2: [6, 120] } as Pose,
  putar1: { duduk: 1, kepala: 28, hadapKepala: 1, tangan: [44, 116], tangan2: [38, 118] } as Pose,
  putar2: { duduk: 1, kepala: 20, hadapKepala: 0, tangan: [44, 116], tangan2: [38, 118] } as Pose,
  putar3: { duduk: 1, kepala: 24, hadapKepala: -1, tangan: [44, 116], tangan2: [38, 118] } as Pose,
  menengadah: { kepala: -18, tangan: [8, 122], tangan2: [-4, 124] } as Pose,
  menghadapRatmi: { kepala: 8, condong: 4, tangan: [40, 100], tangan2: [-4, 124] } as Pose,
  ratmiDuduk: { duduk: 1, kepala: 52, tangan: [44, 110], tangan2: [38, 112] } as Pose,
};
