import React from "react";

// Nyi Kenanga: hantu sinden untuk cerita "Sinden Pukul Satu". Rig khusus cerita ini.
// Badan tetap SILUET hitam keunguan; hidup hanya lewat aksen: emas (tusuk konde, tepi kebaya, stagen), melati kenanga pucat,
// selendang merah, kilau nila di tepi, dan wajah polos pucat yang retak membuka memperlihatkan sobekan kain.
// Titik asal = tengah dasar kain jarik (lantai). Sumbu y ke bawah. Tinggi berdiri ±430 pada s = 1 (kepala + sanggul).

export const SIL = "#07030a";
export const NILA = "#46579e";
export const EMAS = "#c49a4a";
export const MERAH = "#b3141c";
export const MARUN = "#6a1218";
export const PUCAT = "#d9d2e0";
export const KENANGA = "#e6dc9a";

export type PoseNyi = {
  hadap?: "depan" | "belakang" | "samping";
  turun?: number; // 0 berdiri .. 1 bersimpuh di lantai
  putar?: number; // 0..1 kepala berputar (0 belakang kepala .. 1 wajah menghadap penonton), untuk badan membelakangi
  miring?: number; // derajat kepala miring
  tunduk?: number; // derajat menunduk (samping)
  badan?: number; // derajat badan condong
  melayang?: number; // 0..1 terangkat dari lantai
  lenganL?: [number, number, number]; // [bahu, siku, pergelangan] derajat, lengan di kiri layar
  lenganR?: [number, number, number];
  jari?: number; // 0 terbuka .. 1 mengepal
  retak?: number; // 0 mulus .. 1 terbuka penuh
  nyala?: number; // 0..1 cahaya amber di dalam retakan
  angin?: number; // -1..1
  ekor?: { ujung: [number, number]; gelombang?: number; lebar?: number }; // ujung selendang yang melesat (koordinat lokal)
};

const sin = Math.sin;
const cos = Math.cos;
const rnd = (i: number, k: number) => Math.abs(sin((i + 3) * k) * 43758.5453) % 1;

export const Ruas: React.FC<{ p: number; a: number; b: number }> = ({ p, a, b }) => (
  <>
    <circle cx={0} cy={0} r={a / 2} fill={SIL} />
    <path d={`M ${-a / 2} 0 C ${-a / 2} ${p * 0.5} ${-b / 2 - 1.5} ${p * 0.72} ${-b / 2} ${p} L ${b / 2} ${p} C ${b / 2 + 1.5} ${p * 0.72} ${a / 2} ${p * 0.5} ${a / 2} 0 Z`} fill={SIL} />
    <circle cx={0} cy={p} r={b / 2} fill={SIL} />
  </>
);

// Tangan dengan jari panjang berruas tiga dan kuku pucat.
export const Tangan: React.FC<{ sisi: 1 | -1; kepal: number; t: number }> = ({ sisi, kepal, t }) => {
  const pj = [32, 42, 45, 40, 30];
  const sebar = [-30, -15, 0, 15, 28].map((v) => v * sisi);
  return (
    <g>
      <ellipse cx={0} cy={13} rx={12} ry={18} fill={SIL} />
      {pj.map((p, i) => {
        const gerak = sin(t * 2 + i * 1.2) * 2;
        const a1 = sebar[i] * (1 - kepal * 0.85) + gerak;
        const k1 = 6 + kepal * 62;
        const k2 = 5 + kepal * 70;
        return (
          <g key={i} transform={`translate(${(i - 2) * 4.8} 22) rotate(${a1})`}>
            <rect x={-2} y={0} width={4} height={p * 0.46} rx={2} fill={SIL} />
            <g transform={`translate(0 ${p * 0.46}) rotate(${-k1 * sisi})`}>
              <rect x={-1.8} y={0} width={3.6} height={p * 0.34} rx={1.8} fill={SIL} />
              <g transform={`translate(0 ${p * 0.34}) rotate(${-k2 * sisi})`}>
                <path d={`M -1.6 0 L 0 ${p * 0.3} L 1.6 0 Z`} fill={SIL} />
                <path d={`M -0.8 ${p * 0.12} L 0 ${p * 0.34} L 0.8 ${p * 0.12} Z`} fill={PUCAT} opacity={0.7} />
              </g>
            </g>
          </g>
        );
      })}
    </g>
  );
};

