import { Pose } from "./tokoh";

// Pose kunci Penglaris, mengikuti kolom "Isi visual" dan "Wajah / ekspresi" di shot.md.
export const P = {
  diam: {} as Pose,
  // Karti
  kBakul: { bakul: true, langkah: 0.9, condong: 10, kepala: 4 } as Pose,
  kKolong: { jongkok: 0.55, condong: 38, tangan: [60, -40], kepala: -10 } as Pose,
  kGenggamUang: { pegang: "uang", tangan: [34, -52], tangan2: [34, -48], bahu: 0.4, kepala: 6 } as Pose,
  kMohon: { tangan: [40, -76], tangan2: [44, -72], condong: 8, kepala: 8 } as Pose,
  kPeluk: { lutut: 1, tangan: [58, -70], tangan2: [62, -86], condong: 14, kepala: 12 } as Pose,
  kSujud: { sujud: 1, tangan: [28, -178], tangan2: [36, -182] } as Pose,
  kRentang: { tangan: [92, -104], tangan2: [-84, -98], condong: -3, kepala: -6 } as Pose,
  kTongkat: { pegang: "tongkat", tangan: [52, -20], condong: 24, bahu: 0.9, langkah: 0.3, kepala: -4 } as Pose,
  kBaring: { baring: 1, tangan: [44, -40], tangan2: [20, -20] } as Pose,
  kUlur: { baring: 1, tangan: [96, -104], kepala: 8 } as Pose,
  // Rani
  rDudukTunjuk: { duduk: 1, tunjuk: true, tangan: [86, -36], tangan2: [20, 0], kepala: 12, condong: 8 } as Pose,
  rBerdiri: { tangan: [14, -2], kepala: -8 } as Pose,
  rMundur: { condong: -18, tangan: [46, -96], tangan2: [34, -80], bahu: 0.6, kepala: -6 } as Pose,
  rMenyuapi: { duduk: 1, pegang: "sendok", tangan: [62, -56], tangan2: [34, -30], condong: 10 } as Pose,
  // Suryo
  sPuas: { tangan: [20, -74], kepala: -8, condong: -3 } as Pose,
  sBrankas: { jongkok: 0.6, condong: 22, tangan: [74, -60], kepala: 10 } as Pose,
  sLentera: { pegang: "lentera", tangan: [56, -34], condong: 6, langkah: 1.2 } as Pose,
  sObor: { pegang: "obor", tangan: [58, -66], kepala: -2 } as Pose,
  sTenang: { tangan: [66, -84], kepala: 0 } as Pose,
  sTunjukBuku: { tunjuk: true, tangan: [68, -46], condong: 14, kepala: 10 } as Pose,
  sJongkok: { jongkok: 1, condong: 30, tangan: [40, -20], tangan2: [44, -44], kepala: -22, bahu: 0.4 } as Pose,
  sAngkatBuku: { pegang: "buku", tangan: [62, -132], condong: 3, kepala: -3 } as Pose,
  // Haji
  hTasbih: { pegang: "tasbih", tangan: [42, -48], condong: -4, kepala: -2 } as Pose,
  hBuku: { duduk: 1, pegang: "buku", tangan: [50, -44], tangan2: [42, -38], kepala: 10 } as Pose,
  hBuka: { tangan: [70, -70], tangan2: [52, -62], kepala: -2 } as Pose,
  hTunjuk: { tunjuk: true, tangan: [104, -92], condong: 4, kepala: -6 } as Pose,
  hBisik: { condong: 22, kepala: 8, tangan: [30, -34] } as Pose,
  hRebut: { pegang: "buku", tangan: [108, -106], tangan2: [80, -90], condong: 20, langkah: 1.1 } as Pose,
  hMohon: { lutut: 1, tangan: [80, -116], tangan2: [70, -96], condong: 6, kepala: -8 } as Pose,
  // Dirman
  dKarung: { jongkok: 0.4, condong: 26, tangan: [58, -32], tangan2: [48, -40] } as Pose,
  dTolak: { tangan: [62, -92], tangan2: [-30, -74], condong: -6 } as Pose,
  dTiang: { ikat: "belakang", condong: 6, kepala: 24, bahu: 0.6 } as Pose,
  dGudang: { ikat: "belakang", lesehan: 1, condong: 4, kepala: 14, bahu: 0.7 } as Pose,
  dDituntun: { ikat: "depan", langkah: 0.8, condong: 10, kepala: 20 } as Pose,
  dLepas: { tangan: [22, -26], tangan2: [14, -20], bahu: 0.3, kepala: -4 } as Pose,
  // Mbok Yem
  yTunjuk: { tunjuk: true, tangan: [86, -100], condong: -8, kepala: -6 } as Pose,
  yDahi: { tangan: [42, -140], condong: -12, kepala: -4 } as Pose,
  yBiji: { jongkok: 0.6, condong: 20, tangan: [70, -20], tangan2: [40, -40], kepala: 2 } as Pose,
  ySstt: { tangan: [40, -112], tunjuk: true, condong: -8 } as Pose,
  yTutupMulut: { tangan: [40, -118], tangan2: [44, -112], condong: -14, bahu: 0.5 } as Pose,
  ySuap: { duduk: 1, pegang: "sendok", tangan: [62, -52], condong: -6 } as Pose,
  // Hartono
  tBaring: { baring: 1, tangan: [10, 10], tangan2: [36, -44] } as Pose,
  tUlur: { baring: 1, tangan: [90, -96], bahu: -0.8 } as Pose,
  // Mbah Joyo
  jDuduk: { simpuh: 1, tangan: [44, -26], tangan2: [36, -30], condong: -6, kepala: -10 } as Pose,
  jBeri: { simpuh: 1, pegang: "kelereng", tangan: [80, -64], tangan2: [36, -30], kepala: -2 } as Pose,
  // warga
  wTunjuk: { tunjuk: true, tangan: [100, -98], condong: 6, kepala: -4 } as Pose,
  wTutupTelinga: { tangan: [2, -140], tangan2: [30, -138], condong: 8, kepala: 12, bahu: 0.7 } as Pose,
  wObor: { pegang: "obor", tangan: [54, -80], langkah: 1.0 } as Pose,
};
