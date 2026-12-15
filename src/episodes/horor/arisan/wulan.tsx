import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";

// Rig hantu Wulan, TAMPAK DEPAN. Varian bawaan "gelap" = pilihan user 16 Des ("Varian 2").
// (seperti hantu Sinden/Laras), bukan rig manusia profil.
// Titik asal = di antara kaki. Tinggi berdiri ±330 pada s = 1.
// Ciri: leher patah, kepala rebah ±80° ke bahu kanan; rambut basah menggantung mengikuti gravitasi; lengan terlalu panjang.

export type VarianWulan = "pucat" | "gelap" | "leher";
export type PoseWulan = "berdiri" | "duduk" | "meraih";

type Warna = { kulit: string; kebaya: string; kebayaTepi: string; jarik: string; motif: string; rambut: string; pendar: string; mata: string };
const WARNA: Record<VarianWulan, Warna> = {
  // 1. kebaya hijau pucat berpendar: seluruh sosok jadi titik terang
  pucat: { kulit: "#d9e4dc", kebaya: "#9fc2aa", kebayaTepi: "#d8f0de", jarik: "#5e7a68", motif: "#c8e2d0", rambut: "#070a09", pendar: "#bff0d6", mata: "#050505" },
  // 2. badan gelap hampir hitam (seperti Sinden), hanya wajah dan tangan pucat
  gelap: { kulit: "#e6ece8", kebaya: "#1c2a22", kebayaTepi: "#6f9c82", jarik: "#121a16", motif: "#3c5a48", rambut: "#030404", pendar: "#9fd8bc", mata: "#000" },
  // 3. seperti 1, leher memanjang dan kepala tergantung di depan dada
  leher: { kulit: "#d9e4dc", kebaya: "#9fc2aa", kebayaTepi: "#d8f0de", jarik: "#5e7a68", motif: "#c8e2d0", rambut: "#070a09", pendar: "#bff0d6", mata: "#050505" },
};

const rad = (d: number) => (d * Math.PI) / 180;
const putar = (x: number, y: number, d: number): [number, number] => [x * Math.cos(rad(d)) - y * Math.sin(rad(d)), x * Math.sin(rad(d)) + y * Math.cos(rad(d))];
const acak = (i: number) => {
  const v = Math.sin(i * 91.7 + 17.3) * 43758.5453;
  return v - Math.floor(v);
};

