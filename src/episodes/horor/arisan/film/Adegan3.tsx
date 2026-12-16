import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from "remotion";
import type { Pose } from "../tokoh";
import { KURSI } from "../latar";
import { skalaDi } from "../latar";
import { DUDUK, Gulungan, IBU12, Kamera, pangkuan, Ruang, SEKAR, SEKAR_DINGKLIK, Tok, WULAN_K13 } from "./panggung";
import { LAMA_VO } from "./vo";
import { NASKAH } from "./naskah";

// Adegan uji: ADEGAN 3 (arisan pertama, baris 36-63), dari out/arisan-malam-jumat/shot.md shot 3.1-3.28.
// Satu baris = satu shot; lama shot = lama potongan suara + jeda kecil.
const FPS = 30;
const JEDA = 0.3;

type Keadaan = { tokoh: Tok[]; kocok?: number; lampu?: number; benda?: (t: number) => React.ReactNode };
type Shot = { id: string; baris: number; kam: [number, number, number]; geser?: [number, number]; diam?: boolean; k: (t: number) => Keadaan };

const tepuk = (t: number, fase: number): Pose => ({ duduk: 1, tangan: [42 + 7 * Math.sin(t * 11 + fase), -66], tangan2: [46 - 7 * Math.sin(t * 11 + fase), -64] });
const ibu = () => IBU12();
const ganti = (daftar: Tok[], id: string, ubah: Partial<Tok>): Tok[] => daftar.map((d) => (d.id === id ? { ...d, ...ubah } : d));
// Bu Ratmi berdiri di meja mengguncang gelas
const RATMI_KOCOK = { x: 1262, y: 770, arah: -1 as const, pose: { tangan: [46, -88], tangan2: [42, -84], condong: 8 } as Pose };
const sekarDuduk = (kepala = 0): Tok => ({ ...SEKAR_DINGKLIK, pose: { ...SEKAR_DINGKLIK.pose, kepala } });
const lengkap = (t: number, o: { ratmiBerdiri?: boolean; tepukDari?: string[]; sekar?: Tok } = {}): Tok[] => {
  let d = ibu();
  if (o.ratmiBerdiri) d = ganti(d, "ratmi", RATMI_KOCOK);
  if (o.tepukDari) d = d.map((x, i) => (o.tepukDari!.includes(x.id) ? { ...x, pose: tepuk(t, i) } : x));
  return [...d, o.sekar ?? sekarDuduk()];
};
// close-up ala film: sosok di barisan depan yang menutupi benda disingkirkan dari bingkai
const tanpa = (d: Tok[], ...id: string[]) => d.filter((x) => !id.includes(x.id));
const darsih = () => IBU12().find((d) => d.id === "darsih")!;
const endang = () => IBU12().find((d) => d.id === "endang")!;

