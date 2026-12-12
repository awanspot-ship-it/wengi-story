import React from "react";

// Wajah profil berekspresi untuk rig berwarna "Penglaris" (menghadap +x).
// Koordinat sama dengan kepala rig: mata di sekitar (18,-3), mulut di sekitar (24,13).

export type Mimik = {
  alis?: number; // -1 menukik (marah) .. 0 .. 1 naik di tengah (cemas)
  angkat?: number; // alis terangkat seluruhnya 0..1
  mata?: number; // 0 terpejam, 1 biasa, 1.5 melotot
  lirik?: number; // -1 ke belakang .. 1 ke depan
  tunduk?: number; // -1 ke atas .. 1 ke bawah
  senyum?: number; // -1 cemberut .. 1 senyum
  buka?: number; // mulut terbuka diam: 0..1 (teriak sampai 1.6)
  basah?: number; // air mata 0..1
  gemetar?: number; // bibir bergetar 0..1
};

export const M = {
  netral: {},
  cemas: { alis: 0.8, mata: 1, tunduk: 0.3, senyum: -0.3 },
  takut: { alis: 0.9, angkat: 0.6, mata: 1.4, buka: 0.35, senyum: -0.5, gemetar: 0.6 },
  kaget: { angkat: 1, mata: 1.5, buka: 0.75 },
  teriak: { alis: -0.5, angkat: 0.3, mata: 1.35, buka: 1.5, senyum: -0.4 },
  marah: { alis: -1, mata: 0.85, senyum: -0.7 },
  menuduh: { alis: -1, mata: 1.15, buka: 1, senyum: -0.5 },
  sedih: { alis: 0.9, mata: 0.7, tunduk: 0.6, senyum: -0.8 },
  menangis: { alis: 1, mata: 0.45, senyum: -1, basah: 1, gemetar: 0.8, buka: 0.15 },
  memohon: { alis: 1, angkat: 0.4, mata: 1.2, tunduk: -0.5, buka: 0.3, basah: 0.7, gemetar: 0.4 },
  tersenyum: { mata: 0.8, senyum: 0.8 },
  senyumKaku: { alis: 0.5, angkat: 0.5, mata: 1.1, senyum: 0.6, gemetar: 0.25 },
  ramah: { angkat: 0.3, mata: 0.45, senyum: 1 },
  puas: { angkat: 0.2, mata: 0.65, senyum: 0.6 },
  dingin: { alis: -0.35, mata: 0.6, tunduk: 0.1, senyum: -0.1 },
  curiga: { alis: -0.55, mata: 0.5, lirik: 1, senyum: -0.3 },
  melirik: { alis: 0.3, mata: 0.95, lirik: -1, senyum: -0.2 },
  tenang: { mata: 0.55, senyum: 0.15 },
  terpejam: { alis: 0.5, mata: 0, senyum: -0.3 },
  lelah: { alis: 0.45, mata: 0.45, tunduk: 0.4, senyum: -0.25 },
  sakit: { alis: 1, mata: 0.3, buka: 0.4, senyum: -0.8, gemetar: 0.7 },
  kosong: { mata: 1.15, lirik: 0.2, senyum: -0.15 },
} satisfies Record<string, Mimik>;

export type CiriWajah = {
  tua?: boolean; cekung?: boolean; tebalAlis?: number; warnaAlis?: string; bibir?: string; lentik?: boolean; miring?: boolean;
};

const rad = (d: number) => (d * Math.PI) / 180;

