import React from "react";

// L2 ruang tamu rumah Bu Ratmi, Mode 2 (latar kode gaya Kidung), panorama 2546 x 1080.
// Denah dikunci (peta.md): kiri = pintu kamar Bu Ratmi, tengah = lingkaran 13 kursi + meja gelas, kanan = tangga 13 anak tangga ke kamar atas.
// Perspektif: HZ = horizon (setinggi mata berdiri), titik hilang (VPX, HZ). Skala tokoh = (kaki - HZ) * 1,03 / 330.
export const DW = 2546;
export const DH = 1080;
export const HZ = 470;
export const VPX = 1273;
export const KAKI_DINDING = 640; // garis temu dinding belakang dan lantai
export const LAMPU = { x: 1180, y: 330 };
export const LINGKAR = { x: 1180, y: 800, rx: 560, ry: 118 };
export const skalaDi = (kaki: number) => ((kaki - HZ) * 1.03) / 330;

const acak = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// 13 kursi: indeks 0 = paling depan (bawah layar), berputar searah jarum jam. Kursi ke-13 = indeks 12 (depan-kanan).
export const KURSI = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI / 2 + (i * 2 * Math.PI) / 13 + 0.18;
  const x = LINGKAR.x + LINGKAR.rx * Math.cos(a);
  const y = LINGKAR.y + LINGKAR.ry * Math.sin(a);
  return { i, x, y, arah: (x < LINGKAR.x ? 1 : -1) as 1 | -1 };
});
export const KURSI13 = KURSI[12];
// dingklik Sekar: di antara kursi Bu Ratmi (indeks 11) dan kursi ke-13, sedikit ke luar lingkaran
export const DINGKLIK = { x: (KURSI[11].x + KURSI13.x) / 2 + 30, y: (KURSI[11].y + KURSI13.y) / 2 + 34 };

const Pendar: React.FC<{ id: string; x: number; y: number; r: number; warna: string; op: number }> = ({ id, x, y, r, warna, op }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={warna} stopOpacity={op} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </>
);

// Kursi kayu sandaran tinggi, tampak samping-belakang, skala ikut kaki
export const Kursi: React.FC<{ x: number; y: number; arah: 1 | -1; terang?: number }> = ({ x, y, arah, terang = 0 }) => {
  const s = skalaDi(y);
  const t = 330 * s; // tinggi orang di titik itu
  const dudukY = y - t * 0.27;
  const sandar = y - t * 0.6;
  const lebar = t * 0.2;
  const kayu = terang ? "#5a2c18" : "#160806";
  const tepi = "#c86a32";
  const bx = x - arah * lebar * 0.55; // sandaran di belakang punggung
  return (
    <g>
      <ellipse cx={x} cy={y + 3} rx={lebar * 0.9} ry={lebar * 0.16} fill="#000" opacity={0.5} />
      <rect x={x - lebar * 0.55} y={dudukY} width={lebar * 1.1} height={t * 0.035} fill={kayu} />
      <rect x={x - lebar * 0.5} y={dudukY} width={t * 0.018} height={y - dudukY} fill={kayu} />
      <rect x={x + lebar * 0.45} y={dudukY} width={t * 0.018} height={y - dudukY} fill={kayu} />
      <rect x={bx - t * 0.012} y={sandar} width={t * 0.026} height={y - sandar} fill={kayu} />
      <rect x={bx - t * 0.03} y={sandar} width={t * 0.06} height={t * 0.2} rx={t * 0.01} fill={kayu} />
      <rect x={bx - t * 0.03} y={sandar} width={t * 0.006} height={t * 0.2} fill={tepi} opacity={0.35} />
    </g>
  );
};

