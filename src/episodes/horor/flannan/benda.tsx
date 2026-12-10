import React from "react";
import { getStaticFiles, Img, staticFile } from "remotion";

// Benda dan latar uji adegan 5. Dunia 21:9 = 2520x1080 (gambar Flow diskalakan ke tinggi 1080); layar 1920x1080 adalah jendela kamera di atasnya.
// Letak mengikuti out/flannan/latar/sketsa-{L1,L6}-resep.png (3360x1440, dikali 0,75).

export const LEBAR = 2520;
export const KAKI = 885; // garis lantai tempat tokoh berdiri

// === Letak yang perlu dicocokkan setelah gambar Flow masuk ===
export const LENSA = { x: 1050, y: 520 }; // pusat sebelum diskalakan 0.86
export const TITIK = { x: 1895, y: 475 }; // lentera pucat di laut barat; y = garis horizon laut L6
export const LAMPU_L1 = { x: 1098, y: 272 }; // puncak menara pada L1
export const TIANG_X = 1680;
export const TANGGA_X = 305; // pusat lubang tangga // tiang kaca tempat tangan Moore (adegan 5.8)

export type Kam = { cx: number; cy: number; z: number };
export const jepitKam = (k: Kam): Kam => ({
  z: k.z,
  cx: Math.max(960 / k.z, Math.min(LEBAR - 960 / k.z, k.cx)),
  cy: Math.max(540 / k.z, Math.min(1080 - 540 / k.z, k.cy)),
});
export const transformKam = (k: Kam) => `translate(${960 - k.cx * k.z} ${540 - k.cy * k.z}) scale(${k.z})`;

export const cariLatar = (nama: string) =>
  getStaticFiles().find((f) => new RegExp(`^wengi/flannan/latar/${nama}\\.(png|jpe?g|webp)$`, "i").test(f.name.replace(/\\/g, "/")))?.name;

// gambar Flow mengikuti kamera (HTML <Img> supaya render menunggu gambar termuat)
export const LatarGambar: React.FC<{ berkas: string; kam: Kam }> = ({ berkas, kam }) => (
  <Img
    src={staticFile(berkas)}
    style={{ position: "absolute", left: 0, top: 0, width: LEBAR, height: 1080, maxWidth: "none", objectFit: "cover", transformOrigin: "0 0", transform: `translate(${960 - kam.cx * kam.z}px, ${540 - kam.cy * kam.z}px) scale(${kam.z})` }}
  />
);

const acak = (i: number) => Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;

// Gaya mengikuti out/flannan/latar/acuan-gaya.jpg: 2D datar, indigo malam, pita kabut terang di cakrawala,
// bagian bawah gelap, satu aksen amber (lampu).
const Kabut: React.FC<{ y: number; tinggi: number; o: number }> = ({ y, tinggi, o }) => (
  <>
    <defs>
      <linearGradient id="fKabut" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a9b2d6" stopOpacity={0} />
        <stop offset="0.5" stopColor="#a9b2d6" stopOpacity={1} />
        <stop offset="1" stopColor="#a9b2d6" stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={0} y={y - tinggi / 2} width={LEBAR} height={tinggi} fill="url(#fKabut)" opacity={o} />
  </>
);

// ---------- latar sementara L6 (ruang lampu) ----------
export const LatarSementaraL6: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="fLangit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#181a48" />
        <stop offset="1" stopColor="#626da3" />
      </linearGradient>
      <linearGradient id="fLaut" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6a76a8" />
        <stop offset="1" stopColor="#2f3766" />
      </linearGradient>
      <linearGradient id="fLantai" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#222749" />
        <stop offset="1" stopColor="#07081a" />
      </linearGradient>
      <radialGradient id="fBulan" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#cfd8f2" stopOpacity={0.5} />
        <stop offset="1" stopColor="#cfd8f2" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={0} y={0} width={LEBAR} height={475} fill="url(#fLangit)" />
    <circle cx={2000} cy={175} r={90} fill="url(#fBulan)" />
    <circle cx={2000} cy={175} r={34} fill="#d6def5" />
    <rect x={0} y={475} width={LEBAR} height={245} fill="url(#fLaut)" />
    <Kabut y={512} tinggi={200} o={0.5} />
    {/* dinding bidang polos + lantai gelap */}
    <rect x={0} y={720} width={LEBAR} height={112} fill="#2c325c" />
    <rect x={0} y={832} width={LEBAR} height={248} fill="url(#fLantai)" />
    {/* kusen tipis */}
    {[0, 420, 840, 1260, 1680, 2100, 2520].map((xx) => (
      <rect key={xx} x={xx - 7} y={60} width={14} height={662} fill="#0f1130" />
    ))}
    <rect x={0} y={0} width={LEBAR} height={68} fill="#0f1130" />
    <rect x={0} y={714} width={LEBAR} height={14} fill="#0f1130" />
  </g>
);

