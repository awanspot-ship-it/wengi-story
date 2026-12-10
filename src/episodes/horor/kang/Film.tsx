import React from "react";
import { AbsoluteFill, Audio, Composition, getInputProps, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Backsound, PotonganMusik } from "../musik";
import { KartuTeks, Panggung, Subjudul } from "../panggung";
import { LogoPojok, PaksaNiskala } from "../branding";
import { aturLanskap, ki } from "../tali/cerita";
import { A1, A2, A3, A4, A5, A6, A7, A8 } from "./adegan1";
import { A9, A10, A11, A12, A13, A14, A15, A16, A17 } from "./adegan2";
import { A18, A19, A20, A21, A22, A23, A24 } from "./adegan3";
import { KALIMAT } from "./kalimat";
import { P } from "./umum";
import { AKHIR_ISI, BATAS, BISU, BISU_ASLI, DETIK_KARTU, GAP, GAP_ASAL, T_BRAAK, T_CERMIN, T_HANTAM, fm } from "./waktu";

// Film "Jangan Pergi, Kang" (WENGI STORY, landscape 1920x1080, ±8:50). Interior/halaman rumah kampung 2D tiga lapis;
// hantu Kang Darman memakai rig khusus cerita (KangDarman.tsx). VO satu narator 1,15x (public/wengi/kang/vo-1.15x.wav),
// disisipi hening GAP detik sebelum "Dan tiba-tiba..." (jumpscare 2).
// Alat ukur: --props='{"bisuVO":true}' / '{"bisuVO":true,"bisuMusik":true}'.
const FPS = 30;
const fr = (T: number) => Math.round(T * FPS);
const BISU_VO = Boolean((getInputProps() as { bisuVO?: boolean }).bisuVO);
const BISU_MUSIK = Boolean((getInputProps() as { bisuMusik?: boolean }).bisuMusik);
const VOL_VO = 0.65;

const ADEGAN_KOMP: React.FC<P>[] = [A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12, A13, A14, A15, A16, A17, A18, A19, A20, A21, A22, A23, A24];
const ADEGAN: [number, number, React.FC<P>][] = ADEGAN_KOMP.map((K, i) => [BATAS[i], BATAS[i + 1], K]);
const POTONG_KERAS = [198.95, 409.2, 422.4]; // tanpa pudar masuk dari hitam

const Adegan: React.FC<{ mulai: number; K: React.FC<P>; keras: boolean }> = ({ mulai, K, keras }) => {
  const t = useCurrentFrame() / FPS;
  const T = mulai + t;
  const o = keras || mulai === 0 ? 1 : Math.min(1, t / 0.4);
  return (
    <g opacity={o}>
      <K T={T} t={t} f={Math.round(T * FPS)} />
    </g>
  );
};

const JudulPembuka: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0.3, 1.1), 1 - ki(t, 3.2, 4.2));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `radial-gradient(ellipse at center, rgba(0,0,0,${0.55 * o}) 0%, rgba(0,0,0,0) 74%)` }}>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 28, letterSpacing: 12, color: "rgba(224,214,186,0.8)" }}>WENGI STORY · KISAH HOROR</div>
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 136, lineHeight: 1.05, letterSpacing: 10, color: "#efe6cf", textShadow: "0 0 30px rgba(127,224,176,0.28)", marginTop: 12, textAlign: "center" }}>JANGAN PERGI,<br />KANG</div>
    </AbsoluteFill>
  );
};

// Hanya DUA momen musik; selebihnya SFX dan ambien (permintaan user 20 Nov 2026).
//  M1: drone rendah, naik pelan sejak Sari mengerti hingga "Seluruh dunia berhenti" (mati total, hening klimaks).
//  M2: lembut sedih-lega saat simpul dilepas sampai akhir.
const MUSIK: PotonganMusik[] = [
  [fm(352.1), fm(405.9) + 0.4, "hantu", 0.3],
  [fm(439.5), AKHIR_ISI - 0.3, "kebenaran", 0.26],
];