export const MejaGelas: React.FC<{ t: number; kocok?: number }> = ({ t, kocok = 0 }) => {
  const x = LINGKAR.x;
  const y = LINGKAR.y - 6;
  const s = skalaDi(y);
  const g = kocok ? Math.sin(t * 38) * 6 * kocok : 0;
  return (
    <g>
      <ellipse cx={x} cy={y - 96 * s} rx={130 * s} ry={30 * s} fill="#3a1a10" />
      <ellipse cx={x} cy={y - 100 * s} rx={130 * s} ry={30 * s} fill="#5e2c16" />
      <rect x={x - 12 * s} y={y - 96 * s} width={24 * s} height={96 * s} fill="#2a120c" />
      {/* gelas kocokan kaca bertutup kain hijau */}
      <g transform={`translate(${x + g} ${y - 104 * s}) rotate(${g * 0.8})`}>
        <path d={`M ${-22 * s} 0 L ${-26 * s} ${-70 * s} L ${26 * s} ${-70 * s} L ${22 * s} 0 Z`} fill="#c9e0e6" opacity={0.28} stroke="#e8f4f6" strokeOpacity={0.6} strokeWidth={1.5} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={(-18 + (i % 4) * 9) * s} y={(-10 - Math.floor(i / 4) * 12) * s} width={7 * s} height={11 * s} rx={2 * s} fill="#a8784a"
            transform={`rotate(${acak(i) * 50 - 25} ${(-14 + (i % 4) * 9) * s} ${(-4 - Math.floor(i / 4) * 12) * s})`} />
        ))}
        {[1, 4, 6].map((i) => (
          <rect key={`m${i}`} x={(-18 + (i % 4) * 9) * s} y={(-5 - Math.floor(i / 4) * 12) * s} width={7 * s} height={1.6 * s} fill="#d63a2e" />
        ))}
        <path d={`M ${-30 * s} ${-70 * s} C ${-24 * s} ${-84 * s} ${24 * s} ${-84 * s} ${30 * s} ${-70 * s} L ${34 * s} ${-60 * s} L ${-34 * s} ${-60 * s} Z`} fill="#2f5a3a" />
      </g>
    </g>
  );
};

const Tangga: React.FC = () => {
  // 13 anak tangga naik dari lantai (kanan bawah) ke bordes atas (kanan atas), tampak samping
  const x0 = 1930, y0 = 770, x1 = 2470, y1 = 250;
  const n = 13;
  const dx = (x1 - x0) / n, dy = (y1 - y0) / n;
  return (
    <g>
      {/* dinding di balik tangga sedikit lebih gelap */}
      <path d={`M ${x0 - 40} ${y0} L ${x1 + 80} ${y1 - 30} L ${DW} ${y1 - 30} L ${DW} ${KAKI_DINDING + 80} Z`} fill="#000" opacity={0.18} />
      {/* badan tangga */}
      <path d={`M ${x0} ${y0 + 40} L ${x1} ${y1 + 40} L ${x1} ${y0 + 40} Z`} fill="#1c0c08" />
      {Array.from({ length: n }, (_, i) => {
        const tujuh = i === 6;
        const sx = x0 + i * dx;
        const sy = y0 + (i + 1) * dy;
        return (
          <g key={i}>
            <rect x={sx} y={sy} width={dx + 2} height={-dy + 2} fill={tujuh ? "#8a5a32" : "#3a1a0e"} />
            <rect x={sx} y={sy} width={dx + 6} height={7} fill={tujuh ? "#c48a52" : "#6a3418"} />
            <rect x={sx} y={sy + 7} width={dx + 6} height={2} fill="#000" opacity={0.5} />
          </g>
        );
      })}
      {/* pegangan tangga */}
      <path d={`M ${x0 + 10} ${y0 - 190} L ${x1 + 10} ${y1 - 190}`} stroke="#2a120c" strokeWidth={9} />
      {Array.from({ length: 7 }, (_, i) => {
        const r = i / 6;
        const bx = x0 + 30 + r * (x1 - x0 - 60);
        const by = y0 + r * (y1 - y0);
        return <rect key={i} x={bx} y={by - 190 + 10} width={7} height={180} fill="#2a120c" />;
      })}
      {/* bordes dan pintu kamar atas */}
      <rect x={x1} y={y1} width={DW - x1} height={22} fill="#3a1a0e" />
      <rect x={x1 + 10} y={y1 - 240} width={66} height={240} fill="#140806" />
      <rect x={x1 + 70} y={y1 - 240} width={4} height={240} fill="#ffb870" opacity={0.35} />
    </g>
  );
};

const PintuKamarRatmi: React.FC<{ bukaCahaya?: number }> = ({ bukaCahaya = 0 }) => (
  <g>
    <rect x={196} y={300} width={196} height={KAKI_DINDING - 300} fill="#2a1410" />
    <rect x={210} y={312} width={168} height={KAKI_DINDING - 312} fill="#180a08" />
    {[0, 1].map((k) => <rect key={k} x={228} y={340 + k * 150} width={132} height={120} fill="none" stroke="#3a1c12" strokeWidth={4} />)}
    <circle cx={360} cy={480} r={6} fill="#b8863a" opacity={0.8} />
    {/* garis cahaya di bawah pintu */}
    <rect x={212} y={KAKI_DINDING - 4} width={164} height={4} fill="#ffcf8a" opacity={0.25 + bukaCahaya * 0.6} />
  </g>
);