// kilau ombak yang naik turun (titik lentera sengaja tidak ikut)
export const Ombak: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 26 }, (_, i) => {
      const xx = 1700 + acak(i) * 800;
      const yy = TITIK.y + 10 + acak(i + 50) * 150;
      return <rect key={i} x={xx + Math.sin(t * 0.7 + i) * 9} y={yy + Math.sin(t * 1.4 + i * 2.1) * 4} width={14 + acak(i + 9) * 34} height={2.4} rx={1.2} fill="#9fb4d0" opacity={0.1 + 0.12 * Math.max(0, Math.sin(t * 1.1 + i * 1.9))} />;
    })}
  </g>
);

export const TitikPucat: React.FC<{ o: number; x?: number; y?: number; s?: number }> = ({ o, x = TITIK.x, y = TITIK.y, s = 1 }) =>
  o > 0 ? (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id="fPucat" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#bfe6ff" stopOpacity={0.85} />
          <stop offset="0.35" stopColor="#7fc4f0" stopOpacity={0.3} />
          <stop offset="1" stopColor="#7fc4f0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={46} fill="url(#fPucat)" />
      <circle r={5} fill="#e6f7ff" />
      {[12, 20, 30].map((yy, i) => (
        <rect key={yy} x={-8 + i * 2} y={yy} width={16 - i * 4} height={1.8} rx={0.9} fill="#bfe6ff" opacity={0.32 - i * 0.08} />
      ))}
    </g>
  ) : null;

// ---------- lensa mercusuar + sinar ----------
const PUTARAN = 7; // detik per putaran
const sudutLensa = (t: number) => (t / PUTARAN) * Math.PI * 2;

// sinar menyapu ruangan: digambar DI BELAKANG tokoh
export const SinarRuang: React.FC<{ t: number; nyala: number }> = ({ t, nyala }) => (
  <g opacity={nyala} style={{ mixBlendMode: "screen" }}>
    <defs>
      <radialGradient id="fAmber" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#ffbf6a" stopOpacity={0.5} />
        <stop offset="0.35" stopColor="#d9842c" stopOpacity={0.16} />
        <stop offset="1" stopColor="#e8922f" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="fSinarKi" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#ffd58a" stopOpacity={0.26} />
        <stop offset="1" stopColor="#ffd58a" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="fSinarKa" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffd58a" stopOpacity={0.26} />
        <stop offset="1" stopColor="#ffd58a" stopOpacity={0} />
      </linearGradient>
    </defs>
    <ellipse cx={LENSA.x} cy={LENSA.y + 90} rx={470} ry={430} fill="url(#fAmber)" />
    {[0, Math.PI].map((geser) => {
      const q = sudutLensa(t) + geser;
      const c = Math.cos(q);
      const panjang = 1100 * Math.abs(c);
      const tinggi = 90 + 190 * Math.max(0, Math.sin(q));
      const kanan = c >= 0;
      return <polygon key={geser} points={`${LENSA.x},${LENSA.y + 10} ${LENSA.x + (kanan ? panjang : -panjang)},${LENSA.y + 50 - tinggi} ${LENSA.x + (kanan ? panjang : -panjang)},${LENSA.y + 50 + tinggi} ${LENSA.x},${LENSA.y + 90}`} fill={`url(#${kanan ? "fSinarKa" : "fSinarKi"})`} opacity={0.35 + 0.65 * Math.abs(c)} />;
    })}
  </g>
);

export const Lensa: React.FC<{ t: number; nyala: number }> = ({ t, nyala }) => {
  const x = LENSA.x;
  const y = LENSA.y;
  const kuning = "#e8a84a";
  const gelap = "#0a0d18";
  return (
    <g transform={`translate(${x} ${KAKI - 16}) scale(0.86) translate(${-x} ${-(KAKI - 16)})`}>
      {/* dudukan */}
      <path d={`M ${x - 70} ${y + 175} L ${x + 70} ${y + 175} L ${x + 96} ${KAKI - 40} L ${x - 96} ${KAKI - 40} Z`} fill={gelap} />
      <rect x={x - 130} y={KAKI - 42} width={260} height={26} rx={6} fill={gelap} />
      <rect x={x - 150} y={y + 160} width={300} height={22} rx={5} fill={gelap} />
      {/* tabung kaca berprisma */}
      <path d={`M ${x - 105} ${y - 165} C ${x - 150} ${y - 100} ${x - 150} ${y + 100} ${x - 118} ${y + 160} L ${x + 118} ${y + 160} C ${x + 150} ${y + 100} ${x + 150} ${y - 100} ${x + 105} ${y - 165} Z`} fill="url(#fKaca)" opacity={0.65 + 0.35 * nyala} />
      <ellipse cx={x} cy={y} rx={112} ry={120} fill="url(#fInti)" opacity={nyala} />
      <defs>
        <linearGradient id="fKaca" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3d2a22" />
          <stop offset="0.3" stopColor="#b06c2c" />
          <stop offset="0.7" stopColor="#b06c2c" />
          <stop offset="1" stopColor="#3d2a22" />
        </linearGradient>
        <radialGradient id="fInti" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff4d2" />
          <stop offset="0.35" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#e0892a" stopOpacity={0} />
        </radialGradient>
      </defs>
      {[-112, -72, 72, 112].map((dy) => (
        <path key={dy} d={`M ${x - 134 + Math.abs(dy) * 0.14} ${y + dy} Q ${x} ${y + dy + 14} ${x + 134 - Math.abs(dy) * 0.14} ${y + dy}`} stroke="#ffd592" strokeWidth={6} fill="none" opacity={0.2 + 0.4 * nyala} />
      ))}
      {/* rangka yang berputar: hanya sisi depan yang tampak */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const q = sudutLensa(t) + (i * Math.PI) / 3;
        const depan = Math.cos(q);
        if (depan <= 0) return null;
        const xx = x + Math.sin(q) * 130;
        return <path key={i} d={`M ${x + Math.sin(q) * 103} ${y - 166} Q ${xx + Math.sin(q) * 24} ${y} ${x + Math.sin(q) * 115} ${y + 162}`} stroke={gelap} strokeWidth={3 + 9 * depan} fill="none" />;
      })}
      {/* kubah */}
      <rect x={x - 120} y={y - 182} width={240} height={20} rx={5} fill={gelap} />
      <path d={`M ${x - 96} ${y - 180} C ${x - 80} ${y - 235} ${x + 80} ${y - 235} ${x + 96} ${y - 180} Z`} fill={gelap} />
      <rect x={x - 8} y={y - 262} width={16} height={44} fill={gelap} />
      <rect x={x - 118} y={y - 182} width={236} height={3} fill={kuning} opacity={0.8 * nyala} />
      <rect x={x - 148} y={y + 160} width={296} height={3} fill={kuning} opacity={0.8 * nyala} />
    </g>
  );
};

