import React from "react";
import { AbsoluteFill, Audio, Composition, getInputProps, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { JudulKecil, KartuTeks, Panggung, Subjudul } from "../panggung";
import { Backsound } from "../musik";
import type { PotonganMusik } from "../musik";
import { FooterSosmed, LogoPojok, PaksaNiskala } from "../branding";
import { aturLanskap, ki } from "../tali/cerita";
import { BenangTepi, TransisiTorak } from "./Bagian1";
import { KartuFollow } from "./FollowKartu";
import { JUDUL_KIDUNG } from "./cerita1";
import { AKHIR_KIDUNG4, BATAS_K4, BISU_TEK4, BUNYI_K4, CeritaKidung4, GAMELAN_K4, MUSIK_K4, NASKAH4, OFS4, T_BERHENTI4, T_HANTAM4, UCAPAN4 } from "./cerita4";
import { AKHIR_KIDUNG5, BATAS_K5, BUNYI_K5, CeritaKidung5, GAMELAN_K5, MUSIK_K5, NASKAH5, OFS5, PEMICU5, T_BERHENTI5, T_HANTAM5, UCAPAN5 } from "./cerita5";

// Kidung Penenun Nyawa Bagian 4 dan 5 (portrait). Satu rekaman panjang user dipotong di "Sebelum terlambat!" (alat/rakit_kidung_bagian45.py).
// Mix mengikuti standar horor-siluet (narasi ±-25,5 LUFS-M, musik ±10 dB di bawahnya, ducking 55%). Alat ukur: --props='{"bisuVO":true}' / '{"bisuMusik":true}'.
// Ajakan follow: Bagian 4 satu kali di awal, Bagian 5 di kartu TAMAT (visual + SFX, bukan narasi). Untuk episode berikutnya: beberapa kali, mengajak nonton versi lengkap di YouTube (youtube: true).
const BISU_VO = Boolean((getInputProps() as { bisuVO?: boolean }).bisuVO);
const BISU_MUSIK = Boolean((getInputProps() as { bisuMusik?: boolean }).bisuMusik);
const FPS = 30;
const KARTU_AKHIR = 3.0;
const KARTU_TAMAT = 5.4; // kartu TAMAT lebih lama agar kartu follow muncul sesudah cerita selesai
const fr = (T: number) => Math.round(T * FPS);
const rentang = (a: number, b: number) => ({ from: fr(a), durationInFrames: Math.max(1, fr(b) - fr(a)) });
const VOL_VO = 0.65;
const GAIN_MUSIK = 0.75;
const GAIN_AMBIEN = 1.3;

export type Konfig = {
  no: 4 | 5;
  judul: string;
  nama: string;
  Cerita: React.FC<{ T: number }>;
  naskah: [number, number, string][];
  ucapan: [number, number][];
  ofs: number;
  akhir: number;
  batas: number[];
  musik: PotonganMusik[];
  gamelan: [number, number, string, number][];
  bunyi: [number, string, number, number?][];
  vo: string;
  tHantam: number;
  tBerhenti: number;
  bisu: [number, number][]; // jendela T yang dibisukan dari narasi (kalimat pemicu), dalam T
  sembunyi: (teks: string, s: number) => boolean; // baris subtitle yang disembunyikan
  kartu: { utama: string; bawah?: string };
  kartuDurasi: number;
  follow: { mulai: number; di: "isi" | "kartu"; teks?: string; geserY?: number; tombol?: [string, string]; youtube?: boolean }[]; // youtube: true = ajakan ke versi lengkap di YouTube (untuk episode berikutnya)
  ambienMalam: [number, number][]; // [mulai, selesai] angin malam
  jangkrik: [number, number][];
  drone: [number, number];
};

export const K4: Konfig = {
  no: 4, judul: "KEJAR-KEJARAN", nama: "BAGIAN 4 · KEJAR-KEJARAN", Cerita: CeritaKidung4, naskah: NASKAH4, ucapan: UCAPAN4, ofs: OFS4, akhir: AKHIR_KIDUNG4, batas: BATAS_K4,
  musik: MUSIK_K4, gamelan: GAMELAN_K4, bunyi: BUNYI_K4, vo: "kidung/vo4-final-v1.wav", tHantam: T_HANTAM4, tBerhenti: T_BERHENTI4,
  bisu: [BISU_TEK4], sembunyi: (teks) => teks === "Tek.",
  kartu: { utama: "BERSAMBUNG...", bawah: "Bagian 5: KAIN TERAKHIR (TAMAT)" }, kartuDurasi: KARTU_AKHIR,
  follow: [{ mulai: 9.2, di: "isi" }],
  ambienMalam: [[0, T_BERHENTI4]], jangkrik: [[25, T_BERHENTI4]], drone: [99, T_BERHENTI4],
};
export const K5: Konfig = {
  no: 5, judul: "KAIN TERAKHIR", nama: "BAGIAN 5 · KAIN TERAKHIR", Cerita: CeritaKidung5, naskah: NASKAH5, ucapan: UCAPAN5, ofs: OFS5, akhir: AKHIR_KIDUNG5, batas: BATAS_K5,
  musik: MUSIK_K5, gamelan: GAMELAN_K5, bunyi: BUNYI_K5, vo: "kidung/vo5-final-v1.wav", tHantam: T_HANTAM5, tBerhenti: T_BERHENTI5,
  bisu: [[PEMICU5[0] - 0.05, PEMICU5[1] - 0.25]], sembunyi: (_t, s) => s === PEMICU5[0],
  kartu: { utama: "TAMAT" }, kartuDurasi: KARTU_TAMAT,
  follow: [{ mulai: 0.5, di: "kartu", teks: "Ikuti untuk kisah horor berikutnya", geserY: 420 }],
  ambienMalam: [[5, T_BERHENTI5], [T_HANTAM5 + 3, 114.0], [192.0, AKHIR_KIDUNG5]], jangkrik: [[155, 197], [196, AKHIR_KIDUNG5 - 2]], drone: [40, T_BERHENTI5],
};

export const Isi: React.FC<{ k: Konfig }> = ({ k }) => {
  const { width, height } = useVideoConfig();
  aturLanskap(width > height);
  const f = useCurrentFrame();
  const T = f / FPS;
  const redam = (X: number) => k.ucapan.reduce((m, [s, e]) => Math.min(m, 1 - 0.55 * ki(X, s - 0.3, s) * (1 - ki(X, e, e + 0.5))), 1);
  const baris = k.naskah.find(([s, e, tk]) => T >= s && T < e && !k.sembunyi(tk, s));
  const o = baris ? Math.min(ki(T, baris[0], baris[0] + 0.3), 1 - ki(T, baris[1] - 0.25, baris[1])) : 0;
  const durF = fr(k.akhir);
  // narasi: jendela bisu (kalimat pemicu) dalam detik berkas VO = T - ofs; tiap jendela diberi ramp 50 ms
  const bisuVO = (x: number) => {
    const v = x / FPS;
    let g = 1;
    for (const [a, b] of k.bisu) g = Math.min(g, 1 - ki(v, a - k.ofs - 0.05, a - k.ofs) * (1 - ki(v, b - k.ofs, b - k.ofs + 0.05)));
    return g;
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Panggung>
        <k.Cerita T={T} />
      </Panggung>
      <JudulKecil teks={JUDUL_KIDUNG} />
      {baris ? <Subjudul teks={baris[2]} penutur="narasi" o={o} /> : null}
      <LogoPojok />
      <FooterSosmed />
      <BenangTepi T={T} akhir={k.akhir} awal={no(k)} />
      <TransisiTorak T={T} batas={k.batas} />
      <Backsound daftar={BISU_MUSIK ? [] : k.musik.map(([a, b, n, v]) => [a, b, n, Math.min(1, v * GAIN_MUSIK)] as PotonganMusik)} a={0} b={k.akhir} fps={FPS} redam={redam} />
      {k.gamelan.map(([a, b, berkas, v], i) => (
        <Sequence key={`g${i}`} {...rentang(a, b)}>
          <Audio src={staticFile(berkas)} volume={(x) => (BISU_MUSIK ? 0 : v) * redam(a + x / FPS) * interpolate(x / FPS, [0, 1.2, b - a - 1.2, b - a], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
        </Sequence>
      ))}
      <Sequence from={fr(k.ofs)}>
        <Audio src={staticFile(k.vo)} volume={(x) => (BISU_VO ? 0 : VOL_VO) * bisuVO(x)} />
      </Sequence>
      {k.ambienMalam.map(([a, b], i) => (
        <Sequence key={`a${i}`} {...rentang(a, b)}>
          <Audio loop src={staticFile("horor/angin-lembut.wav")} volume={(x) => 0.06 * interpolate(x / FPS, [0, 2, b - a - 1.5, b - a], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
        </Sequence>
      ))}
      {k.jangkrik.map(([a, b], i) => (
        <Sequence key={`j${i}`} {...rentang(a, b)}>
          <Audio loop src={staticFile("kubo-sfx/jangkrik.wav")} volume={(x) => 0.018 * GAIN_AMBIEN * interpolate(x / FPS, [0, 2, b - a - 1, b - a], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
        </Sequence>
      ))}
      <Sequence {...rentang(k.drone[0], k.drone[1])}>
        <Audio loop src={staticFile("horor/drone.wav")} volume={(x) => GAIN_AMBIEN * interpolate(x / FPS, [0, 6, k.drone[1] - k.drone[0] - 1.2, k.drone[1] - k.drone[0]], [0, 0.04, 0.1, 0], { extrapolateRight: "clamp" })} />
      </Sequence>
      {k.bunyi.map(([w, berkas, v, dur], i) => (
        <Sequence key={i} from={fr(w)} durationInFrames={dur ? fr(dur) : Math.max(1, durF - fr(w))}>
          <Audio src={staticFile(berkas.includes(".") ? berkas : `${berkas}.wav`)} volume={dur ? (x) => v * interpolate(x / FPS, [0, dur - 0.9, dur], [1, 1, 0], { extrapolateRight: "clamp" }) : v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
const no = (k: Konfig) => (k.no === 4 ? 12 : 16);

const Hook: React.FC<{ k: Konfig }> = ({ k }) => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0, 0.5), 1 - ki(t, 2.2, 3.0));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `rgba(0,0,0,${0.5 * o})` }}>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 30, letterSpacing: 10, color: "rgba(232,214,180,0.75)" }}>{k.nama}</div>
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 104, lineHeight: 1.0, letterSpacing: 10, color: "#efe2c6", textShadow: "0 0 30px rgba(240,170,80,0.4)", marginTop: 12, textAlign: "center" }}>KIDUNG<br />PENENUN NYAWA</div>
    </AbsoluteFill>
  );
};

// merek = "wengi" (TikTok) atau "niskala" (YouTube). Isi video sama persis; hanya logo pojok dan footer.
const Bagian: React.FC<{ k: Konfig; merek: "wengi" | "niskala" }> = ({ k, merek }) => {
  const isiF = fr(k.akhir);
  const f = useCurrentFrame();
  return (
    <PaksaNiskala.Provider value={merek === "niskala"}>
      <AbsoluteFill style={{ background: "#000" }}>
        <Sequence durationInFrames={isiF}>
          <Isi k={k} />
          <Hook k={k} />
          {k.follow.filter((a) => a.di === "isi").map((a, i) => <KartuFollow key={i} youtube={a.youtube} mulai={a.mulai} teks={a.teks} geserY={a.geserY} tombol={a.tombol} />)}
        </Sequence>
        <Sequence from={isiF}>
          <KartuTeks k={(f - isiF) / FPS} dur={k.kartuDurasi} atas={k.no === 5 ? "KISAH INI FIKSI" : JUDUL_KIDUNG} utama={k.kartu.utama} bawah={k.kartu.bawah} />
          {k.follow.filter((a) => a.di === "kartu").map((a, i) => <KartuFollow key={i} youtube={a.youtube} mulai={a.mulai} durasi={k.kartuDurasi - 0.6} teks={a.teks} geserY={a.geserY} tombol={a.tombol} />)}
        </Sequence>
      </AbsoluteFill>
    </PaksaNiskala.Provider>
  );
};

export const BagianKidung4: React.FC<{ merek?: "wengi" | "niskala" }> = ({ merek = "wengi" }) => <Bagian k={K4} merek={merek} />;
export const BagianKidung5: React.FC<{ merek?: "wengi" | "niskala" }> = ({ merek = "wengi" }) => <Bagian k={K5} merek={merek} />;

export const KidungComposition45 = () => (
  <>
    <Composition id="HororKidung-Bagian4" component={BagianKidung4} durationInFrames={fr(AKHIR_KIDUNG4) + fr(KARTU_AKHIR)} fps={FPS} width={1080} height={1920} />
    <Composition id="HororKidung-Bagian5" component={BagianKidung5} durationInFrames={fr(AKHIR_KIDUNG5) + fr(KARTU_TAMAT)} fps={FPS} width={1080} height={1920} />
  </>
);