const SHOTS: Shot[] = [
  { id: "3.1", baris: 36, kam: [1180, 560, 1.0], k: (t) => ({ tokoh: lengkap(t) }) },
  { id: "3.2", baris: 37, kam: [800, 640, 1.8], k: (t) => ({ tokoh: lengkap(t) }) },
  { id: "3.3", baris: 38, kam: [1180, 620, 1.05], k: (t) => ({ tokoh: lengkap(t) }) },
  { id: "3.4", baris: 39, kam: [1530, 640, 2.0], k: () => ({
      tokoh: [...ibu(), { id: "sekar", spek: SEKAR, x: 1500, y: 940, arah: 1, pose: { tangan: [46, -70], tangan2: [42, -68] } }],
      benda: () => <rect x={1500 + 40 * skalaDi(940)} y={940 - 222 * skalaDi(940)} width={70 * skalaDi(940)} height={6 * skalaDi(940)} fill="#3a1a0e" />,
    }) },
  { id: "3.5", baris: 40, kam: [1530, 660, 2.6], k: (t) => ({ tokoh: ganti(lengkap(t, { sekar: { id: "sekar", spek: SEKAR, x: 1430, y: 905, arah: 1, pose: {} } }), "ratmi", { pose: { duduk: 1, tangan: [10, 20 + 6 * Math.sin(t * 9)], tangan2: [30, -30] } }) }) },
  { id: "3.6", baris: 41, kam: [1420, 700, 2.2], k: (t) => ({ tokoh: lengkap(t) }) },
  { id: "3.7", baris: 42, kam: [1420, 700, 2.8], k: (t) => ({ tokoh: lengkap(t) }) },
  { id: "3.8", baris: 43, kam: [1180, 690, 3.6], k: (t) => ({ tokoh: tanpa(lengkap(t), "ibu0", "ibu1") }) },
  { id: "3.9", baris: 44, kam: [1180, 700, 4.0], diam: true, k: (t) => ({ tokoh: tanpa(lengkap(t), "ibu0", "ibu1") }) },
  { id: "3.10", baris: 45, kam: [1220, 600, 2.6], k: (t) => ({ tokoh: lengkap(t, { ratmiBerdiri: true }), kocok: 1 }) },
  { id: "3.11", baris: 46, kam: [900, 650, 1.6], geser: [900, 1500], k: (t) => ({ tokoh: lengkap(t, { ratmiBerdiri: true }), kocok: 1 }) },
  { id: "3.12", baris: 47, kam: [1180, 620, 1.05], k: (t) => ({ tokoh: lengkap(t, { ratmiBerdiri: true }), kocok: 1 }) },
  { id: "3.13", baris: 48, kam: [890, 560, 3.0], k: (t) => ({ tokoh: tanpa(lengkap(t, { ratmiBerdiri: true }), "ibu1", "ibu2"), kocok: 1 }) },
  { id: "3.14", baris: 49, kam: [1491, 720, 2.8], k: (t) => ({ tokoh: lengkap(t, { ratmiBerdiri: true, sekar: sekarDuduk(18) }), kocok: 1 }) },
  { id: "3.15", baris: 50, kam: [1200, 660, 3.6], k: (t) => ({ tokoh: tanpa(lengkap(t, { ratmiBerdiri: true }), "ibu0", "ibu1"), kocok: 1 }) },
  { id: "3.16", baris: 51, kam: [890, 640, 3.8], diam: true, k: (t) => {
      const [px, py] = pangkuan(darsih());
      const jatuh = Math.min(1, t / 0.45);
      return { tokoh: tanpa(lengkap(t, { ratmiBerdiri: true }), "ibu1", "ibu2", "ibu0"), benda: () => <Gulungan x={px} y={py - 70 * (1 - jatuh * jatuh)} s={skalaDi(darsih().y)} putar={-15 + 40 * (1 - jatuh)} /> };
    } },
  { id: "3.17", baris: 52, kam: [1180, 620, 1.05], diam: true, k: (t) => {
      const [px, py] = pangkuan(darsih());
      return { tokoh: lengkap(t, { ratmiBerdiri: true }), benda: () => <Gulungan x={px} y={py} s={skalaDi(darsih().y)} /> };
    } },
  { id: "3.18", baris: 53, kam: [890, 560, 2.8], k: (t) => ({ tokoh: ganti(tanpa(lengkap(t, { ratmiBerdiri: true }), "ibu1", "ibu2"), "darsih", { pose: { duduk: 1, tangan: [50, -96], tangan2: [44, -92], kepala: 12 } }) }) },
  { id: "3.19", baris: 54, kam: [1620, 580, 3.0], k: (t) => ({ tokoh: tanpa(lengkap(t, { ratmiBerdiri: true }), "ibu9", "ibu10") }) },
  { id: "3.20", baris: 55, kam: [1620, 640, 3.8], diam: true, k: (t) => {
      const e = endang(); const [px, py] = pangkuan(e); const s = skalaDi(e.y); const g = Math.sin(t * 40) * 1.2;
      return { tokoh: ganti(tanpa(lengkap(t, { ratmiBerdiri: true }), "ibu9", "ibu10"), "endang", { pose: { duduk: 1, tangan: [30 + g, -44], tangan2: [26 - g, -42], kepala: 10 } }),
        benda: () => <rect x={px - 26 * s} y={py - 14 * s} width={46 * s} height={30 * s} rx={5 * s} fill="#140806" /> };
    } },
  { id: "3.21", baris: 56, kam: [760, 660, 1.8], k: (t) => ({ tokoh: lengkap(t, { tepukDari: ["ibu1", "ibu2", "ibu3", "ibu4", "darsih"] }) }) },
  { id: "3.22", baris: 57, kam: [1600, 660, 1.8], k: (t) => ({ tokoh: lengkap(t, { tepukDari: ["ibu7", "ibu9", "ibu10", "ratmi", "ibu1", "ibu2", "ibu3", "ibu4", "darsih", "ibu6", "ibu0"] }) }) },
  { id: "3.23", baris: 58, kam: [1180, 560, 1.05], diam: true, k: (t) => ({ tokoh: lengkap(t), lampu: t % 0.5 < 0.18 ? 0.05 : 1 }) },
  { id: "3.24", baris: 59, kam: [1347, 700, 2.8], k: (t) => ({ tokoh: lengkap(t), lampu: 0.05 }) },
  { id: "3.25", baris: 60, kam: [1347, 700, 3.0], k: (t) => ({ tokoh: [...lengkap(t), WULAN_K13], lampu: 0.05 }) },
  { id: "3.26", baris: 61, kam: [1330, 560, 3.6], k: (t) => ({ tokoh: [...lengkap(t), WULAN_K13], lampu: 0.05 }) },
  { id: "3.27", baris: 62, kam: [1347, 700, 2.8], diam: true, k: (t) => ({ tokoh: lengkap(t) }) },
  { id: "3.28", baris: 63, kam: [1550, 660, 1.6], k: (t) => ({ tokoh: lengkap(t, { tepukDari: ["ibu7", "ibu9", "ibu10", "ratmi", "ibu6"] }) }) },
];

