import React from "react";
import { Ruas, Titik, MERAH } from "./tokoh";

// Benda dunia "Hitungan Kelima": semua digambar kode di tempatnya, tampak dekat = kamera zoom.

export const Meja: React.FC = () => (
  <g fill="#232736">
    <rect x={606} y={822} width={14} height={96} />
    <rect x={784} y={822} width={14} height={96} />
    <rect x={590} y={806} width={224} height={18} rx={3} />
    <rect x={596} y={806} width={212} height={3} fill="#8c93a8" />
  </g>
);

const NAMA_TAMU = ["Raka", "Nadia", "Sari", "Dimas"];
export const Buku: React.FC<{ tulis: number; reveal?: number }> = ({ tulis, reveal = 1 }) => (
  <g>
    <path d="M 624 808 L 636 726 L 780 726 L 792 808 Z" fill="#3a2c22" />
    <path d="M 630 804 L 641 730 L 706 732 L 708 804 Z" fill="#e6ddc6" />
    <path d="M 708 804 L 710 732 L 775 730 L 786 804 Z" fill="#ded4bc" />
    <path d="M 708 732 L 708 804" stroke="#8a7a5c" strokeWidth={1.6} />
    <text x={648} y={742} fontSize={8.5} fill="#6b5a40" fontFamily="Georgia, serif" letterSpacing={1}>
      BUKU TAMU
    </text>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <path key={i} d={`M ${640 - i * 0.4} ${757 + i * 9} H 701 M 715 ${757 + i * 9} H ${778 + i * 0.4}`} stroke="#b9ad8e" strokeWidth={0.6} />
    ))}
    {NAMA_TAMU.map((n, i) => {
      const u = Math.max(0, Math.min(1, tulis - i));
      return (
        <g key={n}>
          <clipPath id={`tulis${i}`}>
            <rect x={640} y={744 + i * 9} width={60 * u} height={16} />
          </clipPath>
          <path d={`M 643 ${756 + i * 9} q 4 -7 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0 t 8 0`} stroke="#1d2038" strokeWidth={1.1} fill="none" clipPath={`url(#tulis${i})`} opacity={1 - reveal} />
          <text x={643} y={756 + i * 9} fontSize={10.5} fill="#1d2038" fontFamily="'Segoe Print', 'Comic Sans MS', cursive" clipPath={`url(#tulis${i})`} opacity={reveal}>
            {`${i + 1}. ${n}`}
          </text>
        </g>
      );
    })}
  </g>
);