export const Wulan: React.FC<{
  x: number; y: number; s?: number; t: number; varian?: VarianWulan; pose?: PoseWulan;
  miring?: number; // sudut patah kepala (derajat, + = rebah ke bahu kanan layar)
  pendar?: number; // 0..1
  siluet?: boolean; // gaya siluet ala Kidung: badan hitam polos + tepi dingin, hanya wajah dan tangan pucat
}> = ({ x, y, s = 1, t, varian = "gelap", pose = "berdiri", miring = 80, pendar = 1, siluet = false }) => {
  const HITAM = "#0a0405";
  const w = siluet ? { ...WARNA[varian], kebaya: HITAM, jarik: HITAM, motif: "transparent", kebayaTepi: "transparent" } : WARNA[varian];
  const duduk = pose === "duduk";
  const meraih = pose === "meraih";
  const ty = duduk ? 62 : -8; // duduk: badan turun; berdiri: melayang sedikit, kaki menjinjit
  const g = Math.sin(t * 1.1) * 0.8;
  const P = (px: number, py: number) => `${px} ${py + ty}`;

  // kepala: varian leher = leher panjang tertekuk, kepala tergantung terbalik di depan dada
  const leher = varian === "leher";
  const sudut = leher ? 176 : miring;
  const pusat: [number, number] = leher ? [10, -150 + ty] : [36, -268 + ty];
  const W2 = (lx: number, ly: number): [number, number] => {
    const [rx, ry] = putar(lx, ly, sudut + g);
    return [pusat[0] + rx, pusat[1] + ry];
  };
  // duduk: lengan yang terlalu panjang menjuntai sampai jari menyentuh lantai
  const tangKanan: [number, number] = meraih ? [170, -236 + ty] : duduk ? [50, -26] : [46, -66 + ty];
  const tangKiri: [number, number] = duduk ? [-46, -24] : [-42, -58 + ty];

  const Lengan: React.FC<{ a: [number, number]; b: [number, number]; sisi: 1 | -1 }> = ({ a, b, sisi }) => {
    const siku: [number, number] = [(a[0] + b[0]) / 2 + sisi * (meraih && sisi === 1 ? 0 : 7), (a[1] + b[1]) / 2 - (meraih && sisi === 1 ? 14 : 0)];
    const ar = Math.atan2(b[1] - siku[1], b[0] - siku[0]);
    return (
      <g>
        <path d={`M ${siku[0]} ${siku[1]} L ${b[0]} ${b[1]}`} stroke={siluet ? HITAM : w.kulit} strokeWidth={siluet ? 8 : 6.5} strokeLinecap="round" fill="none" />
        <path d={`M ${a[0]} ${a[1]} L ${siku[0]} ${siku[1]}`} stroke={w.kebaya} strokeWidth={12} strokeLinecap="round" fill="none" />
        <path d={`M ${siku[0] - 6} ${siku[1] + 2} l 4 6 l 4 -5 l 4 6`} stroke={w.kebaya} strokeWidth={3} fill="none" />
        {[-0.55, -0.22, 0.1, 0.42].map((d, k) => {
          const L = 22 + (k === 1 || k === 2 ? 7 : 0);
          const e1 = ar + d, e2 = ar + d * 0.4 + sisi * 0.5;
          return <path key={k} d={`M ${b[0]} ${b[1]} q ${Math.cos(e1) * L * 0.6} ${Math.sin(e1) * L * 0.6} ${Math.cos(e1) * L * 0.6 + Math.cos(e2) * L * 0.5} ${Math.sin(e1) * L * 0.6 + Math.sin(e2) * L * 0.5}`} stroke={w.kulit} strokeWidth={2.4} strokeLinecap="round" fill="none" />;
        })}
      </g>
    );
  };

  // rambut belakang: dari ubun-ubun (sisi atas kepala yang sudah rebah) jatuh lurus ke bawah
  const rambutBelakang = Array.from({ length: 11 }, (_, i) => {
    const [ax, ay] = W2(-16 + i * 3.4, -26 + Math.abs(i - 5) * 1.2);
    const L = (leher ? 120 : 170) + acak(i) * 90;
    const l = 4 + acak(i + 3) * 3;
    return <path key={`rb${i}`} d={`M ${ax - l} ${ay} C ${ax - l - 2} ${ay + L * 0.35} ${ax + 3} ${ay + L * 0.75} ${ax + acak(i + 9) * 6 - 3} ${ay + L} C ${ax + l} ${ay + L * 0.6} ${ax + l + 1} ${ay + L * 0.3} ${ax + l} ${ay} Z`} fill={w.rambut} />;
  });

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`wl-pendar-${varian}`}>
          <stop offset="0" stopColor={w.pendar} stopOpacity={0.4 * pendar} />
          <stop offset="1" stopColor={w.pendar} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`wl-pudar-${varian}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor={w.jarik} stopOpacity={1} />
          <stop offset="1" stopColor={w.jarik} stopOpacity={0.35} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={-170 + ty} rx={180} ry={240} fill={`url(#wl-pendar-${varian})`} opacity={siluet ? 0.75 : 1} />
      {siluet ? <circle cx={pusat[0]} cy={pusat[1]} r={70} fill={`url(#wl-pendar-${varian})`} /> : null}
      {duduk ? null : <ellipse cx={0} cy={4} rx={40} ry={6} fill="#000" opacity={0.35} />}

      {rambutBelakang}

      {/* kaki: menjinjit (berdiri, melayang) atau duduk tegak di kursi */}
      {duduk ? (
        <path d={`M -16 -6 L -18 ${-92 + ty} M 16 -6 L 18 ${-92 + ty}`} stroke={siluet ? HITAM : w.kulit} strokeWidth={7} strokeLinecap="round" />
      ) : (
        <path d={`M -10 ${-12 + ty} l -3 16 M 10 ${-12 + ty} l 3 16`} stroke={siluet ? HITAM : w.kulit} strokeWidth={5.5} strokeLinecap="round" />
      )}
      {/* jarik, ujung sobek dan memudar */}
      {duduk ? (
        <path d={`M ${P(-30, -150)} L ${P(30, -150)} C ${P(40, -120)} ${P(42, -100)} ${P(38, -88)} L ${P(28, -84)} L ${P(20, -90)} L ${P(8, -82)} L ${P(-6, -90)} L ${P(-18, -83)} L ${P(-38, -88)} C ${P(-42, -100)} ${P(-40, -120)} ${P(-30, -150)} Z`} fill={`url(#wl-pudar-${varian})`} />
      ) : (
        <path d={`M ${P(-30, -150)} L ${P(30, -150)} C ${P(30, -100)} ${P(24, -50)} ${P(20, -14)} L ${P(12, -20)} L ${P(4, -10)} L ${P(-6, -19)} L ${P(-14, -11)} L ${P(-20, -16)} C ${P(-24, -50)} ${P(-30, -100)} ${P(-30, -150)} Z`} fill={`url(#wl-pudar-${varian})`} />
      )}
      {Array.from({ length: duduk ? 4 : 10 }, (_, i) => (
        <path key={`m${i}`} d={`M ${P(-15 + (i % 3) * 15, -132 + Math.floor(i / 3) * 34)} l 3.5 6 l -3.5 6 l -3.5 -6 Z`} fill={w.motif} opacity={0.4} />
      ))}

      {/* badan kebaya: bahu kanan terangkat menyangga kepala, bahu kiri jatuh */}
      <path d={`M ${P(-30, -242)} C ${P(-36, -216)} ${P(-24, -190)} ${P(-21, -176)} C ${P(-28, -160)} ${P(-33, -146)} ${P(-31, -134)} L ${P(-22, -140)} L ${P(-12, -131)} L ${P(0, -139)} L ${P(12, -130)} L ${P(22, -138)} L ${P(31, -132)} C ${P(33, -148)} ${P(27, -162)} ${P(22, -176)} C ${P(28, -200)} ${P(40, -230)} ${P(34, -258)} Q ${P(0, -258)} ${P(-30, -242)} Z`} fill={w.kebaya} />
      <path d={`M ${P(-4, -252)} L ${P(-2, -136)}`} stroke={w.kebayaTepi} strokeWidth={9} opacity={0.22} />
      <path d={`M ${P(-14, -246)} C ${P(-6, -220)} ${P(-4, -200)} ${P(-3, -170)} M ${P(18, -250)} C ${P(8, -222)} ${P(4, -200)} ${P(3, -170)}`} stroke={w.kebayaTepi} strokeWidth={1.6} fill="none" opacity={0.5} />
      {[0, 1, 2].map((k) => <circle key={k} cx={-3} cy={-226 + k * 24 + ty} r={2} fill={w.kebayaTepi} opacity={0.6} />)}
      {/* kerut dan noda tanah di kebaya */}

      <Lengan a={[-28, -238 + ty]} b={tangKiri} sisi={-1} />

      {/* leher: menyambung dari badan ke dasar kepala yang rebah */}
      {(() => {
        const [bx, by] = W2(0, 26);
        const pangkal: [number, number] = leher ? [2, -254 + ty] : [6, -254 + ty];
        const kendali: [number, number] = leher ? [40, -330 + ty] : [14, -270 + ty];
        return (
          <g>
            <path d={`M ${pangkal[0]} ${pangkal[1]} Q ${kendali[0]} ${kendali[1]} ${bx} ${by}`} stroke={w.kulit} strokeWidth={12} strokeLinecap="round" fill="none" />
            <path d={`M ${pangkal[0] + 3} ${pangkal[1] - 4} Q ${kendali[0] + 2} ${kendali[1] + 4} ${bx - 2} ${by + 2}`} stroke="#6f8278" strokeWidth={2} fill="none" opacity={0.6} />
            {leher ? null : <path d={`M ${pangkal[0] + 8} ${pangkal[1] - 10} l 5 -3 l -2 5 l 6 -2`} stroke="#4c5a52" strokeWidth={1.4} fill="none" />}
          </g>
        );
      })()}

      {/* kepala (tampak depan), diputar ke bahu */}
      <g transform={`translate(${pusat[0]} ${pusat[1]}) rotate(${sudut + g})`}>
        <path d="M 0 -28 C 15 -28 21 -16 21 -2 C 21 14 13 26 0 28 C -13 26 -21 14 -21 -2 C -21 -16 -15 -28 0 -28 Z" fill={w.kulit} />
        <path d="M -21 -2 C -21 14 -13 26 0 28 C -8 22 -14 12 -16 -2 Z" fill="#5f7268" opacity={0.25} />
        {/* mata: rongga gelap + bola mata putih + pupil kecil */}
        {[-8, 8].map((ex) => (
          <g key={ex}>
            <ellipse cx={ex} cy={-2} rx={7.5} ry={6} fill="#26302b" opacity={siluet ? 0.95 : 0.75} />
            {siluet ? null : <path d={`M ${ex - 6.4} -2 Q ${ex} -7.4 ${ex + 6.4} -2 Q ${ex} 3.4 ${ex - 6.4} -2 Z`} fill="#f4f6ee" />}
            <circle cx={ex + 0.4} cy={-2} r={siluet ? 1.3 : 1.05} fill={siluet ? "#e8fff2" : "#000"} />
            <path d={`M ${ex - 5.6} -2 Q ${ex} 2.6 ${ex + 5.6} -2`} stroke="#8a2a22" strokeWidth={1.1} fill="none" opacity={siluet ? 0 : 0.85} />
          </g>
        ))}
        {/* hidung tipis, mulut setengah terbuka */}
        <path d="M 1 3 L 0 9 L 2 10" stroke="#6f8278" strokeWidth={1} fill="none" />
        <path d="M -8 15 Q 0 12 8 15 Q 1 23 -8 15 Z" fill="#120808" />
        <path d="M -5 14.6 L 5 14.6" stroke="#cfd6cc" strokeWidth={1.4} />
        <path d="M -9 15 Q 0 11 9 15 M -7 17 Q 0 23 7 17" stroke="#6a7a70" strokeWidth={1.2} fill="none" />
        {/* rambut menempel di kepala, belahan tengah */}
        <path d="M 23 12 C 25 -30 8 -34 0 -31 C -8 -34 -24 -30 -22 -4 C -17 -18 -7 -24 -1 -22 C 1 -12 2 2 5 10 C 11 14 18 14 23 12 Z" fill={w.rambut} />
      </g>

      {/* rambut depan: jatuh lurus ke bawah dari sisi atas kepala, menutup satu mata */}
      {Array.from({ length: 7 }, (_, i) => {
        const [ax, ay] = W2(-21 + i * 2.2, -8 - i * 2.6);
        const L = 40 + acak(i + 30) * 60;
        return <path key={`rd${i}`} d={`M ${ax - 2.6} ${ay} C ${ax - 3} ${ay + L * 0.5} ${ax + 1.5} ${ay + L * 0.8} ${ax} ${ay + L} L ${ax + 3} ${ay} Z`} fill={w.rambut} opacity={0.95} />;
      })}

      <Lengan a={[32, -248 + ty]} b={tangKanan} sisi={1} />
    </g>
  );
};

