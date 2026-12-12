// Hitung posisi tangan asli tokoh, supaya benda menempel di tangannya (tanpa gambar tangan terpisah).
import { Pose, rangka, Spek, Titik } from "../tokoh";

type Badan = { spek: Spek; pose: Pose; x: number; y: number; s: number; arah: 1 | -1 };

// titik dunia genggaman tangan dekat
export const genggam = ({ spek, pose, x, y, s, arah }: Badan): Titik => {
  const r = rangka(spek, pose, 0);
  const a = (r.condong * Math.PI) / 180;
  const [u, v] = r.dekat.ujung;
  const sk = s * spek.tinggi;
  return [x + arah * sk * (r.pinggul[0] + u * Math.cos(a) - v * Math.sin(a)), y + sk * (r.pinggul[1] + u * Math.sin(a) + v * Math.cos(a))];
};

// pose yang tangan dekatnya diarahkan ke titik dunia `ke`
export const raih = (b: Badan, ke: Titik): Pose => {
  const { spek, pose, x, y, s, arah } = b;
  const r = rangka(spek, pose, 0);
  const a = (r.condong * Math.PI) / 180;
  const sk = s * spek.tinggi;
  const u = (ke[0] - x) / (arah * sk) - r.pinggul[0];
  const v = (ke[1] - y) / sk - r.pinggul[1];
  return { ...pose, tangan: [u * Math.cos(a) + v * Math.sin(a), -u * Math.sin(a) + v * Math.cos(a)] };
};