export const Kerikil: React.FC<{ x: number; y: number; r?: number; hitam?: boolean }> = ({ x, y, r = 8, hitam }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-r} 0 C ${-r} ${-r * 0.9} ${r * 0.5} ${-r} ${r} ${-r * 0.2} C ${r * 1.1} ${r * 0.7} ${-r * 0.4} ${r * 0.85} ${-r} 0 Z`} fill={hitam ? "#07070b" : "#b9c0cc"} stroke={hitam ? "#cdd6ea" : "#6d7484"} strokeWidth={r * 0.1} />
    <ellipse cx={-r * 0.25} cy={-r * 0.4} rx={r * 0.32} ry={r * 0.16} fill="#fff" opacity={hitam ? 0.85 : 0.6} />
  </g>
);

// telapak tampak dekat (pergelangan di kiri). isi: daftar kerikil, true = hitam
export const Api: React.FC<{ x: number; y: number; t: number; kuat?: number }> = ({ x, y, t, kuat = 1 }) => {
  const g = (f: number) => Math.sin(t * f) * 6 + Math.sin(t * f * 2.3 + 1) * 4;
  return (
    <g>
      <defs>
        <radialGradient id="cahayaApi">
          <stop offset="0" stopColor="#ff9a3c" stopOpacity={0.75} />
          <stop offset="0.45" stopColor="#c2561c" stopOpacity={0.3} />
          <stop offset="1" stopColor="#c2561c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y - 20} rx={520 * (0.97 + 0.03 * Math.sin(t * 9))} ry={250} fill="url(#cahayaApi)" opacity={kuat} style={{ mixBlendMode: "screen" }} />
      <path d={`M ${x - 62} ${y + 8} L ${x + 58} ${y - 10} M ${x - 56} ${y - 10} L ${x + 62} ${y + 8}`} stroke="#1a100c" strokeWidth={15} strokeLinecap="round" />
      <path d={`M ${x - 40} ${y} C ${x - 44} ${y - 40} ${x - 8 + g(7)} ${y - 40} ${x - 14 + g(5)} ${y - 40 - 62 * kuat} C ${x + 6} ${y - 55} ${x + 8 + g(9)} ${y - 62} ${x + 16 + g(6)} ${y - 34 - 48 * kuat} C ${x + 20} ${y - 40} ${x + 46} ${y - 30} ${x + 40} ${y} Z`} fill="#ff8b2c" opacity={0.4 + 0.6 * kuat} />
      <path d={`M ${x - 20} ${y} C ${x - 22} ${y - 26} ${x + g(8)} ${y - 30} ${x - 2 + g(11)} ${y - 20 - 46 * kuat} C ${x + 8} ${y - 34} ${x + 24} ${y - 22} ${x + 20} ${y} Z`} fill="#ffd27a" opacity={kuat} />
      {[0, 1, 2, 3, 4].map((i) => {
        const u = (t * 0.5 + i * 0.21) % 1;
        return <circle key={i} cx={x + Math.sin(i * 7 + t * 2) * 30 * u} cy={y - 60 - u * 150} r={2.4 * (1 - u)} fill="#ffb457" opacity={(1 - u) * kuat} />;
      })}
    </g>
  );
};

export const Bara: React.FC<{ x: number; y: number; t: number; kuat?: number }> = ({ x, y, t, kuat = 1 }) => (
  <g>
    <defs>
      <radialGradient id="cahayaBara">
        <stop offset="0" stopColor="#e86a24" stopOpacity={0.55} />
        <stop offset="1" stopColor="#e86a24" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y - 10} rx={220} ry={110} fill="url(#cahayaBara)" opacity={kuat} style={{ mixBlendMode: "screen" }} />
    <path d={`M ${x - 52} ${y + 6} L ${x + 50} ${y - 8} M ${x - 46} ${y - 8} L ${x + 52} ${y + 6}`} stroke="#14100e" strokeWidth={13} strokeLinecap="round" />
    {[-26, -8, 10, 24].map((d, i) => (
      <ellipse key={d} cx={x + d} cy={y - (i % 2) * 6} rx={9} ry={4} fill="#ff7a2a" opacity={kuat * (0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7))} />
    ))}
  </g>
);

export const BekasApi: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <ellipse cx={x} cy={y + 4} rx={66} ry={11} fill="#080808" opacity={0.8} />
    <path d={`M ${x - 46} ${y + 6} L ${x + 40} ${y - 4} M ${x - 30} ${y - 4} L ${x + 44} ${y + 6}`} stroke="#14100e" strokeWidth={9} strokeLinecap="round" />
  </g>
);

export const Bulan: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <defs>
      <radialGradient id="halo">
        <stop offset="0" stopColor="#9fb0d8" stopOpacity={0.55} />
        <stop offset="1" stopColor="#9fb0d8" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={150} fill="url(#halo)" style={{ mixBlendMode: "screen" }} />
    <circle cx={x} cy={y} r={42} fill="#c3cce2" />
  </g>
);

// tenda kain menghadap penonton. dalam = lampu menyala di dalam; isi tenda (bayangan) digambar lewat children
export const Tenda: React.FC<{ x: number; y?: number; dalam?: number; buka?: number; children?: React.ReactNode; id: string }> = ({ x, y = 868, dalam = 0, buka = 0, children, id }) => {
  const bentuk = `M ${x - 185} ${y} C ${x - 170} ${y - 130} ${x - 80} ${y - 250} ${x} ${y - 255} C ${x + 80} ${y - 250} ${x + 170} ${y - 130} ${x + 185} ${y} Z`;
  return (
    <g>
      <clipPath id={id}>
        <path d={bentuk} />
      </clipPath>
      <path d={bentuk} fill="#141a2c" stroke="#59678e" strokeWidth={3} />
      {dalam > 0 ? <path d={bentuk} fill="#c8873c" opacity={0.82 * dalam} /> : null}
      <g clipPath={`url(#${id})`}>{children}</g>
      {buka > 0 ? <path d={`M ${x + 40} ${y} L ${x + 76} ${y - 170 * buka} L ${x + 150} ${y} Z`} fill={dalam > 0 ? "#f0b45e" : "#04050a"} /> : null}
      <path d={`M ${x} ${y - 255} L ${x - 6} ${y} M ${x - 185} ${y} L ${x - 228} ${y + 14} M ${x + 185} ${y} L ${x + 228} ${y + 14}`} stroke="#59678e" strokeWidth={2.4} fill="none" opacity={0.7} />
    </g>
  );
};

