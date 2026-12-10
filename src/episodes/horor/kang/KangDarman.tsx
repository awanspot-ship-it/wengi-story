import React from "react";

// Kang Darman: hantu berkafan untuk cerita "Jangan Pergi, Kang". Rig khusus cerita ini.
// Bukan hantu pemburu: ia ditarik paksa oleh tali kafan. Kafan basah, putih kusam, lumpur kubur di bagian bawah,
// kain menempel di wajah (bentuk wajah terbaca), simpul tali di atas kepala, leher, dan mata kaki.
// Titik asal = tengah dasar kafan (lantai). Sumbu y ke bawah. Tinggi berdiri ±440 pada s = 1.

export const KAFAN = "#d6cfbd";
export const KAFAN_GELAP = "#7d7766";
export const KAFAN_BASAH = "#a9b0a4";
export const LUMPUR = "#4b3525";
export const TALI = "#c9b98f";
export const HIJAU = "#7fb59a";
export const LEMBAB = "#0a0d0c";

export type PoseKang = {
  hadap?: "depan" | "samping" | "belakang";
  miring?: number; // derajat kepala miring
  tunduk?: number; // derajat kepala menunduk (samping)
  badan?: number; // derajat badan condong (pivot di kaki)
  lompat?: number; // 0..1 terangkat dari lantai
  mata?: number; // 0 tertutup kain .. 1 terbuka lebar menembus kain basah
  alis?: number; // -1 marah .. 0 datar .. 1 memohon (sedih)
  pandang?: number; // -1..1 arah pupil
  tangis?: number; // 0..1 air mata menetes
  robek?: number; // 0..1 kain wajah robek: wajah cekung hitam, mulut ternganga
  lepas?: number; // 0..1 kain wajah terlepas, tampak wajah suami yang lelah
  lenganL?: [number, number]; // [bahu, siku] derajat; undefined = tangan terbungkus di dada
  lenganR?: [number, number];
  tali?: { ujung: [number, number]; kendur?: number }; // tali dari dada ke titik lokal (kendur 0 tegang .. 1 lemas)
  angin?: number; // -1..1
};

const sin = Math.sin;
const rnd = (i: number, k: number) => Math.abs(sin((i + 3) * k) * 43758.5453) % 1;


// Kontur kafan basah: titik sisi kanan diberi riak acak lalu dihaluskan, sisi kiri dicerminkan dengan riak berbeda.
const SISI: [number, number][] = [[24, -336], [44, -322], [52, -296], [47, -250], [53, -200], [49, -150], [55, -118], [44, -84], [36, -56], [33, -50]];
const BADAN_PATH = (() => {
  const kanan = SISI.map(([x, y], i) => [x + (rnd(i, 2.3) - 0.5) * 7, y] as [number, number]);
  const kiri = SISI.map(([x, y], i) => [-x - (rnd(i, 5.9) - 0.5) * 7, y] as [number, number]).reverse();
  const pts = [...kanan, ...kiri];
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    d += ` Q ${px} ${py} ${(px + cx) / 2} ${(py + cy) / 2}`;
  }
  return d + " Z";
})();

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="kfBadan" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#3d3b34" />
      <stop offset="0.34" stopColor="#c4bdab" />
      <stop offset="0.62" stopColor="#8b8677" />
      <stop offset="1" stopColor="#2b2a25" />
    </linearGradient>
    <linearGradient id="kfLumpur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={LUMPUR} stopOpacity={0} />
      <stop offset="0.55" stopColor={LUMPUR} stopOpacity={0.55} />
      <stop offset="1" stopColor="#2a1c12" stopOpacity={0.9} />
    </linearGradient>
    <radialGradient id="kfWajah" cx="50%" cy="42%" r="64%">
      <stop offset="0" stopColor="#e4decd" />
      <stop offset="0.7" stopColor="#b3ac99" />
      <stop offset="1" stopColor="#6c6757" />
    </radialGradient>
    <radialGradient id="kfKulit" cx="50%" cy="45%" r="62%">
      <stop offset="0" stopColor="#d3c2a6" />
      <stop offset="0.75" stopColor="#a08f77" />
      <stop offset="1" stopColor="#5b4f40" />
    </radialGradient>
    <radialGradient id="kfKabut" cx="50%" cy="50%" r="50%">
      <stop offset="0" stopColor={HIJAU} stopOpacity={0.28} />
      <stop offset="1" stopColor={HIJAU} stopOpacity={0} />
    </radialGradient>
  </defs>
);

