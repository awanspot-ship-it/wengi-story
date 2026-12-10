import React from "react";
import { AbsoluteFill, Audio, Composition, getInputProps, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Backsound, PotonganMusik } from "../musik";
import { KartuTeks, Panggung, Subjudul } from "../panggung";
import { LogoPojok, PaksaNiskala } from "../branding";
import { aturLanskap, ki } from "../tali/cerita";
import { A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A12, P } from "./adegan1";
import { A13, A14, A15, A16, A17, A18, A20, A21, A22, A23, Wajah } from "./adegan2";
import { KALIMAT } from "./kalimat";
import {
  AKHIR_ISI, BATAS_TRANSISI, BISU_PEMICU, DETIK_KARTU, RING1, RING23, RING6, T_DUNG, T_HANTAM,
} from "./waktu";

// Film "Sinden Pukul Satu" (WENGI STORY, landscape 1920x1080, ±8 mnt). Dunia 2D siluet SVG tiga lapis kedalaman;
// hantu Nyi Kenanga memakai rig khusus cerita (NyiKenanga.tsx). VO satu narator (public/wengi/sinden/vo-1.1x.wav).
// Alat ukur: --props='{"bisuVO":true}' / '{"bisuVO":true,"bisuMusik":true}'.
const FPS = 30;
const fr = (T: number) => Math.round(T * FPS);
const BISU_VO = Boolean((getInputProps() as { bisuVO?: boolean }).bisuVO);
const BISU_MUSIK = Boolean((getInputProps() as { bisuMusik?: boolean }).bisuMusik);
const VOL_VO = 0.65;
const JUDUL = "SINDEN PUKUL SATU";

const ADEGAN: [number, number, React.FC<P>][] = [
  [0, 15, A1],
  [15, 34, A2],
  [34, 56, A3],
  [56, 76, A4],
  [76, 86, A5],
  [86, 109, A6],
  [109, 125, A7],
  [125, 141.5, A8],
  [141.5, 156.9, A9],
  [156.9, 209.7, A10],
  [209.7, 214.8, A12],
  [214.8, 240, A13],
  [240, 258.4, A14],
  [258.4, 275.4, A13],
  [275.4, 292, A15],
  [292, 314, A16],
  [314, 342.8, A17],
  [342.8, T_HANTAM, A18],
  [T_HANTAM, 372.4, Wajah],
  [372.4, 393.6, A20],
  [393.6, 421.4, A21],
  [421.4, 447.5, A22],
  [447.5, AKHIR_ISI, A23],
];

const Adegan: React.FC<{ mulai: number; K: React.FC<P> }> = ({ mulai, K }) => {
  const t = useCurrentFrame() / FPS;
  const T = mulai + t;
  return <K T={T} t={t} f={Math.round(T * FPS)} />;
};

// Transisi khas cerita: robekan kelir gelap menyapu layar (tepi bergerigi, benang merah di sepanjang robekan).
const TransisiKelir: React.FC<{ T: number }> = ({ T }) => {
  const b = BATAS_TRANSISI.find((x) => Math.abs(T - x) < 0.35);
  if (b === undefined) return null;
  const u = (T - (b - 0.35)) / 0.7;
  const xs = (u < 0.5 ? u / 0.5 : (u - 0.5) / 0.5) * 1920;
  const [a0, a1] = u < 0.5 ? [0, xs] : [xs, 1920];
  const zig = (x: number, arah: number) => Array.from({ length: 14 }, (_, i) => `${x + arah * (i % 2 ? 26 : 0) * (0.6 + (i % 3) * 0.3)},${(i * 1080) / 13}`).join(" L ");
  return (
    <svg style={{ position: "absolute", left: 0, top: 0 }} width={1920} height={1080}>
      <path d={`M ${a0} 0 L ${zig(a1, 1)} L ${a0} 1080 Z`} fill="#06030a" />
      <path d={`M ${zig(a1, 1)}`} fill="none" stroke="#b3141c" strokeWidth={3} opacity={0.7} />
    </svg>
  );
};