// pondok kecil beratap, depan terbuka. tidur = dua gundukan bersarung
export const Pondok: React.FC<{ x?: number; tidur?: 0 | 1 | 2 }> = ({ x = 360, tidur = 0 }) => (
  <g>
    <rect x={x - 168} y={668} width={336} height={196} fill="#0d101c" />
    <rect x={x - 168} y={668} width={14} height={216} fill="#232a40" />
    <rect x={x + 154} y={668} width={14} height={216} fill="#232a40" />
    <path d={`M ${x - 215} 690 L ${x - 130} 580 L ${x + 130} 580 L ${x + 215} 690 Z`} fill="#161b2c" stroke="#4a567a" strokeWidth={2.4} />
    <rect x={x - 180} y={864} width={360} height={20} fill="#1c2236" />
    {tidur >= 1 ? <path d={`M ${x - 130} 864 C ${x - 130} 812 ${x - 70} 820 ${x - 40} 828 C ${x} 836 ${x + 10} 852 ${x + 14} 864 Z`} fill="#262d44" /> : null}
    {tidur >= 2 ? (
      <>
        <path d={`M ${x + 6} 864 C ${x + 12} 806 ${x + 96} 808 ${x + 138} 864 Z`} fill="#2c344e" />
        <path d={`M ${x + 108} 834 C ${x + 112} 814 ${x + 136} 818 ${x + 138} 840 Z`} fill={MERAH} />
      </>
    ) : null}
  </g>
);

export const Gelas: React.FC<{ x: number; y: number; t: number; isi?: boolean }> = ({ x, y, t, isi }) => (
  <g>
    <path d={`M ${x - 13} ${y - 30} L ${x + 13} ${y - 30} L ${x + 11} ${y} L ${x - 11} ${y} Z`} fill="#8d97ad" stroke="#d9e0f0" strokeWidth={1.4} />
    <path d={`M ${x + 12} ${y - 24} C ${x + 25} ${y - 24} ${x + 25} ${y - 8} ${x + 11} ${y - 8}`} stroke="#8d97ad" strokeWidth={4} fill="none" />
    <ellipse cx={x} cy={y - 30} rx={13} ry={3.4} fill={isi ? "#24140c" : "#5a6276"} />
    {isi ? <Kepul x={x} y={y - 34} t={t} /> : null}
  </g>
);

export const Kepul: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g stroke="#dfe5f2" fill="none" strokeLinecap="round">
    {[0, 1, 2].map((i) => {
      const u = (t * 0.45 + i / 3) % 1;
      return <path key={i} d={`M ${x - 4 + i * 4} ${y - u * 34} q ${6 * Math.sin(t * 2 + i)} -9 0 -18`} strokeWidth={2.6} opacity={(1 - u) * Math.min(1, u * 5) * 0.8} />;
    })}
  </g>
);

export const BatangRebah: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <rect x={x - 170} y={y - 46} width={340} height={52} rx={26} fill="#171a24" />
    <ellipse cx={x + 160} cy={y - 20} rx={15} ry={25} fill="#262b3a" />
    <path d={`M ${x - 150} ${y - 34} H ${x + 100} M ${x - 120} ${y - 18} H ${x + 120}`} stroke="#3a4054" strokeWidth={2.4} />
  </g>
);

// sorot senter: kerucut dari (x,y) ke arah (tx,ty)
export const Sorot: React.FC<{ x: number; y: number; tx: number; ty: number; lebar?: number; o?: number; id: string }> = ({ x, y, tx, ty, lebar = 90, o = 1, id }) => {
  const a = Math.atan2(ty - y, tx - x) + Math.PI / 2;
  const dx = Math.cos(a) * lebar;
  const dy = Math.sin(a) * lebar;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={o}>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x} y1={y} x2={tx} y2={ty}>
        <stop offset="0" stopColor="#fdf3d2" stopOpacity={0.85} />
        <stop offset="1" stopColor="#fdf3d2" stopOpacity={0.05} />
      </linearGradient>
      <path d={`M ${x} ${y - 4} L ${tx + dx} ${ty + dy} L ${tx - dx} ${ty - dy} L ${x} ${y + 4} Z`} fill={`url(#${id})`} />
    </g>
  );
};

