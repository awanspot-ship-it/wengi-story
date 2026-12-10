
// Cemara gunung prosedural (batang ramping, dahan bertingkat, helai daun menjuntai).
// Dipakai untuk bibit/barisan cemara muda dari kode supaya selaras dengan latar Flow bertekstur.
// (Latar penuh dari kode sudah diuji 9 Des dan ditolak user: gambar Flow lebih detail.)


// angka acak yang selalu sama (supaya tiap frame identik)
const acak = (benih: number) => {
  let a = benih >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const f1 = (n: number) => n.toFixed(1);

// helai daun cemara gunung: banyak garis tipis menggantung dari satu titik, ujungnya melengkung ke luar
const helai = (r: () => number, x: number, y: number, lebar: number, panjang: number) => {
  const n = 7 + Math.floor(r() * 6);
  let d = "";
  for (let i = 0; i < n; i++) {
    const u = n === 1 ? 0.5 : i / (n - 1);
    const sebar = (u - 0.5) * lebar;
    const L = panjang * (0.55 + r() * 0.5) * (1 - Math.abs(u - 0.5) * 0.5);
    d += `M ${f1(x + sebar * 0.15)} ${f1(y)} Q ${f1(x + sebar * 0.7)} ${f1(y + L * 0.25)} ${f1(x + sebar + (r() - 0.5) * 4)} ${f1(y + L)} `;
  }
  return d;
};

// ruas meruncing (batang/dahan) sebagai poligon
const ruas = (x1: number, y1: number, x2: number, y2: number, w1: number, w2: number) => {
  const q = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
  const c = Math.cos(q);
  const s = Math.sin(q);
  return `M ${f1(x1 + c * w1)} ${f1(y1 + s * w1)} L ${f1(x2 + c * w2)} ${f1(y2 + s * w2)} L ${f1(x2 - c * w2)} ${f1(y2 - s * w2)} L ${f1(x1 - c * w1)} ${f1(y1 - s * w1)} Z `;
};

// satu pohon cemara gunung: tinggi h dari kaki (x, kaki)
export type Bentuk = { isi: string; helai: string };
export const cemaraGunung = (benih: number, x: number, kaki: number, h: number): Bentuk => {
  const r = acak(benih);
  const condong = (r() - 0.5) * h * 0.06;
  let isi = ruas(x, kaki + 4, x + condong, kaki - h, h * 0.014, h * 0.003);
  let hl = "";
  const tingkat = 10 + Math.floor(r() * 6);
  for (let i = 0; i < tingkat; i++) {
    const u = 0.2 + (i / tingkat) * 0.8;
    const by = kaki - h * u;
    const bx = x + condong * u;
    const pd = h * 0.15 * (1 - u * 0.7) * (0.6 + r() * 0.7);
    for (const sisi of [-1, 1]) {
      if (r() < 0.22) continue;
      const ex = bx + sisi * pd;
      const ey = by - pd * (0.25 + r() * 0.3);
      isi += ruas(bx, by, ex, ey, h * 0.0035, h * 0.0012);
      // helai menggantung di sepanjang dahan, makin panjang ke ujung
      const m = 2 + Math.floor(pd / (h * 0.035));
      for (let k = 1; k <= m; k++) {
        const v = k / m;
        hl += helai(r, bx + (ex - bx) * v, by + (ey - by) * v, pd * 0.35, h * (0.05 + 0.05 * v) * (0.8 + r() * 0.5));
      }
    }
  }
  hl += helai(r, x + condong, kaki - h, h * 0.03, h * 0.06);
  return { isi, helai: hl };
};

