import { LAMA_VO } from "./vo";

// Waktu film (Visual). Satu baris naskah = satu shot; lama shot = lama potongan suara (vo.ts, milik Suara) + JEDA.
export const FPS = 30;
export const JEDA = 0.3; // napas antarbaris
export const JEDA_ADEGAN = 1.0; // napas antaradegan
// baris hening tambahan (detik) sesudah baris tertentu: titik hening di tabel adegan
export const HENING: Record<number, number> = { 52: 1.2, 212: 3.0, 232: 3.0 };

// adegan dan rentang baris (naskah beku)
export const ADEGAN: [string, number, number][] = [
  ["0", 1, 7], ["1", 8, 19], ["2", 20, 35], ["3", 36, 63], ["4", 64, 73], ["5", 74, 82], ["6", 83, 96], ["7", 97, 118],
  ["8", 119, 129], ["8B", 130, 139], ["9", 140, 156], ["10", 157, 165], ["11", 166, 174], ["12", 175, 187], ["13", 188, 208], ["14", 209, 216], ["15", 217, 233],
];

export const lamaBaris = (n: number) => (LAMA_VO[String(n)] ?? 3) + JEDA + (HENING[n] ?? 0);

// awal tiap baris dalam film utuh (detik)
export const AWAL: Record<number, number> = (() => {
  const a: Record<number, number> = {};
  let t = 0;
  for (const [, b0, b1] of ADEGAN) {
    for (let n = b0; n <= b1; n++) { a[n] = t; t += lamaBaris(n); }
    t += JEDA_ADEGAN;
  }
  return a;
})();
export const BATAS = ADEGAN.map(([id, b0, b1]) => ({ id, awal: AWAL[b0], akhir: AWAL[b1] + lamaBaris(b1) }));
export const LAMA_FILM = BATAS[BATAS.length - 1].akhir + 2;