// Tangan berbalut kain: dua ruas kafan lalu telapak pucat berjari panjang.
const Lengan: React.FC<{ sisi: 1 | -1; pose: [number, number]; x: number; y: number; t: number }> = ({ sisi, pose, x, y, t }) => {
  const [bahu, siku] = pose;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-sisi * bahu})`}>
      <path d={`M -17 0 C -19 40 -15 80 -11 100 L 11 100 C 15 80 19 40 17 0 Z`} fill="url(#kfBadan)" />
      <path d="M -4 6 L -2 96 M 6 10 L 5 92" stroke={KAFAN_GELAP} strokeWidth={1.2} opacity={0.5} />
      <g transform={`translate(0 100) rotate(${-sisi * siku})`}>
        <path d={`M -11 0 C -12 30 -9 60 -7 84 L 7 84 C 9 60 12 30 11 0 Z`} fill="url(#kfBadan)" />
        <path d="M -9 74 L 9 78" stroke={TALI} strokeWidth={2.6} opacity={0.9} />
        <g transform="translate(0 84)">
          <ellipse cx={0} cy={9} rx={11} ry={15} fill="#8f8776" />
          {[-12, -6, 0, 6, 12].map((a, i) => (
            <g key={i} transform={`translate(${(i - 2) * 3.6} 17) rotate(${a * sisi + sin(t * 2 + i) * 2})`}>
              <rect x={-1.7} y={0} width={3.4} height={22 + (i === 2 ? 6 : 0) - (i === 0 ? 6 : 0)} rx={1.7} fill="#8f8776" />
              <rect x={-1.2} y={14} width={2.4} height={8} rx={1.2} fill="#4b3525" opacity={0.5} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

// Tali kafan: garis tan dari dada ke ujung (Sari memegang ujung satunya), melengkung lemas bila kendur.
const Tali: React.FC<{ ujung: [number, number]; kendur: number; t: number }> = ({ ujung, kendur, t }) => {
  const a: [number, number] = [0, -250];
  const mx = (a[0] + ujung[0]) / 2;
  const my = (a[1] + ujung[1]) / 2 + kendur * 90 + sin(t * 2) * 2 * (0.3 + kendur);
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${ujung[0]} ${ujung[1]}`} stroke="#050605" strokeWidth={7} fill="none" opacity={0.35} />
      <path d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${ujung[0]} ${ujung[1]}`} stroke={TALI} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${ujung[0]} ${ujung[1]}`} stroke="#efe3bd" strokeWidth={1} fill="none" opacity={0.5} strokeDasharray="6 9" />
    </g>
  );
};

