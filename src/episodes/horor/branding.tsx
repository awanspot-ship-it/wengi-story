import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { ANTON, POPPINS } from "../../shared/theme";
import { usePanggung } from "./panggung";

// Identitas channel horor: WENGI (bahasa Jawa: malam). Lambang bulan sabit dengan nyala lilin kecil, logo pojok di semua video,
// dan footer media sosial. AKUN = nama akun yang sama di IG, YouTube, Facebook, TikTok (ganti di sini bila nanti berbeda).
export const NAMA_CHANNEL = "WENGI";
export const AKUN = "@wengi";
const KRIM = "#efe2c6";

export const LambangWengi: React.FC<{ ukuran?: number }> = ({ ukuran = 64 }) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 100 100">
    <defs>
      <radialGradient id="pendarWengi" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffb347" stopOpacity={0.55} />
        <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={50} cy={50} r={47} fill="#120c06" stroke="#e8d6a8" strokeWidth={3} />
    <path d="M 60 17 A 34 34 0 1 0 60 83 A 27 27 0 1 1 60 17 Z" fill={KRIM} />
    <circle cx={66} cy={53} r={20} fill="url(#pendarWengi)" />
    <path d="M 66 38 C 73 46 73 55 66 60 C 59 55 59 46 66 38 Z" fill="#ffb347" />
    <path d="M 66 47 C 69 51 69 55 66 57 C 63 55 63 51 66 47 Z" fill="#fff4cf" />
    <rect x={64} y={60} width={4} height={13} rx={1.5} fill="#d9c9a0" />
  </svg>
);

// Logo di pojok kanan atas. Landscape (YouTube) = NISKALA; portrait (TikTok/Shorts) masih WENGI sampai nama akun TikTok diganti.
// Paksa merek NISKALA walau portrait (YouTube Shorts). Tanpa ini: landscape = NISKALA, portrait = WENGI (TikTok).
export const PaksaNiskala = React.createContext(false);

