import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { ANTON, POPPINS } from "../../shared/theme";

// Logo WENGI STORY (rancangan 8 Des 2026). Ganti LOGO_TERPILIH untuk mengganti logo di film dan thumbnail.
export type PilihanLogo = 1 | 2 | 3;
export const LOGO_TERPILIH: PilihanLogo = 1;

const MALAM = "#0b0d1c";
const KRIM = "#f2ead8";
const AMBER = "#ffb347";

export const Lambang: React.FC<{ pilihan?: PilihanLogo; ukuran?: number }> = ({ pilihan = LOGO_TERPILIH, ukuran = 100 }) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 100 100">
    <defs>
      <clipPath id={`lwBulat${pilihan}`}>
        <circle cx={50} cy={50} r={48} />
      </clipPath>
    </defs>
    <circle cx={50} cy={50} r={48} fill={MALAM} />
    <g clipPath={`url(#lwBulat${pilihan})`}>
      {pilihan === 1 ? (
        <>
          {/* sosok berdiri di depan bulan */}
          <circle cx={50} cy={43} r={31} fill={AMBER} />
          <path d="M 50 28 C 58 28 62 35 60.5 43 C 68 48 69 60 71 74 L 75 100 L 25 100 L 29 74 C 31 60 32 48 39.5 43 C 38 35 42 28 50 28 Z" fill={MALAM} />
          <ellipse cx={45.5} cy={37.5} rx={2.6} ry={1.5} fill={KRIM} />
          <ellipse cx={54.5} cy={37.5} rx={2.6} ry={1.5} fill={KRIM} />
        </>
      ) : pilihan === 2 ? (
        <>
          {/* jendela menyala dengan kepala mengintip */}
          <path d="M 27 78 L 27 40 C 27 10 73 10 73 40 L 73 78 Z" fill={AMBER} />
          <path d="M 48 17 L 52 17 L 52 78 L 48 78 Z M 27 47 L 73 47 L 73 51 L 27 51 Z" fill={MALAM} />
          <path d="M 53 78 C 53 68 55 66 59 64 C 54 55 59 48 66 49 C 74 50 76 59 71 65 C 76 67 78 70 79 78 Z" fill={MALAM} />
          <circle cx={62.5} cy={57} r={1.8} fill={KRIM} />
          <circle cx={69} cy={57} r={1.8} fill={KRIM} />
          <rect x={22} y={78} width={56} height={5} rx={2} fill={KRIM} />
        </>
      ) : (
        <>
          {/* bulan sabit dan sepasang mata di gelap */}
          <path d="M 62 12 A 30 30 0 1 0 84 54 A 24 24 0 1 1 62 12 Z" fill={KRIM} transform="translate(17 1) scale(0.66)" />
          <path d="M 15 66 C 24 56 38 59 45 73 C 33 77 21 75 15 66 Z" fill={AMBER} />
          <path d="M 85 66 C 76 56 62 59 55 73 C 67 77 79 75 85 66 Z" fill={AMBER} />
          <ellipse cx={30} cy={68} rx={2.2} ry={5.4} fill={MALAM} />
          <ellipse cx={70} cy={68} rx={2.2} ry={5.4} fill={MALAM} />
        </>
      )}
    </g>
    <circle cx={50} cy={50} r={47} fill="none" stroke={KRIM} strokeWidth={3} />
  </svg>
);

// lambang + tulisan; `tinggi` = tinggi lambang dalam piksel
export const MerekWengi: React.FC<{ pilihan?: PilihanLogo; tinggi?: number }> = ({ pilihan, tinggi = 74 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: tinggi * 0.2, filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.75))" }}>
    <Lambang pilihan={pilihan} ukuran={tinggi} />
    <div style={{ lineHeight: 1 }}>
      <div style={{ fontFamily: ANTON, fontSize: tinggi * 0.58, letterSpacing: tinggi * 0.07, color: KRIM }}>WENGI</div>
      <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: tinggi * 0.23, letterSpacing: tinggi * 0.19, color: AMBER, marginTop: tinggi * 0.05 }}>STORY</div>
    </div>
  </div>
);

const Lembar: React.FC = () => (
  <AbsoluteFill style={{ background: "#2a3150", flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>
    {([1, 2, 3] as PilihanLogo[]).map((p) => (
      <div key={p} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 56 }}>
        <div style={{ fontFamily: ANTON, fontSize: 72, color: KRIM }}>{p}</div>
        <Lambang pilihan={p} ukuran={440} />
        <MerekWengi pilihan={p} tinggi={130} />
        <Lambang pilihan={p} ukuran={64} />
      </div>
    ))}
  </AbsoluteFill>
);

export const LogoWengiStoryComposition = () => <Composition id="Wengi-Logo-Pilihan" component={Lembar} durationInFrames={1} fps={30} width={1920} height={1080} />;

// Foto profil (800x800, dipotong bundar oleh YouTube/TikTok): lambang memenuhi lingkaran
const Profil: React.FC = () => (
  <AbsoluteFill style={{ background: MALAM, alignItems: "center", justifyContent: "center" }}>
    <Lambang ukuran={800} />
  </AbsoluteFill>
);

export const LogoWengiProfilComposition = () => <Composition id="Wengi-Logo-Profil" component={Profil} durationInFrames={1} fps={30} width={800} height={800} />;