const Lengan: React.FC<{ sisi: 1 | -1; pose: [number, number, number]; x: number; y: number; kepal: number; t: number }> = ({ sisi, pose, x, y, kepal, t }) => {
  const [bahu, siku, tangan] = pose;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sisi * bahu})`}>
      <Ruas p={118} a={19} b={13} />
      <g transform={`translate(0 118) rotate(${-sisi * siku})`}>
        <Ruas p={146} a={13} b={9} />
        <circle cx={0} cy={134} r={6.4} fill="none" stroke={EMAS} strokeWidth={2.2} opacity={0.85} />
        <g transform={`translate(0 146) rotate(${-sisi * tangan})`}>
          <Tangan sisi={sisi} kepal={kepal} t={t} />
        </g>
      </g>
    </g>
  );
};

// Pita selendang: dua kurva sejajar bergelombang, runcing di ujung.
export const Pita: React.FC<{ a: [number, number]; b: [number, number]; lebar: number; gelombang: number; t: number; seed?: number; opa?: number }> = ({ a, b, lebar, gelombang, t, seed = 0, opa = 1 }) => {
  const N = 26;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const pj = Math.hypot(dx, dy) || 1;
  const nx = -dy / pj;
  const ny = dx / pj;
  const kiri: string[] = [];
  const kanan: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const amp = gelombang * Math.min(1, u * 2.2) * (0.5 + 0.5 * u);
    const off = amp * sin(u * Math.PI * 3.2 - t * 2.4 + seed);
    const cx = a[0] + dx * u + nx * off;
    const cy = a[1] + dy * u + ny * off;
    const w = (lebar / 2) * (1 - u * 0.78) * (0.85 + 0.15 * sin(u * 9 + t * 3 + seed));
    kiri.push(`${cx + nx * w},${cy + ny * w}`);
    kanan.unshift(`${cx - nx * w},${cy - ny * w}`);
  }
  const d = `M ${kiri.join(" L ")} L ${kanan.join(" L ")} Z`;
  return (
    <g opacity={opa}>
      <path d={d} fill={MERAH} />
      <path d={d} fill="url(#merahGrad)" />
      <path d={`M ${kiri.join(" L ")}`} fill="none" stroke="#e0505a" strokeWidth={1.2} opacity={0.5} />
    </g>
  );
};

// Sanggul tinggi bertusuk konde emas dan untaian melati kenanga.
const Sanggul: React.FC<{ hy: number; t: number; angin: number; belakang?: boolean }> = ({ hy, t, angin, belakang = false }) => {
  const sy = hy - 52;
  return (
    <g>
      <ellipse cx={0} cy={sy} rx={36} ry={25} fill={SIL} />
      <ellipse cx={-2} cy={sy - 22} rx={22} ry={17} fill={SIL} />
      <path d={`M -26 ${sy - 4} Q 0 ${sy - 40} 26 ${sy - 4}`} fill="none" stroke={NILA} strokeWidth={1} opacity={0.4} />
      {[-34, -20, 14, 30].map((d, i) => (
        <g key={i} transform={`translate(0 ${sy - 6}) rotate(${d})`}>
          <line x1={0} y1={0} x2={0} y2={-44 - (i % 2) * 8} stroke={EMAS} strokeWidth={1.8} opacity={0.9} />
          <circle cx={0} cy={-48 - (i % 2) * 8} r={3.2} fill={EMAS} />
        </g>
      ))}
      {[-1, 1].map((sisi) =>
        Array.from({ length: 3 }, (_, k) => {
          const x0 = sisi * (22 + k * 6);
          const goyang = sin(t * 1.3 + k + sisi) * 3 + angin * 8;
          return (
            <g key={`${sisi}-${k}`}>
              <path d={`M ${x0} ${sy + 8} C ${x0 + sisi * 8 + goyang} ${sy + 50} ${x0 + sisi * 4 + goyang * 1.4} ${sy + 90} ${x0 + sisi * 6 + goyang * 1.8} ${sy + 132 + k * 18}`} fill="none" stroke={SIL} strokeWidth={2} opacity={belakang ? 0.8 : 0.9} />
              {Array.from({ length: 7 }, (_, j) => (
                <circle key={j} cx={x0 + sisi * (3 + j * 0.9) + goyang * (j / 6) * 1.6} cy={sy + 18 + j * (14 + k * 2)} r={2.6} fill={KENANGA} opacity={0.82} />
              ))}
            </g>
          );
        }),
      )}
    </g>
  );
};

// Wajah polos pucat dengan retakan tengah; saat terbuka tampak sobekan kain dan cahaya amber di dalam.
const WajahPolos: React.FC<{ hy: number; retak: number; nyala: number; t: number; lebarX?: number }> = ({ hy, retak, nyala, t, lebarX = 1 }) => {
  const w = retak * 17;
  const jidat = hy - 36;
  const dagu = hy + 40;
  const tengah = (y: number) => 2.2 * sin((y - hy) * 0.09);
  const kiri = Array.from({ length: 13 }, (_, i) => {
    const y = jidat + ((dagu - jidat) * i) / 12;
    const lebar = w * Math.sin((i / 12) * Math.PI) * (0.8 + 0.4 * rnd(i, 3.1));
    return `${-lebar + tengah(y)},${y}`;
  });
  const kanan = Array.from({ length: 13 }, (_, i) => {
    const j = 12 - i;
    const y = jidat + ((dagu - jidat) * j) / 12;
    const lebar = w * Math.sin((j / 12) * Math.PI) * (0.8 + 0.4 * rnd(j, 5.3));
    return `${lebar + tengah(y)},${y}`;
  });
  const celah = `M ${kiri.join(" L ")} L ${kanan.join(" L ")} Z`;
  const rahang = retak > 0.55 ? (retak - 0.55) / 0.45 : 0;
  return (
    <g transform={`scale(${lebarX} 1)`}>
      <defs>
        <radialGradient id="wajahNyi" cx="50%" cy="44%" r="62%">
          <stop offset="0" stopColor={PUCAT} stopOpacity={0.96} />
          <stop offset="0.6" stopColor="#9a90a6" stopOpacity={0.85} />
          <stop offset="1" stopColor={SIL} stopOpacity={1} />
        </radialGradient>
        <radialGradient id="dalamNyi" cx="50%" cy="50%" r="55%">
          <stop offset="0" stopColor="#ffb347" stopOpacity={0.9} />
          <stop offset="1" stopColor="#1a0408" stopOpacity={1} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={hy + 2} rx={27} ry={39} fill="url(#wajahNyi)" />
      {/* garis retak halus yang selalu ada */}
      <path d={`M 0 ${jidat} C ${tengah(hy - 16)} ${hy - 14} ${tengah(hy + 10)} ${hy + 14} 0 ${dagu}`} stroke="#0c0610" strokeWidth={1.1} fill="none" opacity={0.32 + retak * 0.5} />
      {retak > 0.12 ? (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const y0 = jidat + 14 + i * 14;
            const arah = i % 2 ? 1 : -1;
            return <path key={i} d={`M ${tengah(y0)} ${y0} l ${arah * (5 + retak * 12)} ${3 + rnd(i, 4.1) * 5} l ${arah * (4 + retak * 8)} ${-2}`} stroke="#0c0610" strokeWidth={1} fill="none" opacity={Math.min(0.7, retak * 1.4)} />;
          })}
        </g>
      ) : null}
      {w > 0.6 ? (
        <g>
          <path d={celah} fill="url(#dalamNyi)" />
          <path d={celah} fill="none" stroke="#05020a" strokeWidth={1.6} />
          {/* sobekan kain di dalam retakan */}
          {Array.from({ length: 12 }, (_, i) => {
            const u = (i + 0.5) / 12;
            const y = jidat + (dagu - jidat) * u;
            const lebar = w * Math.sin(u * Math.PI);
            const goyang = sin(t * (2 + rnd(i, 2.2)) + i) * 4;
            const panjang = 14 + rnd(i, 7.1) * 22;
            return (
              <path key={i} d={`M ${(i % 2 ? 1 : -1) * lebar * 0.9} ${y} q ${goyang} ${panjang * 0.5} ${goyang * 1.6 + (i % 2 ? -3 : 3)} ${panjang}`} stroke={i % 3 === 0 ? PUCAT : MERAH} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.85} />
            );
          })}
          {nyala > 0.05 ? <ellipse cx={0} cy={hy + 4} rx={w * 0.7} ry={22} fill="#ffb347" opacity={nyala * 0.4} /> : null}
        </g>
      ) : null}
      {/* rahang yang ikut terbuka saat retak penuh */}
      {rahang > 0 ? (
        <g>
          <ellipse cx={0} cy={hy + 26 + rahang * 10} rx={7 + rahang * 14} ry={4 + rahang * 26} fill="#05020a" />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M ${-9 + i * 3.6} ${hy + 22} q ${sin(t * 3 + i) * 3} ${10 + rahang * 16} ${sin(t * 2 + i) * 4} ${22 + rahang * 24}`} stroke={i % 2 ? MERAH : PUCAT} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.85 * rahang} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

