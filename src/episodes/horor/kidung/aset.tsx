import React from "react";
import { H, TANAH, W } from "../../../characters/siluet/latar";

// Identitas visual "Kidung Penenun Nyawa" (beda dari Tali Terlupa): dunia juragan tenun yang kaya.
// Palet kain tenun ikat: marun + nila + emas kusam. Kayu jati berukir (gebyok), lantai ubin, lampu petromaks,
// gudang tenun berisi deretan alat tenun dan rak gulungan benang. Benang merah = tanda tangan cerita.
export const SIL = "#08040a"; // isi siluet (hitam keunguan)
export const MARUN = "#6a1218";
export const MARUN_T = "#9a2024";
export const NILA = "#1c2340";
export const EMAS = "#c49a4a";
export const KAYU = "#24120c";
export const BENANG = "#b3141c";

type Nada = "petromaks" | "gudang" | "nila" | "senja" | "pagi";
const NADA: Record<Nada, [string, string, string]> = {
  petromaks: ["#fff0c8", "#9a4a2a", "#1a070c"],
  gudang: ["#ff8a4a", "#7a1418", "#0c0306"],
  nila: ["#7a8ab8", "#1c2340", "#04050c"],
  senja: ["#f4b088", "#8a3a3e", "#1c0e18"],
  pagi: ["#f8eedc", "#9a6a5a", "#22121a"],
};

export const KelirKidung: React.FC<{ nada: Nada; cx?: number; cy?: number; kedip?: number }> = ({ nada, cx = 0.5, cy = 0.45, kedip = 0 }) => {
  const [a, b, c] = NADA[nada];
  return (
    <>
      <defs>
        <radialGradient id={`kk-${nada}`} cx={cx} cy={cy} r={0.78 - kedip * 0.05}>
          <stop offset="0" stopColor={a} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-300} width={W + 800} height={H + 600} fill={`url(#kk-${nada})`} />
    </>
  );
};

// ---------- luar ruangan ----------
// Rumah joglo juragan: atap bertingkat (brunjung curam di tengah, penanggap melebar), pendapa bertiang, jendela bercahaya.
export const RumahJoglo: React.FC<{ x: number; s?: number; jendela?: number; warna?: string }> = ({ x, s = 1, jendela = 0.8, warna = SIL }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -380 -250 L -230 -330 L 230 -330 L 380 -250 Z" fill={warna} />
    <path d="M -160 -330 L -70 -450 L 70 -450 L 160 -330 Z" fill={warna} />
    <rect x={-80} y={-458} width={160} height={10} fill={warna} />
    <rect x={-330} y={-250} width={660} height={250} fill={warna} />
    {[-300, -170, 170, 300].map((px) => <rect key={px} x={px - 7} y={-250} width={14} height={250} fill="#140a0e" />)}
    {[-110, 50].map((px) => (
      <g key={px} opacity={jendela}>
        <rect x={px} y={-190} width={60} height={90} fill="#ffcf7a" />
        {[1, 2, 3].map((k) => <rect key={k} x={px + k * 15 - 2} y={-190} width={4} height={90} fill={warna} />)}
      </g>
    ))}
    <rect x={-30} y={-150} width={60} height={150} fill="#120a0c" />
    <path d="M -380 -250 L -230 -330 L 230 -330 L 380 -250" stroke={EMAS} strokeWidth={2} fill="none" opacity={0.25} />
  </g>
);

// Rumah limasan warga (atap limas, lebih kecil dan sederhana dari joglo).
export const RumahLimasan: React.FC<{ x: number; s?: number; warna?: string }> = ({ x, s = 1, warna = "#2a1418" }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -200 -170 L -90 -250 L 90 -250 L 200 -170 Z" fill={warna} />
    <rect x={-170} y={-170} width={340} height={170} fill={warna} />
    <rect x={30} y={-110} width={50} height={110} fill="#120a0c" />
  </g>
);

// Pohon mangga/sawo bertajuk bulat (bukan kelapa seperti Tali Terlupa).
export const PohonRindang: React.FC<{ x: number; s?: number; warna?: string; t?: number }> = ({ x, s = 1, warna = "#1a0c12", t = 0 }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -14 0 L -10 -180 L 10 -180 L 14 0 Z" fill={warna} />
    <g transform={`rotate(${Math.sin(t * 0.8) * 1.5} 0 -180)`}>
      {[[-70, -260, 110], [60, -270, 120], [0, -340, 120], [-10, -230, 100]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={warna} />)}
    </g>
  </g>
);

// Pagar tembok rendah rumah juragan dengan gapura kecil.
export const PagarTembok: React.FC<{ x0: number; x1: number; gapura?: number }> = ({ x0, x1, gapura }) => (
  <g>
    <rect x={x0} y={TANAH - 70} width={x1 - x0} height={70} fill="#1a0c10" />
    <rect x={x0} y={TANAH - 78} width={x1 - x0} height={10} fill="#24121a" />
    {gapura !== undefined ? (
      <g>
        <rect x={gapura - 90} y={TANAH - 160} width={36} height={160} fill="#1a0c10" />
        <rect x={gapura + 54} y={TANAH - 160} width={36} height={160} fill="#1a0c10" />
        <rect x={gapura - 54} y={TANAH - 70} width={108} height={70} fill="#000" opacity={0} />
      </g>
    ) : null}
  </g>
);

