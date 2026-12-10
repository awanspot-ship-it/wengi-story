import { WAKTU_KATA } from "./kata";

// Baris panjang dipecah per 1-2 kalimat. Pergantian di jeda terpanjang rekaman dekat batas kalimatnya.
export const potongan = (no: number, teks: string, detik: number, lama: number) => {
  const bagian: string[] = [];
  (teks.match(/[^.?!]+[.?!]+/g) ?? [teks]).forEach((k) => {
    const akhir = bagian[bagian.length - 1];
    if (akhir && akhir.length + k.length < 70) bagian[bagian.length - 1] = akhir + k;
    else bagian.push(k.trim());
  });
  if (bagian.length === 1) return bagian[0];
  const kata = WAKTU_KATA[no];
  const jumlah = (s: string) => s.trim().split(/\s+/).length;
  const total = jumlah(teks);
  let lewat = 0;
  for (let i = 0; i < bagian.length - 1; i++) {
    lewat += jumlah(bagian[i]);
    let batas = (lewat / total) * lama;
    if (kata) {
      const kira = Math.round((lewat / total) * kata.length);
      let jeda = -1;
      for (let j = Math.max(1, kira - 3); j <= Math.min(kata.length - 1, kira + 3); j++) {
        const g = kata[j][1] - kata[j - 1][2];
        if (g > jeda) [jeda, batas] = [g, kata[j][1] - 0.1];
      }
    }
    if (detik < batas) return bagian[i];
  }
  return bagian[bagian.length - 1];
};