export const NyiKenanga: React.FC<{ pose?: PoseNyi; x: number; y: number; s?: number; t?: number }> = ({ pose = {}, x, y, s = 1, t = 0 }) => {
  const hadap = pose.hadap ?? "depan";
  const turun = pose.turun ?? 0;
  const lantai = (pose.melayang ?? 0) * 44 + (pose.melayang ? sin(t * 1.5) * 5 : 0);
  const angin = (pose.angin ?? 0) + sin(t * 0.6) * 0.12;
  const L = pose.lenganL ?? [8, 8, 0];
  const R = pose.lenganR ?? [8, 8, 0];
  const jari = pose.jari ?? 0.2;
  const retak = pose.retak ?? 0;
  const putar = pose.putar ?? 0;
  const miring = pose.miring ?? 0;
  const badan = (pose.badan ?? 0) + sin(t * 0.9) * 0.7;
  const hy = -352;
  const turunPx = 118 * turun;
  const nafas = sin(t * 1.4) * 1.1;

  // kain jarik: berdiri = sempit sampai mata kaki; bersimpuh = gundukan lebar
  const jarik = () => {
    if (turun > 0.5) {
      const lebar = 124;
      const atas = -52;
      return (
        <g>
          <path d={`M -44 ${atas} C -70 ${atas + 6} ${-lebar} -24 ${-lebar - 6} -4 L ${lebar + 6} -4 C ${lebar} -24 70 ${atas + 6} 44 ${atas} Z`} fill={SIL} />
          {[-0.6, -0.25, 0.2, 0.55].map((f, i) => (
            <path key={i} d={`M ${f * 40} ${atas + 8} C ${f * 80} -30 ${f * 100} -16 ${f * lebar} -6`} stroke={NILA} strokeWidth={0.9} fill="none" opacity={0.25} />
          ))}
          <path d={`M ${-lebar - 6} -4 L ${lebar + 6} -4`} stroke={EMAS} strokeWidth={1.6} opacity={0.5} />
        </g>
      );
    }
    const hem = -lantai - 4;
    const M = 16;
    const bawah = Array.from({ length: M + 1 }, (_, i) => {
      const u = i / M;
      const xx = -42 + u * 84 + (pose.melayang ? (rnd(i, 5.5) - 0.5) * 12 : 0);
      const yy = hem + (pose.melayang ? (rnd(i, 8.3) * 26 + sin(t * 1.6 + i) * 6) * (i % 2 ? 1 : 0.6) : 0) + angin * 3 * (u - 0.5);
      return `L ${xx} ${yy}`;
    });
    return (
      <g>
        <path d={`M -38 -178 C -44 -130 -40 -80 -44 ${hem - 8} ${bawah.join(" ")} L 44 ${hem - 8} C 40 -80 44 -130 38 -178 Z`} fill={SIL} />
        {[-24, -10, 6, 20].map((xx, i) => (
          <path key={i} d={`M ${xx} -150 C ${xx + 4} -100 ${xx - 2} -50 ${xx + 2} ${hem - 4}`} stroke={NILA} strokeWidth={0.8} fill="none" opacity={0.22} />
        ))}
        {/* motif parang samar berwarna emas */}
        {[-120, -90, -60, -30].map((yy, i) => (
          <path key={i} d={`M -30 ${yy} q 20 -14 40 -8 q 12 4 20 -6`} stroke={EMAS} strokeWidth={1.2} fill="none" opacity={0.2} />
        ))}
        <path d={`M -40 ${hem - 4} ${bawah.join(" ")} L 40 ${hem - 4}`} fill="none" stroke={MARUN} strokeWidth={2} opacity={0.6} />
      </g>
    );
  };

  // badan atas kebaya: bahu sempit, pinggang ramping, tepi emas dan stagen
  const badanAtas = (
    <g>
      <path d={`M -34 -298 C -40 -270 -36 -226 -33 -176 L 33 -176 C 36 -226 40 -270 34 -298 C 20 -306 -20 -306 -34 -298 Z`} fill={SIL} />
      <rect x={-8} y={-300} width={16} height={34} rx={4} fill="#12091a" opacity={0.9} />
      <path d={`M -8 -300 L -8 -262 M 8 -300 L 8 -262`} stroke={EMAS} strokeWidth={1.3} opacity={0.7} />
      <path d={`M -33 -184 Q 0 -178 33 -184`} stroke={EMAS} strokeWidth={3} fill="none" opacity={0.75} />
      <path d={`M -34 -298 C -40 -270 -36 -226 -33 -176`} stroke={NILA} strokeWidth={1.2} fill="none" opacity={0.45} />
    </g>
  );

  const merahGrad = (
    <defs>
      <linearGradient id="merahGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8a1018" stopOpacity={0.9} />
        <stop offset="1" stopColor="#e0303c" stopOpacity={0.6} />
      </linearGradient>
      <filter id="tepiNyi" x="-30%" y="-10%" width="160%" height="120%">
        <feDropShadow dx={-2.2} dy={0} stdDeviation={0.6} floodColor={NILA} floodOpacity={0.55} />
      </filter>
      <radialGradient id="kabutNyi" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor={NILA} stopOpacity={0.3} />
        <stop offset="1" stopColor={NILA} stopOpacity={0} />
      </radialGradient>
    </defs>
  );

  const selendangTerurai = (
    <g>
      {/* melintang di bahu dan dada, menjuntai */}
      <Pita a={[-34, -296]} b={[26 + angin * 6, -150 + turunPx * 0.0]} lebar={20} gelombang={4} t={t} seed={0.4} />
      <Pita a={[34, -296]} b={[44 + angin * 8, -20 - lantai]} lebar={22} gelombang={9} t={t} seed={1.7} />
    </g>
  );

  const ekor = pose.ekor ? <Pita a={[30, -270 + turunPx]} b={pose.ekor.ujung} lebar={pose.ekor.lebar ?? 26} gelombang={pose.ekor.gelombang ?? 40} t={t} seed={2.6} /> : null;

  const kepalaDepan = (rotasi: number, lebarX: number) => (
    <g transform={`translate(0 ${nafas}) rotate(${rotasi} 0 ${hy + 36})`}>
      <ellipse cx={0} cy={hy + 4} rx={30} ry={42} fill={SIL} />
      <Sanggul hy={hy} t={t} angin={angin} />
      <WajahPolos hy={hy} retak={retak} nyala={pose.nyala ?? 0} t={t} lebarX={lebarX} />
      {/* godheg: ikal rambut di pelipis */}
      {[-1, 1].map((sisi) => (
        <path key={sisi} d={`M ${sisi * 22} ${hy - 14} q ${sisi * 8} 6 ${sisi * 3} 14 q ${-sisi * 4} 5 ${-sisi * 1} 10`} stroke={SIL} strokeWidth={5} fill="none" strokeLinecap="round" />
      ))}
      {/* rambut menutup sisi kepala */}
      <path d={`M -31 ${hy - 10} C -34 ${hy - 40} 34 ${hy - 40} 31 ${hy - 10} C 30 ${hy - 30} -30 ${hy - 30} -31 ${hy - 10} Z`} fill={SIL} />
    </g>
  );

  const kepalaBelakang = (rotasi: number) => (
    <g transform={`translate(0 ${nafas}) rotate(${rotasi} 0 ${hy + 36})`}>
      <ellipse cx={0} cy={hy + 4} rx={31} ry={43} fill={SIL} />
      <Sanggul hy={hy} t={t} angin={angin} belakang />
      <path d={`M -30 ${hy - 20} C -34 ${hy + 24} -20 ${hy + 46} 0 ${hy + 48} C 20 ${hy + 46} 34 ${hy + 24} 30 ${hy - 20}`} fill={SIL} />
      <path d={`M -24 ${hy - 26} C -10 ${hy - 34} 10 ${hy - 34} 24 ${hy - 26}`} stroke={NILA} strokeWidth={1} fill="none" opacity={0.4} />
    </g>
  );

  // kepala berputar: belakang -> depan lewat penyempitan horizontal
  const sudutPutar = putar * Math.PI;
  const lebarPutar = Math.abs(cos(sudutPutar));
  const kepalaPutar = putar < 0.5 ? (
    <g transform={`scale(${Math.max(0.08, lebarPutar)} 1)`}>{kepalaBelakang(miring)}</g>
  ) : (
    <g>{kepalaDepan(miring, Math.max(0.08, lebarPutar))}</g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {merahGrad}
      <ellipse cx={0} cy={4} rx={150} ry={22} fill="url(#kabutNyi)" opacity={0.85 + sin(t) * 0.1} />
      {pose.melayang ? <ellipse cx={0} cy={6} rx={78} ry={9} fill="#000" opacity={0.42} /> : null}
      <g filter={s > 1.8 ? undefined : "url(#tepiNyi)"}>
        {ekor}
        <g transform={`rotate(${badan} 0 -120)`}>
          {jarik()}
          <g transform={`translate(0 ${turunPx})`}>
            {badanAtas}
            {hadap === "samping" ? (
              <g>
                <Lengan sisi={1} pose={R} x={4} y={-292} kepal={jari} t={t} />
                {kepalaSamping(hy, t, angin, miring, pose.tunduk ?? 0, nafas)}
                <Pita a={[-6, -290]} b={[-120 - angin * 30, -200 - lantai * 0.3]} lebar={20} gelombang={10} t={t} seed={0.9} />
                <Lengan sisi={-1} pose={L} x={-4} y={-292} kepal={jari} t={t} />
              </g>
            ) : (
              <g>
                {hadap === "belakang" ? null : selendangTerurai}
                <Lengan sisi={-1} pose={L} x={-40} y={-292} kepal={jari} t={t} />
                <Lengan sisi={1} pose={R} x={40} y={-292} kepal={jari} t={t} />
                {hadap === "belakang" ? selendangTerurai : null}
                {/* leher panjang */}
                <rect x={-7} y={hy + 36} width={14} height={30} rx={5} fill={SIL} />
                {hadap === "belakang" ? kepalaPutar : kepalaDepan(miring, 1)}
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
};

// Kepala tampak samping: wajah polos pucat tanpa fitur (topeng belum dilukis), sanggul tinggi, godheg, melati.
const kepalaSamping = (hy: number, t: number, angin: number, miring: number, tunduk: number, nafas: number) => (
  <g transform={`translate(0 ${nafas}) rotate(${tunduk + miring} 0 ${hy + 36})`}>
    <rect x={-6} y={hy + 36} width={14} height={30} rx={5} fill={SIL} />
    <path d={`M -26 ${hy - 4} C -28 ${hy - 32} -4 ${hy - 38} 12 ${hy - 34} C 24 ${hy - 30} 29 ${hy - 20} 28 ${hy - 9} L 33 ${hy + 3} L 29 ${hy + 6} L 29 ${hy + 12} L 28 ${hy + 16} L 28 ${hy + 21} C 25 ${hy + 31} 15 ${hy + 36} 6 ${hy + 36} C -7 ${hy + 36} -18 ${hy + 28} -22 ${hy + 18} C -28 ${hy + 10} -27 ${hy + 2} -26 ${hy - 4} Z`} fill={SIL} />
    <path d={`M 8 ${hy - 26} C 22 ${hy - 22} 27 ${hy - 12} 26 ${hy - 4} L 30 ${hy + 4} L 27 ${hy + 6} L 27 ${hy + 12} C 24 ${hy + 26} 14 ${hy + 32} 4 ${hy + 32} C 10 ${hy + 16} 12 ${hy - 6} 8 ${hy - 26} Z`} fill="url(#wajahNyi)" opacity={0.9} />
    <Sanggul hy={hy} t={t} angin={angin} />
    <path d={`M 14 ${hy - 8} q 7 4 3 11 q -3 4 0 8`} stroke={SIL} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- interpolasi pose antar keyframe ----------
const DASAR: Required<Omit<PoseNyi, "ekor">> = {
  hadap: "depan", turun: 0, putar: 0, miring: 0, tunduk: 0, badan: 0, melayang: 0,
  lenganL: [8, 8, 0], lenganR: [8, 8, 0], jari: 0.2, retak: 0, nyala: 0, angin: 0,
};
const lerpNilai = (a: unknown, b: unknown, k: number): unknown => {
  if (typeof a === "number" && typeof b === "number") return a + (b - a) * k;
  if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => lerpNilai(v, b[i], k));
  return k < 1 ? a : b;
};
const halusK = (u: number) => u * u * (3 - 2 * u);
// kf: [detik, pose][]; di luar rentang menahan pose ujung. `hadap` mengikuti keyframe sebelumnya.
export const poseDi = (kf: [number, PoseNyi][], t: number): PoseNyi => {
  if (t <= kf[0][0]) return kf[0][1];
  if (t >= kf[kf.length - 1][0]) return kf[kf.length - 1][1];
  let i = 0;
  while (i < kf.length - 2 && t >= kf[i + 1][0]) i++;
  const [t0, a] = kf[i];
  const [t1, b] = kf[i + 1];
  const k = halusK((t - t0) / Math.max(0.001, t1 - t0));
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(DASAR) as (keyof typeof DASAR)[]) {
    out[key] = key === "hadap" ? a.hadap ?? DASAR.hadap : lerpNilai(a[key] ?? DASAR[key], b[key] ?? DASAR[key], k);
  }
  if (a.ekor || b.ekor) {
    const ea = a.ekor ?? { ujung: (b.ekor as NonNullable<PoseNyi["ekor"]>).ujung, gelombang: 0, lebar: 0 };
    const eb = b.ekor ?? { ujung: (a.ekor as NonNullable<PoseNyi["ekor"]>).ujung, gelombang: 0, lebar: 0 };
    out.ekor = { ujung: lerpNilai(ea.ujung, eb.ujung, k), gelombang: lerpNilai(ea.gelombang ?? 30, eb.gelombang ?? 30, k), lebar: lerpNilai(ea.lebar ?? 26, eb.lebar ?? 26, k) };
  }
  return out as PoseNyi;
};
