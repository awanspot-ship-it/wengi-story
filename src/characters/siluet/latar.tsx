import React from "react";

// Latar 2D berlapis untuk channel horor siluet (kanvas SVG 1920x1080, tanah di y = 860).
// Semua elemen digambar sebagai siluet; lapisan jauh lebih terang/kebiruan agar ada kedalaman. `geser` = posisi kamera (px)
// dikalikan faktor parallax per lapisan.
export const W = 1920;
export const H = 1080;
export const TANAH = 860;

const acak = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const ulang = (x: number, lebar: number) => ((x % lebar) + lebar) % lebar;

// filter buram untuk lapisan jauh (kedalaman ala Limbo)
const Kabur: React.FC<{ id: string; s: number }> = ({ id, s }) => (
  <defs>
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation={s} />
    </filter>
  </defs>
);

export const Langit: React.FC<{ atas: string; tengah: string; bawah: string }> = ({ atas, tengah, bawah }) => (
  <>
    <defs>
      <linearGradient id="langit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={atas} />
        <stop offset="0.6" stopColor={tengah} />
        <stop offset="1" stopColor={bawah} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={W} height={H} fill="url(#langit)" />
  </>
);

export const Bintang: React.FC<{ redup?: number }> = ({ redup = 1 }) => (
  <g opacity={redup}>
    {Array.from({ length: 70 }, (_, i) => (
      <circle key={i} cx={acak(i) * W} cy={acak(i + 99) * 520} r={0.8 + acak(i + 7) * 1.6} fill="#dfe6ff" opacity={0.35 + acak(i + 3) * 0.6} />
    ))}
  </g>
);

export const Bulan: React.FC<{ x: number; y: number; r?: number; warna?: string }> = ({ x, y, r = 70, warna = "#e8e4d0" }) => (
  <>
    <defs>
      <radialGradient id="cahayaBulan">
        <stop offset="0" stopColor={warna} stopOpacity={0.45} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r * 3.2} fill="url(#cahayaBulan)" />
    <circle cx={x} cy={y} r={r} fill={warna} />
    <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#000" opacity={0.06} />
    <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.12} fill="#000" opacity={0.06} />
  </>
);

export const Bukit: React.FC<{ geser: number; warna: string; dasar: number; tinggi: number; benih?: number; kabur?: number }> = ({ geser, warna, dasar, tinggi, benih = 1, kabur = 0 }) => {
  const lebar = 2600;
  const ox = -ulang(geser, lebar);
  const titik = (o: number) => Array.from({ length: 14 }, (_, i) => `${o + i * 200},${dasar - tinggi * (0.35 + 0.65 * acak(i * 3 + benih))}`).join(" L ");
  return (
    <g filter={kabur ? `url(#kabur${Math.round(kabur)})` : undefined}>
      {kabur ? <Kabur id={`kabur${Math.round(kabur)}`} s={kabur} /> : null}
      {[0, lebar].map((o) => (
        <path key={o} d={`M ${ox + o} ${H} L ${titik(ox + o)} L ${ox + o + lebar} ${H} Z`} fill={warna} />
      ))}
    </g>
  );
};

