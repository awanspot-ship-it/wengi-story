import { Pose, Titik } from "../tokoh";
import { LAMA_VO } from "./kata";

// Lama baris = durasi wav asli (kata.ts). Baris tanpa wav (Laras, perempuan, 90) masih taksiran lamaBaris().
export const FPS = 30;
export type Siapa = "narator" | "tokoh" | "gaib";
export const BARIS: Record<string, [Siapa, string]> = {
  1: ["gaib", "Mirah... Mirah... Mirah..."],
  2: ["narator", "Di Desa Karangsari, namamu dipanggil tiga kali selepas magrib, jangan dijawab."],
  3: ["tokoh", "Bu... kayak waktu itu lagi."],
  4: ["tokoh", "Cuma Ningsih yang memanggilku begitu. Dia sudah tiga tahun pergi."],
  5: ["narator", "Dua puluh tahun, Sumirah menaati pantangan itu."],
  6: ["gaib", "Mirah... Mirah... Mirah..."],
  7: ["tokoh", "Jangan buka pintu, Nak."],
  8: ["gaib", "Mirah... Mirah... Mirah... tolong."],
  9: ["tokoh", "Iya. Saya datang."],
  10: ["narator", "Ia sudah menjawab."],
  11: ["narator", "Belimbing di belakang rumah itu berbuah ranum."],
  12: ["tokoh", "Tarik napas, Nak. Panjang."],
  13: ["gaib", "Bayiku... jangan dibawa."],
  14: ["tokoh", "Dorong. Sekali lagi."],
  15: ["narator", "Bayi itu lahir. Tidak ada tangis. Dan tangan yang menggenggam pergelangannya sedingin air sumur."],
  16: ["gaib", "Jangan pergi dulu."],
  17: ["tokoh", "Siapa namamu, Nak?"],
  18: ["gaib", "Kamu tahu. Jangan tinggalkan aku."],
  19: ["narator", "Tangannya masih dingin, seperti baru lepas dari genggaman."],
  20: ["tokoh", "Mbok, kenal gelang ini?"],
  21: ["tokoh", "Bawa pergi, Nduk. Saya ndak pernah lihat."],
  22: ["tokoh", "Semalam ada yang minta tolong di rumah Ningsih. Dia memanggilku Mirah."],
  23: ["tokoh", "Rumah itu kosong, to. Laras sudah setahun di kota."],
  24: ["tokoh", "Laras. Anak Ningsih. Dari kecil ikut ibunya memanggilku Mirah. Pergi sama siapa dia?"],
  25: ["tokoh", "Malam-malam, ndak pamit. Sudahlah, Nduk. Jangan jawab panggilan lagi. Itu bukan orang."],
  26: ["tokoh", "Bekasnya naik, Mbok. Dari malam sampai pagi."],
  27: ["tokoh", "Kalau sudah sampai leher, orangnya dibawa, Nduk. Sudahlah."],
  28: ["tokoh", "Bu Bidan! Katanya semalam Ibu keluyuran."],
  29: ["tokoh", "Ada yang melahirkan, Pak Lurah."],
  30: ["tokoh", "Semalam tidak ada yang melahirkan di desa ini."],
  31: ["tokoh", "Di rumah Ningsih. Siapa yang menyuruh rumah itu dikosongkan?"],
  32: ["tokoh", "Saya. Mau roboh. Jangan ke sana lagi, nggih?"],
  33: ["tokoh", "Bulan terakhir saya lihat Laras, perutnya sudah besar."],
  34: ["tokoh", "Anak gadis. Nanti banyak omongan."],
  35: ["tokoh", "Ibu itu bidan, bukan polisi."],
  36: ["narator", "Malam kedua, ia tahu persis siapa yang akan datang."],
  37: ["gaib", "Mirah..."],
  38: ["tokoh", "Jangan malam ini."],
  39: ["gaib", "Mirah..."],
  40: ["narator", "Dingin dari jendela turun ke lehernya. Bantal itu tidak membuat apa pun lebih sunyi."],
  41: ["tokoh", "Bu, siapa itu?"],
  42: ["tokoh", "Tidur, Nak. Bukan siapa-siapa."],
  43: ["narator", "Panggilan ketiga tidak datang. Hanya sesuatu yang menunggu, sampai pagi."],
  44: ["tokoh", "Izin praktik Ibu saya tahan dulu. Sampai Ibu tenang."],
  45: ["tokoh", "Atas dasar apa?"],
  46: ["tokoh", "Bayu sekolahnya bagus di kecamatan. Kasihan kalau lewat jalan sepi."],
  47: ["tokoh", "Baik, Pak Lurah."],
  48: ["tokoh", "Dua puluh tahun saya di desa ini, Pak."],
  49: ["tokoh", "Makanya Ibu paham aturan desa."],
  50: ["tokoh", "Bu, kita mau ke mana?"],
  51: ["tokoh", "Ke rumah nenekmu, Nak."],
  52: ["gaib", "Bayu... Bayu... Bayu..."],
  53: ["tokoh", "Itu suaraku."],
  54: ["gaib", "Bayu... Bayu... Bayu..."],
  55: ["tokoh", "Jangan jawab, Nak. Jangan jawab."],
  56: ["gaib", "Bayu... Bayu... Bayu..."],
  57: ["tokoh", "Iya, Bu. Saya datang."],
  58: ["gaib", "Bayiku dingin, Mirah. Kamu bilang kamu bidan."],
  59: ["gaib", "Kami di bawah pohon itu, Mirah. Dingin sekali."],
  60: ["tokoh", "Saya dengar. Saya dengar sekarang."],
  61: ["tokoh", "Jangan digali, Nduk! Saya lihat Ibu bawa cangkul lewat rumah saya."],
  62: ["tokoh", "Belimbing ini berbuah bukan musimnya, Mbok. Sudah berapa lama dia di sini?"],
  63: ["tokoh", "Setahun. Saya cuma disuruh."],
  64: ["tokoh", "Gelangnya sama."],
  65: ["tokoh", "Taruh cangkulnya."],
  66: ["tokoh", "Maaf, Nduk. Saya sudah bilang ke Pak Lurah."],
  67: ["tokoh", "Dia masih anak-anak, Pak Lurah. Bayi itu anak siapa?"],
  68: ["tokoh", "Tutup lagi. Atau saya yang menutupnya, sama Ibu dan Bayu."],
  69: ["tokoh", "Laras! Aku di sini! Aku dengar!"],
  70: ["tokoh", "Lepas! Siapa itu?!"],
  71: ["tokoh", "Malam itu dia berdarah, Nduk. Banyak. Minta dipanggilkan Mirah."],
  72: ["tokoh", "Saya ndak berani. Pak Lurah bilang, kalau tidak ada yang tahu, tidak ada yang salah."],
  73: ["tokoh", "Dia teriak dari jendela, tiga kali. Pak Lurah keluar, bilang ke semua orang: jangan dijawab, itu bukan orang."],
  74: ["tokoh", "Saya dengar, Mbok. Saya dengar waktu itu."],
  75: ["tokoh", "Saya lihat dia hamil, saya diam. Dia memanggil, saya diam. Kalau saya jawab waktu itu, dia masih hidup."],
  76: ["tokoh", "Bu, kok nggak dijawab?"],
  77: ["tokoh", "Pantangan, Nak."],
  78: ["tokoh", "Mbok, lari ke pos polisi kecamatan. Sebelum subuh."],
  79: ["tokoh", "Iya, Nduk."],
  80: ["tokoh", "Dia cuma anak yatim. Siapa yang mau mencarinya?"],
  81: ["narator", "Laras dan bayinya dikuburkan sebelum matahari naik. Pak Lurah dibawa petugas dari kecamatan."],
  82: ["tokoh", "Ningsih pasti marah sama saya."],
  83: ["tokoh", "Ningsih pasti lebih marah sama saya, Mbok."],
  84: ["tokoh", "Bu, sudah selesai ya?"],
  85: ["tokoh", "Sudah, Nak. Tidur."],
  86: ["gaib", "Bu Bidan... Bu Bidan... Bu Bidan..."],
  87: ["tokoh", "Bu, itu bukan orang."],
  88: ["tokoh", "Bukan. Tapi dia minta tolong. Ikut Ibu, Nak."],
  89: ["narator", "Ia sudah menjawab."],
  90: ["narator", "Kisah ini fiksi."],
  // sisipan revisi 11 Des (nomor lama tidak digeser)
  "4a": ["narator", "Ningsih sahabatnya. Laras, anak Ningsih, lahir di tangan Sumirah sendiri."],
  "24a": ["tokoh", "Mbok itu bibinya. Masa ndak tahu dia di mana?"],
  "24b": ["tokoh", "Jangan tanya saya, Nduk. Kalau Pak Lurah dengar, habis saya."],
  "27a": ["narator", "Dulu, gadis itu pernah datang ke pintunya."],
  "27b": ["tokoh", "Mirah, aku hamil."],
  "27c": ["tokoh", "Pelankan suaramu. Warsi sudah tahu?"],
  "27d": ["tokoh", "Sudah. Katanya aku harus diam."],
  "27e": ["tokoh", "Mirah, bapaknya itu..."],
  "27f": ["tokoh", "Jangan. Jangan bilang ke aku."],
  "27g": ["tokoh", "Aku punya Bayu. Aku ndak mau urusan sama orang desa."],
  "27h": ["tokoh", "Ini gelang dari Ibu. Sepasang. Satu buat Mirah."],
  "27i": ["tokoh", "Simpan saja. Pulanglah, sudah magrib."],
  "27j": ["tokoh", "Kalau nanti aku panggil, Mirah datang, kan?"],
  "27k": ["tokoh", "Iya. Aku datang."],
  "27l": ["narator", "Itu janji yang diucapkan sambil menutup pintu."],
  "27m": ["narator", "Rumah itu tidak seperti ditinggal orang yang pergi ke kota."],
  "27n": ["tokoh", "Bajunya masih di sini. Tasnya juga."],
  "27o": ["narator", "Di bawah bantal, ada baju bayi yang belum selesai dijahit. Di kerahnya tersulam satu nama: Mirah."],
  "27p": ["tokoh", "Orang kabur ndak meninggalkan ini."],
  "35a": ["tokoh", "Bu Bidan jangan tanya-tanya di jalan."],
  "35b": ["tokoh", "Setahun lalu, Ibu dengar sesuatu dari rumah itu?"],
  "35c": ["tokoh", "Semua dengar, Bu. Dia teriak."],
  "35d": ["tokoh", "Pak Lurah keliling, bawa senter. Katanya itu bukan orang. Siapa buka pintu, jatah berasnya dicabut."],
  "35e": ["tokoh", "Ibu juga ndak keluar, kan?"],
  "72a": ["tokoh", "Waktu saya bilang Laras hamil, Pak Lurah pucat."],
  "72b": ["tokoh", "Siapa saja yang tahu? Istri saya jangan sampai dengar."],
  "72c": ["tokoh", "Dua bulan lagi pemilihan lurah. Habis saya, Mbok."],
  "72d": ["tokoh", "Malam dia melahirkan, saya mau lari ke rumah Ibu."],
  "72e": ["tokoh", "Jangan panggil bidan! Bidan pasti tanya bapaknya."],
  "72f": ["tokoh", "Anak itu bisa mati, Pak!"],
  "72g": ["tokoh", "Kalau dia bicara, saya yang masuk penjara."],
  "72h": ["tokoh", "Bayi itu anak Pak Lurah, Nduk."],
  "72i": ["tokoh", "Laras dipaksa, lalu diancam supaya diam."],
  "80a": ["tokoh", "Dia punya saya, Pak Lurah. Terlambat, tapi dia punya saya."],
  "81a": ["narator", "Pak Lurah ditahan atas perbuatannya pada Laras, dan karena membiarkannya mati."],
  "81b": ["narator", "Warga yang malam itu menutup pintu, hanya bisa menunduk."],
};

