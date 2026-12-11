import React from "react";
import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { ANTON, POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { BARIS, FPS, halus, Jadwal, ke, L } from "./dasar";
import { ADEGAN } from "./Film";
import { KameraTegak, Tegak } from "./panggung";
import { SuaraFilm } from "./suara";

// TIGA SHORT vertikal 1080x1920 dari adegan film. Gambar, gerak tokoh, dan suara = film asli; yang baru cuma
// kamera (koordinat dunia 2546x1080, z minimal 1.78), judul pancing, teks, dan kartu penutup.
// Titik kamera: [detik adegan, cx, cy, z, potong?, goyang?]. Antar titik meluncur halus; potong = lompat langsung.
type Titik = [number, number, number, number, ("potong" | "")?, number?];
type Potongan = { adegan: number; dari: number; sampai: number; kamera: Titik[] };
type Short = { id: string; judul: [string, string]; potongan: Potongan[]; sembunyi?: [number, number] }; // judul minggir (detik short)

const SHORTS: Short[] = [
  {
    id: "Wengi-PanggilanKetiga-Short1", judul: ["DIPANGGIL 3 KALI", "JANGAN DIJAWAB"],
    potongan: [
      { adegan: 0, dari: 0, sampai: 15.35, kamera: [
        [0, 1600, 520, 3.4], [4.6, 1620, 540, 2.5],
        [4.8, 1345, 540, 1.8, "potong"], [7.8, 1345, 440, 2.3],
        [7.9, 1650, 570, 2.1, "potong"], [12, 1625, 540, 2.8],
        [12.2, 430, 690, 2.5, "potong"], [15.35, 420, 665, 3.1],
      ] },
      { adegan: 0, dari: 31.9, sampai: 50.4, kamera: [
        [31.9, 1345, 400, 2.2, "potong", 3], [36.2, 1345, 400, 2.9, "", 6],
        [36.3, 1620, 560, 2.5, "potong", 2], [38.4, 1610, 540, 2.9],
        [38.5, 1345, 420, 1.85, "potong"], [41.8, 1345, 400, 2.5, "", 3], [44.9, 1600, 540, 2.8],
        [47, 1650, 590, 2.2, "potong"], [49.2, 1840, 570, 2.3], [50.4, 1850, 560, 2.7],
      ] },
    ],
  },
  {
    id: "Wengi-PanggilanKetiga-Short2", judul: ["ITU SUARA IBUNYA", "TAPI IBU DI SAMPINGNYA"],
    potongan: [
      { adegan: 6, dari: 1.3, sampai: 24.8, kamera: [
        [1.3, 1840, 760, 3.0], [2.2, 1840, 750, 2.8],
        [2.3, 1345, 430, 2.0, "potong"], [3.6, 1345, 420, 2.7],
        [3.7, 1450, 560, 2.8, "potong"], [5.6, 1450, 540, 3.3],
        [5.7, 430, 690, 2.7, "potong"], [7.7, 430, 680, 3.1],
        [7.8, 1420, 640, 1.85, "potong"], [8.9, 800, 660, 1.9], [10.1, 690, 660, 2.2],
        [10.2, 560, 690, 2.4, "potong"], [13.8, 440, 660, 3.1, "", 2],
        [13.9, 430, 650, 3.4, "potong"], [17, 440, 640, 3.5],
        [17.2, 700, 640, 1.8, "potong"], [18.4, 800, 630, 1.8],
        [19.6, 360, 560, 2.0, "", 3], [22, 380, 520, 2.4, "", 4], [24.8, 450, 440, 3.0, "", 7],
      ] },
    ],
  },
  {
    id: "Wengi-PanggilanKetiga-Short3", judul: ["ADA YANG BERDIRI", "DI BALIK JENDELA"], sembunyi: [13.6, 16.4],
    potongan: [
      { adegan: 4, dari: 0.4, sampai: 28.75, kamera: [
        [0.4, 660, 660, 2.2], [4.7, 660, 630, 2.9],
        [4.8, 1345, 540, 1.8, "potong"], [6.2, 1345, 480, 1.9], [7.6, 1345, 420, 2.4],
        [7.7, 660, 650, 2.8, "potong"], [9.8, 660, 640, 3.1, "", 3],
        [10, 1345, 420, 2.1, "potong"], [13.4, 1345, 400, 2.5], [14, 1345, 430, 2.4], [16.6, 1340, 290, 1.85, "", 5],
        [16.8, 660, 650, 2.4, "potong"], [20, 650, 610, 3.1], [23, 640, 620, 3.0],
        [23.2, 420, 690, 2.6, "potong"], [26, 430, 680, 2.9],
        [26.2, 560, 660, 2.0, "potong"], [27.6, 600, 650, 2.0], [27.9, 1345, 330, 1.9, "potong"], [28.75, 1345, 320, 2.5, "", 8],
      ] },
    ],
  },
];

const kameraTegak = (daftar: Titik[]): KameraTegak => (t) => {
  let i = 0;
  while (i + 1 < daftar.length && t >= daftar[i + 1][0]) i++;
  const a = daftar[i];
  const b = daftar[i + 1] && daftar[i + 1][4] !== "potong" ? daftar[i + 1] : a;
  const k = b === a ? 0 : halus((t - a[0]) / (b[0] - a[0]));
  const z = Math.max(1.78, L(a[3], b[3], k));
  const g = L(a[5] ?? 0, b[5] ?? 0, k);
  const cx = L(a[1], b[1], k) + g * (Math.sin(t * 23) + Math.sin(t * 37)) * 0.35;
  const cy = L(a[2], b[2], k) + g * Math.sin(t * 29) * 0.5;
  return { z, cx: Math.max(540 / z, Math.min(2546 - 540 / z, cx)), cy: Math.max(960 / z, Math.min(1080 - 960 / z, cy)) };
};

const frameAdegan = (j: Jadwal) => Math.ceil(j.lama * FPS);
const awalAdegan = (n: number) => ADEGAN.slice(0, n).reduce((s, [, j]) => s + frameAdegan(j), 0);
const susunPotongan = (s: Short) => {
  let mulai = 0;
  return s.potongan.map((p) => {
    const f = { ...p, mulai, f0: Math.round(p.dari * FPS), n: Math.round((p.sampai - p.dari) * FPS) };
    mulai += f.n;
    return f;
  });
};
const lamaShort = (s: Short) => susunPotongan(s).reduce((n, p) => n + p.n, 0);

const pecah = (s: string, maks = 24) => s.split(" ").reduce<string[]>((b, k) => {
  const akhir = b[b.length - 1];
  if (akhir && (akhir + " " + k).length <= maks) b[b.length - 1] = akhir + " " + k;
  else b.push(k);
  return b;
}, []);
const WARNA_TEKS = { narator: "#f3e9d2", tokoh: "#ffc766", gaib: "#a9dcf5" };

const Subtitle: React.FC<{ jadwal: Jadwal; dari: number }> = ({ jadwal, dari }) => {
  const t = dari + useCurrentFrame() / FPS;
  const aktif = Object.entries(jadwal.baris).filter(([, [a, b]]) => t >= a && t <= b + 0.3).sort((x, y) => x[1][0] - y[1][0]).pop();
  if (!aktif) return null;
  const [siapa, teks] = BARIS[aktif[0]];
  const baris = pecah(teks);
  return (
    <g fontFamily={POPPINS} fontWeight={800} fontSize={62} textAnchor="middle" fill={WARNA_TEKS[siapa]} stroke="#000" strokeWidth={12} strokeLinejoin="round" paintOrder="stroke">
      {baris.map((s, i) => <text key={i} x={540} y={1420 + (i - (baris.length - 1) / 2) * 78}>{s}</text>)}
    </g>
  );
};

const Bingkai: React.FC<{ judul: [string, string]; lama: number; sembunyi?: [number, number] }> = ({ judul, lama, sembunyi }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const penutup = ke(t, lama / FPS - 2.2, lama / FPS - 1.7);
  const ukuran = (s: string) => Math.min(110, Math.floor(980 / (s.length * 0.5)));
  return (
    <>
      <g opacity={sembunyi ? 1 - ke(t, sembunyi[0] - 0.4, sembunyi[0]) * (1 - ke(t, sembunyi[1], sembunyi[1] + 0.2)) : 1} fontFamily={ANTON} textAnchor="middle" stroke="#000" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
        <text x={540} y={270} fontSize={ukuran(judul[0])} fill="#fff">{judul[0]}</text>
        <text x={540} y={385} fontSize={ukuran(judul[1])} fill="#ff2e2e">{judul[1]}</text>
      </g>
      <foreignObject x={0} y={60} width={1080} height={90}>
        <div style={{ display: "flex", justifyContent: "center", opacity: 0.8 }}><MerekWengi tinggi={54} /></div>
      </foreignObject>
      {penutup > 0 ? (
        <g opacity={penutup} textAnchor="middle">
          <rect x={0} y={1530} width={1080} height={190} fill="#000" opacity={0.8} />
          <text x={540} y={1600} fontFamily={POPPINS} fontWeight={600} fontSize={44} fill="#f3e9d2">Cerita lengkapnya:</text>
          <text x={540} y={1690} fontFamily={ANTON} fontSize={78} fill="#ffd23c">PANGGILAN KETIGA</text>
        </g>
      ) : null}
    </>
  );
};

const FilmShort: React.FC<{ nomor: number }> = ({ nomor }) => {
  const s = SHORTS[nomor];
  const lama = lamaShort(s);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {susunPotongan(s).map((p, i) => {
        const [Isi, j] = ADEGAN[p.adegan];
        return (
          <Sequence key={i} from={p.mulai} durationInFrames={p.n}>
            <Sequence from={-p.f0} durationInFrames={frameAdegan(j)}>
              <Tegak.Provider value={kameraTegak(p.kamera)}><Isi /></Tegak.Provider>
            </Sequence>
            <Sequence from={-(awalAdegan(p.adegan) + p.f0)} layout="none">
              <SuaraFilm />
            </Sequence>
            <AbsoluteFill><svg width={1080} height={1920}><Subtitle jadwal={j} dari={p.dari} /></svg></AbsoluteFill>
          </Sequence>
        );
      })}
      <AbsoluteFill><svg width={1080} height={1920}><Bingkai judul={s.judul} lama={lama} sembunyi={s.sembunyi} /></svg></AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PanggilanKetigaShortCompositions = () => (
  <>
    {SHORTS.map((s, i) => (
      <Composition key={s.id} id={s.id} component={FilmShort} defaultProps={{ nomor: i }} durationInFrames={lamaShort(s)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
