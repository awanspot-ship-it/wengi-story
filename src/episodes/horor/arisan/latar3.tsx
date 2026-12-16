import React from "react";
import { DH, DW, HZ, VPX } from "./latar";
import type { Waktu } from "./latar2";

// Latar luar Mode 2: L1 jalan kompleks, L5 warung Bu Yati, L6 makam. Panorama 2546 x 1080, horizon dan titik hilang sama.
const acak = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const LANGIT: Record<Waktu, [string, string, string]> = {
  sore: ["#3a1408", "#a8481c", "#e8904a"],
  malam: ["#04050c", "#0c1426", "#1c2438"],
  malamGelap: ["#020208", "#06081a", "#0c1020"],
  pagi: ["#4a5450", "#8a948a", "#c4c8b8"],
};
const Langit: React.FC<{ w: Waktu; id: string }> = ({ w, id }) => {
  const [a, b, c] = LANGIT[w];
  return (
    <>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect x={0} y={0} width={DW} height={HZ + 80} fill={`url(#${id})`} />
    </>
  );
};
const Pendar: React.FC<{ id: string; x: number; y: number; r: number; warna: string; op: number }> = ({ id, x, y, r, warna, op }) => (
  <>
    <defs><radialGradient id={id}><stop offset="0" stopColor={warna} stopOpacity={op} /><stop offset="1" stopColor={warna} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </>
);
const Jalan: React.FC<{ w: Waktu }> = ({ w }) => (
  <g>
    <rect x={0} y={700} width={DW} height={DH - 700} fill={w === "sore" ? "#1a0c08" : w === "pagi" ? "#2a2c28" : "#07070c"} />
    <rect x={0} y={760} width={DW} height={6} fill="#000" opacity={0.5} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 230 + 40} y={905} width={110} height={8} fill="#d8c8a0" opacity={w === "sore" ? 0.25 : 0.1} />)}
  </g>
);
const Rumah: React.FC<{ x: number; lebar: number; tinggi: number; jendela?: boolean; w: Waktu; i: number }> = ({ x, lebar, tinggi, jendela, w, i }) => {
  const isi = w === "sore" ? "#120604" : "#04040a";
  return (
    <g>
      <rect x={x} y={700 - tinggi} width={lebar} height={tinggi} fill={isi} />
      <path d={`M ${x - 20} ${700 - tinggi} L ${x + lebar / 2} ${700 - tinggi - 90 - acak(i) * 30} L ${x + lebar + 20} ${700 - tinggi} Z`} fill={isi} />
      {jendela ? <rect x={x + lebar * 0.2} y={700 - tinggi + 50} width={lebar * 0.22} height={60} fill="#ffcf7a" opacity={w === "sore" ? 0.25 : 0.55} /> : null}
    </g>
  );
};
const Pagar: React.FC<{ x0: number; x1: number; w: Waktu }> = ({ x0, x1, w }) => (
  <g fill={w === "sore" ? "#0c0402" : "#020206"}>
    <rect x={x0} y={640} width={x1 - x0} height={6} />
    {Array.from({ length: Math.floor((x1 - x0) / 22) }, (_, i) => <rect key={i} x={x0 + i * 22} y={640} width={6} height={60} />)}
  </g>
);
export const Bendera: React.FC<{ x: number; t: number; w: Waktu; baru?: boolean }> = ({ x, t, w, baru }) => (
  <g>
    <rect x={x} y={560} width={5} height={100} fill="#0a0604" />
    <path d={`M ${x + 5} ${566} Q ${x + 30} ${570 + Math.sin(t * 3 + x) * 6} ${x + 55} ${566 + Math.sin(t * 3.4 + x) * 8} L ${x + 55} ${606 + Math.sin(t * 3.4 + x) * 8} Q ${x + 30} ${610 + Math.sin(t * 3 + x) * 6} ${x + 5} ${604} Z`}
      fill={baru ? "#e8c020" : "#a8902c"} opacity={w === "sore" ? 0.85 : 0.5} />
  </g>
);