// Kalimat bersuara untuk subtitle: buang kalimat pemicu, gabungkan kalimat pendek yang berdekatan.
const SUARA = (() => {
  const bersih = KALIMAT.filter(([s, e]) => !BISU_ASLI.some(([a, b]) => s < b - 0.05 && e > a + 0.05));
  const grup: [number, number, string][] = [];
  for (const [s, e, tk] of bersih) {
    const g = grup[grup.length - 1];
    if (g && s - g[1] < 0.9 && g[2].length + tk.length < 96 && e - g[0] < 7.5 && (g[1] - g[0] < 2.2 || tk.split(" ").length <= 3)) {
      g[1] = e;
      g[2] = `${g[2]} ${tk}`;
    } else grup.push([s, e, tk]);
  }
  return grup.map(([s, e, tk]) => [fm(s), fm(e), tk] as [number, number, string]);
})();
const redam = (T: number) => SUARA.reduce((m, [s, e]) => Math.min(m, 1 - 0.5 * ki(T, s - 0.25, s) * (1 - ki(T, e, e + 0.5))), 1);

type Bunyi = [number, string, number, number?]; // [detik, berkas, volume, durasi]
const BUNYI: Bunyi[] = [
  [55.4, "horor/tali/seret.wav", 0.018, 3.5],
  [85.3, "horor/tali/ketuk.wav", 0.106],
  [86.1, "horor/tali/ketuk.wav", 0.106],
  [86.85, "horor/tali/ketuk.wav", 0.101],
  [90.3, "yang-mengetuk/dragon-studio-door-opening-454242.mp3", 0.047, 1.8],
  [144.9, "horor/tali/lantai-derit.wav", 0.047, 1.5],
  [T_BRAAK, "horor/tali/bantingan.wav", 0.119, 2],
  [fm(210.9), "horor/tali/ketok-asli.wav", 0.101, 1.2],
  [fm(211.6), "horor/tali/ketok-asli.wav", 0.101, 1.2],
  [fm(212.2), "horor/tali/ketok-asli.wav", 0.101, 1.2],
  [fm(211.8), "horor/tali/kayu-berat.wav", 0.086, 1.5],
  [fm(213.9), "yang-mengetuk/dragon-studio-door-opening-454242.mp3", 0.065, 2.6],
  [258.2, "horor/tali/seret.wav", 0.025, 4],
  [T_CERMIN, "horor/tali/atap-hantam.wav", 0.106, 2.5],
  [T_CERMIN + 0.05, "horor/tali/telinga.wav", 0.02, 3],
  [fm(307.9), "horor/tali/gedebuk.wav", 0.065, 1.2],
  [fm(314.76) - 0.02, "horor/tali/padam.wav", 0.072, 1.5],
  [fm(323.14), "horor/tali/korek.wav", 0.126, 1],
  [fm(324.42), "horor/tali/korek.wav", 0.126, 1],
  [fm(326.72) - 0.1, "horor/tali/korek.wav", 0.139, 1.2],
  [334.6, "horor/dengung.wav", 0.035, 5],
  [370.7, "horor/tali/seret.wav", 0.072, 6.5],
  [414.6, "horor/tali/lompat-tanah.wav", 0.108, 1.5],
  [417.7, "horor/tali/lompat-tanah.wav", 0.119, 1.5],
  [420.3, "horor/tali/lompat-tanah.wav", 0.13, 1.5],
  [T_HANTAM, "horor/jumpscare.wav", 0.347],
  [T_HANTAM, "horor/tali/atap-hantam.wav", 0.144, 2.5],
  [T_HANTAM + 0.35, "horor/tali/telinga.wav", 0.035, 4.5],
];

// Ambien bergulung. Titik hening: 196,9-198,95 (sebelum BRAAK), 274,0-276,4 (cermin), 332,9-335,0 (wajah di korek), 409,2-428 (klimaks).
type Amb = [number, number, string, number];
const J = "horor/tali/jam.wav";
const AMBIEN: Amb[] = [
  [158.5, 187.5, "horor/angin-lembut.wav", 0.014],
  [490.4, 505, "horor/angin-lembut.wav", 0.014],
  [40.6, 66, J, 0.03],
  [187.5, 196.9, J, 0.09],
];

// Hujan: satu berkas panjang tanpa sambungan (public/wengi/kang/hujan-panjang.wav), tingkatnya diatur per bagian; hening di titik hening.
const HUJAN: [number, number, number][] = [
  [0, 158.5, 0.085],
  [187.5, 196.9, 0.075],
  [198.95, 274.0, 0.085],
  [276.4, 318, 0.06],
  [318, 332.9, 0.13],
  [335.0, 366.6, 0.06],
  [366.6, 409.2, 0.13],
  [428, 468, 0.06],
  [468, 486, 0.04],
  [505, AKHIR_ISI, 0.025],
];
const hujan = (T: number) => HUJAN.reduce((m, [a, b, v]) => Math.max(m, v * ki(T, a, a + 1.4) * (1 - ki(T, b - 1.4, b))), 0);

