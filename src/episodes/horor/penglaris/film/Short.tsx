import React from "react";
import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { ANTON, POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { antara, FPS, Kam, Lokasi, skala } from "./dasar";
import { SHOTS } from "./Film";
import { BARIS } from "./naskah";
import { potongan, ShotGambar } from "./panggung";
import { SuaraFilm } from "./suara";

// TIGA SHORT potret 1080x1920. Gambar, gerak tokoh, dan suara = film asli; yang baru cuma kamera, judul, teks, penutup.
// Kamera: [detik dalam shot, bidikan]. Tiap titik = potong langsung; dua bidikan = meluncur sampai titik berikutnya.
type Titik = [number, Kam, Kam?];
type Klip = { shot: string; sampai?: number; kamera: Titik[]; terang?: number; gambar?: string }; // terang: siluet Si Kecil terbaca di layar HP; gambar: suara dari `shot`, gambar dari shot lain
type Short = { id: string; judul: [string, string]; klip: Klip[] };

// bidikan orang dari posisi kakinya: kepala ditaruh di bawah judul
const o = (lok: Lokasi, x: number, y: number, z: number, s = skala(lok, y)): Kam => [x, y - 330 * s + 310 / z, z];

const SHORTS: Short[] = [
  {
    id: "Wengi-Penglaris-Short1", judul: ["BRANKAS TERKUNCI", "UANGNYA HILANG"],
    klip: [
      { shot: "1.3", kamera: [[0, o("L1", 890, 718, 3.3)], [3.2, o("L1", 892, 718, 4.6), o("L1", 892, 718, 5.2)]] },
      { shot: "1.4", kamera: [[0, [770, 600, 2.7], [760, 590, 3.3]]] },
      { shot: "1.5", kamera: [[0, o("L1", 884, 704, 3.2), o("L1", 884, 704, 4.2)]] },
      { shot: "4.3", sampai: 8.5, kamera: [[0, o("L1", 1110, 830, 3)], [3.9, o("L1", 1100, 830, 4.2), o("L1", 1100, 830, 4.6)]] },
      { shot: "4.4", kamera: [[0, o("L1", 1090, 830, 2.8)], [4.4, [860, 640, 2.4], [840, 630, 2.7]], [7.2, o("L1", 1100, 830, 4.4)]] },
      { shot: "13.2", kamera: [[0, o("L1", 1700, 855, 3.6)]] },
      { shot: "13.3", kamera: [[0, [790, 660, 3.4], [790, 680, 5]]], terang: 1.9 },
      { shot: "13.4", kamera: [[0, o("L1", 1850, 860, 3.2), o("L1", 1850, 860, 4.4)]] },
    ],
  },
  {
    id: "Wengi-Penglaris-Short2", judul: ["TIKUS TAK PUNYA", "TELAPAK KAKI"],
    klip: [
      { shot: "6.3", kamera: [[0, o("L2", 1740, 758, 2.6, 1.25)], [3.4, [1400, 640, 1.8], [1340, 660, 2.2]]] },
      { shot: "6.4", kamera: [[0, o("L2", 1500, 852, 2.6, 1.2)], [3.9, [1735, 660, 3.2], [1735, 655, 3.8]]] },
      { shot: "10.1", kamera: [[0, [1960, 750, 3.6], [1960, 740, 4.8]]], terang: 1.3, gambar: "10.7" },
      { shot: "10.4", kamera: [[0, o("L2", 1010, 852, 2.4, 1.22), o("L2", 1660, 852, 2.4, 1.22)], [2.8, o("L2", 1690, 852, 3, 1.22)]] },
      { shot: "10.5", kamera: [[0, [720, 590, 2.3], [700, 570, 3.2]]] },
      { shot: "10.7", kamera: [[0, [2000, 700, 2.1], [2000, 700, 3]]] },
    ],
  },
  {
    id: "Wengi-Penglaris-Short3", judul: ["SATU ORANG", "UNTUK SATU PASAR"],
    klip: [
      { shot: "14.6", kamera: [[0, o("L3", 2070, 885, 2.3)]] },
      { shot: "14.7", kamera: [[0, o("L3", 1800, 885, 2.6), o("L3", 1800, 885, 3.2)]] },
      { shot: "14.8", kamera: [[0, o("L3", 2055, 885, 3.6)]] },
      { shot: "14.9", kamera: [[0, o("L3", 1920, 885, 2.2)], [2.9, o("L3", 1855, 885, 3.6), o("L3", 1855, 885, 4)]] },
      { shot: "15.3", kamera: [[0, o("L1", 2015, 855, 2.8)], [2.8, o("L1", 2030, 852, 3.6)], [5.8, o("L1", 1955, 858, 3.6), o("L1", 1955, 858, 4.6)]] },
    ],
  },
];

const susunKlip = (s: Short) => {
  let mulai = 0;
  return s.klip.map((k) => {
    const i = SHOTS.findIndex((x) => x.id === k.shot);
    const shot = SHOTS[i];
    const n = k.sampai ? Math.round(k.sampai * FPS) : shot.frame;
    const f = { ...k, isi: shot, mulai, n, diFilm: SHOTS.slice(0, i).reduce((j, x) => j + x.frame, 0) };
    mulai += n;
    return f;
  });
};
const lamaShort = (s: Short) => susunKlip(s).reduce((n, k) => n + k.n, 0);

const Isi: React.FC<{ klip: ReturnType<typeof susunKlip>[number] }> = ({ klip: { isi, kamera, n } }) => {
  const t = useCurrentFrame() / FPS;
  const i = kamera.reduce((j, x, urut) => (t >= x[0] ? urut : j), 0);
  const [dari, a, b = a] = kamera[i];
  const f = Math.max(0, Math.min(1, (t - dari) / ((kamera[i + 1]?.[0] ?? n / FPS) - dari)));
  const kam = a.map((v, j) => antara(v, b[j], f * f * (3 - 2 * f))) as Kam;
  return <ShotGambar s={isi} teks={false} tegak={kam} />;
};

const pecah = (s: string, maks = 24) => s.split(" ").reduce<string[]>((b, k) => {
  const akhir = b[b.length - 1];
  if (akhir && `${akhir} ${k}`.length <= maks) b[b.length - 1] = `${akhir} ${k}`;
  else b.push(k);
  return b;
}, []);

const Subtitle: React.FC<{ klip: ReturnType<typeof susunKlip>[number] }> = ({ klip: { isi } }) => {
  const t = useCurrentFrame() / FPS;
  const aktif = Object.entries(isi.jadwal).find(([, [a, b]]) => t >= a && t <= b + 0.2);
  if (!aktif) return null;
  const [siapa, asli] = BARIS[Number(aktif[0])];
  const [mulai, selesai, ganti] = aktif[1];
  const bagian = potongan(ganti ?? asli);
  const total = bagian.reduce((j, x) => j + x.length, 0);
  let batas = mulai, kini = bagian[bagian.length - 1];
  for (const x of bagian) {
    batas += ((selesai - mulai) * x.length) / total;
    if (t < batas) { kini = x; break; }
  }
  const baris = pecah(kini);
  const warna = siapa === "NARATOR" ? "#f3e9d2" : siapa === "SI KECIL" ? "#a9dcf5" : "#ffc766";
  return (
    <g fontFamily={POPPINS} fontWeight={800} fontSize={62} textAnchor="middle" fill={warna} stroke="#000" strokeWidth={12} strokeLinejoin="round" paintOrder="stroke">
      {baris.map((x, i) => <text key={i} x={540} y={1430 + (i - (baris.length - 1) / 2) * 78}>{x}</text>)}
    </g>
  );
};

const Bingkai: React.FC<{ judul: [string, string]; lama: number }> = ({ judul, lama }) => {
  const sisa = (lama - useCurrentFrame()) / FPS;
  const penutup = Math.max(0, Math.min(1, (2.2 - sisa) / 0.5));
  const ukuran = (s: string) => Math.min(120, Math.floor(980 / (s.length * 0.5)));
  return (
    <>
      <g fontFamily={ANTON} textAnchor="middle" stroke="#000" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
        <text x={540} y={290} fontSize={ukuran(judul[0])} fill="#fff">{judul[0]}</text>
        <text x={540} y={420} fontSize={ukuran(judul[1])} fill="#ff2e2e">{judul[1]}</text>
      </g>
      <foreignObject x={0} y={60} width={1080} height={90}>
        <div style={{ display: "flex", justifyContent: "center", opacity: 0.8 }}><MerekWengi tinggi={54} /></div>
      </foreignObject>
      {penutup > 0 ? (
        <g opacity={penutup} textAnchor="middle">
          <rect x={0} y={1550} width={1080} height={200} fill="#000" opacity={0.8} />
          <text x={540} y={1622} fontFamily={POPPINS} fontWeight={600} fontSize={44} fill="#f3e9d2">Cerita lengkapnya di channel:</text>
          <text x={540} y={1715} fontFamily={ANTON} fontSize={82} fill="#ffd23c">PESUGIHAN TUYUL</text>
        </g>
      ) : null}
    </>
  );
};

const FilmShort: React.FC<{ nomor: number }> = ({ nomor }) => {
  const s = SHORTS[nomor];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {susunKlip(s).map((k) => (
        <Sequence key={k.shot} name={k.shot} from={k.mulai} durationInFrames={k.n}>
          <AbsoluteFill style={k.terang ? { filter: `brightness(${k.terang})` } : undefined}><Isi klip={k.gambar ? { ...k, isi: SHOTS.find((x) => x.id === k.gambar)! } : k} /></AbsoluteFill>
          <Sequence from={-k.diFilm} layout="none">
            <SuaraFilm />
          </Sequence>
          <AbsoluteFill><svg width={1080} height={1920}><Subtitle klip={k} /></svg></AbsoluteFill>
        </Sequence>
      ))}
      <AbsoluteFill><svg width={1080} height={1920}><Bingkai judul={s.judul} lama={lamaShort(s)} /></svg></AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PenglarisShortCompositions = () => (
  <>
    {SHORTS.map((s, i) => (
      <Composition key={s.id} id={s.id} component={FilmShort} defaultProps={{ nomor: i }} durationInFrames={lamaShort(s)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