export const Senter: React.FC<{ x: number; y: number; putar?: number }> = ({ x, y, putar = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar})`}>
    <rect x={-20} y={-6} width={28} height={12} rx={3} fill="#20242f" />
    <rect x={8} y={-9} width={11} height={18} rx={3} fill="#3a4154" />
    <circle cx={19} cy={0} r={4} fill="#fff6d6" />
  </g>
);

export const Kabut: React.FC<{ x: number; y: number; rx: number; ry: number; t: number; o?: number; warna?: string }> = ({ x, y, rx, ry, t, o = 0.8, warna = "#aab6d4" }) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={`kabut${Math.round(x)}${Math.round(y)}`}>
        <stop offset="0" stopColor={warna} stopOpacity={0.9} />
        <stop offset="1" stopColor={warna} stopOpacity={0} />
      </radialGradient>
    </defs>
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={x + Math.sin(t * 0.25 + i * 2) * 50 + (i - 1) * rx * 0.55} cy={y + Math.sin(t * 0.33 + i) * 14} rx={rx} ry={ry} fill={`url(#kabut${Math.round(x)}${Math.round(y)})`} />
    ))}
  </g>
);

// Mbah Cacah: kurus setinggi pinus, bungkuk, rambut menjuntai, lengan dan jari sangat panjang. Menghadap kiri.
// tunduk 0..1; ke = titik ujung jari (dunia, relatif kaki); mata = nyala
export const Cacah: React.FC<{ x: number; y: number; t: number; tinggi?: number; tunduk?: number; ke?: Titik; mata?: number; o?: number; isi?: string; rim?: string }> = ({ x, y, t, tinggi = 1, tunduk = 0, ke, mata = 1, o = 1, isi = "#04050a", rim = "#7f93c4" }) => {
  const ayun = Math.sin(t * 0.7) * 5;
  const pinggul: Titik = [6, -320];
  const bahu: Titik = [6 - 120 * tunduk + ayun, -540 + 70 * tunduk];
  const kepala: Titik = [bahu[0] - 24 - 62 * tunduk, bahu[1] - 62 + 96 * tunduk];
  const tangan: Titik = ke ?? [bahu[0] - 30, -150];
  const siku: Titik = [(bahu[0] + tangan[0]) / 2 + 52, (bahu[1] + tangan[1]) / 2 - 14];
  const arah = Math.atan2(tangan[1] - siku[1], tangan[0] - siku[0]);
  const gambar = (c: string) => (
    <>
      <Ruas a={[-14, 0]} b={pinggul} r1={7} r2={16} isi={c} />
      <Ruas a={[28, 0]} b={pinggul} r1={7} r2={16} isi={c} />
      <path d={`M ${pinggul[0] - 18} ${pinggul[1]} C ${pinggul[0] + 4} ${pinggul[1] - 120} ${bahu[0] + 70} ${bahu[1] - 10} ${bahu[0]} ${bahu[1] - 28} C ${bahu[0] - 30} ${bahu[1]} ${pinggul[0] - 40} ${pinggul[1] - 110} ${pinggul[0] - 18} ${pinggul[1]} Z`} fill={c} />
      <Ruas a={[bahu[0] + 20, bahu[1]]} b={[bahu[0] + 66, bahu[1] + 210]} r1={11} r2={5} isi={c} />
      <Ruas a={[bahu[0] + 66, bahu[1] + 210]} b={[bahu[0] + 40, bahu[1] + 400]} r1={5} r2={3} isi={c} />
      <ellipse cx={kepala[0]} cy={kepala[1]} rx={30} ry={38} fill={c} />
      {Array.from({ length: 11 }, (_, i) => {
        const hx = kepala[0] - 22 + i * 6;
        const p = 90 + ((i * 47) % 90);
        return <path key={i} d={`M ${hx} ${kepala[1] - 30 + Math.abs(i - 5) * 3} q ${14 + Math.sin(t * 0.9 + i) * 8} ${p * 0.4} ${6 + Math.sin(t * 0.8 + i * 2) * 12} ${p}`} stroke={c} strokeWidth={i % 3 === 0 ? 5 : 2.6} fill="none" strokeLinecap="round" />;
      })}
      <Ruas a={bahu} b={siku} r1={13} r2={7} isi={c} />
      <Ruas a={siku} b={tangan} r1={7} r2={5} isi={c} />
      {[-0.34, -0.1, 0.12, 0.36].map((d, i) => {
        const p = i === 1 ? 104 : 66 - i * 6;
        const a = arah + d * (ke ? 0.7 : 1);
        return <path key={d} d={`M ${tangan[0]} ${tangan[1]} Q ${tangan[0] + Math.cos(a) * p * 0.6} ${tangan[1] + Math.sin(a) * p * 0.6 - 6} ${tangan[0] + Math.cos(a + 0.12) * p} ${tangan[1] + Math.sin(a + 0.12) * p}`} stroke={c} strokeWidth={4.4} fill="none" strokeLinecap="round" />;
      })}
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${tinggi})`} opacity={o}>
      <g transform="translate(-3 -1)" opacity={0.45}>
        {gambar(rim)}
      </g>
      {gambar(isi)}
      {mata > 0 ? (
        <g opacity={mata}>
          <circle cx={kepala[0] - 16} cy={kepala[1] - 2} r={4} fill="#cfe4ff" />
          <circle cx={kepala[0] - 1} cy={kepala[1] - 2} r={3} fill="#cfe4ff" />
        </g>
      ) : null}
    </g>
  );
};

// foto instan jadi: Raka merangkul DIMAS di tempat yang di ingatan diisi Bimo; Sari di kanan
export const FotoJadi: React.FC<{ x: number; y: number; w: number; putar?: number; children: React.ReactNode }> = ({ x, y, w, putar = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar})`}>
    <rect x={-w / 2 - w * 0.07} y={-w * 0.42 - w * 0.07} width={w * 1.14} height={w * 0.84 + w * 0.27} rx={w * 0.02} fill="#f4f1e8" />
    <clipPath id="isiFoto">
      <rect x={-w / 2} y={-w * 0.42} width={w} height={w * 0.84} />
    </clipPath>
    <rect x={-w / 2} y={-w * 0.42} width={w} height={w * 0.84} fill="#c7b99c" />
    <g clipPath="url(#isiFoto)">{children}</g>
  </g>
);

