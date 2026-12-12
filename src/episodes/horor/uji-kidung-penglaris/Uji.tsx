import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { AKSEN, DIRMAN, HAJI, Orang, SURYO, WARGA, YEM } from "./tokoh";
import type { Pose, Spek } from "./tokoh";
import { Depan, GarisBantu, H, LAMPU, Pasar, W, skalaDi } from "./latar";

// warna badan digelapkan (k=1 asli, 0 hitam) agar warna tokoh terbaca tapi tidak mencolok
const gelap = (c: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
const KADAR = 0.52;
const RIM = "#ffb870";
type Tok = { isi?: string; spek: Spek; x: number; y: number; arah: 1 | -1; pose?: Pose; mulut?: number };

const Tokoh: React.FC<{ d: Tok; t: number }> = ({ d, t }) => (
  <g>
    <ellipse cx={d.x + 8} cy={d.y + 4} rx={74 * skalaDi(d.y)} ry={11 * skalaDi(d.y)} fill="#000" opacity={0.55} />
  <Orang spek={d.spek} pose={d.pose} x={d.x} y={d.y} s={skalaDi(d.y)} arah={d.arah} t={t} isiTokoh={gelap(d.isi ?? "#4a3a30", KADAR)} rim={RIM} rimDari={d.x < LAMPU.x ? 1 : -1} rimTebal={3.6} redup={0.12} mulut={d.mulut ?? 0} />
  </g>
);

const Layar: React.FC<{ tokoh: Tok[]; garis?: boolean; subuh?: number; benda?: React.ReactNode }> = ({ tokoh, garis, subuh, benda }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const urut = [...tokoh].sort((a, b) => a.y - b.y); // yang lebih jauh digambar dulu
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <Pasar t={t} subuh={subuh} />
        {benda}
        {urut.map((d, i) => <Tokoh key={i} d={d} t={t} />)}
        <Depan />
        {garis ? <GarisBantu kaki={tokoh.map((d) => ({ x: d.x, y: d.y, tinggi: d.spek.tinggi, nama: d.spek.nama }))} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

// Adegan 2: warga berkerumun, Dirman dituduh (naskah baris 8-18)
const A2: Tok[] = [
  { isi: "#2c3a52", spek: WARGA[0], x: 372, y: 806, arah: 1 },
  { isi: "#4a2a3a", spek: WARGA[1], x: 470, y: 826, arah: 1, pose: { kepala: 4 } },
  { isi: "#5a4a2a", spek: SURYO, x: 640, y: 872, arah: 1, pose: { tangan: [26, -58], pegang: "kunci" }, mulut: 0.5 },
  { isi: "#2a4a3a", spek: WARGA[2], x: 790, y: 812, arah: 1 },
  { isi: "#1f5a54", spek: YEM, x: 1090, y: 842, arah: -1, pose: { pegang: "bakul", tangan2: [18, -30] } },
  { isi: "#5a3a22", spek: WARGA[3], x: 1180, y: 806, arah: -1 },
  { isi: "#6a6450", spek: HAJI, x: 1300, y: 902, arah: -1, pose: { tangan2: [22, -26] } },
  { isi: "#3a3a58", spek: WARGA[4], x: 1690, y: 826, arah: -1 },
  { isi: "#6a2a22", spek: DIRMAN, x: 1560, y: 922, arah: -1, pose: { pegang: "karung", kepala: 6, tangan: [30, -50] }, mulut: 0.6 },
  { isi: "#4a3a2a", spek: WARGA[5], x: 1800, y: 850, arah: -1 },
];
// Adegan 1: Suryo sendirian di depan kantor, subuh
const A1: Tok[] = [{ isi: "#5a4a2a", spek: SURYO, x: 700, y: 880, arah: -1, pose: { tangan: [24, -48], pegang: "kunci", kepala: 5 } }];

const Kelereng: React.FC = () => (
  <g>
    <ellipse cx={560} cy={920} rx={90} ry={20} fill="#3bff7a" opacity={0.10} />
    <circle cx={560} cy={915} r={11} fill="#3fe36d" />
    <circle cx={556} cy={911} r={3.5} fill="#d9ffe5" opacity={0.85} />
    {/* jejak telapak kaki kecil yang basah menuju lorong gelap */}
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i} transform={`translate(${860 + i * 92} ${930 - i * 12}) scale(${1.9 - i * 0.14})`} opacity={0.75}>
        <ellipse cx={0} cy={0} rx={9} ry={5} fill="#0b0f1a" stroke="#7a8fb8" strokeOpacity={0.55} strokeWidth={1.4} />
        <circle cx={10} cy={-1} r={1.6} fill="#7a8fb8" opacity={0.6} />
      </g>
    ))}
  </g>
);

export const RootUji: React.FC = () => (
  <>
    <Composition id="UjiKP-A2" component={() => <Layar tokoh={A2} />} durationInFrames={60} fps={30} width={W} height={H} />
    <Composition id="UjiKP-A2-Garis" component={() => <Layar tokoh={A2} garis />} durationInFrames={60} fps={30} width={W} height={H} />
    <Composition id="UjiKP-A1" component={() => <Layar tokoh={A1} subuh={1} benda={<Kelereng />} />} durationInFrames={60} fps={30} width={W} height={H} />
  </>
);
registerRoot(RootUji);
void AKSEN;
