import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { MerekWengi } from "../../logo-wengi-story";
import { Orang, Pose, Titik } from "../tokoh";
import { Mimik } from "../wajah";
import ASET from "./aset.json";
import { MULUT } from "./mulut";
import { Gelap, Lampu, Lentera, Sinar, sumber, pendarDekat, suasana, TERANG } from "./cahaya";
import { BELAH, Aktor, antara, FPS, Jalur, Kam, kameraDi, Konteks, Lapis, Lokasi, ShotJadi, skala, Waktu } from "./dasar";
import { BARIS } from "./naskah";

// ---------- keyframe ----------
const cari = <T,>(k: [number, T][], p: number): [T, T, number] => {
  if (p <= k[0][0]) return [k[0][1], k[0][1], 0];
  for (let i = 1; i < k.length; i++) {
    if (p <= k[i][0]) {
      const f = (p - k[i - 1][0]) / Math.max(1e-6, k[i][0] - k[i - 1][0]);
      return [k[i - 1][1], k[i][1], f * f * (3 - 2 * f)];
    }
  }
  const z = k[k.length - 1][1];
  return [z, z, 0];
};
const angka = (j: Jalur<number>, p: number) => {
  if (!Array.isArray(j)) return j;
  const [a, b, f] = cari(j, p);
  return antara(a, b, f);
};
const ANGKA = ["kepala", "condong", "bahu", "duduk", "jongkok", "lutut", "simpuh", "lesehan", "sujud", "baring"] as const;
const poseDi = (j: Aktor["pose"], p: number): Pose => {
  if (!j) return {};
  if (!Array.isArray(j)) return j;
  const [a, b, f] = cari(j, p);
  const o: Pose = { ...(f < 0.5 ? a : b) };
  for (const k of ANGKA) if (a[k] !== undefined || b[k] !== undefined) o[k] = antara(a[k] ?? 0, b[k] ?? 0, f);
  const tt = (u: Titik, v: Titik): Titik => [antara(u[0], v[0], f), antara(u[1], v[1], f)];
  o.tangan = tt(a.tangan ?? [6, 22], b.tangan ?? [6, 22]);
  o.tangan2 = tt(a.tangan2 ?? [-4, 20], b.tangan2 ?? [-4, 20]);
  return o;
};
const mimikDi = (j: Aktor["mimik"], p: number): Mimik => {
  if (!j) return {};
  if (!Array.isArray(j)) return j;
  const [a, b, f] = cari(j, p);
  const o: Mimik = { ...(f < 0.5 ? a : b) };
  for (const k of ["alis", "angkat", "mata", "lirik", "tunduk", "senyum", "buka", "basah", "gemetar"] as const) {
    if (a[k] !== undefined || b[k] !== undefined) o[k] = antara(a[k] ?? (k === "mata" ? 1 : 0), b[k] ?? (k === "mata" ? 1 : 0), f);
  }
  return o;
};