// ---------- L1 jalan kompleks Griya Kenanga ----------
export const L1 = { gerbang: 120, rumahEndang: 860, pagarEndang: 760, lampuJalan: 1880, halaman: 2050, pintuRatmi: 2280, jendelaAtas: 2400, bendera: [420, 980, 1240, 1560] };
export const JalanKompleks: React.FC<{ t: number; w?: Waktu; benderaEndangBaru?: boolean; terasEndang?: boolean; terasRatmi?: boolean }> = ({ t, w = "sore", benderaEndangBaru, terasEndang, terasRatmi }) => {
  const malam = w !== "sore" && w !== "pagi";
  return (
    <g>
      <Langit w={w} id={`l1-langit-${w}`} />
      {w === "sore" ? <Pendar id="l1-mh" x={1700} y={HZ + 20} r={700} warna="#ffb060" op={0.35} /> : null}
      {/* atap jauh */}
      {Array.from({ length: 16 }, (_, i) => <Rumah key={`j${i}`} x={i * 170 - 40} lebar={150} tinggi={140 + acak(i + 50) * 40} w={w} i={i + 50} />).map((el, i) => <g key={i} opacity={0.55} transform={`translate(0 -${60})`}>{el}</g>)}
      {/* deret rumah tengah */}
      <Rumah x={250} lebar={300} tinggi={240} jendela w={w} i={1} />
      <Rumah x={700} lebar={280} tinggi={230} jendela w={w} i={2} />
      <Rumah x={1060} lebar={320} tinggi={250} jendela w={w} i={3} />
      <Rumah x={1430} lebar={300} tinggi={240} w={w} i={4} />
      <Rumah x={1950} lebar={596} tinggi={330} jendela w={w} i={5} />
      {/* jendela kamar atas rumah Bu Ratmi */}
      <rect x={L1.jendelaAtas - 50} y={300} width={100} height={90} fill="#ffcf7a" opacity={malam ? 0.45 : 0.15} />
      {/* gerbang kompleks */}
      <rect x={L1.gerbang - 60} y={420} width={20} height={280} fill="#0a0604" /><rect x={L1.gerbang + 60} y={420} width={20} height={280} fill="#0a0604" /><rect x={L1.gerbang - 70} y={410} width={160} height={30} fill="#0a0604" />
      <Pagar x0={180} x1={1900} w={w} />
      <Pagar x0={1950} x1={2150} w={w} />
      {L1.bendera.map((x) => <Bendera key={x} x={x} t={t} w={w} />)}
      <Bendera x={L1.pagarEndang} t={t} w={w} baru={benderaEndangBaru} />
      {terasEndang ? <Pendar id="l1-teras-e" x={L1.rumahEndang} y={560} r={220} warna="#ffcf8a" op={0.45} /> : null}
      {terasRatmi ? <Pendar id="l1-teras-r" x={L1.pintuRatmi} y={560} r={260} warna="#ffcf8a" op={0.4} /> : null}
      {/* pintu depan rumah Bu Ratmi */}
      <rect x={L1.pintuRatmi - 60} y={470} width={120} height={230} fill="#0a0404" />
      {/* tiang dan lampu jalan */}
      <rect x={L1.lampuJalan} y={300} width={10} height={420} fill="#060408" /><rect x={L1.lampuJalan - 30} y={296} width={50} height={8} fill="#060408" />
      {malam ? <><Pendar id="l1-lampu" x={L1.lampuJalan - 20} y={320} r={420} warna="#ffd890" op={0.38} /><path d={`M ${L1.lampuJalan - 30} 305 L ${L1.lampuJalan - 220} 760 L ${L1.lampuJalan + 170} 760 Z`} fill="#ffd890" opacity={0.06} /></> : null}
      <Jalan w={w} />
      {/* lapis depan: tiang listrik */}
      <rect x={600} y={0} width={26} height={DH} fill="#020102" /><path d="M 0 120 Q 600 170 2546 110" stroke="#020102" strokeWidth={3} fill="none" />
    </g>
  );
};

// ---------- L5 warung Bu Yati (sore) ----------
export const L5 = { gerbang: 400, warung: 1350, yati: 1350, pembeli: 1150 };
export const Warung: React.FC<{ t: number; w?: Waktu; gulaJatuh?: number }> = ({ t, w = "sore", gulaJatuh = 0 }) => (
  <g>
    <Langit w={w} id="l5-langit" />
    <Pendar id="l5-mh" x={700} y={HZ + 30} r={800} warna="#ffb060" op={0.3} />
    {Array.from({ length: 14 }, (_, i) => {
      const x = i * 190, h = 150 + acak(i) * 70, y = 700 - h;
      return <path key={i} d={`M ${x} 700 L ${x} ${y} L ${x + 85} ${y - 50 - acak(i + 3) * 30} L ${x + 170} ${y} L ${x + 170} 700 Z`} fill="#0c0302" />;
    })}
    {/* gerbang Griya Kenanga */}
    <rect x={L5.gerbang - 140} y={300} width={24} height={400} fill="#0a0402" /><rect x={L5.gerbang + 116} y={300} width={24} height={400} fill="#0a0402" />
    <rect x={L5.gerbang - 160} y={280} width={320} height={50} fill="#0a0402" />
    <text x={L5.gerbang} y={314} textAnchor="middle" fontFamily="Georgia, serif" fontSize={26} fill="#c8904a" opacity={0.7}>GRIYA KENANGA</text>
    {/* warung: terpal, etalase, termos */}
    <path d="M 1080 470 L 1620 450 L 1640 500 L 1060 520 Z" fill="#160604" />
    <rect x={1090} y={500} width={16} height={220} fill="#0e0402" /><rect x={1590} y={490} width={16} height={230} fill="#0e0402" />
    <rect x={1180} y={600} width={340} height={120} fill="#1a0a06" /><rect x={1186} y={606} width={328} height={60} fill="#c8a070" opacity={0.12} />
    <rect x={1450} y={560} width={30} height={46} rx={6} fill="#0e0402" />
    <Pendar id="l5-bohlam" x={1340} y={520} r={260} warna="#ffcf8a" op={0.35} />
    <Jalan w={w} />
    {gulaJatuh > 0 ? <g opacity={gulaJatuh}>{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={1150 + (acak(i) - 0.5) * 80} cy={905 + acak(i + 9) * 14} r={2} fill="#e8e0d0" />)}<rect x={1130} y={890} width={34} height={18} fill="#d8d0c0" transform="rotate(-20 1147 899)" /></g> : null}
    <rect x={2300} y={0} width={30} height={DH} fill="#020102" />
  </g>
);

