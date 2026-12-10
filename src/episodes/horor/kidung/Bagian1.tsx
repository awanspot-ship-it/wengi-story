import React from "react";
import { AbsoluteFill, Audio, Composition, getInputProps, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { JudulKecil, KartuTeks, Panggung, Subjudul, usePanggung } from "../panggung";
import { Backsound } from "../musik";
import { FooterSosmed, LogoPojok, PaksaNiskala } from "../branding";
import { aturLanskap, ki } from "../tali/cerita";
import { BENANG } from "./aset";
import { AKHIR_KIDUNG1, BATAS_K1, BUNYI_K1, GAMELAN_K1, CeritaKidung1, JUDUL_KIDUNG, MUSIK_K1, NASKAH1, OFS1, PEMICU1, T_BERHENTI1, T_HANTAM1, UCAPAN1 } from "./cerita1";

// Kidung Penenun Nyawa Bagian 1 (portrait, logo WENGI). Mix mengikuti standar horor-siluet (narasi ±-25,5 LUFS-M,
// musik ±10 dB di bawahnya dengan ducking 55%, ambience ≤ -40). VO: public/kidung/vo1-final-v1.wav (hening jumpscare sudah disisipkan).
// Alat ukur: --props='{"bisuVO":true}' / '{"bisuVO":true,"bisuMusik":true}'.
const BISU_VO = Boolean((getInputProps() as { bisuVO?: boolean }).bisuVO);
const BISU_MUSIK = Boolean((getInputProps() as { bisuMusik?: boolean }).bisuMusik);
const FPS = 30;
const KARTU_BERSAMBUNG = 3.0;
const fr = (T: number) => Math.round(T * FPS);
const rentang = (a: number, b: number) => ({ from: fr(a), durationInFrames: Math.max(1, fr(b) - fr(a)) });
const VOL_VO = 0.65;
const GAIN_MUSIK = 0.75;
const GAIN_AMBIEN = 1.3;
const redamMusik = (T: number) => UCAPAN1.reduce((m, [s, e]) => Math.min(m, 1 - 0.55 * ki(T, s - 0.3, s) * (1 - ki(T, e, e + 0.5))), 1);
// kalimat pemicu dibisukan (detik berkas VO = T - OFS1; akhir baris subtitle = akhir kata + 0,25)
const BISU_PEMICU = [PEMICU1[0] - OFS1 - 0.05, PEMICU1[0] - OFS1, PEMICU1[1] - OFS1 - 0.19, PEMICU1[1] - OFS1 - 0.14];

// Transisi khas cerita: torak meluncur melintasi layar menarik benang merah; tirai kain gelap menutup lalu membuka adegan baru.
export const TransisiTorak: React.FC<{ T: number; batas?: number[]; kecuali?: number }> = ({ T, batas = BATAS_K1, kecuali = 147.5 }) => {
  const P = usePanggung();
  const b = batas.find((x) => x !== kecuali && Math.abs(T - x) < 0.35);
  if (b === undefined) return null;
  const u = (T - (b - 0.35)) / 0.7;
  const xs = (u < 0.5 ? u / 0.5 : (u - 0.5) / 0.5) * P.w;
  const [a0, a1] = u < 0.5 ? [0, xs] : [xs, P.w];
  const y = P.h * 0.5;
  return (
    <svg style={{ position: "absolute", left: P.x, top: P.y }} width={P.w} height={P.h}>
      <rect x={a0} y={0} width={Math.max(0, a1 - a0)} height={P.h} fill="#12050a" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={a0} y={(i * P.h) / 12} width={Math.max(0, a1 - a0)} height={3} fill="#2a0c12" />)}
      <line x1={0} y1={y} x2={xs} y2={y} stroke={BENANG} strokeWidth={4} />
      <path d={`M ${xs - 70} ${y} Q ${xs - 20} ${y - 20} ${xs + 60} ${y} Q ${xs - 20} ${y + 20} ${xs - 70} ${y} Z`} fill="#5a3418" stroke="#c49a4a" strokeWidth={2} />
    </svg>
  );
};

// Benang lungsi merah menjuntai di tepi layar, makin banyak seiring cerita (tanda tangan visual Kidung).
export const BenangTepi: React.FC<{ T: number; akhir?: number; awal?: number }> = ({ T, akhir = AKHIR_KIDUNG1, awal = 2 }) => {
  const P = usePanggung();
  const n = awal + Math.floor(8 * ki(T, 0, akhir));
  return (
    <svg style={{ position: "absolute", left: P.x, top: P.y, pointerEvents: "none" }} width={P.w} height={P.h}>
      {Array.from({ length: n }, (_, i) => {
        const kiri = i % 2 === 0;
        const k = Math.floor(i / 2);
        const x = kiri ? 14 + k * 16 : P.w - 14 - k * 16;
        const pj = P.h * (0.22 + 0.09 * ((i * 7) % 5));
        const g = Math.sin(T * 0.9 + i) * 6;
        return <path key={i} d={`M ${x} 0 Q ${x + g} ${pj * 0.5} ${x + g * 1.6} ${pj}`} stroke={BENANG} strokeWidth={2.5} fill="none" opacity={0.6} />;
      })}
    </svg>
  );
};

