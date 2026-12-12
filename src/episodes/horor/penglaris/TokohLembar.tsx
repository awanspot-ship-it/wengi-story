import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { P } from "./gestur";
import { SiKecil } from "./SiKecil";
import { DIRMAN, HAJI, HARTONO, JOYO, KARTI, Orang, Pose, RANI, Spek, SURYO, WARGA1, WARGA2, YEM } from "./tokoh";
import { M, Mimik } from "./wajah";

// Dua lembar cek: pose seluruh badan, dan ekspresi dekat per tokoh.
type Sel = [string, Spek, Pose, Mimik];
const BARIS: Sel[][] = [
  [["Karti: bakul", KARTI, P.kBakul, M.melirik], ["ke kolong", KARTI, P.kKolong, M.kaget], ["mohon", KARTI, P.kMohon, M.memohon], ["sujud", KARTI, P.kSujud, M.menangis], ["rentang", KARTI, P.kRentang, M.cemas], ["tongkat", KARTI, P.kTongkat, M.sakit], ["Rani: tunjuk", RANI, P.rDudukTunjuk, M.kaget], ["mundur", RANI, P.rMundur, M.teriak]],
  [["Suryo", SURYO, P.sPuas, M.puas], ["brankas", SURYO, P.sBrankas, M.kaget], ["jongkok", SURYO, P.sJongkok, M.curiga], ["angkat buku", SURYO, P.sAngkatBuku, M.marah], ["Haji: tasbih", HAJI, P.hTasbih, M.ramah], ["tunjuk", HAJI, P.hTunjuk, M.dingin], ["rebut", HAJI, P.hRebut, M.teriak], ["mohon", HAJI, P.hMohon, M.takut]],
  [["Dirman: tolak", DIRMAN, P.dTolak, M.marah], ["di tiang", DIRMAN, P.dTiang, M.memohon], ["gudang", DIRMAN, P.dGudang, M.sedih], ["dituntun", DIRMAN, P.dDituntun, M.lelah], ["Yem: dahi", YEM, P.yDahi, M.kaget], ["biji sawi", YEM, P.yBiji, M.curiga], ["sstt", YEM, P.ySstt, M.curiga], ["Joyo: memberi", JOYO, P.jBeri, M.dingin]],
  [["W1 menuduh", WARGA1, P.wTunjuk, M.menuduh], ["W1 obor", WARGA1, P.wObor, M.marah], ["W2 telinga", WARGA2, P.wTutupTelinga, M.terpejam], ["Karti uang", KARTI, P.kGenggamUang, M.cemas], ["Suryo lentera", SURYO, P.sLentera, M.curiga]],
];

const Latar: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "linear-gradient(#8a7f9e, #5f5a80)", fontFamily: "sans-serif" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">{children}</svg>
  </AbsoluteFill>
);

const Pose1: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1;
  return (
    <Latar>
      {BARIS.map((b, i) => {
        const y = 232 + i * 266;
        return (
          <g key={i}>
            <line x1={20} x2={1900} y1={y + 4} y2={y + 4} stroke="#37334f" strokeWidth={2} />
            {b.map(([nama, spek, pose, m], j) => {
              const x = 130 + j * 238;
              return (
                <g key={nama}>
                  <Orang spek={spek} pose={pose} mimik={m} x={x} y={y} s={0.62} t={t} rim="#f0b98a" />
                  <text x={x} y={y + 26} fontSize={18} textAnchor="middle" fill="#fff">{nama}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      {/* berbaring dan Si Kecil */}
      <Orang spek={HARTONO} pose={P.tBaring} mimik={M.kaget} x={1620} y={1028} s={0.62} t={t} rim="#f0b98a" />
      <text x={1520} y={1056} fontSize={18} textAnchor="middle" fill="#fff">Hartono terbaring</text>
      <SiKecil x={1730} y={1028} s={0.62} t={t} rim="#f0b98a" />
      <SiKecil x={1850} y={1028} s={0.62} t={t} pose="jongkok" rim="#f0b98a" />
      <text x={1790} y={1056} fontSize={18} textAnchor="middle" fill="#fff">Si Kecil</text>
    </Latar>
  );
};

const MUKA: Sel[] = [
  ["Karti cemas", KARTI, {}, M.cemas], ["Karti menangis", KARTI, {}, M.menangis], ["Karti senyum kaku", KARTI, {}, M.senyumKaku], ["Karti sakit", KARTI, {}, M.sakit], ["Rani kaget", RANI, {}, M.kaget],
  ["Suryo puas", SURYO, {}, M.puas], ["Suryo curiga", SURYO, {}, M.curiga], ["Haji ramah", HAJI, {}, M.ramah], ["Haji dingin", HAJI, {}, M.dingin], ["Haji teriak", HAJI, {}, M.teriak],
  ["Dirman marah", DIRMAN, {}, M.marah], ["Yem takut", YEM, {}, M.takut], ["Hartono memohon", HARTONO, {}, M.memohon], ["Joyo tenang", JOYO, {}, M.tenang], ["W1 menuduh", WARGA1, {}, M.menuduh],
];

const Muka: React.FC = () => {
  const t = useCurrentFrame() / 30 + 1;
  return (
    <Latar>
      {MUKA.map(([nama, spek, pose, m], i) => {
        const x = (i % 5) * 384;
        const y = Math.floor(i / 5) * 360;
        const s = 1.9;
        const tinggiKepala = 292 * spek.tinggi * s;
        return (
          <g key={nama}>
            <clipPath id={`kotak${i}`}><rect x={x + 4} y={y + 4} width={376} height={352} rx={10} /></clipPath>
            <rect x={x + 4} y={y + 4} width={376} height={352} rx={10} fill="#4b4768" />
            <g clipPath={`url(#kotak${i})`}>
              <Orang spek={spek} pose={pose} mimik={m} x={x + 170 - spek.bungkuk * 5.5} y={y + 180 + tinggiKepala} s={s} t={t} rim="#f0b98a" redup={0.12} />
            </g>
            <text x={x + 192} y={y + 340} fontSize={22} textAnchor="middle" fill="#fff">{nama}</text>
          </g>
        );
      })}
    </Latar>
  );
};

export const PenglarisTokohCompositions = () => (
  <>
    <Composition id="Wengi-Penglaris-Tokoh" component={Pose1} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Composition id="Wengi-Penglaris-Ekspresi" component={Muka} durationInFrames={90} fps={30} width={1920} height={1080} />
  </>
);
