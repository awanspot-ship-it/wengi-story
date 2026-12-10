import React from "react";
import { H, TANAH, W } from "../../../characters/siluet/latar";
import { Siluet, SiluetPose, SiluetSpec } from "../../../characters/siluet/Siluet";
import { RumahJoglo } from "../kidung/aset";
import { NyiKenanga, PoseNyi, poseDi } from "./NyiKenanga";
import {
  AtapDesa, BIMA, Bonang, Bulan, Dipan, Dunia, EMAS, Foto, Gebyok, Gelombang, Gong, IBU, Jendela, Kelambu, Kendang, KelirSobek, Langit, Lampu, Melati, PENABUH,
  PendapaLuar, Pohon, Tanah, Tiang, Topeng, WARSO, ke, lerp, jepit, acak,
} from "./dunia";
import { RING1, RING6 } from "./waktu";

export type P = { T: number; t: number; f: number };

export const Orang: React.FC<{ spec: SiluetSpec; x: number; y?: number; s?: number; arah?: 1 | -1; t: number; pose?: SiluetPose; depan?: boolean }> = ({ spec, x, y = TANAH + 6, s = 1, arah = 1, t, pose, depan }) => (
  <Siluet spec={spec} x={x} y={y} s={s} arah={arah} hidup={t} pose={pose} depan={depan} />
);

export const umurRing = (T: number, daftar: number[]) => daftar.map((r) => T - r);
export const sinyal = (T: number, daftar: number[]) => Math.max(0, ...daftar.map((r) => (T >= r ? Math.exp(-(T - r) * 2.4) : 0)));

// Lantai papan pendapa/kamar.
export const Lantai: React.FC<{ warna?: string; garis?: string }> = ({ warna = "#0c060c", garis = "#1a0f18" }) => (
  <g>
    <rect x={-1500} y={TANAH} width={W + 3000} height={H - TANAH + 500} fill={warna} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-1500} x2={W + 1500} y1={TANAH + 8 + i * i * 1.4} y2={TANAH + 8 + i * i * 1.4} stroke={garis} strokeWidth={2} opacity={0.6} />)}
  </g>
);

