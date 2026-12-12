import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Orang, DIRMAN, HAJI, SURYO, WARGA1, WARGA2, YEM, KARTI, HARTONO, JOYO } from "../penglaris/tokoh";
import type { Pose, Spek } from "../penglaris/tokoh";
import { M } from "../penglaris/wajah";
import { P } from "../penglaris/gestur";
import { Series } from "remotion";
import type { Waktu } from "../penglaris/film/dasar";
import { SHOTS } from "../penglaris/film/Film";
import { ShotGambar } from "../penglaris/film/panggung";
import { SuaraFilm } from "../penglaris/film/suara";
import { LatarL1, PALET } from "./l1";
import { Depan, GarisBantu, H, LAMPU, Pasar, W, skalaDi } from "./latar";

// Tokoh asli proyek Penglaris (wajah, kulit, baju berwarna), digelapkan lewat redup agar menyatu dengan latar Kidung.
const RIM = "#ffb870";
const GELAP = "#1a0e0c";
type Tok = { spek: Spek; x: number; y: number; arah: 1 | -1; pose?: Pose; mimik?: any; mulut?: number };

const Tokoh: React.FC<{ d: Tok; t: number }> = ({ d, t }) => (
  <g>
    <ellipse cx={d.x + 8} cy={d.y + 4} rx={74 * skalaDi(d.y)} ry={11 * skalaDi(d.y)} fill="#000" opacity={0.55} />
    <Orang spek={d.spek} pose={d.pose} mimik={d.mimik} x={d.x} y={d.y} s={skalaDi(d.y)} arah={d.arah} t={t} isiTokoh={GELAP} redup={0.5} rim={RIM} rimDari={d.x < LAMPU.x ? 1 : -1} rimTebal={3.6} volume={1} mulut={d.mulut ?? 0} />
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
  { spek: WARGA1, x: 372, y: 806, arah: 1, pose: P.wTunjuk, mimik: M.menuduh },
  { spek: WARGA2, x: 470, y: 826, arah: 1, mimik: M.curiga },
  { spek: SURYO, x: 640, y: 872, arah: 1, mimik: M.cemas, mulut: 0.5 },
  { spek: HARTONO, x: 790, y: 812, arah: 1 },
  { spek: YEM, x: 1090, y: 842, arah: -1 },
  { spek: JOYO, x: 1180, y: 806, arah: -1 },
  { spek: HAJI, x: 1300, y: 902, arah: -1 },
  { spek: KARTI, x: 1690, y: 826, arah: -1 },
  { spek: DIRMAN, x: 1560, y: 922, arah: -1, pose: P.dKarung, mimik: M.cemas },
];
// Adegan 1: Suryo sendirian di depan kantor, subuh
const A1: Tok[] = [{ spek: SURYO, x: 700, y: 880, arah: -1, pose: P.sTenang, mimik: M.tenang }];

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

// Uji 1 menit: shot asli film Penglaris (adegan 1-2, pose, mimik, benda, kerumunan, suara) di atas latar kode gaya Kidung.
const latarKode = (s: (typeof SHOTS)[number], t: number) => <LatarL1 waktu={s.waktu} t={t} brankas={s.keadaan.brankas} />;
const FilmUji: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Series>
      {SHOTS.map((s) => (
        <Series.Sequence key={s.id} name={s.id} durationInFrames={s.frame} premountFor={30}>
          <ShotGambar s={s} latarKode={latarKode} tona={(w) => PALET[w].tokoh} />
        </Series.Sequence>
      ))}
    </Series>
    <SuaraFilm />
  </AbsoluteFill>
);

// Banding palet: shot 2.1 dengan waktu dipaksa (props.waktu)
const Palet: React.FC<{ waktu: Waktu }> = ({ waktu }) => {
  const s = SHOTS.find((x) => x.id === "2.1")!;
  return <ShotGambar s={{ ...s, waktu }} latarKode={latarKode} tona={(w) => PALET[w].tokoh} />;
};

export const RootUji: React.FC = () => (
  <>
    <Composition id="UjiKP-Palet" component={Palet} defaultProps={{ waktu: "pagi" as Waktu }} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="UjiKP-Menit" component={FilmUji} durationInFrames={1800} fps={30} width={1920} height={1080} />
    <Composition id="UjiKP-A2" component={() => <Layar tokoh={A2} />} durationInFrames={60} fps={30} width={W} height={H} />
    <Composition id="UjiKP-A2-Garis" component={() => <Layar tokoh={A2} garis />} durationInFrames={60} fps={30} width={W} height={H} />
    <Composition id="UjiKP-A1" component={() => <Layar tokoh={A1} subuh={1} benda={<Kelereng />} />} durationInFrames={60} fps={30} width={W} height={H} />
  </>
);