// Rahang bawah berputar di dekat telinga. buka 0..1.6.
const putar = (buka: number) => {
  const q = rad(9 * buka);
  return (x: number, y: number): [number, number] => [x * Math.cos(q) - (y - 4) * Math.sin(q), 4 + x * Math.sin(q) + (y - 4) * Math.cos(q)];
};
const f = (p: [number, number]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

export const bentukKepala = (buka: number, hidung = 0) => {
  const r = putar(buka);
  const sudut = 26.5 - 7 * Math.min(1, buka * 1.6);
  return `M -24 -4 C -26 -30 -4 -34 10 -31 C 22 -28 27 -18 26 -8 L ${32 + hidung} 2 L 27 5 L 28 10 L ${sudut.toFixed(1)} 11.6 L ${f(r(26, 13))} L ${f(r(27, 17))} C ${f(r(24, 26))} ${f(r(14, 30))} ${f(r(6, 30))} C -6 30 -16 24 -20 16 C -26 8 -25 2 -24 -4 Z`;
};

export const Wajah: React.FC<{
  id: string; m: Mimik; bicara: number; t: number; ciri: CiriWajah; kulit: string; warna: (w: string) => string;
}> = ({ id, m, bicara, t, ciri, kulit, warna }) => {
  const alis = m.alis ?? 0, angkat = m.angkat ?? 0, lirik = m.lirik ?? 0, tunduk = m.tunduk ?? 0;
  const senyum = m.senyum ?? 0, basah = m.basah ?? 0, gemetar = m.gemetar ?? 0;
  const getar = gemetar * Math.sin(t * 34) * 0.8;
  const buka = Math.max(m.buka ?? 0, bicara);
  // kedip: tiap ±3,7 dtk, kecuali sedang melotot
  const fase = (t + id.length * 0.73) % 3.7;
  const kedip = fase < 0.14 && (m.mata ?? 1) < 1.35 ? 0.1 : 1;
  const mata = Math.max(0, (m.mata ?? 1) * kedip);
  const gelap = warna("#1c0b05");
  const garis = warna("#4f2414");

  const atas = -3 - 5 * mata;
  const bawah = -3 + 2.9 * Math.min(1.25, mata);
  const bentukMata = `M 12.5 -3 C 15.5 ${atas} 22 ${atas} 25 -3 C 22 ${bawah} 16 ${bawah} 12.5 -3 Z`;

  const dasarAlis = -10.5 - angkat * 4 - Math.max(0, mata - 1) * 3;
  const yDepan = dasarAlis - alis * (alis > 0 ? 6 : 7); // ujung depan: naik = cemas, turun = marah
  const yBelakang = dasarAlis + (alis > 0 ? alis * 3 : alis * 3.5);

  const r = putar(buka);
  const yUjung = 12.6 - senyum * 4.2 + getar; // sudut mulut
  const sudut: [number, number] = [20.5 - 2.5 * Math.min(1, buka), yUjung + buka * 1.8];
  const bibirAtas: [number, number] = [27.6, 10.4 + Math.max(0, -senyum) * 0.8];
  const bibirBawah = r(26.6, 13.2 + getar * 0.6);
  const bibir = warna(ciri.bibir ?? "#7a352b");

  return (
    <g>
      {ciri.cekung ? <path d="M 13 5 C 15 9 15 14 12.5 19" stroke={garis} strokeWidth={0.9} fill="none" opacity={0.5} strokeLinecap="round" /> : null}
      {/* mata dan alis dibesarkan supaya terbaca di layar */}
      <g transform="translate(18 -4) scale(1.3) translate(-19 4)">
      {mata > 0.12 ? (
        <>
          <clipPath id={id}><path d={bentukMata} /></clipPath>
          <path d={bentukMata} fill={warna("#f1e8da")} />
          <g clipPath={`url(#${id})`}>
            <circle cx={20.2 + lirik * 2.8} cy={-3.2 + tunduk * 1.8} r={mata > 1.3 ? 2.1 : 2.7} fill={gelap} />
            <circle cx={21 + lirik * 2.8} cy={-4.2 + tunduk * 1.8} r={0.8} fill="#ffffff" opacity={0.9} />
          </g>
          <path d={`M 12 -3 C 15.5 ${atas - 0.4} 22 ${atas - 0.4} 25.6 -2.8`} stroke={gelap} strokeWidth={ciri.lentik ? 2 : 1.5} fill="none" strokeLinecap="round" />
          {ciri.lentik ? <path d="M 12.4 -3.6 L 9.8 -5" stroke={gelap} strokeWidth={1.2} strokeLinecap="round" /> : null}
        </>
      ) : (
        <path d={`M 12.5 -3 C 16 ${-0.4 - Math.max(0, senyum) * 4} 21 ${-0.4 - Math.max(0, senyum) * 4} 25 -3`} stroke={gelap} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      )}
      {/* alis */}
      <path
        d={`M 10.5 ${yBelakang} Q 18 ${(yBelakang + yDepan) / 2 - 2.5} 26.5 ${yDepan}`}
        stroke={warna(ciri.warnaAlis ?? "#1c0b05")} strokeWidth={ciri.tebalAlis ?? 2.4} fill="none" strokeLinecap="round"
      />
      {alis < -0.6 ? <path d="M 26.5 -10 L 28 -6" stroke={garis} strokeWidth={0.9} strokeLinecap="round" /> : null}
      </g>
      {/* air mata */}
      {basah > 0 ? (
        <g opacity={basah}>
          <path d="M 13 -1.2 C 16 1.2 21 1.2 24 -1.4" stroke="#dff1ff" strokeWidth={1.2} fill="none" strokeLinecap="round" />
          {[0, 0.55].map((geser) => {
            const u = (t * 0.55 + geser) % 1;
            return <path key={geser} d="M 0 -3.4 C 2.4 0 2.4 2.6 0 2.6 C -2.4 2.6 -2.4 0 0 -3.4 Z" transform={`translate(${19 - u * 3} ${1 + u * 17})`} fill="#dff1ff" opacity={1 - u * 0.6} />;
          })}
        </g>
      ) : null}
      {/* hidung */}
      <path d="M 29.5 4.4 C 27.5 3.2 25.4 4.4 25.8 6.2" stroke={garis} strokeWidth={1} fill="none" />
      {/* mulut */}
      {buka > 0.08 ? (
        <>
          <path d={`M ${f(sudut)} Q 24 ${sudut[1] - 3.4} ${f(bibirAtas)} L ${f(bibirBawah)} Q ${f(r(22, 17))} ${f(sudut)} Z`} fill={warna("#2b0b0c")} />
          {buka > 0.45 ? <path d={`M ${23} 11.6 L 27.2 11.3 L 26.6 13 L 23.2 13.2 Z`} fill={warna("#e9dfcc")} /> : null}
        </>
      ) : null}
      <path d={`M ${f(sudut)} Q 23.5 ${10.6 + senyum * 1.2} ${f(bibirAtas)}`} stroke={bibir} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <path d={`M ${f(sudut)} Q ${f(r(23.5, 15.4 + senyum * 1.6))} ${f(bibirBawah)}`} stroke={bibir} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {ciri.miring ? <path d="M 19 13 C 17 16 16.6 19 17.4 22" stroke={garis} strokeWidth={1.1} fill="none" /> : null}
      {senyum > 0.5 ? <path d="M 17.5 7.5 C 16 10 16.4 13 18 15" stroke={garis} strokeWidth={0.8} fill="none" opacity={0.7} /> : null}
      {ciri.tua ? (
        <path d="M 13 2 C 16 4 19 4.2 22 3 M 23 7 C 20 11 19 14 19.5 18 M 8 -5 L 4 -7 M 8 -2 L 3.6 -1.4 M 10 -20 C 15 -22 20 -21 23 -19" stroke={garis} strokeWidth={0.8} fill="none" opacity={0.65} />
      ) : null}
      {/* telinga */}
      <path d="M -5 -3 C -11 -7 -14 2 -9 7 C -7 9 -4 8 -4 5" fill={kulit} stroke={garis} strokeWidth={0.9} />
    </g>
  );
};