export const RuangTamu: React.FC<{ t: number; lampu?: number; siluet?: boolean; pintuDepan?: number; jam?: string }> = ({ t, lampu = 1, siluet = false, pintuDepan = 0, jam }) => {
  const kedip = (0.95 + 0.05 * Math.sin(t * 11) * Math.sin(t * 4.7)) * lampu;
  return (
    <g>
      <defs>
        <radialGradient id="rt-dinding" gradientUnits="userSpaceOnUse" cx={LAMPU.x} cy={LAMPU.y + 60} r={1300}>
          <stop offset="0" stopColor="#a8481c" />
          <stop offset="0.25" stopColor="#6a2414" />
          <stop offset="0.6" stopColor="#2c0c0a" />
          <stop offset="1" stopColor="#0c0406" />
        </radialGradient>
        <radialGradient id="rt-lantai" gradientUnits="userSpaceOnUse" cx={LINGKAR.x} cy={LINGKAR.y - 40} r={1200}>
          <stop offset="0" stopColor="#4a2012" />
          <stop offset="0.45" stopColor="#1e0a08" />
          <stop offset="1" stopColor="#070304" />
        </radialGradient>
      </defs>
      {/* dinding belakang (plester) + lambris kayu */}
      <rect x={0} y={0} width={DW} height={KAKI_DINDING} fill="url(#rt-dinding)" opacity={0.35 + 0.65 * kedip} />
      <rect x={0} y={0} width={DW} height={KAKI_DINDING} fill="#0c0406" opacity={0.65 * (1 - kedip)} />
      {siluet ? <rect x={0} y={0} width={DW} height={KAKI_DINDING} fill="#0a0304" opacity={0.45} /> : null}
      {/* motif tipis wallpaper */}
      {!siluet && Array.from({ length: 34 }, (_, i) =>
        Array.from({ length: 6 }, (_, k) => (
          <path key={`${i}-${k}`} d={`M ${i * 76 + (k % 2) * 38} ${40 + k * 72} l 8 14 l -8 14 l -8 -14 Z`} fill="#000" opacity={0.08} />
        ))
      )}
      <rect x={0} y={KAKI_DINDING - 150} width={DW} height={150} fill="#1e0c08" opacity={0.75} />
      {Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 76} y={KAKI_DINDING - 150} width={2} height={150} fill="#000" opacity={0.4} />)}
      <rect x={0} y={KAKI_DINDING - 152} width={DW} height={5} fill="#5a2a16" />
      {/* bekas foto + paku kosong */}
      <rect x={660} y={250} width={150} height={190} fill="#c86a3a" opacity={0.12} />
      <circle cx={735} cy={232} r={4} fill="#1a0a06" />
      <path d="M 735 232 L 735 240" stroke="#d8a060" strokeWidth={1.5} opacity={0.6} />
      <PintuKamarRatmi />
      {/* pintu depan (dinding belakang, x 470-640) */}
      <rect x={462} y={292} width={186} height={KAKI_DINDING - 292} fill="#2a1410" />
      <rect x={476} y={306} width={158} height={KAKI_DINDING - 306} fill={pintuDepan > 0 ? "#0a0c16" : "#180a08"} />
      {pintuDepan > 0 ? <rect x={476 + 158 * pintuDepan} y={306} width={158 * (1 - pintuDepan)} height={KAKI_DINDING - 306} fill="#180a08" /> : null}
      {jam ? <g><circle cx={900} cy={300} r={30} fill="#140a08" stroke="#3a2214" strokeWidth={4} /><text x={900} y={307} textAnchor="middle" fontFamily="monospace" fontSize={17} fill="#c8a070">{jam}</text></g> : null}
      {/* lantai: tegel besar dengan garis perspektif ke titik hilang */}
      <rect x={0} y={KAKI_DINDING} width={DW} height={DH - KAKI_DINDING} fill="url(#rt-lantai)" />
      {Array.from({ length: 23 }, (_, i) => {
        const bx = -1600 + i * 260; // titik di dasar layar
        const ax = VPX + (bx - VPX) * ((KAKI_DINDING - HZ) / (DH - HZ));
        return <line key={i} x1={ax} y1={KAKI_DINDING} x2={bx} y2={DH} stroke="#000" strokeOpacity={0.35} strokeWidth={2} />;
      })}
      {[690, 750, 830, 930, 1050].map((y) => <line key={y} x1={0} y1={y} x2={DW} y2={y} stroke="#000" strokeOpacity={0.3} strokeWidth={2} />)}
      <Tangga />
      {/* bohlam gantung */}
      <line x1={LAMPU.x} y1={0} x2={LAMPU.x} y2={LAMPU.y - 18} stroke="#120604" strokeWidth={3} />
      <path d={`M ${LAMPU.x - 34} ${LAMPU.y - 8} L ${LAMPU.x + 34} ${LAMPU.y - 8} L ${LAMPU.x + 18} ${LAMPU.y - 30} L ${LAMPU.x - 18} ${LAMPU.y - 30} Z`} fill="#1a0a06" />
      <Pendar id="rt-lampu" x={LAMPU.x} y={LAMPU.y} r={520} warna="#ffbf5a" op={0.32 * kedip} />
      {siluet ? (
        <>
          {/* kerucut cahaya bohlam + kabut hangat di belakang lingkaran (cahaya dari belakang tokoh) */}
          <path d={`M ${LAMPU.x - 14} ${LAMPU.y} L ${LAMPU.x - 520} ${LINGKAR.y + 40} L ${LAMPU.x + 520} ${LINGKAR.y + 40} L ${LAMPU.x + 14} ${LAMPU.y} Z`} fill="#ffb060" opacity={0.07 * kedip} />
          <Pendar id="rt-kabut" x={LAMPU.x} y={LINGKAR.y - 160} r={900} warna="#e07a30" op={0.35 * kedip} />
        </>
      ) : null}
      <circle cx={LAMPU.x} cy={LAMPU.y} r={13} fill="#fff1c8" opacity={kedip} />
    </g>
  );
};