// ---------------------------------------------------------------------------------------------
// 1 (0–15) Balai desa, gong tiga kali dari pendapa terkunci
export const A1: React.FC<P> = ({ T, t, f }) => {
  const sm = sinyal(T, RING1);
  return (
    <Dunia
      frame={f}
      kam={{ z: 1 + t * 0.007, x: Math.sin(t * 0.25) * 14 }}
      belakang={
        <>
          <Langit nada="nila" cx={0.7} cy={0.28} />
          <Bulan x={1400} y={230} />
          <AtapDesa x0={-500} x1={2500} warna="#0c1024" skala={0.85} benih={2} jendela={0.15} />
        </>
      }
      tengah={
        <>
          <Tanah />
          <Pohon x={200} s={1.1} t={t} />
          <Pohon x={1740} s={0.9} t={t} />
          <PendapaLuar x={960} seam={sm * 0.75} />
          {umurRing(T, RING1).map((a, i) => <Gelombang key={i} x={960} y={TANAH - 180} umur={a} />)}
        </>
      }
      depan={
        <>
          <Melati x={80} y={H + 30} s={1.5} t={t} />
          <Melati x={1860} y={H + 30} s={1.3} t={t} arah={-1} />
          <rect x={-400} y={H - 60} width={W + 800} height={200} fill="#020106" />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 2 (15–34) Kamar Bima: terbangun, kendang di sudut
export const A2: React.FC<P> = ({ T, t, f }) => {
  const bangun = ke(t, 5.4, 7.8);
  const rot = -90 * (1 - bangun);
  const by = lerp(TANAH - 104, TANAH + 6, bangun);
  const getar = T < 16.4 ? 1.6 * (1 - ke(T, 15, 16.4)) : 0;
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-50, 70, ke(t, 0, 18)), z: 1.04, getar }}
      belakang={
        <>
          <rect x={-600} y={-200} width={W + 1200} height={H + 400} fill="#120b1a" />
          <Jendela x={1250} y={140} w={280} h={380} terang={0.55} />
          <polygon points={`1110,520 1390,520 1100,${TANAH} 700,${TANAH}`} fill="#9fb0e8" opacity={0.05} />
        </>
      }
      tengah={
        <>
          <Lantai />
          <Dipan x={700} />
          <g transform={`translate(860 ${by}) rotate(${rot})`}>
            <Siluet spec={BIMA} x={0} y={0} s={1} hidup={t} pose={{ kepala: 6 - 8 * bangun }} />
          </g>
          <Kendang x={1560} y={TANAH - 36} s={1} rot={-4} />
          <Gelombang x={960} y={540} umur={T - 14.8} r={500} />
        </>
      }
      depan={
        <>
          <Kelambu x={-40} t={t} />
          <Kelambu x={W + 40} t={t} arah={-1} />
          <rect x={-400} y={H - 50} width={W + 800} height={200} fill="#020106" />
        </>
      }
      gelap={0.12}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 3 (34–56) Sanggar yang hangat dan ramai
export const A3: React.FC<P> = ({ T, t, f }) => {
  const lampion = [150, 500, 1420, 1790];
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-90, 90, ke(t, 0, 22)), z: lerp(1.0, 1.06, ke(t, 12, 22)) }}
      belakang={
        <>
          <Langit nada="petromaks" cx={0.5} cy={0.5} />
          <Gebyok x0={-500} x1={2400} y0={0} y1={TANAH} warna="#2a1210" ukir={0.28} />
          <g transform="translate(960 150)">
            <rect x={-420} y={-30} width={840} height={90} rx={8} fill="#120808" />
            <rect x={-420} y={-30} width={840} height={90} rx={8} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.5} />
            <text x={0} y={32} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={56} letterSpacing={10} fill={EMAS} opacity={0.85}>SANGGAR LARAS MULYO</text>
          </g>
        </>
      }
      tengah={
        <>
          <Lantai warna="#1a0c0a" garis="#2a1410" />
          <Bonang x={520} t={t} pukul={0.9} s={1.1} />
          <Gong x={1520} y={560} r={150} t={t} getar={0.3} />
          <Kendang x={1000} y={TANAH - 40} s={0.9} />
          <Orang spec={PENABUH[0]} x={430} t={t} pose={{ condong: 8, lenganR: [60 + Math.sin(t * 9) * 25, 50], kepala: 4 }} />
          <Orang spec={PENABUH[1]} x={620} arah={-1} t={t + 1} pose={{ condong: 8, lenganR: [60 + Math.sin(t * 9 + 2) * 25, 50] }} />
          <Orang spec={PENABUH[3]} x={1130} arah={-1} t={t + 2} pose={{ condong: 10, lenganR: [70 + Math.sin(t * 6) * 20, 40], kepala: 8 }} />
          <Orang spec={WARSO} x={860} t={t} pose={{ lenganR: [30 + Math.sin(t * 0.8) * 10, 30], kepala: 4 }} />
          <Orang spec={BIMA} x={1000} y={TANAH + 70} s={0.8} arah={-1} t={t} pose={{ condong: 14, lenganR: [40 + Math.sin(t * 7) * 18, 60], kepala: 8 }} />
        </>
      }
      depan={
        <>
          <Tiang x={20} w={90} y0={-100} />
          <Tiang x={1900} w={90} y0={-100} />
          {lampion.map((x, i) => (
            <g key={x} transform={`translate(${x} 70)`}>
              <line x1={0} y1={-200} x2={0} y2={0} stroke="#050205" strokeWidth={3} />
              <ellipse cx={0} cy={40} rx={46} ry={54 + Math.sin(t * 1.2 + i) * 2} fill="#ff9a3a" opacity={0.85} />
              <ellipse cx={0} cy={40} rx={110} ry={120} fill="#ff9a3a" opacity={0.1} />
              <rect x={-30} y={-8} width={60} height={12} fill="#120606" />
            </g>
          ))}
        </>
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 4 (56–76) Warso baik pada Bima: sekolah dan kendang ayah
export const A4: React.FC<P> = ({ T, t, f }) => {
  const buku = ke(T, 67.4, 68.6);
  const kendang = ke(T, 69.6, 71.6);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-40, 60, ke(t, 0, 20)), z: lerp(1.0, 1.1, ke(t, 8, 20)) }}
      belakang={
        <>
          <Langit nada="senja" cx={0.5} cy={0.3} />
          <AtapDesa x0={-500} x1={2500} warna="#1a0e18" skala={0.9} benih={5} jendela={0.4} />
          <RumahJoglo x={1500} s={0.9} jendela={0.9} />
        </>
      }
      tengah={
        <>
          <Tanah warna="#120a10" atas="#2a1620" />
          <Orang spec={WARSO} x={860} t={t} pose={{ lenganR: [lerp(10, 66, Math.max(buku * (1 - kendang), kendang)), lerp(10, 20, buku)], kepala: 5 }} />
          <Orang spec={BIMA} x={1060} arah={-1} t={t} pose={{ kepala: 10 - 6 * kendang, lenganR: [lerp(8, 50, kendang), 40] }} />
          {buku > 0 && kendang < 1 ? <rect x={lerp(930, 1000, buku)} y={TANAH - 190} width={34} height={24} fill="#d8cdb8" transform={`rotate(${-8 * buku} 950 ${TANAH - 180})`} /> : null}
          {kendang > 0 ? <Kendang x={lerp(960, 1030, kendang)} y={TANAH - 170} s={0.5} rot={-18 + 18 * kendang} /> : null}
        </>
      }
      depan={
        <>
          <Melati x={90} y={H + 40} s={1.4} t={t} rapat={0.8} />
          <rect x={-400} y={H - 60} width={W + 800} height={200} fill="#020106" />
        </>
      }
      gelap={0.18}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 5 (76–86) Dinding foto: satu penabuh selalu buram
