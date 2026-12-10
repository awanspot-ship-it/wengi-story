import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LambangNiskalaKecil, LambangWengi, NAMA_CHANNEL, NAMA_NISKALA, PaksaNiskala } from "../branding";
import { ki } from "../tali/cerita";

// KARTU FOLLOW (dipakai di Kidung Bagian 3, 4, 5): muncul di tengah layar (atau digeser dengan geserY) di atas cerita yang TETAP BERJALAN,
// latar sedikit meredup, jari menekan, tombol berubah jadi "DIIKUTI", bunyi notifikasi lembut, lalu hilang pelan.
// Waktu mengikuti Sequence induknya (frame lokal): mulai = detik muncul, durasi = lama tampil.
const FPS = 30;
export const KartuFollow: React.FC<{ mulai: number; durasi?: number; teks?: string; geserY?: number; youtube?: boolean; tombol?: [string, string] }> = ({ mulai, durasi = 4.6, teks = "Jangan ketinggalan lanjutannya", geserY = 0, youtube = false, tombol }) => {
  const t = useCurrentFrame() / FPS - mulai;
  const nis = React.useContext(PaksaNiskala); // nama channel YouTube sama dengan TikTok (WENGI)
  const [awal, sudahTeks] = tombol ?? (youtube ? (["TONTON", "▶ DI YOUTUBE"] as [string, string]) : (["IKUTI", "✓ DIIKUTI"] as [string, string]));
  return (
    <>
      <Sequence from={Math.round((mulai + 1.6) * FPS)} durationInFrames={FPS}>
        <Audio src={staticFile("horor/tali/ui-follow.wav")} volume={0.35} />
      </Sequence>
      {t < 0 || t > durasi ? null : (() => {
        const masuk = ki(t, 0, 0.5);
        const keluar = 1 - ki(t, durasi - 0.6, durasi);
        const o = Math.min(masuk, keluar);
        const tekan = ki(t, 1.5, 1.6) * (1 - ki(t, 1.65, 1.8));
        const sudah = t >= 1.6;
        const jari = ki(t, 0.7, 1.45) * (1 - ki(t, 2.0, 2.4));
        const m = ki(t, 0.7, 1.45);
        return (
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, pointerEvents: "none" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: `calc(38% + ${geserY}px)`, height: 360, background: `linear-gradient(180deg, rgba(6,2,8,0) 0%, rgba(6,2,8,${0.55 * o}) 30%, rgba(6,2,8,${0.55 * o}) 70%, rgba(6,2,8,0) 100%)` }} />
            <div style={{ transform: `translateY(${-60 + geserY}px) scale(${0.94 + 0.06 * masuk})`, display: "flex", alignItems: "center", gap: 24, padding: "20px 26px", borderRadius: 90, background: "rgba(24,6,12,0.92)", border: "3px solid rgba(196,154,74,0.75)", boxShadow: "0 14px 50px rgba(0,0,0,0.7)" }}>
              {nis ? <LambangNiskalaKecil ukuran={104} /> : <LambangWengi ukuran={104} />}
              <div style={{ lineHeight: 1.1 }}>
                <div style={{ fontFamily: "Anton, sans-serif", fontSize: 58, letterSpacing: 6, color: "#efe2c6" }}>{nis ? NAMA_NISKALA : NAMA_CHANNEL}</div>
                <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 500, fontSize: 23, color: "rgba(232,214,180,0.85)" }}>{teks}</div>
              </div>
              <div style={{ position: "relative" }}>
                <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, letterSpacing: 2, padding: "18px 32px", borderRadius: 60, color: sudah ? "#efe2c6" : "#fff", background: sudah ? "rgba(255,255,255,0.14)" : "#b3141c", border: sudah ? "3px solid rgba(239,226,198,0.55)" : "3px solid #b3141c", transform: `scale(${1 - 0.08 * tekan})` }}>
                  {sudah ? sudahTeks : awal}
                </div>
                <div style={{ position: "absolute", right: 30, top: 30, width: 66, height: 66, borderRadius: 33, background: "rgba(255,255,255,0.35)", border: "3px solid rgba(255,255,255,0.75)", opacity: jari, transform: `translate(${(1 - m) * 120}px, ${(1 - m) * 100}px) scale(${1 - 0.25 * tekan})` }} />
              </div>
            </div>
          </AbsoluteFill>
        );
      })()}
    </>
  );
};
