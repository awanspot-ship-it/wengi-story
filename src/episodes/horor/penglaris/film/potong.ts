// Potong kamera (cut to cut) di dalam satu shot: panggung dan posisi tokoh sama, hanya bidikan yang berganti.
// Id dan lama shot tidak berubah, jadi jadwal suara, subtitle, dan SFX tetap pas.
import { Aktor, bidik, Jalur, Kam, kameraDi, ShotJadi, skala } from "./dasar";

const MIN_POTONG = 2.6; // potongan terpendek (dtk)
const MAKS_POTONG = 4.6; // lebih lama dari ini dibelah lagi

// nilai jalur pada bagian p dari durasi shot
const di = (j: Jalur<number>, p: number) => {
  if (!Array.isArray(j)) return j;
  let i = 0;
  while (i < j.length - 1 && p > j[i + 1][0]) i++;
  const [a, b] = [j[i], j[Math.min(i + 1, j.length - 1)]];
  return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (p - a[0]) / (b[0] - a[0] || 1)));
};

// tokoh berbaring atau sujud tidak dibidik dekat: hitungan bidikan orang berdiri meleset
const rebah = (a: Aktor) => (Array.isArray(a.pose) ? a.pose.map((x) => x[1]) : [a.pose]).some((p) => p?.baring || p?.sujud);

const bidikan = (s: ShotJadi, a: Aktor, p: number, jenis: "penuh" | "setengah" | "wajah"): Kam => {
  const x = di(a.x, p), y = di(a.y, p);
  const sk = a.s ?? skala(s.lokasi, y);
  const [cx, cy, z] = bidik(s.lokasi, x, y, jenis, sk);
  const pose = Array.isArray(a.pose) ? a.pose[0][1] : a.pose;
  const turun = pose?.duduk || (pose?.jongkok ?? 0) > 0.4 ? 90 * sk : 0; // duduk/jongkok: kepala lebih rendah
  const arah = Array.isArray(a.arah) ? a.arah[0][1] : (a.arah ?? 1);
  return [cx + arah * 30 * sk, cy + turun, z];
};

export type Potongan = { dari: number; kam: ShotJadi["kam"] };

export const beriPotongan = (s: ShotJadi): ShotJadi => {
  const orang = (s.aktor ?? []).filter((a) => !rebah(a));
  // shot sisipan (lukisan penuh tanpa tokoh) dan shot pendek dibiarkan utuh
  if (s.dur < MIN_POTONG * 2 || (s.layar && !s.aktor?.length)) return s;

  // titik potong: tiap baris baru, lalu rentang yang masih panjang dibelah rata
  const awal = Object.values(s.jadwal).map((j) => j[0] - 0.1).sort((a, b) => a - b);
  const titik = [0];
  for (const x of awal) if (x - titik[titik.length - 1] >= MIN_POTONG && s.dur - x >= MIN_POTONG) titik.push(x);
  titik.push(s.dur);
  const batas: number[] = [];
  titik.slice(0, -1).forEach((a, i) => {
    const b = titik[i + 1], n = Math.max(1, Math.ceil((b - a) / MAKS_POTONG));
    for (let k = 0; k < n; k++) batas.push(a + ((b - a) * k) / n);
  });
  if (batas.length < 2) return s;

  const asli = kameraDi(s.kam, 0.5, 0);
  const utama = [...orang].sort((a, b) => Math.abs(di(a.x, 0.5) - asli[0]) - Math.abs(di(b.x, 0.5) - asli[0]))[0];
  let zLalu = kameraDi(s.kam, 0, 0)[2], dekatKe = 0;
  const potong: Potongan[] = batas.map((dari, i) => {
    if (i === 0) return { dari, kam: s.kam };
    const tengah = (dari + (batas[i + 1] ?? s.dur)) / 2, p = tengah / s.dur;
    const baris = Object.entries(s.jadwal).find(([, j]) => tengah >= j[0] && tengah <= j[1])?.[0];
    const bicara = (baris ? orang.find((a) => (a.baris ?? []).includes(+baris)) : undefined) ?? utama;
    const lawan = bicara && [...orang].filter((a) => a !== bicara).sort((a, b) => Math.abs(di(a.x, p) - di(bicara.x, p)) - Math.abs(di(b.x, p) - di(bicara.x, p)))[0];
    let kam: Kam;
    if (!bicara) {
      // tanpa orang berdiri yang bisa dibidik: selang-seling bidikan asli dan dorongan ke tengahnya
      kam = i % 2 ? [asli[0], asli[1], asli[2] * 1.6] : asli;
    } else if (zLalu < 1.8) {
      // sesudah gambar lebar: dekat, bergantian pembicara dan reaksi lawan bicara
      const sasaran = dekatKe++ % 2 && lawan ? lawan : bicara;
      const k = bidikan(s, sasaran, p, "setengah");
      kam = [k[0], k[1], Math.max(k[2], Math.min(4, zLalu * 1.7))];
    } else {
      // sesudah gambar dekat: lebar, pembicara dan lawannya satu bingkai
      const y = di(bicara.y, p), sk = bicara.s ?? skala(s.lokasi, y);
      const x = lawan && Math.abs(di(lawan.x, p) - di(bicara.x, p)) < 700 ? (di(bicara.x, p) + di(lawan.x, p)) / 2 : di(bicara.x, p);
      kam = [x, y - 190 * sk, Math.max(1.05, Math.min(1.45, zLalu / 2))];
    }
    zLalu = kam[2];
    return { dari, kam };
  });
  return { ...s, potong };
};