export const A5: React.FC<P> = ({ t, f }) => {
  const dekat = ke(t, 3.2, 8.2);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-380, 640, ke(t, 0, 7)), y: lerp(0, 130, dekat), z: lerp(1.0, 2.4, dekat) }}
      belakang={
        <>
          <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#150c14" />
          {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-900 + i * 280} y1={-400} x2={-900 + i * 280} y2={H + 400} stroke="#24141f" strokeWidth={4} opacity={0.6} />)}
        </>
      }
      tengah={
        <>
          <Foto x={400} y={260} w={420} h={270} n={9} t={t} />
          <Foto x={960} y={230} w={500} h={320} n={10} t={t} />
          <Foto x={1560} y={260} w={440} h={280} n={10} buram={4} t={t} />
          <ellipse cx={1560} cy={400} rx={340} ry={240} fill="#ffb347" opacity={0.04 + 0.03 * Math.sin(t * 3)} />
        </>
      }
      depan={
        <>
          <Tiang x={-60} w={160} y0={-200} />
          <Tiang x={1980} w={160} y0={-200} />
        </>
      }
      gelap={0.2}
      cahaya={{ x: 960, y: 480, r: 1100, o: 0.55 }}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 6 (86–109) Malam kedua: dari jendela kamar, tembang dari pendapa
