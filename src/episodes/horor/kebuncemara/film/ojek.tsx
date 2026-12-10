import React from "react";
import { Orang, Pose, Spek } from "../tokoh";

// OJEK: motor bebek (mirip Supra Fit) + pengendara + pembonceng digambar SATU unit dengan gaya rig
// (warna siluet & cahaya tepi yang sama), supaya tidak terlihat tempelan. Satuan = satuan rig (tinggi orang 330).
// Titik asal = tanah di tengah jarak sumbu roda, menghadap +x. Standar selalu terlipat (sedang dipakai).
// Pijakan kaki y -58, jok y -148: pinggul tokoh duduk jatuh tepat di jok.
const RODA = 58;
const SUMBU = 120;

const Roda: React.FC<{ x: number; isi: string; putar: number }> = ({ x, isi, putar }) => (
  <g transform={`translate(${x} ${-RODA})`}>
    {/* ban tebal + pelek + jari-jari: celahnya memperlihatkan latar, jadi terbaca sebagai roda motor */}
    <circle r={RODA - 9} fill="none" stroke={isi} strokeWidth={18} />
    <circle r={RODA - 22} fill="none" stroke={isi} strokeWidth={4} />
    <circle r={14} fill={isi} />
    {Array.from({ length: 9 }, (_, i) => {
      const q = ((i * 40 + putar) * Math.PI) / 180;
      return <line key={i} x1={Math.cos(q) * 10} y1={Math.sin(q) * 10} x2={Math.cos(q) * (RODA - 20)} y2={Math.sin(q) * (RODA - 20)} stroke={isi} strokeWidth={3.2} />;
    })}
  </g>
);

const BadanMotor: React.FC<{ isi: string; putar: number }> = ({ isi, putar }) => (
  <g>
    <Roda x={-SUMBU} isi={isi} putar={putar} />
    <Roda x={SUMBU} isi={isi} putar={putar} />
    {/* garpu depan */}
    <path d={`M ${SUMBU - 6} ${-RODA} L 96 -176 L 106 -178 L ${SUMBU + 6} ${-RODA} Z`} fill={isi} />
    {/* spakbor depan */}
    <path d={`M ${SUMBU - 52} ${-RODA - 34} C ${SUMBU - 30} ${-RODA - 66} ${SUMBU + 30} ${-RODA - 66} ${SUMBU + 54} ${-RODA - 30} L ${SUMBU + 46} ${-RODA - 24} C ${SUMBU + 26} ${-RODA - 52} ${SUMBU - 26} ${-RODA - 52} ${SUMBU - 44} ${-RODA - 28} Z`} fill={isi} />
    {/* tameng kaki (leg shield) bebek */}
    <path d="M 96 -182 C 70 -176 58 -150 56 -118 C 54 -96 46 -80 30 -72 L 18 -64 L 44 -60 C 66 -70 78 -92 82 -120 C 86 -150 96 -168 108 -176 Z" fill={isi} />
    {/* rangka bawah + dek kaki + mesin */}
    <path d="M 30 -74 L -30 -70 C -44 -70 -52 -80 -50 -96 L -40 -112 L -20 -104 L 18 -96 Z" fill={isi} />
    <path d="M -34 -96 C -30 -70 -6 -46 24 -48 C 40 -50 44 -66 34 -80 Z" fill={isi} />
    {/* bodi belakang + spakbor belakang, ekor bulat */}
    <path d={`M -40 -112 C -64 -130 -118 -136 -160 -128 C -176 -125 -180 -114 -170 -108 C -150 -104 -120 -110 -96 -112 C -76 -112 -58 -106 -48 -98 Z`} fill={isi} />
    <path d={`M ${-SUMBU - 50} ${-RODA - 26} C ${-SUMBU - 30} ${-RODA - 64} ${-SUMBU + 34} ${-RODA - 66} ${-SUMBU + 54} ${-RODA - 30} L ${-SUMBU + 44} ${-RODA - 26} C ${-SUMBU + 26} ${-RODA - 52} ${-SUMBU - 26} ${-RODA - 52} ${-SUMBU - 42} ${-RODA - 20} Z`} fill={isi} />
    {/* swing arm + knalpot */}
    <path d={`M ${-SUMBU} ${-RODA} L -20 -70 L -14 -60 L ${-SUMBU + 4} ${-RODA + 8} Z`} fill={isi} />
    <path d="M 10 -50 C -30 -40 -90 -48 -150 -58 L -156 -46 C -96 -34 -30 -28 14 -40 Z" fill={isi} />
    {/* jok panjang */}
    <path d="M -128 -140 C -126 -156 -96 -160 -40 -158 L 22 -156 C 36 -155 40 -146 30 -140 L -40 -136 Z" fill={isi} />
    {/* stang, lampu depan, spion */}
    <path d="M 84 -204 L 118 -200 C 132 -198 134 -184 122 -180 L 94 -180 Z" fill={isi} />
    <path d="M 74 -206 L 104 -202 L 102 -196 L 72 -200 Z" fill={isi} />
    <line x1={92} y1={-204} x2={84} y2={-238} stroke={isi} strokeWidth={3} />
    <ellipse cx={82} cy={-242} rx={8} ry={6} fill={isi} />
    {/* pijakan kaki */}
    <rect x={-12} y={-62} width={30} height={6} rx={2} fill={isi} />
    <rect x={-82} y={-70} width={22} height={6} rx={2} fill={isi} />
  </g>
);

export const Ojek: React.FC<{
  x: number;
  y: number;
  s: number;
  arah?: 1 | -1;
  t: number;
  isi: string;
  rim?: string;
  putar?: number; // derajat jari-jari roda (ikut jarak tempuh)
  pengendara?: { spek: Spek; pose?: Pose; mulut?: number };
  pembonceng?: { spek: Spek; pose?: Pose; mulut?: number };
}> = ({ x, y, s, arah = 1, t, isi, rim, putar = 0, pengendara, pembonceng }) => (
  <g transform={`translate(${x} ${y}) scale(${arah * s} ${s})`}>
    {rim ? (
      <g transform="translate(-3.4 -2)" opacity={0.6}>
        <BadanMotor isi={rim} putar={putar} />
      </g>
    ) : null}
    <BadanMotor isi={isi} putar={putar} />
    {pembonceng ? <Orang spek={pembonceng.spek} pose={{ duduk: 1, condong: 4, tangan: [44, -30], tangan2: [40, -34], ...pembonceng.pose }} x={-62} y={-66} s={1 / pembonceng.spek.tinggi} arah={1} t={t} isiTokoh={isi} rim={rim} rimDari={-1} mulut={pembonceng.mulut} redup={0.25} /> : null}
    {pengendara ? <Orang spek={pengendara.spek} pose={{ duduk: 1, condong: 10, tangan: [82, -56], tangan2: [78, -60], ...pengendara.pose }} x={4} y={-58} s={1 / pengendara.spek.tinggi} arah={1} t={t} isiTokoh={isi} rim={rim} rimDari={-1} mulut={pengendara.mulut} redup={0.25} /> : null}
  </g>
);
