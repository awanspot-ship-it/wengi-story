// Thumbnail Penglaris: judul besar kiri, Karti ketakutan di kanan, Si Kecil menempel di bahunya,
// kelereng hijau di bawah. Pojok kanan bawah sengaja kosong (tempat durasi YouTube).
import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, staticFile } from "remotion";
import { POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { SiKecil } from "../SiKecil";
import { KARTI, Orang } from "../tokoh";
import { Kelereng } from "./efek";

const SERIF = "LoraJudul";
let fontSiap = false;
const pakaiSerif = () => {
  if (fontSiap || typeof FontFace === "undefined") return;
  fontSiap = true;
  const h = delayRender("font judul thumbnail");
  new FontFace(SERIF, `url(${staticFile("fonts/Lora-Variable.ttf")}) format("truetype")`, { weight: "400 700" })
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(h);
    })
    .catch(() => continueRender(h));
};

const Cahaya: React.FC<{ id: string; x: number; y: number; r: number; warna: string; o: number }> = ({ id, x, y, r, warna, o }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <radialGradient id={id}>
      <stop offset="0%" stopColor={warna} stopOpacity={o} />
      <stop offset="55%" stopColor={warna} stopOpacity={o * 0.4} />
      <stop offset="100%" stopColor={warna} stopOpacity={0} />
    </radialGradient>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

const Thumbnail: React.FC = () => {
  pakaiSerif();
  return (
    <AbsoluteFill style={{ background: "#05020f" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <image href={staticFile("wengi/penglaris/latar/L1_malamgelap_blur.jpg")} x={-420} y={-160} width={2900} height={1230} preserveAspectRatio="none" style={{ filter: "brightness(1.35) saturate(1.2)" }} />
        {/* cahaya merah di belakang: membuat dua sosok terbaca sebagai siluet */}
        <Cahaya id="t-merah" x={1500} y={430} r={880} warna="#ff2a14" o={0.85} />
        <Cahaya id="t-jingga" x={820} y={820} r={520} warna="#ff8a2a" o={0.35} />
        <Orang spek={KARTI} pose={{ condong: 6, kepala: 2, bahu: 0.9, tangan: [44, -96], tangan2: [36, -92] }} mimik={{ alis: 1, angkat: 0.7, mata: 1.5, buka: 0.6, senyum: -0.7, basah: 1, lirik: -1 }} x={1460} y={2080} s={5.6} arah={-1} t={1} rim="#ff5a2e" rimDari={1} rimTebal={4} redup={0.08} volume={1} />
        <SiKecil x={1735} y={850} t={1} s={3.2} arah={-1} pose="duduk" toleh={0.85} rim="#ff4a22" />
        <Kelereng x={1100} y={790} r={50} />
        <linearGradient id="t-gelap" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#04010c" stopOpacity={0.92} />
          <stop offset="42%" stopColor="#04010c" stopOpacity={0.6} />
          <stop offset="62%" stopColor="#04010c" stopOpacity={0} />
        </linearGradient>
        <rect width={1920} height={1080} fill="url(#t-gelap)" />
        <radialGradient id="t-vinyet" cx="55%" cy="45%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.7} />
        </radialGradient>
        <rect width={1920} height={1080} fill="url(#t-vinyet)" />
      </svg>
      <div style={{ position: "absolute", left: 90, top: 170, fontFamily: POPPINS, fontWeight: 700, fontSize: 46, letterSpacing: 14, color: "#ffb257" }}>PASAR KLIWON</div>
      <div style={{ position: "absolute", left: 80, top: 232, fontFamily: SERIF, fontWeight: 700, fontSize: 178, lineHeight: 1.02, color: "#f6ecd9", textShadow: "0 10px 40px rgba(0,0,0,0.95), 0 0 4px #000" }}>Pesugihan<br />Tuyul</div>
      <div style={{ position: "absolute", left: 90, top: 634, width: 620, height: 10, background: "#d0201a" }} />
      <div style={{ position: "absolute", left: 90, top: 676, fontFamily: POPPINS, fontWeight: 700, fontSize: 64, lineHeight: 1.25, color: "#ffffff", textShadow: "0 4px 18px #000, 0 0 3px #000" }}>
        Jangan hitung uang<br />di depannya.
      </div>
      <div style={{ position: "absolute", top: 44, right: 48 }}><MerekWengi tinggi={84} /></div>
    </AbsoluteFill>
  );
};

export const PenglarisThumbnailComposition = () => <Composition id="Wengi-Penglaris-Thumbnail" component={Thumbnail} durationInFrames={1} fps={30} width={1920} height={1080} />;