// Lapis depan gelap: tepi lemari ruang tamu (tempat Sekar bersembunyi, adegan 13) + vinyet
export const DepanRuang: React.FC<{ berat?: number }> = ({ berat = 0.85 }) => (
  <g>
    <rect x={0} y={120} width={150} height={DH - 120} fill="#050203" />
    <rect x={150} y={120} width={6} height={DH - 120} fill="#ff9a50" opacity={0.18} />
    <defs>
      <radialGradient id="rt-vinyet" gradientUnits="userSpaceOnUse" cx={LAMPU.x} cy={LINGKAR.y - 200} r={1500}>
        <stop offset="0.45" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={berat} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={DW} height={DH} fill="url(#rt-vinyet)" />
  </g>
);

export const GarisBantu: React.FC<{ kaki?: { x: number; y: number; nama?: string; tinggi?: number }[] }> = ({ kaki = [] }) => (
  <g fontFamily="monospace" fontSize={22}>
    <line x1={0} y1={HZ} x2={DW} y2={HZ} stroke="#00e5ff" strokeWidth={2} strokeDasharray="14 8" />
    <text x={40} y={HZ - 10} fill="#00e5ff">hz = {HZ}</text>
    <circle cx={VPX} cy={HZ} r={8} fill="#ff2d95" />
    {Array.from({ length: 11 }, (_, i) => -2500 + i * 500).map((bx) => (
      <line key={bx} x1={VPX} y1={HZ} x2={VPX + bx} y2={DH} stroke="#ff2d95" strokeOpacity={0.4} strokeWidth={1.5} />
    ))}
    <line x1={0} y1={KAKI_DINDING} x2={DW} y2={KAKI_DINDING} stroke="#ffd400" strokeOpacity={0.6} strokeWidth={1.5} />
    {kaki.map((k, i) => {
      const tg = (k.y - HZ) * 1.03 * (k.tinggi ?? 1);
      return (
        <g key={i}>
          <rect x={k.x - tg * 0.18} y={k.y - tg} width={tg * 0.36} height={tg} fill="none" stroke="#7CFF4A" strokeWidth={2} />
          <text x={k.x + tg * 0.2} y={k.y - tg + 20} fill="#7CFF4A">{k.nama ?? ""} {Math.round(tg)}</text>
        </g>
      );
    })}
  </g>
);