const Pemain: React.FC<{ a: Aktor; lok: Lokasi; waktu: Waktu; k: Konteks; sepia?: boolean; lampu: Lampu[]; hangat?: boolean }> = ({ a, lok, waktu, k, sepia, lampu, hangat }) => {
  const { p, t } = k;
  const x = angka(a.x, p), y = angka(a.y, p);
  const s = a.s ?? skala(lok, y);
  let pose = poseDi(a.pose, p);
  let arah: 1 | -1 = 1;
  if (a.arah !== undefined) arah = Array.isArray(a.arah) ? cari(a.arah, p)[p >= 1 ? 1 : 0] : a.arah;
  // berjalan otomatis bila posisinya sedang berubah
  if (Array.isArray(a.x) || Array.isArray(a.y)) {
    const q = Math.min(1, p + 0.02);
    const dx = angka(a.x, q) - x, dy = angka(a.y, q) - y;
    if (Math.hypot(dx, dy) > 0.6 && !pose.baring) {
      pose = { ...pose, langkah: (Math.abs(x - angka(a.x, 0)) + Math.abs(y - angka(a.y, 0)) * 2) / (30 * s) };
      if (a.arah === undefined && Math.abs(dx) > 0.3) arah = dx > 0 ? 1 : -1;
    } else if (a.arah === undefined && Array.isArray(a.x)) arah = a.x[a.x.length - 1][1] >= a.x[0][1] ? 1 : -1;
  }
  // x1,5 supaya gerak mulut terbaca juga di shot jauh
  const mulut = 1.5 * Math.max(0, ...(a.baris ?? []).map((n) => k.mulut!(n)));
  // ekspresi seperti menuduh/kaget menahan mulut menganga; yang sedang bicara mulutnya ikut suara saja
  const ekspresi = mimikDi(a.mimik, p);
  const mimik = a.baris?.length ? { ...ekspresi, buka: 0 } : ekspresi;
  // hangat = latar kode gaya Kidung: tokoh digelapkan ke cokelat hangat (bukan ungu) dengan rim petromaks
  const terang = hangat ? { ...TERANG[waktu], redup: 0.46, rim: "#ffb870", nada: "#1a0e0c" } : TERANG[waktu];
  // garis tepi tokoh mengambil warna dan arah lampu terdekat
  const dekat = lampu.filter((l) => !l.matahari).map((l) => ({ l, j: Math.hypot(l.x - x, (l.y - y + 200) * 1.3) })).sort((a, b) => a.j - b.j)[0];
  const kena = dekat && dekat.j < dekat.l.r * 1.3 ? dekat.l : undefined;
  return (
    <g>
      {!a.tanpaBayang && !pose.baring && !pose.duduk ? <ellipse cx={x} cy={y + 3 * s} rx={(pose.sujud ? 130 : 64) * s} ry={11 * s} fill="#000" opacity={terang.bayang} /> : null}
      <g style={sepia ? { filter: "sepia(0.85)" } : undefined}>
        <Orang spek={a.siapa} pose={pose} mimik={mimik} mulut={mulut} x={x} y={y} s={s} arah={arah} t={t} rim={kena ? kena.warna : terang.rim} rimDari={kena && kena.x > x ? 1 : -1} rimTebal={kena ? 4.4 : 3.4} redup={terang.redup} isiTokoh={terang.nada} />
      </g>
    </g>
  );
};

// ---------- benda lukisan ----------
const gbr = (n: string) => staticFile(`wengi/penglaris/benda/${n}.png`);
const aset = ASET as unknown as Record<string, { kotak?: number[]; isi?: number[]; ukuran?: number[] }>;
const Awal: React.FC<{ n: string; waktu: Waktu }> = ({ n, waktu }) => {
  const [x, y, w, h] = aset[n].kotak!;
  return <image href={gbr(`${n}_awal_${waktu}`)} x={x} y={y} width={w} height={h} preserveAspectRatio="none" />;
};
// benda keadaan lain: tinggi pas, rata tengah, alas sejajar
const Pasang: React.FC<{ n: string; waktu: Waktu; x: number; y: number; h: number; kiri?: boolean }> = ({ n, waktu, x, y, h, kiri }) => {
  const [w0, h0] = aset[n].ukuran!;
  const w = (h * w0) / h0;
  return <image href={gbr(`${n}_${waktu}`)} x={kiri ? x : x - w / 2} y={y - h} width={w} height={h} />;
};