// Lembar pilihan untuk user: 3 varian x (berdiri, duduk, dekat wajah)
const Lembar: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const varian: VarianWulan[] = ["pucat", "gelap", "leher"];
  const judul: Record<VarianWulan, string> = {
    pucat: "1. Kebaya hijau pucat berpendar",
    gelap: "2. Badan gelap, wajah & tangan pucat",
    leher: "3. Leher memanjang, kepala tergantung",
  };
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #4a1a12 0%, #1a0808 55%, #060203 100%)" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {varian.map((v, i) => {
          const ox = 320 + i * 640;
          return (
            <g key={v}>
              <Wulan x={ox - 140} y={760} s={1.45} t={t} varian={v} pose="berdiri" />
              <Wulan x={ox + 150} y={760} s={1.45} t={t} varian={v} pose="duduk" />
              <rect x={ox + 82} y={760 - 0.27 * 330 * 1.45} width={136} height={8} fill="#2a120c" opacity={0.0} />
              <g transform={`translate(${ox} 920)`}>
                <text x={0} y={0} textAnchor="middle" fill="#f0e2cc" fontFamily="sans-serif" fontWeight={700} fontSize={30}>{judul[v]}</text>
              </g>
            </g>
          );
        })}
        <text x={960} y={1010} textAnchor="middle" fill="#b8a690" fontFamily="sans-serif" fontSize={24}>Kiri tiap varian: berdiri di tangga. Kanan: duduk di kursi ketiga belas.</text>
      </svg>
    </AbsoluteFill>
  );
};

// Dekat wajah tiap varian (shot "kepala Wulan berputar ke arah Sekar")
const LembarDekat: React.FC = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3a1610 0%, #120606 60%, #040102 100%)" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {(["pucat", "gelap", "leher"] as VarianWulan[]).map((v, i) => (
          <g key={v}>
            <Wulan x={320 + i * 640} y={v === "leher" ? 1500 : 1650} s={4.2} t={t} varian={v} />
            <text x={320 + i * 640} y={1040} textAnchor="middle" fill="#f0e2cc" fontFamily="sans-serif" fontWeight={700} fontSize={30}>{["1", "2", "3"][i]}</text>
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const WulanLembarCompositions: React.FC = () => (
  <>
    <Composition id="UjiAMJ-WulanLembar" component={Lembar} durationInFrames={60} fps={30} width={1920} height={1080} />
    <Composition id="UjiAMJ-WulanDekat" component={LembarDekat} durationInFrames={60} fps={30} width={1920} height={1080} />
  </>
);