export const lamaBaris = (no: Nomor) => {
  const [siapa, teks] = BARIS[no];
  const kata = teks.split(/\s+/).length;
  return +(0.7 + kata / (siapa === "narator" ? 2.1 : siapa === "gaib" ? 1.6 : 2.4)).toFixed(2);
};

// Susunan satu adegan: nomor baris diselingi jeda sunyi ({jeda: detik, nama}).
export type Nomor = number | string; // sisipan: "4a", "27b", ...
export type Butir = Nomor | { jeda: number; nama?: string };
export type Jadwal = { lama: number; baris: Record<string, [number, number]>; titik: Record<string, number> };
// panggilan ditimpa: baris berikutnya masuk sekian detik SEBELUM wav panggilan habis (wavnya tetap bunyi sampai selesai)
const TIMPA: Record<string, number> = { "1": 0.6, "6": 0.65, "8": 0.1, "52": 0.65, "54": 0.65, "56": 0.3 };

export const susun = (butir: Butir[], sela = 0.45): Jadwal => {
  let t = 0;
  const baris: Jadwal["baris"] = {};
  const titik: Jadwal["titik"] = {};
  for (const b of butir) {
    if (typeof b !== "object") {
      const d = LAMA_VO[b] ?? lamaBaris(b);
      const timpa = TIMPA[b];
      baris[b] = [+t.toFixed(2), +(t + d - (timpa ?? 0)).toFixed(2)];
      t += timpa === undefined ? d + sela : d - timpa;
    } else {
      if (b.nama) titik[b.nama] = +t.toFixed(2);
      t += b.jeda;
    }
  }
  return { lama: +t.toFixed(2), baris, titik };
};