export const IsiKidung1: React.FC = () => {
  const { width, height } = useVideoConfig();
  aturLanskap(width > height);
  const f = useCurrentFrame();
  const T = f / FPS;
  const baris = NASKAH1.find(([s, e]) => T >= s && T < e && s !== PEMICU1[0]);
  const o = baris ? Math.min(ki(T, baris[0], baris[0] + 0.3), 1 - ki(T, baris[1] - 0.25, baris[1])) : 0;
  const durF = fr(AKHIR_KIDUNG1);
  const malam1 = [50.3, T_BERHENTI1] as const;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Panggung>
        <CeritaKidung1 T={T} />
      </Panggung>
      <BenangTepi T={T} />
      <TransisiTorak T={T} />
      <JudulKecil teks={JUDUL_KIDUNG} />
      {baris ? <Subjudul teks={baris[2]} penutur="narasi" o={o} /> : null}
      <LogoPojok />
      <FooterSosmed />
      <Backsound daftar={BISU_MUSIK ? [] : MUSIK_K1.map(([a, b, n, v]) => [a, b, n, Math.min(1, v * GAIN_MUSIK)] as typeof MUSIK_K1[number])} a={0} b={AKHIR_KIDUNG1} fps={FPS} redam={redamMusik} />
      {GAMELAN_K1.map(([a, b, berkas, v], i) => (
        <Sequence key={`g${i}`} {...rentang(a, b)}>
          <Audio src={staticFile(berkas)} volume={(x) => (BISU_MUSIK ? 0 : v) * redamMusik(a + x / FPS) * interpolate(x / FPS, [0, 1.2, b - a - 1.2, b - a], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
        </Sequence>
      ))}
      <Sequence from={fr(OFS1)}>
        <Audio src={staticFile("kidung/vo1-final-v1.wav")} volume={(x) => (BISU_VO ? 0 : VOL_VO) * interpolate(x / FPS, BISU_PEMICU, [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(malam1[0], malam1[1])}>
        <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.06 * interpolate(x / FPS, [0, 2, malam1[1] - malam1[0] - 1.5, malam1[1] - malam1[0]], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(malam1[0], malam1[1])}>
        <Audio loop src={staticFile("kubo-sfx/jangkrik.wav")} volume={(x) => 0.018 * GAIN_AMBIEN * interpolate(x / FPS, [0, 2, malam1[1] - malam1[0] - 1, malam1[1] - malam1[0]], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(110, T_BERHENTI1)}>
        <Audio loop src={staticFile("horor/drone.wav")} volume={(x) => GAIN_AMBIEN * interpolate(x / FPS, [0, 6, T_BERHENTI1 - 110 - 1.2, T_BERHENTI1 - 110], [0, 0.045, 0.12, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(T_HANTAM1 + 3, 174.3)}>
        <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.05 * interpolate(x / FPS, [0, 3], [0, 1], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(201.4, AKHIR_KIDUNG1)}>
        <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.05 * interpolate(x / FPS, [0, 2, AKHIR_KIDUNG1 - 201.4 - 1.2, AKHIR_KIDUNG1 - 201.4], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      {BUNYI_K1.map(([w, berkas, v, dur], i) => (
        <Sequence key={i} from={fr(w)} durationInFrames={dur ? fr(dur) : Math.max(1, durF - fr(w))}>
          <Audio src={staticFile(berkas.includes(".") ? berkas : `${berkas}.wav`)} volume={dur ? (x) => v * interpolate(x / FPS, [0, dur - 0.9, dur], [1, 1, 0], { extrapolateRight: "clamp" }) : v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const HookKidung1: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0, 0.5), 1 - ki(t, 2.2, 3.0));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `rgba(0,0,0,${0.5 * o})` }}>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 30, letterSpacing: 10, color: "rgba(232,214,180,0.75)" }}>BAGIAN 1 · KIDUNG TENGAH MALAM</div>
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 104, lineHeight: 1.0, letterSpacing: 10, color: "#efe2c6", textShadow: "0 0 30px rgba(240,170,80,0.4)", marginTop: 12, textAlign: "center" }}>KIDUNG<br />PENENUN NYAWA</div>
    </AbsoluteFill>
  );
};

// merek = "wengi" (TikTok, sampai nama akun TikTok diganti) atau "niskala" (YouTube). Isi video sama persis; hanya logo pojok dan footer.
export const BagianKidung1: React.FC<{ merek?: "wengi" | "niskala" }> = ({ merek = "wengi" }) => {
  const isiF = fr(AKHIR_KIDUNG1);
  const f = useCurrentFrame();
  return (
    <PaksaNiskala.Provider value={merek === "niskala"}>
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence durationInFrames={isiF}>
        <IsiKidung1 />
        <HookKidung1 />
      </Sequence>
      <Sequence from={isiF}>
        <KartuTeks k={(f - isiF) / FPS} dur={KARTU_BERSAMBUNG} atas={JUDUL_KIDUNG} utama="BERSAMBUNG..." bawah="Bagian 2: BAYANGAN DI DINDING" />
      </Sequence>
    </AbsoluteFill>
    </PaksaNiskala.Provider>
  );
};

export const DURASI_KIDUNG1 = fr(AKHIR_KIDUNG1) + fr(KARTU_BERSAMBUNG);

export const KidungComposition = () => (
  <>
    <Composition id="HororKidung-Bagian1" component={BagianKidung1} durationInFrames={DURASI_KIDUNG1} fps={FPS} width={1080} height={1920} />
    <Composition id="HororKidung-Bagian1-NISKALA" component={BagianKidung1} durationInFrames={DURASI_KIDUNG1} fps={FPS} width={1080} height={1920} defaultProps={{ merek: "niskala" as const }} />
  </>
);