// ---------- L6 makam kompleks (pagi; malam di pembuka) ----------
export const L6 = { liang: 1250, nisanBaru: Array.from({ length: 12 }, (_, i) => 820 + i * 95) };
export const Makam: React.FC<{ t: number; w?: Waktu; liang?: boolean }> = ({ t, w = "pagi", liang = true }) => {
  const pagi = w === "pagi";
  const isi = pagi ? "#121612" : "#030406";
  const Rumpun: React.FC<{ x0: number; n: number; arah: number }> = ({ x0, n, arah }) => (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * 26, puncakX = x + arah * (40 + acak(i) * 90) + Math.sin(t * 0.7 + i) * 6, puncakY = 80 + acak(i + 7) * 160;
        return (
          <g key={i}>
            <path d={`M ${x} 720 Q ${x + arah * 12} 420 ${puncakX} ${puncakY}`} stroke={isi} strokeWidth={10 - acak(i) * 4} fill="none" />
            {Array.from({ length: 6 }, (_, k) => {
              const u = 0.35 + k * 0.11, px = x + (puncakX - x) * u * u, py = 720 + (puncakY - 720) * u;
              return <ellipse key={k} cx={px + arah * 20} cy={py} rx={34} ry={7} fill={isi} transform={`rotate(${arah * (20 + k * 6)} ${px + arah * 20} ${py})`} />;
            })}
          </g>
        );
      })}
    </g>
  );
  return (
    <g>
      <Langit w={w} id={`l6-langit-${w}`} />
      {/* pepohonan jauh */}
      {Array.from({ length: 18 }, (_, i) => <ellipse key={i} cx={i * 150 + 40} cy={HZ + 10} rx={110} ry={70 + acak(i + 20) * 50} fill={pagi ? "#3a423c" : "#080a10"} opacity={0.7} />)}
      <defs><linearGradient id={`l6-tanah-${w}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pagi ? "#2c302a" : "#07080a"} /><stop offset="1" stopColor={pagi ? "#121410" : "#020203"} /></linearGradient></defs>
      <rect x={0} y={HZ + 60} width={DW} height={DH - HZ - 60} fill={`url(#l6-tanah-${w})`} />
      <Rumpun x0={20} n={14} arah={1} />
      <Rumpun x0={2160} n={14} arah={-1} />
      {/* nisan lama, miring */}
      {[520, 600, 680].map((x, i) => <path key={x} d={`M ${x} 770 L ${x} 712 Q ${x + 18} 692 ${x + 36} 712 L ${x + 36} 770 Z`} fill={isi} transform={`rotate(${(acak(i) - 0.5) * 10} ${x + 18} 770)`} />)}
      {/* nisan baru berderet rapi */}
      {L6.nisanBaru.map((x) => (
        <g key={x}>
          <ellipse cx={x + 22} cy={812} rx={56} ry={9} fill={pagi ? "#3a2a1a" : "#0a0604"} opacity={0.8} />
          <path d={`M ${x} 810 L ${x} 735 Q ${x + 22} 712 ${x + 44} 735 L ${x + 44} 810 Z`} fill={pagi ? "#a8a494" : "#22242a"} />
          <rect x={x + 8} y={752} width={28} height={3} fill="#3a3a34" opacity={0.6} /><rect x={x + 8} y={762} width={22} height={3} fill="#3a3a34" opacity={0.6} />
        </g>
      ))}
      {liang ? <g><path d={`M ${L6.liang - 110} 872 Q ${L6.liang} 852 ${L6.liang + 110} 872 Q ${L6.liang} 902 ${L6.liang - 110} 872 Z`} fill="#000" /><path d={`M ${L6.liang + 130} 884 Q ${L6.liang + 200} 820 ${L6.liang + 280} 884 Z`} fill="#3a2414" /></g> : null}
      {/* kabut berlapis */}
      {[0, 1, 2].map((k) => <rect key={k} x={0} y={600 + k * 70} width={DW} height={90} fill={pagi ? "#dce0d4" : "#2a3040"} opacity={0.1 + 0.04 * Math.sin(t * 0.5 + k)} />)}
    </g>
  );
};
void VPX;
