import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { ANTON, POPPINS } from "../../shared/theme";

// Panggung parametrik untuk seri horor siluet. Adegan selalu digambar di dunia 1920x1080 (SVG); panggung memotongnya
// sesuai kanvas:
// - portrait 1080x1920: panggung di bagian atas (±60%), subtitle di area hitam di bawahnya, judul kecil di paling atas;
// - landscape 1920x1080: panggung penuh layar, subtitle di bawah di atas gradasi gelap.
// Potongan portrait mengikuti `fokus` (x dunia yang harus terlihat, bawaan tengah 960).
export const DUNIA_W = 1920;
export const DUNIA_H = 1080;

export const usePanggung = () => {
  const { width, height } = useVideoConfig();
  const lanskap = width > height;
  const kotak = lanskap ? { x: 0, y: 0, w: width, h: height } : { x: 0, y: 170, w: width, h: Math.round(width * 1.07) };
  return { lanskap, width, height, ...kotak };
};

export const Panggung: React.FC<{ fokus?: number; children: React.ReactNode }> = ({ fokus = DUNIA_W / 2, children }) => {
  const P = usePanggung();
  const vw = (DUNIA_H * P.w) / P.h;
  const x0 = Math.max(0, Math.min(DUNIA_W - vw, fokus - vw / 2));
  return (
    <div style={{ position: "absolute", left: P.x, top: P.y, width: P.w, height: P.h, overflow: "hidden" }}>
      <svg width={P.w} height={P.h} viewBox={`${x0} 0 ${vw} ${DUNIA_H}`} preserveAspectRatio="xMidYMid slice">
        {children}
      </svg>
      {!P.lanskap ? (
        // tepi panggung melebur ke hitam di atas dan bawah
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 8%, rgba(0,0,0,0) 88%, rgba(0,0,0,0.95) 100%)" }} />
      ) : null}
    </div>
  );
};

// Judul kecil seri di atas (portrait) / pojok kiri atas (landscape).
export const JudulKecil: React.FC<{ teks: string }> = ({ teks }) => {
  const P = usePanggung();
  return (
    <div style={{ position: "absolute", left: P.lanskap ? 60 : 0, right: P.lanskap ? undefined : 0, top: P.lanskap ? 40 : 72, textAlign: P.lanskap ? "left" : "center", fontFamily: POPPINS, fontWeight: 600, fontSize: P.lanskap ? 26 : 30, letterSpacing: 10, color: "rgba(232,214,180,0.6)" }}>
      {teks}
    </div>
  );
};

export type Penutur = "narasi" | string;
// Satu baris subtitle: narasi putih; dialog berwarna kuning dengan nama penutur kecil di atasnya.
export const Subjudul: React.FC<{ teks: string; penutur: Penutur; o: number }> = ({ teks, penutur, o }) => {
  const P = usePanggung();
  const dialog = penutur !== "narasi";
  const kotak: React.CSSProperties = P.lanskap
    ? { position: "absolute", left: 220, right: 220, bottom: 60, textAlign: "center" }
    : { position: "absolute", left: 70, right: 70, top: P.y + P.h + 120, textAlign: "center" };
  return (
    <>
      {P.lanskap ? <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 280, background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.75) 100%)" }} /> : null}
      <div style={{ ...kotak, opacity: o }}>
        {dialog ? <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: P.lanskap ? 24 : 30, letterSpacing: 6, color: "#e8a84a", marginBottom: 8 }}>{penutur.toUpperCase()}</div> : null}
        <div style={{ fontFamily: POPPINS, fontWeight: 500, fontSize: P.lanskap ? 46 : 52, lineHeight: 1.35, color: dialog ? "#f2c27a" : "#f2ece0", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>{teks}</div>
      </div>
    </>
  );
};

// Kartu teks penuh layar (judul bagian, "bersambung", penutup) di atas latar hitam.
export const KartuTeks: React.FC<{ k: number; dur: number; atas?: string; utama: string; bawah?: string }> = ({ k, dur, atas, utama, bawah }) => {
  const P = usePanggung();
  const o = Math.min(interpolate(k, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }), interpolate(k, [dur - 0.5, dur], [1, 0], { extrapolateLeft: "clamp" }));
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center", opacity: o }}>
      {atas ? <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: P.lanskap ? 30 : 36, letterSpacing: 12, color: "rgba(232,214,180,0.6)", marginBottom: 18 }}>{atas}</div> : null}
      <div style={{ fontFamily: ANTON, fontSize: P.lanskap ? 120 : 112, letterSpacing: 12, color: "#efe2c6", textAlign: "center", lineHeight: 1.1, textShadow: "0 0 30px rgba(240,170,80,0.35)" }}>{utama}</div>
      {bawah ? <div style={{ fontFamily: POPPINS, fontWeight: 500, fontSize: P.lanskap ? 34 : 40, color: "#e8a84a", marginTop: 26, textAlign: "center", padding: "0 60px" }}>{bawah}</div> : null}
    </AbsoluteFill>
  );
};