// Rumpun bambu berulang tanpa batas saat kamera bergeser.
export const Bambu: React.FC<{ geser: number; warna: string; dasar: number; tinggi: number; jarak?: number; benih?: number; t?: number; kabur?: number }> = ({ geser, warna, dasar, tinggi, jarak = 90, benih = 1, t = 0, kabur = 0 }) => {
  const lebar = W + 400;
  const n = Math.ceil(lebar / jarak);
  return (
    <g filter={kabur ? `url(#kabur${Math.round(kabur)})` : undefined}>
      {kabur ? <Kabur id={`kabur${Math.round(kabur)}`} s={kabur} /> : null}
      {Array.from({ length: n }, (_, i) => {
        const x = ulang(i * jarak + acak(i + benih) * 40 - geser, lebar) - 200;
        const h = tinggi * (0.75 + acak(i * 7 + benih) * 0.45);
        const miring = (acak(i + benih * 3) - 0.5) * 8 + Math.sin(t * 0.9 + i) * 1.2;
        return (
          <g key={i} transform={`rotate(${miring} ${x} ${dasar})`}>
            <rect x={x - 5} y={dasar - h} width={10} height={h} fill={warna} />
            {Array.from({ length: 5 }, (_, j) => (
              <rect key={j} x={x - 7} y={dasar - h + (h / 5) * (j + 0.5)} width={14} height={3} fill={warna} />
            ))}
            {Array.from({ length: 6 }, (_, j) => {
              const yy = dasar - h + j * 30;
              const sisi = j % 2 ? 1 : -1;
              return <ellipse key={`d${j}`} cx={x + sisi * 34} cy={yy} rx={40} ry={8} transform={`rotate(${sisi * 22} ${x + sisi * 34} ${yy})`} fill={warna} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

export const Tanah: React.FC<{ warna: string; y?: number }> = ({ warna, y = TANAH }) => <rect x={0} y={y} width={W} height={H - y} fill={warna} />;

export const RumahSiluet: React.FC<{ x: number; y?: number; s?: number; warna?: string; jendela?: string | null }> = ({ x, y = TANAH, s = 1, warna = "#07080f", jendela = "#ffcf7a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-190} width={300} height={190} fill={warna} />
    <polygon points="-180,-185 0,-300 180,-185" fill={warna} />
    {jendela ? <rect x={-100} y={-140} width={60} height={56} fill={jendela} opacity={0.85} /> : null}
    {jendela ? <rect x={-72} y={-140} width={4} height={56} fill={warna} /> : null}
    <rect x={40} y={-120} width={60} height={120} fill="#0d0f18" />
  </g>
);

// Tiang lampu jalan dengan kerucut cahaya dan genangan cahaya di tanah.
export const TiangLampu: React.FC<{ x: number; nyala?: number; warna?: string }> = ({ x, nyala = 1, warna = "#ffd28a" }) => (
  <g>
    <defs>
      <radialGradient id="genangan">
        <stop offset="0" stopColor={warna} stopOpacity={0.5 * nyala} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </radialGradient>
      <linearGradient id="kerucut" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={warna} stopOpacity={0.35 * nyala} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </linearGradient>
    </defs>
    <polygon points={`${x - 66},350 ${x - 46},350 ${x + 140},${TANAH} ${x - 250},${TANAH}`} fill="url(#kerucut)" />
    <ellipse cx={x - 56} cy={TANAH + 10} rx={260} ry={40} fill="url(#genangan)" />
    <rect x={x - 6} y={320} width={12} height={TANAH - 320} fill="#05060a" />
    <rect x={x - 80} y={318} width={86} height={9} fill="#05060a" />
    <ellipse cx={x - 56} cy={334} rx={18} ry={9} fill={warna} opacity={0.4 + 0.6 * nyala} />
  </g>
);

export const PosOjek: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${TANAH})`}>
    <rect x={-120} y={-210} width={8} height={210} fill="#05060a" />
    <rect x={112} y={-210} width={8} height={210} fill="#05060a" />
    <polygon points="-150,-205 0,-260 150,-205" fill="#05060a" />
    <rect x={-110} y={-70} width={220} height={12} fill="#05060a" />
    <rect x={-100} y={-62} width={8} height={62} fill="#05060a" />
    <rect x={92} y={-62} width={8} height={62} fill="#05060a" />
    <rect x={-70} y={-196} width={140} height={34} fill="#11131e" stroke="rgba(150,170,255,0.4)" strokeWidth={2} />
    <text x={0} y={-172} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={20} letterSpacing={2} fill="rgba(200,210,255,0.55)">POS OJEK</text>
  </g>
);

export const GerbangMakam: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${TANAH})`}>
    {[-1, 1].map((d) => (
      <g key={d}>
        <rect x={d * 150 - 30} y={-330} width={60} height={330} fill="#05060a" stroke="rgba(150,170,255,0.35)" strokeWidth={2} />
        <polygon points={`${d * 150 - 42},-330 ${d * 150},-380 ${d * 150 + 42},-330`} fill="#05060a" />
        <rect x={d * 150 + d * 30} y={-110} width={d * 260} height={10} fill="#05060a" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={d * 180 + d * i * 30 - 3} y={-150} width={6} height={150} fill="#05060a" />)}
      </g>
    ))}
    <rect x={-120} y={-300} width={240} height={36} fill="#11131e" stroke="rgba(150,170,255,0.35)" strokeWidth={2} />
    <text x={0} y={-274} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={22} letterSpacing={3} fill="rgba(200,210,255,0.5)">MAKAM UMUM</text>
    {Array.from({ length: 14 }, (_, i) => {
      const nx = -520 + i * 80 + (i % 2) * 20;
      if (nx > -140 && nx < 140) return null;
      return <rect key={`n${i}`} x={nx} y={-60 - (i % 3) * 12} width={20} height={60 + (i % 3) * 12} rx={4} fill="#05060a" />;
    })}
    {/* pohon kamboja */}
    <g transform="translate(380 0)">
      <path d="M 0 0 L 6 -180 L -40 -260 M 6 -180 L 60 -250 M 20 -120 L 80 -170" stroke="#05060a" strokeWidth={16} strokeLinecap="round" fill="none" />
      {[[-40, -270], [60, -262], [84, -180], [-10, -230]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx={56} ry={34} fill="#05060a" />)}
    </g>
  </g>
);

export const Warung: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${TANAH})`}>
    <rect x={-160} y={-120} width={320} height={120} fill="#05060a" />
    <rect x={-170} y={-128} width={340} height={10} fill="#05060a" />
    <rect x={-170} y={-260} width={10} height={140} fill="#05060a" />
    <rect x={160} y={-260} width={10} height={140} fill="#05060a" />
    <polygon points="-200,-250 200,-250 180,-290 -180,-290" fill="#05060a" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-140 + i * 48} y={-170} width={30} height={40} rx={4} fill="#05060a" />)}
  </g>
);

export const Kabut: React.FC<{ t: number; warna?: string; kuat?: number; y?: number }> = ({ t, warna = "#a8b4d8", kuat = 0.18, y = TANAH - 40 }) => (
  <>
    <defs>
      <filter id="blurKabut" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={40} />
      </filter>
    </defs>
    <g filter="url(#blurKabut)" opacity={kuat}>
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx={ulang(i * 420 + t * (18 + i * 6), W + 600) - 300} cy={y + (i % 3) * 30} rx={380} ry={70} fill={warna} />
      ))}
    </g>
  </>
);

// Vignette + butiran film + kedip halus; dipasang paling atas.
export const EfekFilm: React.FC<{ frame: number; kedip?: number }> = ({ frame, kedip = 0 }) => (
  <>
    <defs>
      <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#000" stopOpacity={0.85} />
      </radialGradient>
      <filter id="butiran">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 13} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </defs>
    <rect x={0} y={0} width={W} height={H} fill="url(#vignette)" />
    <rect x={0} y={0} width={W} height={H} filter="url(#butiran)" opacity={0.11} />
    {kedip > 0 ? <rect x={0} y={0} width={W} height={H} fill="#000" opacity={kedip} /> : null}
  </>
);

// ===== Gaya layar wayang (kelir): layar disinari dari belakang =====
// Kelir: gradasi cahaya dari satu titik (lilin/lampu/bulan) ke tepi gelap. nada "lilin" = kuning keemasan, "bulan" = abu kebiruan,
// "subuh" = jingga pucat. kedip = kelip cahaya (0..1).
export const Kelir: React.FC<{ nada?: "lilin" | "bulan" | "subuh"; cx?: number; cy?: number; kedip?: number }> = ({ nada = "lilin", cx = 0.5, cy = 0.45, kedip = 0 }) => {
  const W3: Record<string, [string, string, string]> = {
    lilin: ["#f3b45a", "#9a4a14", "#160803"],
    bulan: ["#b8c2cc", "#4a5462", "#07090c"],
    subuh: ["#f6d2a0", "#b0704a", "#24140c"],
  };
  const [a, b, c] = W3[nada];
  const r = 0.75 - kedip * 0.05;
  return (
    <>
      <defs>
        <radialGradient id={`kelir-${nada}`} cx={cx} cy={cy} r={r}>
          <stop offset="0" stopColor={a} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#kelir-${nada})`} />
    </>
  );
};

// Bayangan raksasa di dinding: isi diperbesar dari titik kaki, dibuat buram dan transparan seperti bayangan lilin.
export const BayanganDinding: React.FC<{ x: number; y: number; skala: number; kabur?: number; kuat?: number; children: React.ReactNode }> = ({ x, y, skala, kabur = 6, kuat = 0.45, children }) => (
  <>
    <defs>
      <filter id={`bayang${Math.round(kabur)}`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation={kabur} />
      </filter>
    </defs>
    <g opacity={kuat} filter={`url(#bayang${Math.round(kabur)})`} transform={`translate(${x} ${y}) scale(${skala}) translate(${-x} ${-y})`}>
      {children}
    </g>
  </>
);

// Lilin kecil dengan nyala berkedip dan pendar.
export const Lilin: React.FC<{ x: number; y?: number; t: number }> = ({ x, y = TANAH, t }) => {
  const k = 0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 7.3);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-62} r={90 * k} fill="#ffcf7a" opacity={0.16} />
      <rect x={-9} y={-40} width={18} height={40} rx={3} fill="#0a0604" />
      <path d={`M 0 ${-44 - 20 * k} C 7 -52 6 -44 0 -42 C -6 -44 -7 -52 0 ${-44 - 20 * k} Z`} fill="#fff1c0" />
    </g>
  );
};