// ---------- perabot dan lapis depan ----------
export const Bangku: React.FC<{ x: number }> = ({ x }) => (
  <g fill="#090b14">
    <rect x={x - 52} y={KAKI - 82} width={92} height={14} rx={4} />
    <path d={`M ${x - 44} ${KAKI - 70} L ${x - 52} ${KAKI} L ${x - 38} ${KAKI} L ${x - 30} ${KAKI - 70} Z`} />
    <path d={`M ${x + 20} ${KAKI - 70} L ${x + 30} ${KAKI} L ${x + 44} ${KAKI} L ${x + 34} ${KAKI - 70} Z`} />
    <rect x={x - 42} y={KAKI - 34} width={76} height={8} />
  </g>
);

export const TiangKaca: React.FC = () => (
  <g>
    <rect x={TIANG_X - 11} y={60} width={22} height={KAKI - 60} fill="#0f1130" />
    <rect x={TIANG_X - 20} y={KAKI - 14} width={40} height={16} rx={4} fill="#0f1130" />
  </g>
);

export const LubangTangga: React.FC<{ bagian: "belakang" | "depan" }> = ({ bagian }) =>
  bagian === "belakang" ? (
    <g>
      <ellipse cx={TANGGA_X} cy={KAKI + 14} rx={165} ry={40} fill="#04040f" />
      <rect x={TANGGA_X - 161} y={KAKI - 190} width={10} height={204} fill="#0f1130" />
      <rect x={TANGGA_X - 48} y={KAKI - 190} width={10} height={172} fill="#0f1130" />
      <rect x={TANGGA_X + 152} y={KAKI - 190} width={10} height={204} fill="#0f1130" />
      <ellipse cx={TANGGA_X} cy={KAKI - 188} rx={164} ry={34} fill="none" stroke="#0f1130" strokeWidth={13} />
    </g>
  ) : (
    <g>
      <path d={`M ${TANGGA_X - 168} ${KAKI + 14} C ${TANGGA_X - 150} ${KAKI + 66} ${TANGGA_X + 150} ${KAKI + 66} ${TANGGA_X + 168} ${KAKI + 14} L ${TANGGA_X + 168} ${KAKI + 34} C ${TANGGA_X + 140} ${KAKI + 86} ${TANGGA_X - 140} ${KAKI + 86} ${TANGGA_X - 168} ${KAKI + 34} Z`} fill="#0f1130" />
      <rect x={TANGGA_X + 92} y={KAKI - 128} width={12} height={176} fill="#090a1c" />
      <circle cx={TANGGA_X + 98} cy={KAKI - 132} r={11} fill="#090a1c" />
    </g>
  );