export const LogoPojok: React.FC = () => {
  const P = usePanggung();
  const nis = React.useContext(PaksaNiskala); // nama channel YouTube = TikTok = WENGI (6 Nov 2026); NISKALA hanya bila dipaksa lewat konteks
  return (
    <div style={{ position: "absolute", right: P.lanskap ? 40 : 36, top: P.lanskap ? 32 : nis ? 114 : 58, display: "flex", alignItems: "center", gap: 12, opacity: 0.88 }}>
      <div style={{ fontFamily: ANTON, fontSize: P.lanskap ? 36 : 34, letterSpacing: 7, color: KRIM, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>{nis ? NAMA_NISKALA : NAMA_CHANNEL}</div>
      {nis ? <LambangNiskalaKecil ukuran={P.lanskap ? 56 : 54} /> : <LambangWengi ukuran={54} />}
    </div>
  );
};

const stroke = { fill: "none", stroke: KRIM, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
// Ikon sederhana (gambar sendiri, bukan logo resmi): kamera, tombol putar, huruf f, nada musik.
const IkonIG = () => (
  <svg width={38} height={38} viewBox="0 0 40 40">
    <rect x={6} y={6} width={28} height={28} rx={8} {...stroke} />
    <circle cx={20} cy={20} r={6.5} {...stroke} />
    <circle cx={28.5} cy={11.5} r={1.6} fill={KRIM} />
  </svg>
);
const IkonYT = () => (
  <svg width={38} height={38} viewBox="0 0 40 40">
    <rect x={4} y={9} width={32} height={22} rx={7} {...stroke} />
    <path d="M 17 14.5 L 26 20 L 17 25.5 Z" fill={KRIM} stroke={KRIM} strokeWidth={1.5} strokeLinejoin="round" />
  </svg>
);
const IkonFB = () => (
  <svg width={38} height={38} viewBox="0 0 40 40">
    <circle cx={20} cy={20} r={15} {...stroke} />
    <path d="M 22.5 34 L 22.5 22 L 26.5 22 M 18.5 22 L 22.5 22 M 22.5 22 L 22.5 17.5 C 22.5 14.5 24 13.5 27 13.5" {...stroke} />
  </svg>
);
const IkonTT = () => (
  <svg width={38} height={38} viewBox="0 0 40 40">
    <path d="M 22 6 L 22 25 A 6 6 0 1 1 16 19 M 22 6 C 22.5 11 25.5 14.5 31 15" {...stroke} />
  </svg>
);

// Footer media sosial: empat ikon + satu nama akun.
export const FooterSosmed: React.FC = () => {
  const P = usePanggung();
  const nis = React.useContext(PaksaNiskala); // nama channel YouTube = TikTok = WENGI (6 Nov 2026); NISKALA hanya bila dipaksa lewat konteks
  const kotak: React.CSSProperties = P.lanskap
    ? { position: "absolute", right: 44, bottom: 26 }
    : { position: "absolute", left: 0, right: 0, bottom: 52, justifyContent: "center" };
  return (
    <div style={{ ...kotak, display: "flex", alignItems: "center", gap: 18, opacity: 0.85 }}>
      <IkonIG />
      <IkonYT />
      <IkonFB />
      <IkonTT />
      <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: P.lanskap ? 26 : 32, letterSpacing: 3, color: KRIM, marginLeft: 6, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>{nis ? AKUN_NISKALA : AKUN}</div>
    </div>
  );
};

// Gambar logo profil channel (1080x1080), dirender jadi PNG.
export const LogoWengiBesar: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #3a2410 0%, #120a05 60%, #050302 100%)", alignItems: "center", justifyContent: "center" }}>
    <LambangWengi ukuran={560} />
    <div style={{ fontFamily: ANTON, fontSize: 190, letterSpacing: 28, color: KRIM, marginTop: 34, marginLeft: 28, textShadow: "0 0 40px rgba(240,170,80,0.35)" }}>{NAMA_CHANNEL}</div>
  </AbsoluteFill>
);

export const LogoWengiComposition = () => <Composition id="LogoWengi" component={LogoWengiBesar} durationInFrames={1} fps={30} width={1080} height={1080} />;

// ---- NISKALA (nama channel baru, 3 Nov 2026) ----
// Niskala = alam yang tak kasatmata (pasangan "sekala-niskala"). Lambang: gerbang candi bentar yang terbelah, dengan cahaya
// dari alam seberang memancar di celahnya. Gerbang gelap bertepi krem di atas langit malam berpendar, tetap terbaca di ukuran kecil.
export const NAMA_NISKALA = "NISKALA";
export const AKUN_NISKALA = "@niskala"; // nama akun YouTube; ganti di sini bila berbeda
const GERBANG_KIRI = "M 46.5 80 L 17 80 L 17 72 L 21 72 L 21 62 L 25 62 L 25 52 L 29 52 L 29 43 L 33 43 L 33 35 L 37 35 L 37 28 L 41 28 L 41 21 L 46.5 15 Z";
export const LambangNiskala: React.FC<{ ukuran?: number }> = ({ ukuran = 64 }) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 100 100">
    <defs>
      <radialGradient id="nkLangit" cx="0.5" cy="0.62" r="0.6">
        <stop offset="0" stopColor="#6a3a16" />
        <stop offset="0.55" stopColor="#2a160a" />
        <stop offset="1" stopColor="#0c0705" />
      </radialGradient>
      <linearGradient id="nkCelah" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#fff2c8" />
        <stop offset="0.45" stopColor="#ffb347" />
        <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
      </linearGradient>
      <radialGradient id="nkPendar" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffc56a" stopOpacity={0.75} />
        <stop offset="1" stopColor="#ffc56a" stopOpacity={0} />
      </radialGradient>
      <clipPath id="nkBulat"><circle cx={50} cy={50} r={45.5} /></clipPath>
    </defs>
    <circle cx={50} cy={50} r={47} fill="url(#nkLangit)" stroke="#e8d6a8" strokeWidth={3} />
    <g clipPath="url(#nkBulat)">
      <path d="M 29 19 A 7.5 7.5 0 1 0 29 34 A 6 6 0 1 1 29 19 Z" fill={KRIM} />
      {[[72, 22, 1.1], [80, 33, 0.8], [65, 14, 0.7], [20, 44, 0.7]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={KRIM} opacity={0.85} />)}
      <g transform="translate(50 80) scale(0.84) translate(-50 -80)">
        <ellipse cx={50} cy={66} rx={16} ry={26} fill="url(#nkPendar)" />
        <rect x={46.5} y={14} width={7} height={66} fill="url(#nkCelah)" />
        <g fill="#080403" stroke={KRIM} strokeWidth={1.5} strokeLinejoin="round">
          <path d={GERBANG_KIRI} />
          <path d={GERBANG_KIRI} transform="translate(100 0) scale(-1 1)" />
        </g>
      </g>
      <rect x={0} y={80} width={100} height={20} fill="#080403" />
      <rect x={12} y={79.4} width={76} height={1.6} fill={KRIM} opacity={0.85} />
    </g>
  </svg>
);

// Versi kecil untuk logo pojok video: tanpa lingkaran dan gradasi (di ukuran kecil jadi keruh). Gerbang krem padat,
// tangga lebih sedikit, celah bercahaya jingga, satu garis tanah.
const GERBANG_KECIL = "M 45 84 L 14 84 L 14 70 L 22 70 L 22 54 L 30 54 L 30 38 L 38 38 L 38 22 L 45 14 Z";
export const LambangNiskalaKecil: React.FC<{ ukuran?: number }> = ({ ukuran = 56 }) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 100 100" style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))" }}>
    <rect x={46.5} y={12} width={7} height={72} rx={2} fill="#ffb347" />
    <rect x={48.3} y={30} width={3.4} height={54} rx={1.5} fill="#fff2c8" />
    <path d={GERBANG_KECIL} fill={KRIM} />
    <path d={GERBANG_KECIL} transform="translate(100 0) scale(-1 1)" fill={KRIM} />
    <rect x={6} y={88} width={88} height={5} rx={2} fill={KRIM} />
  </svg>
);

// Logo profil NISKALA (1080x1080): lambang + nama. Versi ikon saja untuk foto profil yang dipotong bulat.
export const LogoNiskalaBesar: React.FC<{ ikonSaja?: boolean }> = ({ ikonSaja = false }) => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #3a2410 0%, #120a05 60%, #050302 100%)", alignItems: "center", justifyContent: "center" }}>
    <LambangNiskala ukuran={ikonSaja ? 900 : 560} />
    {ikonSaja ? null : <div style={{ fontFamily: ANTON, fontSize: 170, letterSpacing: 26, color: KRIM, marginTop: 34, marginLeft: 26, textShadow: "0 0 40px rgba(240,170,80,0.35)" }}>{NAMA_NISKALA}</div>}
  </AbsoluteFill>
);

export const LogoNiskalaComposition = () => (
  <>
    <Composition id="LogoNiskala" component={LogoNiskalaBesar} durationInFrames={1} fps={30} width={1080} height={1080} />
    <Composition id="LogoNiskala-Ikon" component={LogoNiskalaBesar} durationInFrames={1} fps={30} width={1080} height={1080} defaultProps={{ ikonSaja: true }} />
  </>
);