const SFX_PANJANG: Bunyi[] = [
  [159, "horor/tali/ayam.wav", 0.04, 6],
];

const dalam = (a: number, b: number, v: number, kecepatan = 1.0) => (x: number) => v * interpolate(x / FPS, [0, kecepatan, b - a - kecepatan, b - a], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const FilmKang: React.FC = () => {
  const f = useCurrentFrame();
  const T = f / FPS;
  aturLanskap(true);
  const baris = SUARA.find(([s, e]) => T >= s && T < e);
  const o = baris ? Math.min(ki(T, baris[0], baris[0] + 0.25), 1 - ki(T, baris[1] - 0.2, baris[1])) : 0;
  const akhirF = fr(AKHIR_ISI);
  const mutu = (Tf: number) => (BISU.some(([a, b]) => Tf > a - 0.05 && Tf < b + 0.05) ? 0 : 1);
  const tVO2 = GAP_ASAL + GAP; // film = asal + GAP setelah GAP_ASAL
  return (
    <PaksaNiskala.Provider value={false}>
      <AbsoluteFill style={{ background: "#000" }}>
        {ADEGAN.map(([a, b, K], i) => (
          <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}>
            <Panggung>
              <Adegan mulai={a} K={K} keras={POTONG_KERAS.includes(a)} />
            </Panggung>
          </Sequence>
        ))}
        <Sequence durationInFrames={fr(4.4)}>
          <JudulPembuka />
        </Sequence>
        {baris ? <Subjudul teks={baris[2]} penutur="narasi" o={o} /> : null}
        <LogoPojok />
        <Backsound daftar={BISU_MUSIK ? [] : MUSIK} a={0} b={AKHIR_ISI} fps={FPS} redam={redam} />
        {/* VO bagian 1 (sebelum sisipan hening) */}
        <Sequence from={0} durationInFrames={fr(GAP_ASAL)}>
          <Audio src={staticFile("wengi/kang/vo-1.15x.wav")} endAt={fr(GAP_ASAL)} volume={(x) => (BISU_VO ? 0 : VOL_VO) * mutu(x / FPS)} />
        </Sequence>
        {/* VO bagian 2 (setelah hening 4,8 dtk) */}
        <Sequence from={fr(tVO2)}>
          <Audio src={staticFile("wengi/kang/vo-1.15x.wav")} startFrom={fr(GAP_ASAL)} volume={(x) => (BISU_VO ? 0 : VOL_VO) * mutu(tVO2 + x / FPS)} />
        </Sequence>
        <Audio src={staticFile("wengi/kang/hujan-panjang.wav")} volume={(x) => (BISU_MUSIK ? 0 : hujan(x / FPS))} />
        {AMBIEN.map(([a, b, berkas, v], i) => (
          <Sequence key={`a${i}`} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}>
            <Audio loop src={staticFile(berkas)} volume={(x) => (BISU_MUSIK ? 0 : dalam(a, b, v, 1.2)(x))} />
          </Sequence>
        ))}
        {[...BUNYI, ...SFX_PANJANG].map(([w, berkas, v, dur], i) => (
          <Sequence key={`b${i}`} from={fr(w)} durationInFrames={dur ? fr(dur) : Math.max(1, akhirF - fr(w))}>
            <Audio src={staticFile(berkas)} volume={dur ? (x) => v * interpolate(x / FPS, [0, Math.max(0.01, dur - 0.7), dur], [1, 1, 0], { extrapolateRight: "clamp" }) : v} />
          </Sequence>
        ))}
        <Sequence from={akhirF}>
          <KartuTeks k={(f - akhirF) / FPS} dur={DETIK_KARTU} atas="TAMAT · KISAH INI FIKSI" utama="WENGI STORY" bawah="Subscribe supaya tidak ketinggalan cerita malam berikutnya" />
        </Sequence>
      </AbsoluteFill>
    </PaksaNiskala.Provider>
  );
};

export const DURASI_KANG = fr(AKHIR_ISI) + fr(DETIK_KARTU);
export const FilmKangComposition = () => <Composition id="Wengi-Kang-Film" component={FilmKang} durationInFrames={DURASI_KANG} fps={FPS} width={1920} height={1080} />;
