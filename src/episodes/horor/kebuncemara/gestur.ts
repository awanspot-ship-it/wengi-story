import { ISTIRAHAT, ISTIRAHAT2, Pose, Titik } from "./tokoh";

// Pose kunci Kebun Cemara (dipakai lembar tokoh dan adegan).
export const P = {
  // Bayu
  bBerdiri: {} as Pose,
  bHp: { tangan: [44, -64], tangan2: [30, -56], kepala: 16, pegang: "hp" } as Pose,
  bIntip: { jongkok: 0.35, condong: 10, tangan: [58, -110], tangan2: [44, -54], kepala: -2 } as Pose,
  bTutupMulut: { jongkok: 0.35, condong: 4, tangan: [40, -132], tangan2: [52, -110], kepala: 4, bahu: 0.4 } as Pose,
  bTahan: { jongkok: 0.4, condong: -2, tangan: [36, -128], tangan2: [40, -112], kepala: 10, bahu: 0.7 } as Pose,
  // Mbah Darmo
  mTasbih: { tangan: [10, 24], tangan2: [30, -44], kepala: 4 } as Pose,
  mLentera: { tangan: [40, 2], tangan2: [24, -40], pegang: "lentera" } as Pose,
  mAngkatLentera: { tangan: [70, -96], tangan2: [24, -40], pegang: "lentera", kepala: -4, condong: 4 } as Pose,
  mCangkulNaik: { pegang: "cangkul", tangan: [34, -128], tangan2: [-2, -78], condong: 4, kepala: -6 } as Pose,
  mCangkulTurun: { pegang: "cangkul", tangan: [74, -14], tangan2: [38, -58], condong: 26, kepala: 14, jongkok: 0.2 } as Pose,
  mSeret: { tangan: [-64, 18], tangan2: [-52, 24], condong: 18, kepala: 6, pegang: "tikar" } as Pose,
  mTancap: { tangan: [70, 64], tangan2: [56, 60], condong: 44, kepala: 22, jongkok: 0.45 } as Pose,
  mToleh: { tangan: [10, 24], tangan2: [30, -44], kepala: -2, balik: 0 } as Pose,
  // Pak Harjo
  hBerdiri: { tangan: ISTIRAHAT, tangan2: ISTIRAHAT2, kepala: 2 } as Pose,
  hKetik: { tangan: [46, -58], tangan2: [40, -62], kepala: 18, pegang: "hpJadul" } as Pose,
  hDuduk: { duduk: 1, tangan: [46, -20], tangan2: [40, -24], kepala: 6 } as Pose,
};

// campur dua pose (angka dan titik diinterpolasi)
const NOL: Required<Omit<Pose, "langkah" | "pegang">> = { tangan: ISTIRAHAT, tangan2: ISTIRAHAT2, kepala: 0, balik: 0, condong: 0, bahu: 0, duduk: 0, jongkok: 0 };
export const campur = (a: Pose, b: Pose, k: number): Pose => {
  if (k <= 0) return a;
  const u = Math.min(1, k);
  const l = (x: number, y: number) => x + (y - x) * u;
  const hasil: Pose = { langkah: u < 0.5 ? a.langkah : b.langkah, pegang: u < 0.5 ? a.pegang : b.pegang };
  (["tangan", "tangan2"] as const).forEach((n) => {
    const x = a[n] ?? NOL[n];
    const y = b[n] ?? NOL[n];
    hasil[n] = [l(x[0], y[0]), l(x[1], y[1])] as Titik;
  });
  (["kepala", "balik", "condong", "bahu", "duduk", "jongkok"] as const).forEach((n) => {
    hasil[n] = l(a[n] ?? NOL[n], b[n] ?? NOL[n]);
  });
  return hasil;
};

export const halus = (u: number) => {
  const k = Math.max(0, Math.min(1, u));
  return k * k * (3 - 2 * k);
};
export const ke = (t: number, a: number, b: number) => halus((t - a) / (b - a));
// rangkaian pose kunci [waktu mulai, pose]; tiap perpindahan memakan `lama` detik
export const rangkai = (t: number, kunci: [number, Pose][], lama = 0.55): Pose => {
  let p = kunci[0][1];
  for (let i = 1; i < kunci.length; i++) p = campur(p, kunci[i][1], ke(t, kunci[i][0], kunci[i][0] + lama));
  return p;
};