export const A6: React.FC<P> = ({ T, t, f }) => {
  const sm = sinyal(T, RING6);
  const tembang = ke(T, 98.6, 100.4) * (1 - ke(T, 108, 109));
  const denyut = 0.6 + 0.2 * Math.sin(T * 5.2) * tembang;
  const pose: PoseNyi = { hadap: "depan", miring: 7, lenganL: [10, 10, 0], lenganR: [10, 10, 0], jari: 0.25 };
  return (
    <Dunia
      frame={f}
      kam={{ z: lerp(1.0, 1.12, ke(t, 0, 23)), x: lerp(0, 30, ke(t, 0, 23)) }}
      belakang={
        <>
          <Langit nada="nila" cx={0.6} cy={0.3} />
          <Bulan x={420} y={200} r={70} />
          <AtapDesa x0={-500} x1={2500} warna="#0c1022" skala={0.8} benih={7} jendela={0.1} />
        </>
      }
      tengah={
        <>
          <Tanah />
          <Pohon x={360} s={0.9} t={t} />
          <PendapaLuar x={1240} s={0.7} seam={sm * 0.8 + 0.08} />
          {umurRing(T, RING6).map((a, i) => <Gelombang key={i} x={1240} y={TANAH - 120} umur={a} r={300} />)}
          {tembang > 0 ? (
            <g opacity={denyut * tembang}>
              <ellipse cx={1000} cy={TANAH - 210} rx={240} ry={320} fill="url(#haloNyi)" opacity={0.4} />
              <NyiKenanga pose={pose} x={1000} y={TANAH + 4} s={1.0} t={t} />
            </g>
          ) : null}
          <Melati x={740} y={TANAH + 6} s={0.6} t={t} rapat={0.7} />
        </>
      }
      depan={
        <>
          <rect x={-400} y={-300} width={W + 800} height={440} fill="#020106" />
          <rect x={-400} y={H - 230} width={W + 800} height={420} fill="#020106" />
          <rect x={-400} y={-300} width={640} height={H + 600} fill="#020106" />
          <rect x={1720} y={-300} width={640} height={H + 600} fill="#020106" />
          <rect x={230} y={130} width={1500} height={14} fill="#0a0508" />
          <rect x={950} y={130} width={20} height={H - 360} fill="#0a0508" />
          <Orang spec={BIMA} x={250} y={H + 120} s={1.9} t={t} pose={{ kepala: 4, condong: 4 }} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 7 (109–125) Ibu menutup jendela; paginya Warso menepuk bahu Bima
export const A7: React.FC<P> = ({ T, t, f }) => {
  const malam = T < 113.7;
  const tutup = ke(T, 110.4, 112.2);
  if (malam) {
    return (
      <Dunia
        frame={f}
        kam={{ x: lerp(-30, 30, ke(t, 0, 4)), z: 1.05 }}
        belakang={
          <>
            <rect x={-600} y={-200} width={W + 1200} height={H + 400} fill="#120b1a" />
            <Jendela x={1150} y={150} w={300} h={400} terang={0.5 * (1 - tutup)} tutup={tutup} />
          </>
        }
        tengah={
          <>
            <Lantai />
            <Orang spec={IBU} x={1000} arah={-1} t={t} pose={{ lenganR: [lerp(30, 120, 1 - tutup), lerp(20, 30, tutup)], kepala: 6, condong: 6 * tutup }} />
            <Orang spec={BIMA} x={560} t={t} pose={{ kepala: 8, lenganR: [10, 10] }} />
          </>
        }
        depan={<Kelambu x={-40} t={t} />}
        gelap={0.1}
      />
    );
  }
  const pesan = ke(T, 117.3, 118.6);
  const tepuk = Math.max(0, Math.sin(ke(T, 113.9, 115.6) * Math.PI));
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-40, 40, ke(T, 113.7, 125)), z: 1.04 }}
      belakang={
        <>
          <Langit nada="pagi" cx={0.4} cy={0.45} />
          <AtapDesa x0={-500} x1={2500} warna="#3a2a34" skala={0.9} benih={11} />
        </>
      }
      tengah={
        <>
          <Tanah warna="#1c1218" atas="#3a2630" />
          <PendapaLuar x={1560} s={0.55} warna="#1a1018" />
          <Orang spec={WARSO} x={860} t={t} pose={{ lenganR: [lerp(8 + tepuk * 60, 90, pesan), 20], kepala: 4 }} />
          <Orang spec={BIMA} x={1020} arah={-1} t={t} pose={{ kepala: 10 + 6 * ke(T, 123, 124.2), condong: 4 * tepuk }} />
        </>
      }
      depan={
        <>
          <Melati x={80} y={H + 40} s={1.4} t={t} rapat={0.7} warna="#0a0610" />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 8 (125–141.5) Siang yang terlalu tenang; "Dung" di kamar
export const A8: React.FC<P> = ({ T, t, f }) => {
  if (T < 134.94) {
    return (
      <Dunia
        frame={f}
        kam={{ z: 1 + t * 0.003 }}
        belakang={
          <>
            <Langit nada="pagi" cx={0.5} cy={0.2} />
            <rect x={-600} y={-300} width={W + 1200} height={700} fill="#f2e6cc" opacity={0.16} />
            <AtapDesa x0={-500} x1={2500} warna="#4a3a44" skala={0.9} benih={13} />
          </>
        }
        tengah={
          <>
            <Tanah warna="#2c1f26" atas="#4a3640" />
            <g transform={`translate(1480 ${TANAH})`}>
              <rect x={-140} y={-210} width={280} height={210} fill="#1c1218" />
              <path d="M -170 -210 L 0 -310 L 170 -210 Z" fill="#14090f" />
              <rect x={-30} y={-130} width={60} height={130} fill="#0a0508" />
              <path d={`M -30 -130 L 30 -130 L 30 -40 L -30 -40 Z`} fill="#241420" opacity={0.7} />
            </g>
            <line x1={300} y1={TANAH - 300} x2={760} y2={TANAH - 300} stroke="#0a0508" strokeWidth={3} />
            <rect x={296} y={TANAH - 300} width={8} height={300} fill="#0a0508" />
            <rect x={756} y={TANAH - 300} width={8} height={300} fill="#0a0508" />
            {[380, 520, 650].map((x) => <path key={x} d={`M ${x} ${TANAH - 296} l 4 90 l 40 0 l 4 -90 Z`} fill="#2a1a24" />)}
            <g transform={`translate(1000 ${TANAH - 340})`}>
              <rect x={-4} y={0} width={8} height={340} fill="#0a0508" />
              <path d="M 4 40 l 70 0 l 0 70 l -70 0 Z" fill="none" stroke="#0a0508" strokeWidth={3} />
              {[0, 1, 2, 3].map((i) => <line key={i} x1={14 + i * 16} y1={40} x2={14 + i * 16} y2={110} stroke="#0a0508" strokeWidth={2} />)}
              <ellipse cx={40} cy={110} rx={36} ry={6} fill="#0a0508" />
            </g>
            <path d="M 1430 600 q 12 40 0 90" stroke="#3a2a34" strokeWidth={14} fill="none" opacity={0.7} />
          </>
        }
        depan={
          <>
            <Melati x={80} y={H + 40} s={1.2} t={0} rapat={0.5} warna="#0a0610" />
            <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#020106" />
          </>
        }
        gelap={0.06}
      />
    );
  }
  const u = T - 134.94;
  return (
    <Dunia
      frame={f}
      kam={{ z: lerp(1.0, 1.22, ke(u, 0, 6.4)), x: lerp(0, 330, ke(u, 0, 6.4)) }}
      belakang={
        <>
          <rect x={-600} y={-200} width={W + 1200} height={H + 400} fill="#130c18" />
          <Jendela x={420} y={150} w={240} h={340} terang={0.3} />
        </>
      }
      tengah={
        <>
          <Lantai />
          <Orang spec={BIMA} x={760} t={t} pose={{ kepala: 4, lenganR: [6, 6] }} />
          <Kendang x={1480} y={TANAH - 40} s={1.5} rot={-3} denyut={Math.max(0, 1 - u * 1.6)} t={u} />
          <Gelombang x={1480} y={TANAH - 60} umur={u} r={520} />
        </>
      }
      depan={<Kelambu x={W + 40} t={t} arah={-1} />}
      gelap={0.1}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 9 & 12: Bima berjalan di kebun melati layu (mengendap pelan / lari cepat)
const Kebun: React.FC<P & { dari: number; ke: number; dur: number; arah: 1 | -1; cepat: number; getar?: number; tahan?: boolean }> = ({ t, f, dari, ke: tujuan, dur, arah, cepat, getar = 0, tahan = false }) => {
  const u = ke(t, 0, dur);
  const x = lerp(dari, tujuan, u);
  const jalan = u < 1;
  const kx = jepit(x - 960, -200, 760);
  return (
    <Dunia
      frame={f}
      kam={{ x: kx, z: 1.04, getar }}
      belakang={
        <>
          <Langit nada="nila" cx={0.4} cy={0.3} />
          <Bulan x={1000} y={210} r={74} />
          <AtapDesa x0={-900} x1={3200} warna="#0c1022" skala={0.8} benih={17} />
          <PendapaLuar x={1800} s={1.25} warna="#08060f" />
        </>
      }
      tengah={
        <>
          <Tanah />
          {[300, 640, 980, 1240].map((mx, i) => <Melati key={mx} x={mx} y={TANAH + 8} s={0.7 + (i % 2) * 0.12} t={t + i} rapat={0.8} warna="#0a0716" arah={i % 2 ? -1 : 1} />)}
          <g>
            <Gebyok x0={1560} x1={2700} y0={TANAH - 440} y1={TANAH} warna="#0a0508" />
            <rect x={1700} y={TANAH - 300} width={6} height={150} fill="#ffb347" opacity={0.85} />
            <rect x={1696} y={TANAH - 300} width={14} height={150} fill="#ffb347" opacity={0.14} />
          </g>
          <Orang
            spec={BIMA}
            x={x}
            arah={arah}
            t={t}
            pose={jalan ? { langkah: t * cepat, condong: arah === 1 ? 8 : 14, kepala: 4, lenganR: [20, 30] } : tahan ? { condong: 26, kepala: 24, lenganR: [50, 70] } : { condong: 6 }}
          />
        </>
      }
      depan={
        <>
          <Melati x={420} y={H + 60} s={1.6} t={t} rapat={1} />
          <Melati x={1240} y={H + 60} s={1.8} t={t} arah={-1} />
          <Melati x={2000} y={H + 60} s={1.6} t={t} />
          <Melati x={2700} y={H + 60} s={1.6} t={t} arah={-1} />
          <rect x={-1400} y={H - 50} width={W + 3200} height={300} fill="#020106" />
        </>
      }
    />
  );
};

export const A9: React.FC<P> = (p) => <Kebun {...p} dari={260} ke={1640} dur={8.2} arah={1} cepat={4.4} tahan />;
export const A12: React.FC<P> = (p) => <Kebun {...p} dari={1640} ke={300} dur={4.6} arah={-1} cepat={11} getar={2.4} />;

// ---------------------------------------------------------------------------------------------
// 10–11 (156.9–209.7) Mengintip lewat celah gebyok: gamelan bergerak sendiri, sinden membelakangi, Warso datang
const POSE_NYI_INTIP: [number, PoseNyi][] = [
  [0, { hadap: "belakang", turun: 1, putar: 0, lenganL: [22, 100, 20], lenganR: [22, 100, 20], jari: 0.3 }],
  [46.1, { hadap: "belakang", turun: 1, putar: 0, lenganL: [22, 100, 20], lenganR: [22, 100, 20], jari: 0.3 }],
  [50.8, { hadap: "belakang", turun: 1, putar: 0.55, miring: -6, lenganL: [22, 100, 20], lenganR: [24, 96, 20], jari: 0.3, retak: 0.05 }],
  [60, { hadap: "belakang", turun: 1, putar: 0.55, miring: -6, lenganL: [22, 100, 20], lenganR: [24, 96, 20], jari: 0.3, retak: 0.05 }],
];

export const Intip: React.FC<P> = ({ T, t, f }) => {
  const pan = (() => {
    const kf: [number, number][] = [[156.9, -660], [159.8, -660], [161.2, 500], [162.4, 500], [163.0, 90], [164.1, 90], [165.0, 430], [166.4, -140], [182, -140], [183.6, -200], [209.7, -200]];
    let k = kf[0][1];
    for (let i = 0; i < kf.length - 1; i++) {
      if (T >= kf[i][0] && T < kf[i + 1][0]) k = lerp(kf[i][1], kf[i + 1][1], ke(T, kf[i][0], kf[i + 1][0]));
      if (T >= kf[kf.length - 1][0]) k = kf[kf.length - 1][1];
    }
    return k;
  })();
  const nyiO = ke(T, 163.5, 168);
  const lebar = 190 + 170 * ke(T, 168, 184);
  const pintu = ke(T, 183.2, 184.6);
  const warsoX = lerp(120, 700, ke(T, 185.8, 194.2));
  const berlutut = ke(T, 194.2, 195.4);
  const hadapKamera = T > 200.9;
  const topeng = ke(T, 195.4, 196.2);
  const nyi = poseDi(POSE_NYI_INTIP, T - 156.9);
  const lampuNyala = 0.85;
  return (
    <Dunia
      frame={f}
      kam={{ x: pan, y: 80, z: 1.3, getar: 0.5 }}
      belakang={
        <>
          <rect x={-900} y={-300} width={W + 1800} height={H + 600} fill="#150c18" />
          <KelirSobek x={820} y={130} w={700} h={560} t={t} terang={0.42} />
        </>
      }
      tengah={
        <>
          <Lantai warna="#0c060c" />
          <Bonang x={300} t={t} pukul={1.2} s={1.2} />
          <Kendang x={1130} y={TANAH - 40} s={1.1} denyut={1} t={t} />
          <Gong x={1480} y={560} r={230} t={t} getar={1} />
          <Lampu x={640} y={TANAH - 110} nyala={lampuNyala} t={t} s={1.3} />
          <Lampu x={1860} y={TANAH - 110} nyala={lampuNyala} t={t} s={1.3} />
          <g opacity={nyiO}>
            <ellipse cx={820} cy={TANAH - 210} rx={280} ry={360} fill="url(#haloNyi)" opacity={0.3} />
            <NyiKenanga pose={nyi} x={820} y={TANAH + 28} s={1.3} t={t} />
          </g>
          {topeng > 0 ? <Topeng x={lerp(700, 880, topeng)} y={TANAH + 10} s={0.8} rot={-70} /> : null}
          {pintu > 0 ? (
            <polygon points={`0,${TANAH} 0,260 ${300 + 700 * pintu},${TANAH} ${300 + 900 * pintu},${TANAH}`} fill="#9fb0e8" opacity={0.13 * pintu} />
          ) : null}
          {T > 185.8 ? (
            <g transform={`translate(0 ${TANAH + 6}) scale(1 ${lerp(1, 0.78, berlutut)}) translate(0 ${-(TANAH + 6)})`}>
              {hadapKamera ? (
                <Orang spec={WARSO} x={warsoX} depan t={t} pose={{ lenganL: [10, 10], lenganR: [10, 10] }} />
              ) : (
                <Orang spec={WARSO} x={warsoX} t={t} pose={{ langkah: berlutut < 0.05 && warsoX < 695 ? t * 3.2 : undefined, condong: 22 * berlutut, kepala: 8 * berlutut, lenganR: [lerp(20, 60, berlutut), 30] }} />
              )}
            </g>
          ) : null}
        </>
      }
      depan={null}
      atas={
        <g>
          <mask id="celahGebyok">
            <rect x={0} y={0} width={W} height={H} fill="#fff" />
            <rect x={960 - lebar / 2} y={0} width={lebar} height={H} fill="#000" />
          </mask>
          <g mask="url(#celahGebyok)">
            <Gebyok x0={0} x1={W} y0={0} y1={H} warna="#050206" ukir={0.1} />
            {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${acak(i) * W} 0 q ${30 * acak(i, 3)} 500 ${(acak(i, 5) - 0.5) * 60} ${H}`} stroke="#1a0f12" strokeWidth={3} fill="none" opacity={0.7} />)}
          </g>
          <rect x={960 - lebar / 2 - 6} y={0} width={6} height={H} fill="#ffb347" opacity={0.2} />
          <rect x={960 + lebar / 2} y={0} width={6} height={H} fill="#ffb347" opacity={0.2} />
          <rect x={960 - lebar / 2 - 70} y={0} width={70 + lebar + 70} height={H} fill="none" />
        </g>
      }
    />
  );
};

export const A10 = Intip;