// Gudang tenun: alas bata, dinding papan, atap pelana rendah, pintu besar, jendela tinggi; cahaya merah dari dalam.
export const GudangTenun: React.FC<{ x: number; s?: number; terang?: number; pintu?: number }> = ({ x, s = 1, terang = 0, pintu = 0 }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -330 -320 L 0 -430 L 330 -320 Z" fill="#0a0408" />
    <rect x={-300} y={-320} width={600} height={320} fill="#1c0e10" />
    <rect x={-300} y={-70} width={600} height={70} fill="#2a1214" />
    {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-300} x2={300} y1={-70 + i * 12} y2={-70 + i * 12} stroke="#140808" strokeWidth={2} />)}
    {Array.from({ length: 15 }, (_, i) => -300 + i * 40).map((px, i) => (
      <g key={px}>
        <rect x={px} y={-320} width={3} height={250} fill="#0a0406" />
        {i % 4 === 2 ? <rect x={px} y={-300 + (i % 5) * 14} width={3} height={170} fill="#ff6a3a" opacity={terang * 0.85} /> : null}
      </g>
    ))}
    {[-220, 160].map((px) => <rect key={px} x={px} y={-290} width={60} height={34} fill="#ff7a40" opacity={0.15 + terang * 0.75} />)}
    <rect x={-80} y={-240} width={160} height={240} fill="#120808" />
    <rect x={-2} y={-240} width={4} height={240} fill="#ff6a3a" opacity={terang * (0.4 + 0.6 * pintu)} />
    <rect x={18} y={-130} width={22} height={26} rx={3} fill="#5a4a3a" />
    <path d="M 22 -130 Q 29 -146 36 -130" stroke="#5a4a3a" strokeWidth={4} fill="none" />
  </g>
);

// ---------- dalam rumah joglo ----------
// Dinding gebyok kayu jati berukir: panel tinggi berbingkai dengan ukiran belah ketupat dan sulur, tiang saka.
const PanelGebyok: React.FC<{ x: number; w: number; terang: number }> = ({ x, w, terang }) => (
  <g>
    <rect x={x} y={300} width={w} height={TANAH - 300} fill={KAYU} />
    <rect x={x + 14} y={320} width={w - 28} height={TANAH - 360} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.18 + 0.2 * terang} />
    <path d={`M ${x + w / 2} 360 L ${x + w - 30} 470 L ${x + w / 2} 580 L ${x + 30} 470 Z`} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.15 + 0.2 * terang} />
    <circle cx={x + w / 2} cy={470} r={22} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.15 + 0.2 * terang} />
    <path d={`M ${x + 30} ${TANAH - 80} Q ${x + w / 2} ${TANAH - 150} ${x + w - 30} ${TANAH - 80}`} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.12 + 0.15 * terang} />
  </g>
);

// Lantai ubin bermotif: deretan ubin marun-gelap dalam sudut pandang sedikit miring.
export const LantaiUbin: React.FC<{ terang?: number }> = ({ terang = 0.5 }) => (
  <g>
    <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#12060a" />
    {Array.from({ length: 4 }, (_, r) =>
      Array.from({ length: 30 }, (_, c) => {
        const y0 = TANAH + r * 26 + r * r * 6;
        const h = 26 + r * 12;
        const x = -400 + c * 100 + (r % 2) * 50 - r * 20;
        return <rect key={`${r}-${c}`} x={x} y={y0} width={96} height={h} fill={(r + c) % 2 ? MARUN : "#2a0c10"} opacity={0.22 + 0.25 * terang} />;
      })
    )}
  </g>
);

// Plafon dengan balok tumpang sari bertingkat dan petromaks tergantung.
export const Petromaks: React.FC<{ x: number; y?: number; nyala: number; t: number }> = ({ x, y = 330, nyala, t }) => (
  <g>
    <line x1={x} y1={0} x2={x} y2={y - 40} stroke={SIL} strokeWidth={4} />
    <circle cx={x} cy={y} r={260} fill="#fff2c8" opacity={0.16 * nyala * (0.95 + 0.05 * Math.sin(t * 23))} />
    <path d={`M ${x - 26} ${y - 40} L ${x + 26} ${y - 40} L ${x + 18} ${y - 26} L ${x - 18} ${y - 26} Z`} fill={SIL} />
    <ellipse cx={x} cy={y} rx={18} ry={22} fill="#fffbe8" opacity={0.25 + 0.75 * nyala} />
    <path d={`M ${x - 20} ${y + 22} L ${x + 20} ${y + 22} L ${x + 10} ${y + 44} L ${x - 10} ${y + 44} Z`} fill={SIL} />
  </g>
);