const JudulPembuka: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0.3, 1.1), 1 - ki(t, 3.2, 4.2));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `radial-gradient(ellipse at center, rgba(0,0,0,${0.55 * o}) 0%, rgba(0,0,0,0) 74%)` }}>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 28, letterSpacing: 12, color: "rgba(232,214,180,0.8)" }}>WENGI STORY · KISAH HOROR</div>
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 140, lineHeight: 1.05, letterSpacing: 12, color: "#efe2c6", textShadow: "0 0 30px rgba(240,170,80,0.4)", marginTop: 12, textAlign: "center" }}>SINDEN<br />PUKUL SATU</div>
    </AbsoluteFill>
  );
};

const MUSIK: PotonganMusik[] = [
  [0, 34, "lorong", 0.32],
  [56, 86, "loteng", 0.3],
  [86, 132.2, "hantu", 0.38],
  [135.6, 141.5, "lorong", 0.3],
  [209.7, 214.8, "kekacauan", 0.3],
  [214.8, 275.4, "misteri", 0.32],
  [275.4, 314, "suspense", 0.36],
  [314, 342.8, "teror", 0.4],
  [351.2, 413, "tanahMati", 0.38],
  [414.8, 473, "kebenaran", 0.32],
];

// kalimat bersuara: musik direndam di bawah narasi (ducking)
const SUARA = KALIMAT.filter(([s]) => s < BISU_PEMICU[0] || s > BISU_PEMICU[1]);
const redam = (T: number) => SUARA.reduce((m, [s, e]) => Math.min(m, 1 - 0.5 * ki(T, s - 0.25, s) * (1 - ki(T, e, e + 0.5))), 1);

type Bunyi = [number, string, number, number?]; // [detik, berkas, volume, durasi]
const BUNYI: Bunyi[] = [
  ...RING1.map((r) => [r, "wengi/sinden/sfx/gong-jauh.wav", 0.5, 5] as Bunyi),
  ...RING6.map((r) => [r, "wengi/sinden/sfx/gong-jauh.wav", 0.42, 5] as Bunyi),
  [T_DUNG, "wengi/sinden/sfx/dung.wav", 0.8, 1.2],
  [183.2, "yang-mengetuk/dragon-studio-door-opening-454242.mp3", 0.2, 1.8],
  [195.6, "horor/tali/ketuk.wav", 0.18],
  [318.3, "horor/tali/ayun.wav", 0.3],
  ...[324.5, 325.4, 326.3, 327.0].map((x) => [x, "horor/tali/padam.wav", 0.3] as Bunyi),
  [327.7, "horor/tali/pintu-tutup.wav", 0.55],
  [327.7, "horor/tali/bantingan.wav", 0.3],
  [329.4, "wengi/sinden/sfx/kunci.wav", 0.45],
  [T_HANTAM, "horor/jumpscare.wav", 0.85],
  [T_HANTAM, "horor/tali/atap-hantam.wav", 0.45],
  [T_HANTAM, "wengi/sinden/sfx/gong-berat.wav", 0.5],
  [T_HANTAM + 0.35, "horor/tali/telinga.wav", 0.12, 4.5],
  [357.8, "wengi/sinden/sfx/kain-retak.wav", 0.5],
  [360.0, "wengi/sinden/sfx/kain-robek.wav", 0.4, 3.4],
  [405.5, "horor/tali/seret.wav", 0.32, 3.2],
  [409.8, "wengi/sinden/sfx/kain-robek.wav", 0.55, 3.1],
  ...RING23.map((r) => [r, "wengi/sinden/sfx/gong-jauh.wav", 0.5, 5] as Bunyi),
];