const lukisanBenda = (s: ShotJadi): { dasar: number; el: React.ReactNode }[] => {
  const { lokasi, waktu, keadaan: k } = s;
  const h: { dasar: number; el: React.ReactNode }[] = [];
  const w = waktu === "sepia" ? "sore" : waktu;
  if (lokasi === "L1") {
    const br = k.brankas ?? "awal";
    h.push({ dasar: 670, el: br === "awal" ? <Awal n="brankas" waktu={w} /> : <Pasang n={`brankas_${br}`} waktu={w} x={693} y={668} h={187} kiri /> });
    h.push({ dasar: 789, el: (k.gudang ?? "awal") === "awal" ? <Awal n="gudang" waktu={w} /> : <Pasang n="gudang_celah" waktu={w} x={272} y={792} h={418} /> });
    if ((k.petromaks ?? "awal") === "awal") h.push({ dasar: 0, el: <Awal n="petromaks" waktu={w} /> });
    h.push({ dasar: 676, el: (k.lapak13 ?? "awal") === "awal" ? <Awal n="lapak13" waktu={w} /> : <Pasang n="lapak13_simpul" waktu={w} x={2058} y={680} h={308} /> });
  }
  if (lokasi === "L3") {
    h.push({ dasar: 800, el: <Awal n="etalase" waktu={w} /> });
    h.push({ dasar: 760, el: (k.pdepan ?? "awal") === "awal" ? <Awal n="pdepan" waktu={w} /> : <Pasang n="pdepan_buka" waktu={w} x={2296} y={884} h={632} /> });
    h.push({ dasar: 760, el: (k.psamping ?? "awal") === "awal" ? <Awal n="psamping" waktu={w} /> : <Pasang n="psamping_celah" waktu={w} x={297} y={881} h={551} /> });
    h.push({ dasar: 740, el: (k.tirai ?? "awal") === "awal" ? <Awal n="tirai" waktu={w} /> : <Pasang n="tirai_sibak" waktu={w} x={1788} y={748} h={546} kiri /> });
  }
  if (lokasi === "L2b" && k.rumah === "tutup") h.push({ dasar: 800, el: <Pasang n="rumah_tutup" waktu={w} x={2194} y={822} h={575} /> });
  return h;
};

// potongan lukisan yang berdiri di depan tokoh (tiang, meja, lapak)
const OKLUSI: Partial<Record<Lokasi, { dasar: number; titik: string }[]>> = {
  L1: [
    { dasar: 762, titik: "946,380 977,380 980,730 988,744 986,762 940,762 938,740 946,730" },
    { dasar: 686, titik: "826,574 870,558 989,562 989,588 978,592 978,684 962,684 962,606 905,610 903,686 888,686 886,610 836,602 826,590" },
    { dasar: 688, titik: "1518,572 1734,576 1736,600 1722,602 1722,688 1530,688 1530,602 1518,598" },
    { dasar: 690, titik: "1740,576 1960,580 1960,604 1950,606 1950,690 1934,690 1930,620 1766,620 1764,690 1748,690 1748,602 1740,600" },
  ],
  L3: [{ dasar: 830, titik: "1390,578 1832,578 1836,640 1818,644 1818,830 1786,830 1784,800 1452,800 1450,830 1424,830 1422,642 1392,620" }],
};