export const InteriorJoglo: React.FC<{ terang?: number; jendela?: { x: number; warna: string; o: number } }> = ({ terang = 0.6, jendela }) => (
  <g>
    <rect x={-400} y={0} width={W + 800} height={300} fill="#0c0508" />
    {[150, 190, 230].map((y, i) => <rect key={y} x={-400 + i * 120} y={y} width={W + 800 - i * 240} height={14} fill={KAYU} opacity={0.9} />)}
    <rect x={-400} y={286} width={W + 800} height={16} fill="#1a0c0a" />
    <rect x={-400} y={300} width={W + 800} height={TANAH - 300} fill="#120708" />
    {Array.from({ length: 12 }, (_, i) => -260 + i * 200).map((px) => <PanelGebyok key={px} x={px} w={186} terang={terang} />)}
    {jendela ? (
      <g>
        <rect x={jendela.x} y={380} width={200} height={230} fill="#0a0406" />
        <rect x={jendela.x + 10} y={390} width={180} height={210} fill={jendela.warna} opacity={jendela.o} />
        {[1, 2, 3, 4, 5].map((k) => <rect key={k} x={jendela.x + 10 + k * 30 - 3} y={390} width={6} height={210} fill={KAYU} />)}
      </g>
    ) : null}
    {[-120, 760, 1640].map((px) => <rect key={px} x={px} y={290} width={44} height={TANAH - 290} fill="#140808" />)}
  </g>
);

// Ranjang kayu berkelambu (lebih mewah dari dipan bambu).
export const Ranjang: React.FC<{ x: number; lebar?: number }> = ({ x, lebar = 420 }) => (
  <g>
    <rect x={x - lebar / 2} y={TANAH - 100} width={lebar} height={22} fill={SIL} />
    <rect x={x - lebar / 2} y={TANAH - 82} width={14} height={82} fill={SIL} />
    <rect x={x + lebar / 2 - 14} y={TANAH - 82} width={14} height={82} fill={SIL} />
    <rect x={x - lebar / 2} y={TANAH - 330} width={12} height={240} fill={SIL} />
    <rect x={x + lebar / 2 - 12} y={TANAH - 330} width={12} height={240} fill={SIL} />
    <rect x={x - lebar / 2} y={TANAH - 340} width={lebar} height={14} fill={SIL} />
    <path d={`M ${x - lebar / 2 + 12} ${TANAH - 326} Q ${x - lebar / 2 + 50} ${TANAH - 210} ${x - lebar / 2 + 20} ${TANAH - 110}`} stroke="#e8dcc0" strokeWidth={16} fill="none" opacity={0.18} />
    <path d={`M ${x + lebar / 2 - 12} ${TANAH - 326} Q ${x + lebar / 2 - 50} ${TANAH - 210} ${x + lebar / 2 - 20} ${TANAH - 110}`} stroke="#e8dcc0" strokeWidth={16} fill="none" opacity={0.18} />
  </g>
);

// Meja makan jati.
export const MejaJati: React.FC<{ x: number; lebar?: number }> = ({ x, lebar = 320 }) => (
  <g>
    <rect x={x - lebar / 2} y={TANAH - 120} width={lebar} height={16} fill={SIL} />
    <rect x={x - lebar / 2 + 16} y={TANAH - 104} width={12} height={104} fill={SIL} />
    <rect x={x + lebar / 2 - 28} y={TANAH - 104} width={12} height={104} fill={SIL} />
  </g>
);

// ---------- dalam gudang tenun ----------
// Rak gulungan benang (marun, nila, emas).
export const RakBenang: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>
        <rect x={-130} y={-80 - r * 90} width={260} height={10} fill={SIL} />
        {Array.from({ length: 7 }, (_, c) => <ellipse key={c} cx={-105 + c * 35} cy={-102 - r * 90} rx={14} ry={22} fill={[MARUN_T, NILA, EMAS, MARUN][(c + r) % 4]} opacity={0.7} />)}
      </g>
    ))}
    <rect x={-136} y={-370} width={12} height={370} fill={SIL} />
    <rect x={124} y={-370} width={12} height={370} fill={SIL} />
  </g>
);

// Alat tenun kecil di latar (deretan pekerja yang sudah pulang).
export const AlatTenunLatar: React.FC<{ x: number; s?: number }> = ({ x, s = 0.6 }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`} opacity={0.75}>
    <rect x={-200} y={-360} width={20} height={360} fill={SIL} />
    <rect x={180} y={-360} width={20} height={360} fill={SIL} />
    <rect x={-220} y={-372} width={440} height={22} fill={SIL} />
    <rect x={-210} y={-130} width={420} height={18} fill={SIL} />
    <rect x={-160} y={-180} width={320} height={50} fill={NILA} opacity={0.8} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-160 + i * 29} y1={-350} x2={-160 + i * 29} y2={-180} stroke="#3a1a20" strokeWidth={2} />)}
  </g>
);