// Ambience bergulung (dimatikan di titik hening: 132,2–134,94; 342,8–349,3; 413–414,8)
type Amb = [number, number, string, number];
const AMBIEN: Amb[] = [
  [0, 132.2, "horor/angin-lembut.wav", 0.05],
  [135.6, 342.8, "horor/angin-lembut.wav", 0.05],
  [351.5, 413, "horor/angin-lembut.wav", 0.045],
  [414.8, 485, "horor/angin-lembut.wav", 0.05],
  [0, 15, "kubo-sfx/jangkrik.wav", 0.02],
  [86, 109, "kubo-sfx/jangkrik.wav", 0.02],
  [141.5, 156.9, "kubo-sfx/jangkrik.wav", 0.02],
  [275.4, 292, "kubo-sfx/jangkrik.wav", 0.02],
  [433.7, 447.5, "kubo-sfx/jangkrik.wav", 0.02],
  [462.3, 473, "kubo-sfx/jangkrik.wav", 0.02],
  [314, 342.8, "horor/drone.wav", 0.1],
  [351.5, 372.4, "horor/drone.wav", 0.06],
  [393.6, 413, "horor/drone.wav", 0.05],
  [34, 56, "kidung/gamelan-ramai.wav", 0.1],
  [156.9, 209.7, "kidung/gamelan-gong.wav", 0.1],
  [314.1, 342.8, "kidung/gamelan-ramai.wav", 0.2],
];

const dalam = (a: number, b: number, v: number, kecepatan = 1.2) => (x: number) => v * interpolate(x / FPS, [0, kecepatan, b - a - kecepatan, b - a], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const FilmSinden: React.FC = () => {
  const f = useCurrentFrame();
  const T = f / FPS;
  aturLanskap(true);
  const baris = SUARA.find(([s, e]) => T >= s && T < e);
  const o = baris ? Math.min(ki(T, baris[0], baris[0] + 0.25), 1 - ki(T, baris[1] - 0.2, baris[1])) : 0;
  const akhirF = fr(AKHIR_ISI);
  return (
    <PaksaNiskala.Provider value={false}>
      <AbsoluteFill style={{ background: "#000" }}>
        {ADEGAN.map(([a, b, K], i) => (
          <Sequence key={i} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}>
            <Panggung>
              <Adegan mulai={a} K={K} />
            </Panggung>
          </Sequence>
        ))}
        <TransisiKelir T={T} />
        <Sequence durationInFrames={fr(4.4)}>
          <JudulPembuka />
        </Sequence>
        {baris ? <Subjudul teks={baris[2]} penutur="narasi" o={o} /> : null}
        <LogoPojok />
        <Backsound daftar={BISU_MUSIK ? [] : MUSIK} a={0} b={AKHIR_ISI} fps={FPS} redam={redam} />
        <Audio src={staticFile("wengi/sinden/vo-1.1x.wav")} volume={(x) => (BISU_VO ? 0 : VOL_VO) * interpolate(x / FPS, [BISU_PEMICU[0] - 0.1, BISU_PEMICU[0], BISU_PEMICU[1] - 0.1, BISU_PEMICU[1]], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        {AMBIEN.map(([a, b, berkas, v], i) => (
          <Sequence key={`a${i}`} from={fr(a)} durationInFrames={Math.max(1, fr(b) - fr(a))}>
            <Audio loop src={staticFile(berkas)} volume={(x) => (BISU_MUSIK ? 0 : dalam(a, b, v * (berkas.includes("gamelan") ? redam(a + x / FPS) : 1), berkas.includes("ramai") && a === 314.1 ? 0.04 : 1.2)(x))} />
          </Sequence>
        ))}
        {BUNYI.map(([w, berkas, v, dur], i) => (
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

export const DURASI_SINDEN = fr(AKHIR_ISI) + fr(DETIK_KARTU);
export const FilmSindenComposition = () => <Composition id="Wengi-Sinden-Film" component={FilmSinden} durationInFrames={DURASI_SINDEN} fps={FPS} width={1920} height={1080} />;
export { JUDUL };