// kerikil di shot dekat: titik kecil menyala di depan dada tokoh (tanpa tangan). hitam = kerikil hitam, berkilau tepinya
export const TitikBatu: React.FC<{ x: number; y: number; r?: number; hitam?: boolean; o?: number; terang?: number }> = ({ x, y, r = 7, hitam, o = 1, terang = 0 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * (3 + 2 * terang)} fill={hitam ? "#cfd8f0" : "#ffd9a0"} opacity={0.2 + 0.2 * terang} />
    <circle cx={x} cy={y} r={r * (1 + 0.25 * terang)} fill={hitam ? "#020309" : "#efe8d6"} stroke={hitam ? "#dfe6fa" : "#fff4d6"} strokeWidth={Math.max(1.4, r * 0.28)} />
  </g>
);
// empat titik berjajar (opsional hanya sebagian); indeks terakhir hitam
export const Batu4: React.FC<{ di: [number, number]; arah?: 1 | -1; r?: number; jarak?: number; tampil?: number[]; aktif?: number; hitam?: number; o?: number }> = ({ di, arah = 1, r = 6, jarak = 3.6, tampil = [0, 1, 2, 3], aktif = -1, hitam = 3, o = 1 }) => (
  <g>
    {tampil.map((i) => (
      <TitikBatu key={i} x={di[0] + arah * (i - 1.5) * r * jarak} y={di[1] + (i % 2 ? 2 : -1)} r={r} hitam={i === hitam} o={o} terang={i === aktif ? 1 : 0} />
    ))}
  </g>
);

// kerikil kecil di atas telapak bulat tokoh (di = ujung lengan, sk = skala tokoh)
export const BatuTelapak: React.FC<{ di: [number, number]; sk: number; arah?: 1 | -1; tampil?: number[]; aktif?: number; hitam?: number; o?: number }> = ({ di, sk, arah = 1, tampil = [0, 1, 2, 3], aktif = -1, hitam = 3, o = 1 }) => (
  <g opacity={o}>
    {tampil.map((i) => {
      const x = di[0] + arah * (i - 1.5) * 6.6 * sk;
      const y = di[1] - 9 * sk - (i === 1 || i === 2 ? 2.2 : 0.6) * sk;
      return (
        <g key={i}>
          <Kerikil x={x} y={y} r={3.1 * sk} hitam={i === hitam} />
          {i === aktif ? <circle cx={x} cy={y} r={5.2 * sk} fill="none" stroke="#ffd592" strokeWidth={1 * sk} /> : null}
        </g>
      );
    })}
  </g>
);

