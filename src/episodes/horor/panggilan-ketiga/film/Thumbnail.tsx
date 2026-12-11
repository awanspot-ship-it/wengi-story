import React from "react";
import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import { ANTON, POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { Orang, SUMIRAH } from "../tokoh";
import { WajahKejut } from "../WajahKejut";

// Thumbnail Panggilan Ketiga, susunan sama dengan Kebun Cemara: kail huruf besar di kiri (merah, putih, kuning);
// kanan: wajah Laras dari dekat, Sumirah dengan lampu = satu-satunya cahaya hangat.
const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile("wengi/panggilan-ketiga/latar/L5_malam.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover", objectPosition: "70% 50%", transform: "scale(1.15)", filter: "brightness(1.05) contrast(1.15)" }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="bulan"><stop offset="0%" stopColor="#cfe0ff" stopOpacity={0.9} /><stop offset="45%" stopColor="#7f97d6" stopOpacity={0.45} /><stop offset="100%" stopColor="#7f97d6" stopOpacity={0} /></radialGradient>
          <radialGradient id="lampuHangat"><stop offset="0%" stopColor="#ffcf7a" stopOpacity={0.85} /><stop offset="100%" stopColor="#ff9d3a" stopOpacity={0} /></radialGradient>
        </defs>
        {/* wajah Laras (yang sama dengan jumpscare di film) memenuhi sisi kanan */}
        <circle cx={1330} cy={470} r={720} fill="url(#bulan)" />
        <g transform="translate(1335 560) rotate(-6) scale(1.22)">
          <WajahKejut buka={1} />
          <path d="M -200 -380 C -120 -560 130 -560 210 -380 C 90 -430 -80 -430 -200 -380 Z" fill="#05060a" />
        </g>
        <circle cx={1700} cy={820} r={420} fill="url(#lampuHangat)" style={{ mixBlendMode: "screen" }} />
        {/* Sumirah kecil di depannya, baru menoleh */}
        <Orang spek={SUMIRAH} pose={{ tangan: [58, -86], tangan2: [20, -92], pegang: "lampu", kepala: -10, condong: -10, bahu: 0.9 }} x={1810} y={1240} s={1.85} arah={-1} t={1.2} mulut={0.9} rim="#ffbf5a" rimDari={-1} rimTebal={6} redup={0.08} lampu={1} />
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,3,10,0.94) 0%, rgba(2,3,10,0.8) 32%, rgba(2,3,10,0.15) 52%, rgba(2,3,10,0) 60%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 68% 50%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.5) 100%)" }} />
      <div style={{ position: "absolute", left: 80, top: 105, width: 1100, transform: "rotate(-3deg)", transformOrigin: "left center" }}>
        <div style={{ display: "inline-block", fontFamily: ANTON, fontSize: 92, letterSpacing: 3, color: "#0b0508", background: "#ffd21f", padding: "2px 30px 8px", boxShadow: "0 8px 30px rgba(0,0,0,0.8)" }}>DIPANGGIL 3 KALI?</div>
        <div style={{ fontFamily: ANTON, fontSize: 300, lineHeight: 1.08, color: "#fff", marginTop: 26, WebkitTextStroke: "16px #07040a", paintOrder: "stroke fill", textShadow: "0 14px 40px rgba(0,0,0,0.9)" }}>JANGAN</div>
        <div style={{ fontFamily: ANTON, fontSize: 300, lineHeight: 1.08, color: "#ff2b20", WebkitTextStroke: "16px #07040a", paintOrder: "stroke fill", textShadow: "0 0 60px rgba(255,30,20,0.55)" }}>DIJAWAB!</div>
        <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 38, letterSpacing: 5, color: "#f4ecd8", marginTop: 14 }}>PANGGILAN KETIGA · HOROR DESA</div>
      </div>
      <div style={{ position: "absolute", right: 48, top: 40 }}>
        <MerekWengi tinggi={124} />
      </div>
    </AbsoluteFill>
  );
};

export const PanggilanKetigaThumbnailComposition = () => <Composition id="Wengi-PanggilanKetiga-Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1920} height={1080} />;