const lamaShot = (s: Shot) => (LAMA_VO[String(s.baris)] ?? 3) + JEDA;
export const JADWAL = (() => {
  let t = 0;
  return SHOTS.map((s) => { const a = t; t += lamaShot(s); return { s, a, d: lamaShot(s) }; });
})();
export const LAMA_ADEGAN3 = JADWAL.reduce((x, j) => x + j.d, 0);

const WARNA_SUB: Record<string, string> = { NARATOR: "#efe3cf", WULAN: "#a9dcf5" };
const Subjudul: React.FC<{ baris: number }> = ({ baris }) => {
  const [tokoh, teks] = NASKAH[String(baris)];
  return (
    <div style={{ position: "absolute", left: 160, right: 160, bottom: 70, textAlign: "center", fontFamily: "Georgia, serif", fontSize: 44, lineHeight: 1.3,
      color: WARNA_SUB[tokoh] ?? "#ffbf5a", textShadow: "0 0 10px #000, 0 2px 4px #000" }}>{teks}</div>
  );
};

const ShotGambar: React.FC<{ s: Shot; d: number }> = ({ s, d }) => {
  const t = useCurrentFrame() / FPS;
  const kd = s.k(t);
  const [cx0, cy, z0] = s.kam;
  const z = s.diam ? z0 : Math.min(4, z0 + 0.03 * t);
  const cx = s.geser ? s.geser[0] + (s.geser[1] - s.geser[0]) * Math.min(1, t / d) : cx0;
  return (
    <AbsoluteFill>
      <Kamera cx={cx} cy={cy} z={z}>
        <Ruang t={t} tokoh={kd.tokoh} kocok={kd.kocok} lampu={kd.lampu} benda={kd.benda?.(t)} />
      </Kamera>
      <Subjudul baris={s.baris} />
    </AbsoluteFill>
  );
};

const FilmAdegan3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {JADWAL.map(({ s, a, d }) => (
      <Sequence key={s.id} name={`${s.id} (baris ${s.baris})`} from={Math.round(a * FPS)} durationInFrames={Math.round(d * FPS)} premountFor={15}>
        <ShotGambar s={s} d={d} />
        <Audio src={staticFile(`wengi/arisan/vo/${String(s.baris).padStart(3, "0")}.m4a`)} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const Adegan3Composition: React.FC = () => (
  <Composition id="Arisan-UjiAdegan3" component={FilmAdegan3} durationInFrames={Math.round(LAMA_ADEGAN3 * FPS)} fps={FPS} width={1920} height={1080} />
);
// dipakai pengecekan kursi (hindari peringatan impor tak terpakai)
export const _KURSI = KURSI;
export const _DUDUK = DUDUK;