export const halus = (u: number) => { const k = Math.max(0, Math.min(1, u)); return k * k * (3 - 2 * k); };
export const ke = (t: number, a: number, b: number) => halus((t - a) / (b - a));
export const L = (a: number, b: number, k: number) => a + (b - a) * k;
export const campur = (a: Pose, b: Pose, k: number): Pose => {
  if (k <= 0) return a;
  if (k >= 1) return b;
  const t2 = (x: Titik = [6, 22], y: Titik = [6, 22]): Titik => [L(x[0], y[0], k), L(x[1], y[1], k)];
  const h: Pose = { pegang: k < 0.5 ? a.pegang : b.pegang, tangan: t2(a.tangan, b.tangan), tangan2: t2(a.tangan2, b.tangan2) };
  (["kepala", "condong", "bahu", "jongkok", "lutut", "duduk", "simpuh", "lesehan", "mata"] as const).forEach((n) => { h[n] = L(a[n] ?? 0, b[n] ?? 0, k); });
  return h;
};
// fase langkah dihitung dari JARAK supaya kaki tidak tergelincir
export const fase = (jarak: number, tinggi: number) => (jarak / (0.85 * tinggi)) * Math.PI * 2;

export type Waktu = "pagi" | "sore" | "magrib" | "malam" | "malam-gelap";
export const WARNA: Record<Waktu, { rim: string; kabut: string; redup: number }> = {
  pagi: { rim: "#dcebd2", kabut: "#cfe0cc", redup: 0.3 },
  sore: { rim: "#ffcf90", kabut: "#e8b07a", redup: 0.25 },
  magrib: { rim: "#e8909c", kabut: "#c7667a", redup: 0.35 },
  malam: { rim: "#8394e0", kabut: "#8fa0d8", redup: 0.4 },
  "malam-gelap": { rim: "#7686cc", kabut: "#7f8dc4", redup: 0.38 },
};