// Kepala berbalut kain basah. Wajah terbaca lewat bayangan alis, rongga mata, hidung, mulut; simpul tali di atas kepala.
const Kepala: React.FC<{ pose: PoseKang; t: number; samping?: boolean; belakang?: boolean }> = ({ pose, t, samping = false, belakang = false }) => {
  const hy = -372;
  const mata = pose.mata ?? 0;
  const alis = pose.alis ?? 0;
  const pandang = pose.pandang ?? 0;
  const tangis = pose.tangis ?? 0;
  const robek = pose.robek ?? 0;
  const lepas = pose.lepas ?? 0;
  const angin = (pose.angin ?? 0) + sin(t * 0.7) * 0.15;
  const ekorKnot = (sisi: 1 | -1, k: number) => (
    <path
      d={`M ${sisi * 3} ${hy - 50} C ${sisi * (16 + k * 6) + angin * 8} ${hy - 62 - k * 8} ${sisi * (26 + k * 10) + angin * 14} ${hy - 58 + k * 6} ${sisi * (30 + k * 12) + angin * 18 + sin(t * 2 + k) * 3} ${hy - 40 + k * 14} C ${sisi * 18 + angin * 6} ${hy - 48 + k * 8} ${sisi * 8} ${hy - 46} ${sisi * 3} ${hy - 50} Z`}
      fill={KAFAN}
      stroke={KAFAN_GELAP}
      strokeWidth={1}
    />
  );
  const tengah = (y: number) => 1.6 * sin((y - hy) * 0.1);
  const jidat = hy - 34;
  const dagu = hy + 36;
  const lebar = robek * 15;
  const celah = (() => {
    const kiri: string[] = [];
    const kanan: string[] = [];
    for (let i = 0; i <= 12; i++) {
      const y = jidat + ((dagu - jidat) * i) / 12;
      const w = lebar * sin((i / 12) * Math.PI) * (0.75 + 0.5 * rnd(i, 3.7));
      kiri.push(`${-w + tengah(y)},${y}`);
    }
    for (let i = 12; i >= 0; i--) {
      const y = jidat + ((dagu - jidat) * i) / 12;
      const w = lebar * sin((i / 12) * Math.PI) * (0.75 + 0.5 * rnd(i, 6.1));
      kanan.push(`${w + tengah(y)},${y}`);
    }
    return `M ${kiri.join(" L ")} L ${kanan.join(" L ")} Z`;
  })();
  const rahang = robek > 0.5 ? (robek - 0.5) / 0.5 : 0;

  if (belakang) {
    return (
      <g>
        <ellipse cx={0} cy={hy + 2} rx={29} ry={38} fill="url(#kfBadan)" />
        <path d={`M 0 ${hy - 36} C -4 ${hy - 10} 4 ${hy + 14} 0 ${hy + 36}`} stroke={KAFAN_GELAP} strokeWidth={1.4} fill="none" opacity={0.6} />
        {ekorKnot(-1, 0)}
        {ekorKnot(1, 1)}
        <ellipse cx={0} cy={hy - 48} rx={9} ry={5} fill={TALI} />
        <ellipse cx={0} cy={hy + 38} rx={23} ry={4} fill={TALI} opacity={0.9} />
      </g>
    );
  }

  if (samping) {
    return (
      <g>
        {lepas > 0.5 ? null : ekorKnot(-1, 0.5)}
        <path d={`M -26 ${hy - 4} C -28 ${hy - 34} -2 ${hy - 40} 14 ${hy - 36} C 25 ${hy - 31} 28 ${hy - 20} 27 ${hy - 8} L 33 ${hy + 2} L 28 ${hy + 6} L 28 ${hy + 14} C 25 ${hy + 28} 14 ${hy + 38} 2 ${hy + 38} C -14 ${hy + 36} -26 ${hy + 20} -26 ${hy - 4} Z`} fill={lepas > 0.5 ? "url(#kfKulit)" : "url(#kfWajah)"} stroke={KAFAN_GELAP} strokeWidth={1} />
        {lepas > 0.5 ? <path d={`M -26 ${hy - 6} C -26 ${hy - 36} 6 ${hy - 44} 24 ${hy - 28} C 12 ${hy - 30} -8 ${hy - 26} -26 ${hy - 6} Z`} fill="#17120e" /> : null}
        <ellipse cx={14} cy={hy - 6} rx={5} ry={4} fill="#1a1612" opacity={0.7} />
        <path d={`M 28 ${hy + 14} q -6 3 -12 2`} stroke="#2a251d" strokeWidth={1.6} fill="none" opacity={0.7} />
        {lepas > 0.5 ? null : <ellipse cx={0} cy={hy + 38} rx={17} ry={3.5} fill={TALI} />}
        {lepas > 0.5 ? null : <ellipse cx={-2} cy={hy - 46} rx={8} ry={4.5} fill={TALI} />}
      </g>
    );
  }

  return (
    <g>
      {/* wajah asli di bawah kain; baru tampak bila kain jatuh */}
      <g opacity={lepas > 0 ? 1 : 0}>
        <ellipse cx={0} cy={hy + 4} rx={26} ry={36} fill="url(#kfKulit)" />
        <path d={`M -22 ${hy + 18} C -14 ${hy + 40} 14 ${hy + 40} 22 ${hy + 18} C 14 ${hy + 30} -14 ${hy + 30} -22 ${hy + 18} Z`} fill="#2a2018" opacity={0.28} />
        <path d={`M -15 ${hy - 4} q 6 -3 11 0 M 4 ${hy - 4} q 6 -3 11 0`} stroke="#241b14" strokeWidth={2.2} fill="none" strokeLinecap="round" />
        <path d={`M -16 ${hy - 14} q 7 -5 13 -1 M 3 ${hy - 15} q 7 -4 13 1`} stroke="#241b14" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d={`M 0 ${hy - 2} q -3 12 1 15`} stroke="#6b5a44" strokeWidth={1.4} fill="none" />
        <path d={`M -7 ${hy + 24} q 7 3 14 0`} stroke="#3a2a20" strokeWidth={1.8} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(0 ${lepas * 52}) `} opacity={1 - lepas}>
        {ekorKnot(-1, 0)}
        {ekorKnot(1, 1)}
        <ellipse cx={0} cy={hy + 2} rx={29} ry={38} fill="url(#kfWajah)" />
        <path d={`M -29 ${hy - 6} C -29 ${hy - 36} 29 ${hy - 36} 29 ${hy - 6}`} fill="none" stroke={KAFAN_GELAP} strokeWidth={1.4} opacity={0.5} />
        {/* wajah terbaca dari bawah kain: rongga mata, tulang pipi, hidung, mulut */}
        <ellipse cx={-11} cy={hy - 6} rx={8.8} ry={6.5 + mata * 3} fill="#14110d" opacity={0.7 + mata * 0.15} />
        <ellipse cx={11} cy={hy - 6} rx={8.8} ry={6.5 + mata * 3} fill="#14110d" opacity={0.7 + mata * 0.15} />
        {mata > 0.05 ? (
          <g>
            {[-11, 11].map((ex, i) => (
              <g key={i} opacity={Math.min(1, mata * 1.4)}>
                <ellipse cx={ex} cy={hy - 6} rx={5.2} ry={3.4 + mata * 2.6} fill="#a9a490" />
                <circle cx={ex + pandang * 2.2} cy={hy - 5 + (alis > 0 ? 0.8 : 0)} r={2.6 + mata * 0.5} fill="#0d0907" />
                <circle cx={ex + pandang * 2.2 - 1} cy={hy - 6.4} r={0.9} fill="#fff" opacity={0.8} />
              </g>
            ))}
            <ellipse cx={0} cy={hy - 6} rx={26} ry={9} fill="url(#kfWajah)" opacity={0.5} />
          </g>
        ) : null}
        {/* alis: miring ke dalam = memohon, ke luar = marah */}
        <path d={`M -19 ${hy - 14 + alis * 3} L -4 ${hy - 14 - alis * 4}`} stroke="#3b362b" strokeWidth={1.6} strokeLinecap="round" opacity={0.12 + Math.abs(alis) * 0.3} />
        <path d={`M 19 ${hy - 14 + alis * 3} L 4 ${hy - 14 - alis * 4}`} stroke="#3b362b" strokeWidth={1.6} strokeLinecap="round" opacity={0.12 + Math.abs(alis) * 0.3} />
        <ellipse cx={-15} cy={hy + 12} rx={7} ry={11} fill="#1b1914" opacity={0.28} />
        <ellipse cx={15} cy={hy + 12} rx={7} ry={11} fill="#1b1914" opacity={0.28} />
        <ellipse cx={0} cy={hy + 22} rx={9 + sin(t * 1.2) * 0.8} ry={5.5} fill="#15130f" opacity={0.5} />
        <path d={`M 0 ${hy - 4} q -4 10 0 14 q 5 2 4 -2`} stroke="#4a4538" strokeWidth={1.6} fill="none" opacity={0.7} />
        <path d={`M -8 ${hy + 23} q 8 ${-2 - rahang * 2} 16 0`} stroke="#1a1712" strokeWidth={1.8} fill="none" strokeLinecap="round" opacity={0.75} />
        {/* lipatan kain basah yang menempel */}
        {[-18, -8, 6, 16].map((xx, i) => (
          <path key={i} d={`M ${xx} ${hy - 30} q ${(i % 2 ? 3 : -3)} 30 ${i % 2 ? -2 : 2} 62`} stroke={KAFAN_GELAP} strokeWidth={0.9} fill="none" opacity={0.28} />
        ))}
        {tangis > 0.02
          ? [-11, 11].map((ex, i) => {
              const u = (t * 0.6 + i * 0.37) % 1;
              return (
                <g key={i} opacity={tangis}>
                  <path d={`M ${ex} ${hy + 1} q ${i ? 1 : -1} 14 ${i ? 3 : -3} ${24 + u * 14}`} stroke="#9fc2c8" strokeWidth={1.8} fill="none" opacity={0.65} />
                  <ellipse cx={ex + (i ? 3 : -3)} cy={hy + 28 + u * 18} rx={1.8} ry={3} fill="#9fc2c8" opacity={0.8 * (1 - u * 0.5)} />
                </g>
              );
            })
          : null}
        {/* kain robek: celah hitam, rongga mata cekung, mulut ternganga */}
        {robek > 0.04 ? (
          <g>
            <path d={celah} fill="#050404" />
            <path d={celah} fill="none" stroke={KAFAN_GELAP} strokeWidth={1.4} />
            <ellipse cx={-11} cy={hy - 6} rx={5 + robek * 6} ry={4 + robek * 8} fill="#000" opacity={robek} />
            <ellipse cx={11} cy={hy - 6} rx={5 + robek * 6} ry={4 + robek * 8} fill="#000" opacity={robek} />
            <circle cx={-11} cy={hy - 5} r={1.5 * robek} fill="#e9e4d2" opacity={0.9} />
            <circle cx={11} cy={hy - 5} r={1.5 * robek} fill="#e9e4d2" opacity={0.9} />
            {rahang > 0 ? <ellipse cx={0} cy={hy + 22 + rahang * 8} rx={6 + rahang * 12} ry={3 + rahang * 24} fill="#000" /> : null}
            {Array.from({ length: 9 }, (_, i) => {
              const u = (i + 0.5) / 9;
              const y = jidat + (dagu - jidat) * u;
              const w = lebar * sin(u * Math.PI);
              const goyang = sin(t * (2 + rnd(i, 2.2)) + i) * 3;
              return <path key={i} d={`M ${(i % 2 ? 1 : -1) * w * 0.9} ${y} q ${goyang} ${8 + rnd(i, 7.1) * 10} ${goyang * 1.4 + (i % 2 ? -2 : 2)} ${16 + rnd(i, 4.4) * 16}`} stroke={i % 3 ? KAFAN : KAFAN_GELAP} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.9} />;
            })}
          </g>
        ) : null}
        {/* tali di leher dan di atas kepala */}
        <ellipse cx={0} cy={hy - 48} rx={9} ry={5} fill={TALI} />
        <path d={`M -24 ${hy + 37} Q 0 ${hy + 46} 24 ${hy + 37}`} stroke={TALI} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

export const KangDarman: React.FC<{ pose?: PoseKang; x: number; y: number; s?: number; t?: number }> = ({ pose = {}, x, y, s = 1, t = 0 }) => {
  const hadap = pose.hadap ?? "depan";
  const lompat = pose.lompat ?? 0;
  const angin = (pose.angin ?? 0) + sin(t * 0.6) * 0.12;
  const miring = pose.miring ?? 0;
  const tunduk = pose.tunduk ?? 0;
  const badan = (pose.badan ?? 0) + sin(t * 0.8) * 0.5;
  const angkat = lompat * 54 + (lompat ? sin(t * 1.7) * 4 : 0);
  const nafas = sin(t * 1.2) * 1.2;
  const L = pose.lenganL;
  const R = pose.lenganR;
  const sempit = hadap === "samping" ? 0.62 : 1;

  const tubuh = (
    <g transform={`scale(${sempit} 1)`}>
      {/* badan pocong: bahu sempit, dada, pinggang, lutut, mengecil ke mata kaki */}
      <path
        d={BADAN_PATH}
        fill="url(#kfBadan)"
        stroke={hadap === "belakang" ? "none" : KAFAN_GELAP}
        strokeWidth={1}
      />
      {/* lumpur kubur naik dari bawah */}
      <path d={`M -50 -200 C -54 -112 -44 -84 -33 -50 L 33 -50 C 44 -84 54 -112 50 -200 Z`} fill="url(#kfLumpur)" />
      {Array.from({ length: 7 }, (_, i) => (
        <ellipse key={i} cx={-34 + rnd(i, 4.4) * 68} cy={-120 + rnd(i, 9.1) * 60} rx={3 + rnd(i, 2.7) * 7} ry={2 + rnd(i, 3.3) * 5} fill={LUMPUR} opacity={0.55} />
      ))}
      {/* lipatan kafan basah */}
      {[-34, -20, -6, 10, 24, 38].map((xx, i) => (
        <path key={i} d={`M ${xx * 0.8} -318 C ${xx + (i % 2 ? 6 : -6)} -250 ${xx - 3} -170 ${xx * 0.9} -56`} stroke="#1f1e1a" strokeWidth={1.4} fill="none" opacity={0.3 + (i % 3) * 0.08} />
      ))}
      {[-290, -250, -210].map((yy, i) => (
        <path key={i} d={`M -46 ${yy} q 46 ${8 + i * 2} 92 0`} stroke={KAFAN_GELAP} strokeWidth={1} fill="none" opacity={0.22} />
      ))}
      {/* pinggir kanan: cahaya pucat kehijauan dari lampu teras */}
      <path d="M -50 -296 C -56 -250 -48 -200 -50 -150" stroke={HIJAU} strokeWidth={1.6} fill="none" opacity={0.55} />
      {/* simpul tali di mata kaki + ujung kain mengembang */}
      <ellipse cx={0} cy={-48} rx={36} ry={5.5} fill={TALI} />
      <path d={`M -34 -46 L -42 -6 C -30 ${-2 + sin(t * 2) * 2} -16 -8 -4 -4 L 0 -44 Z`} fill={KAFAN} stroke={KAFAN_GELAP} strokeWidth={1} />
      <path d={`M 34 -46 L 42 -6 C 30 ${-2 + sin(t * 2 + 1) * 2} 16 -8 4 -4 L 0 -44 Z`} fill={KAFAN_BASAH} stroke={KAFAN_GELAP} strokeWidth={1} />
      <path d={`M -42 -6 C -30 -2 -16 -8 -4 -4 C 4 -8 16 -2 30 -2 L 42 -6`} fill="none" stroke={LUMPUR} strokeWidth={4} opacity={0.6} />
      {/* ikatan leher */}
      <path d={`M -24 -334 Q 0 -326 24 -334`} stroke={TALI} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* tangan terbungkus menyilang di dada bila lengan tidak diangkat */}
      {!L && !R && hadap === "depan" ? (
        <g>
          <ellipse cx={0} cy={-262 + nafas * 0.5} rx={30} ry={16} fill="url(#kfBadan)" opacity={0.95} />
          <path d="M -26 -262 Q 0 -250 26 -270 M -22 -274 Q 0 -262 24 -256" stroke={KAFAN_GELAP} strokeWidth={1.2} fill="none" opacity={0.5} />
        </g>
      ) : null}
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Defs />
      <ellipse cx={0} cy={4} rx={130} ry={20} fill="url(#kfKabut)" opacity={0.85 + sin(t) * 0.1} />
      <ellipse cx={0} cy={4} rx={52 - lompat * 14} ry={7} fill="#000" opacity={0.5 - lompat * 0.25} />
      <g transform={`translate(0 ${-angkat})`}>
        <g transform={`rotate(${badan} 0 0)`}>
          {pose.tali ? <Tali ujung={pose.tali.ujung} kendur={pose.tali.kendur ?? 0} t={t} /> : null}
          {tubuh}
          {/* tetes air dari ujung kain */}
          {[-26, 0, 22].map((dx, i) => {
            const u = (t * 0.7 + i * 0.31) % 1;
            return <ellipse key={i} cx={dx} cy={-10 + u * (angkat + 40)} rx={1.8} ry={3.2} fill="#9fc2c8" opacity={0.7 * (1 - u)} />;
          })}
          {L ? <Lengan sisi={-1} pose={L} x={-44 * sempit} y={-308} t={t} /> : null}
          {R ? <Lengan sisi={1} pose={R} x={44 * sempit} y={-308} t={t} /> : null}
          <g transform={`translate(0 ${nafas}) rotate(${miring + tunduk} 0 -336) translate(0 -336) scale(1.14) translate(0 336)`}>
            <Kepala pose={pose} t={t} samping={hadap === "samping"} belakang={hadap === "belakang"} />
          </g>
          <path d={`M -60 -330 q ${angin * 10} 40 ${angin * 14} 90`} stroke="none" fill="none" />
        </g>
      </g>
    </g>
  );
};

// ---------- interpolasi pose antar keyframe ----------
type NilaiPose = Required<Omit<PoseKang, "lenganL" | "lenganR" | "tali" | "hadap">>;
const DASAR: NilaiPose = { miring: 0, tunduk: 0, badan: 0, lompat: 0, mata: 0, alis: 0, pandang: 0, tangis: 0, robek: 0, lepas: 0, angin: 0 };
const halusK = (u: number) => u * u * (3 - 2 * u);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpArr = (a: number[], b: number[], k: number) => a.map((v, i) => lerp(v, b[i], k));

export const poseKangDi = (kf: [number, PoseKang][], t: number): PoseKang => {
  if (t <= kf[0][0]) return kf[0][1];
  if (t >= kf[kf.length - 1][0]) return kf[kf.length - 1][1];
  let i = 0;
  while (i < kf.length - 2 && t >= kf[i + 1][0]) i++;
  const [t0, a] = kf[i];
  const [t1, b] = kf[i + 1];
  const k = halusK((t - t0) / Math.max(0.001, t1 - t0));
  const out: PoseKang = { hadap: a.hadap ?? "depan" };
  for (const key of Object.keys(DASAR) as (keyof NilaiPose)[]) {
    out[key] = lerp(a[key] ?? DASAR[key], b[key] ?? DASAR[key], k);
  }
  if (a.lenganL || b.lenganL) out.lenganL = lerpArr(a.lenganL ?? [8, 6], b.lenganL ?? [8, 6], k) as [number, number];
  if (a.lenganR || b.lenganR) out.lenganR = lerpArr(a.lenganR ?? [8, 6], b.lenganR ?? [8, 6], k) as [number, number];
  if (a.tali || b.tali) {
    const ta = a.tali ?? (b.tali as NonNullable<PoseKang["tali"]>);
    const tb = b.tali ?? (a.tali as NonNullable<PoseKang["tali"]>);
    out.tali = { ujung: lerpArr(ta.ujung, tb.ujung, k) as [number, number], kendur: lerp(ta.kendur ?? 0, tb.kendur ?? 0, k) };
  }
  return out;
};