// pagar depan lubang tangga persis di atas pagar pada gambar L6, supaya tokoh yang turun ada di BELAKANGNYA
export const PagarDepanGambar: React.FC = () => (
  <g stroke="#0a0b14" fill="none">
    <path d="M 143 690 A 161 30 0 0 0 465 690" strokeWidth={13} />
    {[
      [150, 922],
      [261, 954],
      [373, 954],
      [458, 922],
    ].map(([x, y]) => (
      <line key={x} x1={x} y1={694} x2={x} y2={y} strokeWidth={12} />
    ))}
  </g>
);

// dinding bawah + lantai pada gambar L6 terlalu gelap: diangkat supaya kaki siluet terbaca
export const AngkatBawah: React.FC = () => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs>
      <linearGradient id="fAngkat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#33405c" stopOpacity={0.74} />
        <stop offset="0.5" stopColor="#323e5a" stopOpacity={0.66} />
        <stop offset="1" stopColor="#1c2138" stopOpacity={0} />
      </linearGradient>
    </defs>
    <rect x={0} y={731} width={LEBAR} height={290} fill="url(#fAngkat)" />
  </g>
);

// ---------- latar sementara L1 (pulau Eilean Mor) ----------
export const LatarSementaraL1: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="f1Langit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#13143c" />
        <stop offset="1" stopColor="#5c679c" />
      </linearGradient>
      <linearGradient id="f1Laut" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#59649a" />
        <stop offset="0.45" stopColor="#1d2250" />
        <stop offset="1" stopColor="#06071a" />
      </linearGradient>
    </defs>
    <rect width={LEBAR} height={497} fill="url(#f1Langit)" />
    <circle cx={2006} cy={169} r={56} fill="#d6def5" />
    <rect y={497} width={LEBAR} height={583} fill="url(#f1Laut)" />
    <Kabut y={525} tinggi={200} o={0.55} />
    {Array.from({ length: 34 }, (_, i) => (
      <rect key={i} x={1780 + acak(i) * 460 + Math.sin(t * 0.5 + i) * 10} y={590 + acak(i + 31) * 260} width={20 + acak(i + 7) * 60} height={2.5} fill="#b9c4e8" opacity={0.22} />
    ))}
    {/* pulau, bangunan, kapel: siluet datar */}
    <g fill="#0e1030">
      <path d="M 315 885 L 390 480 L 570 420 L 1125 405 L 1275 465 L 1388 885 Z" />
      <rect x={998} y={352} width={202} height={68} />
      <path d="M 1072 405 L 1088 188 L 1140 188 L 1155 405 Z" />
      <rect x={1078} y={154} width={71} height={36} />
      <path d="M 570 424 L 570 379 L 604 352 L 638 379 L 638 424 Z" />
    </g>
    <path d="M 1320 840 L 1230 735 L 1312 675 L 1238 600" stroke="#4a548a" strokeWidth={12} fill="none" />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={360 + i * 720 + Math.sin(t * 0.12 + i * 2) * 60} cy={840 + i * 20} rx={540} ry={34} fill="#a9b2d6" opacity={0.14} />
    ))}
  </g>
);

// lampu menara menyala (di atas L1, kode)
export const LampuMenara: React.FC<{ t: number; nyala: number }> = ({ t, nyala }) => {
  const q = sudutLensa(t);
  return (
    <g opacity={nyala} style={{ mixBlendMode: "screen" }}>
      <defs>
        <radialGradient id="f1Halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.9} />
          <stop offset="0.3" stopColor="#f0a040" stopOpacity={0.35} />
          <stop offset="1" stopColor="#f0a040" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="f1Ki" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#ffdc9a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffdc9a" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="f1Ka" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffdc9a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffdc9a" stopOpacity={0} />
        </linearGradient>
      </defs>
      {[0, Math.PI].map((geser) => {
        const c = Math.cos(q + geser);
        const L = 1500 * Math.abs(c);
        const kanan = c >= 0;
        const turun = Math.sin(q + geser) * 70;
        return <polygon key={geser} points={`${LAMPU_L1.x},${LAMPU_L1.y - 6} ${LAMPU_L1.x + (kanan ? L : -L)},${LAMPU_L1.y + turun - 80} ${LAMPU_L1.x + (kanan ? L : -L)},${LAMPU_L1.y + turun + 80} ${LAMPU_L1.x},${LAMPU_L1.y + 6}`} fill={`url(#${kanan ? "f1Ka" : "f1Ki"})`} opacity={0.4 + 0.6 * Math.abs(c)} />;
      })}
      <circle cx={LAMPU_L1.x} cy={LAMPU_L1.y} r={120 + 60 * Math.max(0, Math.sin(q))} fill="url(#f1Halo)" />
      <circle cx={LAMPU_L1.x} cy={LAMPU_L1.y} r={9} fill="#fff3cc" />
    </g>
  );
};
