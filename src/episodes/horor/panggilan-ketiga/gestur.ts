import { Pose } from "./tokoh";

// Pose kunci Panggilan Ketiga, mengikuti "Daftar rig, pose, benda" di shot.md.
export const P = {
  // Sumirah
  sTas: { tangan: [10, 14], pegang: "tas" } as Pose,
  sDuduk: { duduk: 1, tangan: [44, -22], tangan2: [38, -26], kepala: 4 } as Pose,
  sLutut: { lutut: 1, tangan: [58, -50], tangan2: [48, -62], condong: 8, kepala: 6 } as Pose,
  sTutupTelinga: { duduk: 1, tangan: [4, -140], tangan2: [28, -138], kepala: 14, condong: 8, bahu: 0.8 } as Pose,
  sCangkul: { pegang: "cangkul", tangan: [72, -22], tangan2: [36, -62], condong: 24, kepala: 12, jongkok: 0.22 } as Pose,
  sRentang: { tangan: [92, -100], tangan2: [-84, -96], condong: -3, kepala: -4 } as Pose,
  sPeluk: { tangan: [60, -66], tangan2: [66, -84], condong: 12, kepala: 14 } as Pose,
  // Bayu
  bBantal: { duduk: 1, pegang: "bantal", tangan: [38, -50], tangan2: [36, -72], kepala: 10 } as Pose,
  bTidurMata: { duduk: 1, tangan: [40, -18], tangan2: [34, -22], kepala: 2, mata: 1 } as Pose,
  bLampu: { pegang: "lampu", tangan: [54, -70], kepala: -2 } as Pose,
  bPelukKaki: { lutut: 1, tangan: [64, -52], tangan2: [66, -70], condong: 16, kepala: 8 } as Pose,
  // Mbok Warsi
  wTungku: { jongkok: 0.4, condong: 24, tangan: [66, -30], tangan2: [52, -40], kepala: -8 } as Pose,
  wMundur: { condong: -26, jongkok: 0.2, tangan: [56, -112], tangan2: [46, -86], kepala: -6, bahu: 0.5 } as Pose,
  wMukaTutup: { lutut: 1, condong: 0, tangan: [36, -132], tangan2: [42, -122], kepala: 20, bahu: 0.8 } as Pose,
  wLari: { langkah: 1.1, condong: 6, tangan: [58, -66], tangan2: [-48, -30] } as Pose,
  wSimpuh: { simpuh: 1, tangan: [40, -34], tangan2: [36, -38], condong: -6, kepala: 18, bahu: 0.5 } as Pose,
  // Pak Lurah Darmo
  dSedekap: { tangan: [34, -52], tangan2: [38, -60], condong: -3, kepala: -3 } as Pose,
  dGolok: { pegang: "golok", tangan: [56, -140], condong: 4, kepala: -2, tangan2: [30, -30] } as Pose,
  dTerduduk: { lesehan: 1, tangan: [34, -130], tangan2: [44, -112], condong: 12, kepala: 26, bahu: 1 } as Pose,
};
