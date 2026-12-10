import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ki } from "../tali/cerita";
import { IsiKidung1 } from "./Bagian1";
import { IsiKidung2 } from "./Bagian2";
import { IsiKidung3 } from "./Bagian3";
import { Isi, K4 } from "./Bagian45";

// YouTube Short "Kidung Penenun Nyawa" (portrait 1080x1920): potongan terbaik dari film, tanpa spoiler ending, ditutup ajakan menonton versi
// lengkap di YouTube WENGI STORY (visual + bunyi follow, muncul selagi suara masih berjalan). Tiap potongan memakai isi, VO, musik, dan SFX bagiannya
// sendiri: Sequence bertanda negatif menggeser garis waktu bagian itu sehingga frame 0 potongan = detik awal yang dipilih (waktu = T naskah bagian).
const FPS = 30;
const fr = (T: number) => Math.round(T * FPS);
type Potongan = { isi: React.ReactNode; mulai: number; dur: number };
type Konfig = { potongan: Potongan[]; total: number; ctaMulai: number; judul: { atas?: string; l1: string; l2: string } };

// Versi A (20 dtk): hook bayangan raksasa, bunyi alat tenun + kidung, dua bayangan di dinding.
const A: Konfig = {
  total: 20,
  ctaMulai: 16.0,
  judul: { l1: "KIDUNG", l2: "PENENUN NYAWA" },
  potongan: [
    { isi: <IsiKidung3 />, mulai: 119.4, dur: 5.5 }, // "Di dinding ruang tengah, bayangan hitam setinggi atap terbentang... jari-jarinya terlalu panjang."
    { isi: <IsiKidung1 />, mulai: 63.2, dur: 5.5 }, // Tek... tek... tek... + kidung dari gudang tenun
    { isi: <IsiKidung2 />, mulai: 56.6, dur: 9.0 }, // "ada dua bayangan di dinding... satu lagi berdiri tepat di belakangnya"
  ],
};
// Versi B (30 dtk): hook benang merah mengalir, bayangan menoleh, lebam lima jari, benang melilit pergelangan.
const B: Konfig = {
  total: 30,
  ctaMulai: 24.0,
  judul: { atas: "KIDUNG PENENUN NYAWA", l1: "YANG BERJANJI", l2: "HARUS MEMBAYAR" },
  potongan: [
    { isi: <Isi k={K4} />, mulai: 104.6, dur: 6.0 }, // "Bukan berlari. Merayap. Ratusan benang merah mengalir di tanah..."
    { isi: <IsiKidung2 />, mulai: 143.0, dur: 6.5 }, // "Bayangan itu... Kepala bayangan itu menoleh ke arahnya."
    { isi: <IsiKidung1 />, mulai: 173.3, dur: 5.0 }, // "Pagi harinya, bahunya biru lebam berbentuk lima jari."
    { isi: <IsiKidung3 />, mulai: 99.2, dur: 12.5 }, // "Benang merah merayap keluar dari kain putih itu, melilit pergelangan tangannya..."
  ],
};

const Judul: React.FC<{ j: Konfig["judul"] }> = ({ j }) => {
  const t = useCurrentFrame() / FPS;
  const o = Math.min(ki(t, 0.0, 0.4), 1 - ki(t, 2.4, 3.2));
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 280, opacity: o }}>
      {j.atas ? <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 34, letterSpacing: 10, color: "#e2b04a", textShadow: "0 2px 14px #000", marginBottom: 12 }}>{j.atas}</div> : null}
      <div style={{ fontFamily: "Anton, sans-serif", fontSize: 120, lineHeight: 1.0, letterSpacing: 8, color: "#efe2c6", textAlign: "center", textShadow: "0 0 36px rgba(0,0,0,0.9), 0 4px 0 #7a1418" }}>{j.l1}<br /><span style={{ color: "#e0242b" }}>{j.l2}</span></div>
    </AbsoluteFill>
  );
};

const Cta: React.FC<{ mulai: number }> = ({ mulai }) => {
  const t = useCurrentFrame() / FPS;
  const o = ki(t, mulai, mulai + 0.7);
  if (o <= 0) return null;
  const denyut = 1 + 0.015 * Math.sin((t - mulai) * 4);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: "rgba(4,2,6,0.7)" }}>
      <div style={{ transform: `scale(${denyut})`, textAlign: "center", padding: "0 50px" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 38, letterSpacing: 10, color: "#d8cdb6", textShadow: "0 2px 14px #000" }}>FILM LENGKAPNYA DI YOUTUBE</div>
        <div style={{ fontFamily: "Anton, sans-serif", fontSize: 168, lineHeight: 1.05, letterSpacing: 8, color: "#e2b04a", marginTop: 14, textShadow: "0 4px 28px #000" }}>WENGI STORY</div>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 46, color: "#f3e7cc", marginTop: 16, textShadow: "0 2px 16px #000" }}>Kidung Penenun Nyawa · 5 Bagian</div>
      </div>
    </AbsoluteFill>
  );
};

const Kilas: React.FC<{ di: number }> = ({ di }) => {
  const t = useCurrentFrame();
  const d = Math.abs(t - di);
  return d < 4 ? <AbsoluteFill style={{ background: "#000", opacity: 1 - d / 4 }} /> : null;
};

const ShortYT: React.FC<{ k: Konfig }> = ({ k }) => {
  const pos: number[] = [];
  let cur = 0;
  k.potongan.forEach((p) => {
    pos.push(cur);
    cur += fr(p.dur);
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {k.potongan.map((p, i) => (
        <Sequence key={i} from={pos[i]} durationInFrames={fr(p.dur)}>
          <Sequence from={-fr(p.mulai)}>{p.isi}</Sequence>
        </Sequence>
      ))}
      <Judul j={k.judul} />
      {pos.slice(1).map((a, i) => <Kilas key={i} di={a} />)}
      <Cta mulai={k.ctaMulai} />
      <Sequence from={fr(k.ctaMulai + 0.1)}>
        <Audio src={staticFile("horor/tali/ui-follow.wav")} volume={0.35} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const ShortYTKidung: React.FC = () => <ShortYT k={A} />;
export const ShortYTKidungB: React.FC = () => <ShortYT k={B} />;

export const ShortYTKidungComposition = () => (
  <>
    <Composition id="HororKidung-Short-YT" component={ShortYTKidung} durationInFrames={A.total * FPS} fps={FPS} width={1080} height={1920} />
    <Composition id="HororKidung-Short-YT-B" component={ShortYTKidungB} durationInFrames={B.total * FPS} fps={FPS} width={1080} height={1920} />
  </>
);
