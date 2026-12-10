import React from "react";
import { AbsoluteFill, Audio, Composition, getInputProps, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { JudulKecil, KartuTeks, Panggung, Subjudul } from "../panggung";
import { Backsound } from "../musik";
import { FooterSosmed, LogoPojok, PaksaNiskala } from "../branding";
import { KartuFollow } from "./FollowKartu";
import { aturLanskap, ki } from "../tali/cerita";
import { BenangTepi, TransisiTorak } from "./Bagian1";
import { AKHIR_KIDUNG3, BATAS_K3, BUNYI_K3, CeritaKidung3, GAMELAN_K3, MUSIK_K3, NASKAH3, OFS3, PEMICU3, T_BERHENTI3, T_HANTAM3, UCAPAN3 } from "./cerita3";
import { JUDUL_KIDUNG } from "./cerita1";

// Kidung Penenun Nyawa Bagian 3 (portrait). Mix mengikuti standar horor-siluet (narasi ±-25,5 LUFS-M, musik ±10 dB di bawahnya,
// ducking 55%). VO: public/kidung/vo3-final-v1.wav. Alat ukur: --props='{"bisuVO":true}' / '{"bisuVO":true,"bisuMusik":true}'.
// Ajakan follow: BUKAN lewat narasi dan TANPA jeda; kartu FOLLOW di tengah layar muncul di atas cerita yang tetap berjalan + bunyi notifikasi lembut.
const BISU_VO = Boolean((getInputProps() as { bisuVO?: boolean }).bisuVO);
const BISU_MUSIK = Boolean((getInputProps() as { bisuMusik?: boolean }).bisuMusik);
const FPS = 30;
const KARTU_BERSAMBUNG = 3.0;
const fr = (T: number) => Math.round(T * FPS);
const rentang = (a: number, b: number) => ({ from: fr(a), durationInFrames: Math.max(1, fr(b) - fr(a)) });
const VOL_VO = 0.65;
const GAIN_MUSIK = 0.75;
const GAIN_AMBIEN = 1.3;
const redamMusik = (T: number) => UCAPAN3.reduce((m, [s, e]) => Math.min(m, 1 - 0.55 * ki(T, s - 0.3, s) * (1 - ki(T, e, e + 0.5))), 1);
// kalimat pemicu dibisukan (detik berkas VO = T - OFS3; akhir baris subtitle = akhir kata + 0,25)
const BISU_PEMICU = [PEMICU3[0] - OFS3 - 0.05, PEMICU3[0] - OFS3, PEMICU3[1] - OFS3 - 0.25, PEMICU3[1] - OFS3 - 0.2];

const T_FOLLOW = 9.2;

export const IsiKidung3: React.FC = () => {
  const { width, height } = useVideoConfig();
  aturLanskap(width > height);
  const f = useCurrentFrame();
  const T = f / FPS;
  const baris = NASKAH3.find(([s, e]) => T >= s && T < e && s !== PEMICU3[0]);
  const o = baris ? Math.min(ki(T, baris[0], baris[0] + 0.3), 1 - ki(T, baris[1] - 0.25, baris[1])) : 0;
  const durF = fr(AKHIR_KIDUNG3);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Panggung>
        <CeritaKidung3 T={T} />
      </Panggung>
      <JudulKecil teks={JUDUL_KIDUNG} />
      {baris ? <Subjudul teks={baris[2]} penutur="narasi" o={o} /> : null}
      <LogoPojok />
      <FooterSosmed />
      <BenangTepi T={T} akhir={AKHIR_KIDUNG3} awal={8} />
      <TransisiTorak T={T} batas={BATAS_K3} />
      <Backsound daftar={BISU_MUSIK ? [] : MUSIK_K3.map(([a, b, n, v]) => [a, b, n, Math.min(1, v * GAIN_MUSIK)] as typeof MUSIK_K3[number])} a={0} b={AKHIR_KIDUNG3} fps={FPS} redam={redamMusik} />
      {GAMELAN_K3.map(([a, b, berkas, v], i) => (
        <Sequence key={`g${i}`} {...rentang(a, b)}>
          <Audio src={staticFile(berkas)} volume={(x) => (BISU_MUSIK ? 0 : v) * redamMusik(a + x / FPS) * interpolate(x / FPS, [0, 1.2, b - a - 1.2, b - a], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
        </Sequence>
      ))}
      <Sequence from={fr(OFS3)}>
        <Audio src={staticFile("kidung/vo3-final-v1.wav")} volume={(x) => (BISU_VO ? 0 : VOL_VO) * interpolate(x / FPS, BISU_PEMICU, [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(0, 52.6)}>
        <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.06 * interpolate(x / FPS, [0, 2, 50, 52.6], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(54.5, T_BERHENTI3)}>
        <Audio loop src={staticFile("kubo-sfx/jangkrik.wav")} volume={(x) => 0.018 * GAIN_AMBIEN * interpolate(x / FPS, [0, 2, T_BERHENTI3 - 54.5 - 1, T_BERHENTI3 - 54.5], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(90, T_BERHENTI3)}>
        <Audio loop src={staticFile("horor/drone.wav")} volume={(x) => GAIN_AMBIEN * interpolate(x / FPS, [0, 6, T_BERHENTI3 - 90 - 1.2, T_BERHENTI3 - 90], [0, 0.04, 0.1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(T_HANTAM3 + 3, 167.5)}>
        <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.05 * interpolate(x / FPS, [0, 3, 167.5 - T_HANTAM3 - 3 - 1.5, 167.5 - T_HANTAM3 - 3], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      <Sequence {...rentang(178.8, AKHIR_KIDUNG3)}>
        <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.05 * interpolate(x / FPS, [0, 2, AKHIR_KIDUNG3 - 178.8 - 1.5, AKHIR_KIDUNG3 - 178.8], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      {BUNYI_K3.map(([w, berkas, v, dur], i) => (
        <Sequence key={i} from={fr(w)} durationInFrames={dur ? fr(dur) : Math.max(1, durF - fr(w))}>
          <Audio src={staticFile(berkas.includes(".") ? berkas : `${berkas}.wav`)} volume={dur ? (x) => v * interpolate(x / FPS, [0, dur - 0.9, dur], [1, 1, 0], { extrapolateRight: "clamp" }) : v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const HookKidung3: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0, 0.5), 1 - ki(t, 2.2, 3.0));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `rgba(0,0,0,${0.5 * o})` }}>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 30, letterSpacing: 10, color: "rgba(232,214,180,0.75)" }}>BAGIAN 3 · MALAM RUKIAH</div>
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 104, lineHeight: 1.0, letterSpacing: 10, color: "#efe2c6", textShadow: "0 0 30px rgba(240,170,80,0.4)", marginTop: 12, textAlign: "center" }}>KIDUNG<br />PENENUN NYAWA</div>
    </AbsoluteFill>
  );
};

// merek = "wengi" (TikTok, sampai nama akun TikTok diganti) atau "niskala" (YouTube). Isi video sama persis; hanya logo pojok dan footer.
export const BagianKidung3: React.FC<{ merek?: "wengi" | "niskala" }> = ({ merek = "wengi" }) => {
  const isiF = fr(AKHIR_KIDUNG3);
  const f = useCurrentFrame();
  return (
    <PaksaNiskala.Provider value={merek === "niskala"}>
      <AbsoluteFill style={{ background: "#000" }}>
        <Sequence durationInFrames={isiF}>
          <IsiKidung3 />
          <HookKidung3 />
          <KartuFollow mulai={T_FOLLOW} />
        </Sequence>
        <Sequence from={isiF}>
          <KartuTeks k={(f - isiF) / FPS} dur={KARTU_BERSAMBUNG} atas={JUDUL_KIDUNG} utama="BERSAMBUNG..." bawah="Bagian 4: KAIN TERAKHIR" />
        </Sequence>
      </AbsoluteFill>
    </PaksaNiskala.Provider>
  );
};

export const DURASI_KIDUNG3 = fr(AKHIR_KIDUNG3) + fr(KARTU_BERSAMBUNG);

export const KidungComposition3 = () => (
  <Composition id="HororKidung-Bagian3" component={BagianKidung3} durationInFrames={DURASI_KIDUNG3} fps={FPS} width={1080} height={1920} />
);
