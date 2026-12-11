import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, Img, staticFile } from "remotion";
import { POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { Laras } from "../Hantu";
import { Orang, SUMIRAH } from "../tokoh";

// Thumbnail Panggilan Ketiga, susunan sama dengan Kebun Cemara: judul serif besar di kiri, garis merah, kail berisi aturan;
// kanan: Laras jelas terlihat dari dekat, Sumirah dengan lampu = satu-satunya cahaya hangat.
const SERIF = "LoraJudul";
let fontSiap = false;
const pakaiSerif = () => {
  if (fontSiap || typeof FontFace === "undefined") return;
  fontSiap = true;
  const h = delayRender("font judul thumbnail");
  new FontFace(SERIF, `url(${staticFile("fonts/Lora-Variable.ttf")}) format("truetype")`, { weight: "400 700" })
    .load()
    .then((f) => { document.fonts.add(f); continueRender(h); })
    .catch(() => continueRender(h));
};

const Thumbnail: React.FC = () => {
  pakaiSerif();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile("wengi/panggilan-ketiga/latar/L5_malam.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover", objectPosition: "70% 50%", transform: "scale(1.15)", filter: "brightness(1.35) contrast(1.1)" }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="bulan"><stop offset="0%" stopColor="#cfe0ff" stopOpacity={0.9} /><stop offset="45%" stopColor="#7f97d6" stopOpacity={0.45} /><stop offset="100%" stopColor="#7f97d6" stopOpacity={0} /></radialGradient>
          <radialGradient id="lampuHangat"><stop offset="0%" stopColor="#ffcf7a" stopOpacity={0.85} /><stop offset="100%" stopColor="#ff9d3a" stopOpacity={0} /></radialGradient>
        </defs>
        {/* cahaya pucat di belakang Laras supaya bentuknya terbaca */}
        <circle cx={1190} cy={430} r={600} fill="url(#bulan)" />
        {(() => {
          const L = (warna: string, dx = 0) => <Laras x={1175 + dx} y={1250} s={3.35} arah={1} t={1.2} leher={0.22} raih={0.62} mode="bayangan" warna={warna} />;
          return <>{L("#bcd2ff", -9)}{L("#04050a")}{L("#04050a")}</>;
        })()}
        <circle cx={1580} cy={640} r={430} fill="url(#lampuHangat)" style={{ mixBlendMode: "screen" }} />
        {/* mata dan gelang merah di atas siluet */}
        {([[1314, 216, 11], [1346, 220, 8]] as const).map(([cx, cy, r]) => (
          <g key={cx}><circle cx={cx} cy={cy} r={r * 3} fill="#e8f6ff" opacity={0.25} /><circle cx={cx} cy={cy} r={r} fill="#f4fcff" /></g>
        ))}
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={1458 - i * 5} cy={691 + i * 12.5} r={10} fill="#e0262b" />)}
        <Orang spek={SUMIRAH} pose={{ tangan: [58, -86], tangan2: [20, -92], pegang: "lampu", kepala: -6, condong: -8, bahu: 0.8 }} x={1790} y={1215} s={2.55} arah={-1} t={1.2} mulut={0.7} rim="#ffbf5a" rimDari={-1} rimTebal={6} redup={0.08} lampu={1} />
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,3,10,0.94) 0%, rgba(2,3,10,0.8) 32%, rgba(2,3,10,0.15) 52%, rgba(2,3,10,0) 60%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 68% 50%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.5) 100%)" }} />
      <div style={{ position: "absolute", left: 92, top: 150, width: 960 }}>
        <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: "#ffbf5a" }}>DESA KARANGSARI</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 192, lineHeight: 1, color: "#f4ecd8", marginTop: 18, textShadow: "0 6px 30px rgba(0,0,0,0.95)" }}>
          <div>Panggilan</div>
          <div>Ketiga</div>
        </div>
        <div style={{ width: 150, height: 8, background: "#c0392b", marginTop: 34, borderRadius: 2 }} />
        <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: 56, lineHeight: 1.25, color: "#f4ecd8", marginTop: 30, textShadow: "0 3px 16px rgba(0,0,0,0.95)" }}>
          <div>Dipanggil tiga kali?</div>
          <div>Jangan dijawab.</div>
        </div>
      </div>
      <div style={{ position: "absolute", right: 48, top: 40 }}>
        <MerekWengi tinggi={124} />
      </div>
    </AbsoluteFill>
  );
};

export const PanggilanKetigaThumbnailComposition = () => <Composition id="Wengi-PanggilanKetiga-Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1920} height={1080} />;