// Subtitle: satu baris pendek sekali tampil, dipotong di tanda baca.
const MAKS = 40; // huruf per tampilan
export const potongan = (teks: string): string[] => {
  const hasil: string[] = [];
  for (const klausa of teks.match(/[^.!?,;:]+[.!?,;:]*["')]*\s*/g) ?? [teks]) {
    const kata = klausa.trim().split(/\s+/);
    const bagi = Math.ceil(klausa.trim().length / MAKS);
    const target = klausa.trim().length / bagi;
    let isi = "";
    for (const k of kata) {
      if (isi && (`${isi} ${k}`.length > MAKS || isi.length >= target)) { hasil.push(isi); isi = k; } else isi = isi ? `${isi} ${k}` : k;
    }
    if (isi) hasil.push(isi);
  }
  // gabungkan potongan pendek yang masih satu kalimat
  return hasil.reduce<string[]>((o, x) => {
    const d = o[o.length - 1];
    if (d && !/[.!?]["')]*$/.test(d) && `${d} ${x}`.length <= MAKS) o[o.length - 1] = `${d} ${x}`;
    else o.push(x);
    return o;
  }, []);
};

const Teks: React.FC<{ t: number; jadwal: ShotJadi["jadwal"] }> = ({ t, jadwal }) => {
  const aktif = Object.entries(jadwal).find(([, [a, b]]) => t >= a && t <= b + 0.2);
  if (!aktif) return null;
  const [siapa, asli] = BARIS[Number(aktif[0])];
  const teks = aktif[1][2] ?? asli;
  const warna = siapa === "NARATOR" ? "#f3e9d2" : siapa === "SI KECIL" ? "#a9dcf5" : "#ffc766";
  // lama tiap potongan sebanding dengan panjang hurufnya
  const bagian = potongan(teks);
  const [mulai, selesai] = aktif[1];
  const total = bagian.reduce((j, x) => j + x.length, 0);
  let batas = mulai, kini = bagian[bagian.length - 1];
  for (const x of bagian) {
    batas += ((selesai - mulai) * x.length) / total;
    if (t < batas) { kini = x; break; }
  }
  return (
    <text x={960} y={1022} fontSize={44} textAnchor="middle" fill={warna} fontFamily="sans-serif" stroke="#000" strokeWidth={7} paintOrder="stroke">{kini}</text>
  );
};

export const ShotGambar: React.FC<{ s: ShotJadi; teks?: boolean; latarKode?: (s: ShotJadi, t: number) => React.ReactNode; tegak?: Kam }> = ({ s, teks = true, latarKode, tegak }) => {
  const t = useCurrentFrame() / FPS;
  const p = Math.max(0, Math.min(1, t / s.dur));
  // mulut mengikuti kerasnya rekaman; baris yang belum direkam memakai gerak taksiran
  const mulutBaris = (n: number) => {
    const j = s.jadwal[n];
    if (!j || t < j[0] || t > j[1]) return 0;
    const rekam = MULUT[`${n}${BELAH[s.id]?.sufiks ?? ""}`];
    if (rekam) return Number(rekam[Math.floor((t - j[0]) * FPS)] ?? 0) / 9;
    return t <= j[1] - 0.4 ? 0.15 + 0.85 * Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3 + 0.6)) : 0;
  };
  const k: Konteks = { lok: s.lokasi, mulut: mulutBaris, t, p, dur: s.dur, lama: (n) => (s.jadwal[n] ? s.jadwal[n][1] - s.jadwal[n][0] : 0), mulai: (n) => s.jadwal[n]?.[0] ?? 0 };
  // potong kamera: tokoh tetap di panggung yang sama, hanya bidikan yang berganti
  const ke = s.potong ? s.potong.reduce((n, x, i) => (t >= x.dari ? i : n), 0) : 0;
  const potong = s.potong?.[ke];
  const kam = potong?.kam ?? s.kam;
  // tegak: bidikan potret 1080x1920 untuk Short (tanpa lapisan layar landscape)
  const W = tegak ? 1080 : 1920, H = tegak ? 1920 : 1080;
  const zt = tegak ? Math.max(H / 1080, tegak[2]) : 1;
  const [cx, cy, z] = tegak ? [Math.max(W / 2 / zt, Math.min(2546 - W / 2 / zt, tegak[0])), Math.max(H / 2 / zt, Math.min(1080 - H / 2 / zt, tegak[1])), zt] : ke ? kameraDi(kam, Math.min(1, (t - potong!.dari) / ((s.potong![ke + 1]?.dari ?? s.dur) - potong!.dari)), t - potong!.dari) : kameraDi(kam, p, t);
  const dunia = `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
  const href = staticFile(`wengi/penglaris/latar/${s.lokasi}_${s.waktu}.jpg`);
  const latar = latarKode ? latarKode(s, t) : <image href={href} x={0} y={0} width={2546} height={1080} preserveAspectRatio="none" />;
  // shot dekat bertokoh: latar di belakang tokoh diburamkan, kecuali shot yang fokusnya benda (blur: false)
  const zMin = Array.isArray(kam[0]) ? Math.min((kam as [Kam, Kam])[0][2], (kam as [Kam, Kam])[1][2]) : (kam as Kam)[2];
  const blur = s.blur ?? ((tegak ? z >= 3.2 : zMin >= 2.2) && !!s.aktor?.length);
  const buram = latarKode ? latar : blur ? <image href={href.replace(".jpg", "_blur.jpg")} x={0} y={0} width={2546} height={1080} preserveAspectRatio="none" /> : latar;
  const terdepan = Math.min(...(s.aktor ?? []).map((a) => angka(a.y, p)), 2000);

  // urutan kedalaman: benda lukisan, potongan penutup, benda adegan, tokoh
  const lampu = pendarDekat(suasana(sumber(s.lokasi, s.waktu), s.id, s.waktu), [cx, cy, z]);
  const tumpuk: { dasar: number; el: React.ReactNode }[] = [
    ...(latarKode ? [] : lukisanBenda(s)).map((o) => ({ dasar: o.dasar, el: blur && o.dasar < terdepan ? <g style={{ filter: "blur(2.4px)" }}>{o.el}</g> : o.el })),
    ...(latarKode ? [] : OKLUSI[s.lokasi] ?? []).map((o, i) => ({
      dasar: o.dasar,
      el: (
        <>
          <clipPath id={`okl-${s.id}-${i}`}><polygon points={o.titik} /></clipPath>
          <g clipPath={`url(#okl-${s.id}-${i})`}>{o.dasar < terdepan ? buram : latar}</g>
        </>
      ),
    })),
    ...(s.lapis ?? []).map((l: Lapis) => ({ dasar: l.dasar, el: blur && l.jauh && l.dasar < terdepan ? <g style={{ filter: latarKode ? "blur(2px) sepia(0.8) saturate(1.4)" : "blur(2px)" }}>{l.gambar(k)}</g> : latarKode && l.jauh ? <g style={{ filter: "sepia(0.8) saturate(1.4)" }}>{l.gambar(k)}</g> : l.gambar(k) })),
    ...(s.aktor ?? []).map((a) => ({
      dasar: angka(a.y, p),
      el: <Pemain a={a} lok={s.lokasi} waktu={s.waktu} k={k} sepia={s.sepia} lampu={lampu} hangat={!!latarKode} />,
    })),
  ].sort((a, b) => a.dasar - b.dasar);

  const masuk = s.masuk === "fade" ? Math.max(0, 1 - t / 0.7) : 0;
  const keluar = s.keluarFade ? Math.max(0, 1 - (s.dur - t) / 0.6) : 0;
  const kabutMasuk = s.masuk === "kabut" ? Math.max(0, 1 - t / 1.1) : 0;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g transform={dunia}>
          {buram}
          <Lentera lampu={lampu} />
          {s.belakang?.(k)}
          {tumpuk.map((o, i) => <React.Fragment key={i}>{o.el}</React.Fragment>)}
          {s.depan?.(k)}
          {latarKode ? null : <Gelap lampu={lampu} waktu={s.waktu} t={t} id={s.id} />}
          <Sinar lampu={lampu} t={t} id={s.id} />
        </g>
        {tegak ? null : s.layar?.(k)}
        <radialGradient id="vinyet" cx="50%" cy="46%" r="72%">
          <stop offset="46%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.74} />
        </radialGradient>
        <rect width={W} height={H} fill="url(#vinyet)" />
        {kabutMasuk > 0 ? (
          <g opacity={kabutMasuk}>
            <radialGradient id="gumpal">
              <stop offset="0%" stopColor="#c3d0e0" stopOpacity={0.85} />
              <stop offset="100%" stopColor="#c3d0e0" stopOpacity={0} />
            </radialGradient>
            <rect width={1920} height={1080} fill="#8ea0b8" opacity={0.6} />
            {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={((i * 560 + t * 420) % 2800) - 440} cy={140 + ((i * 7) % 9) * 110} rx={760} ry={300} fill="url(#gumpal)" />)}
          </g>
        ) : null}
        {masuk + keluar > 0 ? <rect width={1920} height={1080} fill="#000" opacity={Math.min(1, masuk + keluar)} /> : null}
        {teks ? <Teks t={t} jadwal={s.jadwal} /> : null}
      </svg>
      {teks ? (
        <div style={{ position: "absolute", top: 34, right: 40, opacity: 0.85 }}>
          <MerekWengi tinggi={60} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
