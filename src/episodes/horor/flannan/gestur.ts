import { Pose, Titik, ISTIRAHAT, ISTIRAHAT2 } from "./tokoh";

// Pose kunci adegan 5 (dipakai lembar pose dan film).
const LUTUT: Titik = [46, -20]; // tangan di paha saat duduk
const PANGKU: Titik = [40, -40]; // genggaman pipa rendah saat duduk

export const P = {
  mBahuTurun: { bahu: 1, kepala: 8 } as Pose,
  mSentuhTopi: { tangan: [40, -160], kepala: 6 } as Pose,
  mTanya: { tangan: [62, -52], kepala: -5, condong: 3 } as Pose,
  mAjak: { tangan: [54, -34], kepala: 8, condong: 7 } as Pose,
  mMantap: { tangan: [26, -74], kepala: 10 } as Pose,
  mKaca: { tangan: [104, -92], condong: 13, kepala: -8 } as Pose,
  lDuduk: { duduk: 1, tangan: PANGKU, tangan2: LUTUT, pipa: 12, kepala: 2 } as Pose,
  lIsap: { duduk: 1, tangan: [50, -122], tangan2: LUTUT, pipa: 0 } as Pose,
  lTunjuk: { duduk: 1, tangan: [94, -118], tangan2: LUTUT, pipa: 168, kepala: -8, condong: 8 } as Pose,
  lPutar: { duduk: 1, tangan: [74, -140], tangan2: [52, -44], pipa: 150, kepala: -6, condong: 4 } as Pose,
  lTunduk: { duduk: 1, tangan: [52, -16], tangan2: LUTUT, pipa: 35, kepala: 20, condong: 13 } as Pose,
  lCondong: { duduk: 1, tangan: [66, -66], tangan2: [48, -30], pipa: 40, kepala: -10, condong: 28 } as Pose,
  lKuap: { tangan: [-58, -178], tangan2: [62, -190], pipa: 70, kepala: -24, condong: -8 } as Pose,
  lBerdiri: { tangan: [16, 6], tangan2: ISTIRAHAT2, pipa: 20 } as Pose,
  lLambai: { langkah: 0.9, tangan: [-76, -146], tangan2: ISTIRAHAT, pipa: 40, kepala: 4 } as Pose,
};

// campur dua pose (angka dan titik diinterpolasi)
const NOL: Required<Omit<Pose, "langkah" | "topi" | "pegang">> = { tangan: ISTIRAHAT, tangan2: ISTIRAHAT2, kepala: 0, balik: 0, condong: 0, bahu: 0, duduk: 0, pipa: 0 };
export const campur = (a: Pose, b: Pose, k: number): Pose => {
  if (k <= 0) return a;
  const u = Math.min(1, k);
  const l = (x: number, y: number) => x + (y - x) * u;
  const hasil: Pose = { topi: u < 0.5 ? a.topi : b.topi, langkah: u < 0.5 ? a.langkah : b.langkah, pegang: u < 0.5 ? a.pegang : b.pegang };
  (["tangan", "tangan2"] as const).forEach((n) => {
    const x = a[n] ?? NOL[n];
    const y = b[n] ?? NOL[n];
    hasil[n] = [l(x[0], y[0]), l(x[1], y[1])];
  });
  (["kepala", "balik", "condong", "bahu", "duduk", "pipa"] as const).forEach((n) => {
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
