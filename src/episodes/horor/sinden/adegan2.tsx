import React from "react";
import { H, TANAH, W } from "../../../characters/siluet/latar";
import { MERAH, NyiKenanga, PoseNyi, poseDi } from "./NyiKenanga";
import {
  AtapDesa, BIMA, Bonang, Bulan, Dunia, EMAS, Gelombang, Gong, IBU, IS, Kendang, KainMerah, KelirSobek, Kelambu, Langit, Lampu, Melati, MARSIH, PENABUH, PendapaLuar, Pohon, Tanah,
  Tiang, Topeng, WARSO, Foto, ke, lerp, acak,
} from "./dunia";
import { Lantai, Orang, P, sinyal } from "./adegan1";
import { RING23 } from "./waktu";

// ---------------------------------------------------------------------------------------------
// 13 (214.8–240) dan 13b (258.4–275.4) Mbah Marsih di pasar subuh: foto lama; lalu tiga aturan
export const A13: React.FC<P> = ({ T, t, f }) => {
  const dekat = T >= 258.4;
  const masuk = ke(T, 214.8, 219.0);
  const bx = dekat ? 880 : lerp(300, 780, masuk);
  const foto = dekat ? 0 : ke(T, 229.0, 230.6) * (1 - ke(T, 239.2, 240));
  const cincin = ke(T, 233.6, 235.4) * (1 - ke(T, 239, 240));
  const zoom = dekat ? lerp(1.1, 1.65, ke(T, 258.4, 271)) : 1.04;
  const botol = [0, 1, 2, 3, 4, 5];
  return (
    <Dunia
      frame={f}
      kam={{ x: dekat ? 0 : lerp(-30, 30, ke(t, 0, 25)), y: dekat ? 90 * ke(T, 258.4, 271) : 0, z: zoom }}
      belakang={
        <>
          <Langit nada="pagi" cx={0.5} cy={0.55} />
          <AtapDesa x0={-600} x1={2600} warna="#2a1c2a" skala={0.9} benih={21} />
        </>
      }
      tengah={
        <>
          <Tanah warna="#1c1218" atas="#3a2630" />
          <g transform={`translate(1180 ${TANAH})`}>
            <rect x={-150} y={-90} width={300} height={14} fill="#0a0508" />
            <rect x={-140} y={-76} width={10} height={76} fill="#0a0508" />
            <rect x={130} y={-76} width={10} height={76} fill="#0a0508" />
            {botol.map((i) => <rect key={i} x={-120 + i * 42} y={-132} width={22} height={42} rx={5} fill="#241418" />)}
            <ellipse cx={-60} cy={-96} rx={70} ry={14} fill="#140a0e" />
            <rect x={80} y={-122} width={60} height={32} fill="#1a0e12" />
          </g>
          <Orang spec={MARSIH} x={dekat ? 1010 : 1050} s={0.95} arah={-1} t={t} pose={dekat ? { lenganR: [70, 50], kepala: 8, condong: 4 } : { kepala: 6, lenganR: [T > 226 ? 50 : 8, 40] }} />
          <Orang
            spec={BIMA}
            x={bx}
            t={t}
            pose={masuk < 1 && !dekat ? { langkah: t * 4.2, kepala: 6 } : dekat ? { lenganR: [70, 50], kepala: 10, condong: 4 } : { kepala: 8 }}
          />
        </>
      }
      depan={
        <>
          <path d={`M -400 -120 L 760 -120 L 560 150 L -400 150 Z`} fill="#050208" />
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-380 + i * 64} 150 l 28 0 l -14 40 Z`} fill="#050208" />)}
          <Melati x={1900} y={H + 40} s={1.4} t={t} arah={-1} rapat={0.6} warna="#0a0610" />
          <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#020106" />
        </>
      }
      atas={
        foto > 0 ? (
          <g opacity={foto}>
            <rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.78} />
            <Foto x={960} y={190} w={940} h={600} n={10} buram={3} t={t} />
            {cincin > 0 ? <ellipse cx={960 - 470 + (940 * 3.5) / 10} cy={190 + 300} rx={62} ry={70} fill="none" stroke="#ffb347" strokeWidth={4} opacity={0.8 * cincin} /> : null}
          </g>
        ) : null
      }
      gelap={0.1}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 14 (240–258.4) Kilas balik ala wayang: Nyi Kenanga hidup, mati di panggung, janji tujuh wajah
const POSE_NYI_HIDUP: [number, PoseNyi][] = [
  [0, { hadap: "depan", miring: 4, lenganL: [40, 50, 0], lenganR: [30, 60, 0], jari: 0.1 }],
  [1.8, { hadap: "depan", miring: -4, lenganL: [20, 60, 0], lenganR: [60, 40, 0], jari: 0.1 }],
  [3.6, { hadap: "depan", miring: 4, lenganL: [50, 40, 0], lenganR: [26, 64, 0], jari: 0.1 }],
  [4.4, { hadap: "depan", miring: 8, lenganL: [30, 20, 0], lenganR: [30, 20, 0], jari: 0.1 }],
  [5.6, { hadap: "depan", miring: 20, badan: -82, turun: 0.7, lenganL: [10, 10, 0], lenganR: [10, 10, 0], jari: 0.2 }],
  [9.4, { hadap: "depan", miring: 20, badan: -86, turun: 0.8, lenganL: [10, 10, 0], lenganR: [10, 10, 0], jari: 0.2 }],
  [11.2, { hadap: "depan", miring: 6, badan: 0, turun: 0, melayang: 0.45, lenganL: [20, 14, 0], lenganR: [34, 18, 0], jari: 0.1, angin: 0.4 }],
  [18.4, { hadap: "depan", miring: 6, badan: 0, turun: 0, melayang: 0.45, lenganL: [20, 14, 0], lenganR: [34, 18, 0], jari: 0.1, angin: 0.4 }],
];

export const A14: React.FC<P> = ({ T, t, f }) => {
  const nyi = poseDi(POSE_NYI_HIDUP, t);
  const warso = ke(T, 249.6, 251);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-30, 30, ke(t, 0, 18)), z: 1.05 }}
      belakang={
        <>
          <Langit nada="gudang" cx={0.5} cy={0.4} />
          <KelirSobek x={960} y={110} w={1600} h={620} t={t} terang={0.3} />
        </>
      }
      tengah={
        <>
          <Lantai warna="#241006" garis="#3a1a0a" />
          <Bonang x={330} t={t} pukul={T < 244.4 ? 0.8 : 0} s={1} />
          <Gong x={1640} y={580} r={140} t={t} getar={T < 244.4 ? 0.4 : 0} />
          <Orang spec={PENABUH[0]} x={520} t={t} pose={{ condong: 6, lenganR: [60 + (T < 244.4 ? Math.sin(t * 9) * 22 : 0), 50] }} />
          <Orang spec={PENABUH[1]} x={1420} arah={-1} t={t} pose={{ condong: 6, lenganR: [60 + (T < 244.4 ? Math.sin(t * 7) * 22 : 0), 50] }} />
          <Lampu x={760} y={TANAH - 6} nyala={0.9} t={t} s={1.2} />
          <Lampu x={1180} y={TANAH - 6} nyala={0.9} t={t} s={1.2} />
          {warso > 0 ? (
            <g opacity={warso}>
              <Orang spec={WARSO} x={560} t={t} pose={{ lenganR: [lerp(10, 80, ke(T, 250.4, 251.6)), 20], kepala: 4 }} />
            </g>
          ) : null}
          <NyiKenanga pose={nyi} x={960} y={TANAH + 20} s={0.9} t={t} />
        </>
      }
      depan={
        <>
          <Tiang x={20} w={100} y0={-100} />
          <Tiang x={1900} w={100} y0={-100} />
          <rect x={-400} y={H - 30} width={W + 800} height={200} fill="#020106" />
        </>
      }
      atas={
        <g>
          {Array.from({ length: 7 }, (_, i) => {
            const w0 = 252.4 + i * 0.55;
            const s = ke(T, w0, w0 + 0.3);
            if (s <= 0) return null;
            return (
              <g key={i} opacity={s}>
                <Topeng x={420 + i * 180} y={150} s={0.62 * (0.6 + 0.4 * s)} rot={Math.sin(t * 1.4 + i) * 3} />
                <circle cx={420 + i * 180} cy={190} r={50} fill="#ffb347" opacity={0.07 * s} />
              </g>
            );
          })}
        </g>
      }
      gelap={0.08}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 15 (275.4–292) Malam Jumat: Bima dan kunci di pintu belakang pendapa
export const A15: React.FC<P> = ({ T, t, f }) => {
  const buka = ke(T, 286.8, 288.4);
  const jalan = ke(T, 275.4, 282.6);
  const bx = lerp(260, 1010, jalan);
  const masuk = ke(T, 289.0, 291.4);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-60, 120, ke(t, 0, 16)), z: lerp(1.04, 1.16, ke(t, 4, 16)) }}
      belakang={
        <>
          <Langit nada="nila" cx={0.3} cy={0.3} />
          <Bulan x={520} y={230} r={70} />
          <AtapDesa x0={-600} x1={2600} warna="#0c1022" skala={0.8} benih={31} />
        </>
      }
      tengah={
        <>
          <Tanah />
          <PendapaLuar x={1500} s={1.3} warna="#06040c" />
          <g transform={`translate(1260 ${TANAH})`}>
            <rect x={-80} y={-250} width={160} height={250} fill="#0a0508" />
            <rect x={-80} y={-250} width={160} height={250} fill="none" stroke={EMAS} strokeWidth={2} opacity={0.2} />
            <g transform={`scale(${Math.max(0.05, 1 - buka)} 1)`}>
              <rect x={-80} y={-250} width={160} height={250} fill="#140a10" />
              <circle cx={50} cy={-120} r={8} fill={EMAS} opacity={0.6} />
            </g>
            {buka > 0 ? <rect x={-80} y={-250} width={160 * buka} height={250} fill="#000" /> : null}
          </g>
          <Orang spec={BIMA} x={bx} t={t} pose={jalan < 1 ? { langkah: t * 3.6, kepala: 8, condong: 6 } : { lenganR: [lerp(30, 70, buka), 60], kepala: 10 }} />
          {jalan >= 1 && T < 287.6 ? <circle cx={bx + 62} cy={TANAH - 150} r={4} fill={EMAS} opacity={0.5 + 0.4 * Math.sin(t * 6)} /> : null}
        </>
      }
      depan={
        <>
          <Melati x={90} y={H + 50} s={1.6} t={t} />
          <Melati x={1840} y={H + 50} s={1.5} t={t} arah={-1} />
          <rect x={-400} y={H - 50} width={W + 800} height={200} fill="#020106" />
        </>
      }
      gelap={masuk * 1}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// Pendapa dalam yang gelap (16–21): balok gantung, gong terbesar, gamelan, lampu minyak
const LAMPU_X = [200, 700, 1200, 1720];
export const GONG_X = 1480;
const Dalam: React.FC<{
  T: number;
  t: number;
  f: number;
  lampu?: number[];
  aktif?: number;
  pintu?: number;
  kam?: { x?: number; y?: number; z?: number; getar?: number };
  gelap?: number;
  tengah?: React.ReactNode;
  depan?: React.ReactNode;
  atas?: React.ReactNode;
  pagi?: boolean;
  gong?: boolean;
}> = ({ T, t, f, lampu = [0.6, 0.6, 0.6, 0.6], aktif = 0, pintu = 0, kam, gelap = 0.1, tengah, depan, atas, pagi = false, gong = true }) => (
  <Dunia
    frame={f}
    kam={kam}
    belakang={
      <>
        <rect x={-900} y={-300} width={W + 1800} height={H + 600} fill={pagi ? "#3a2a34" : "#241a38"} />
        {!pagi ? <KelirSobek x={820} y={130} w={700} h={560} t={t} terang={0.34} /> : null}
      </>
    }
    tengah={
      <>
        <Lantai warna={pagi ? "#2a1c24" : "#0c060c"} />
        <Bonang x={300} t={t} pukul={aktif * 1.6} s={1.2} />
        <Kendang x={1130} y={TANAH - 40} s={1.1} denyut={aktif} t={t} />
        {gong ? <Gong x={GONG_X} y={600} r={250} t={t} getar={aktif * 3} /> : null}
        {LAMPU_X.map((x, i) => (
          <g key={x}>
            <rect x={x - 22} y={TANAH - 100} width={44} height={100} fill="#120a0c" />
            <Lampu x={x} y={TANAH - 100} nyala={lampu[i]} t={t} s={1.2} />
          </g>
        ))}
        {pintu > 0 ? <polygon points={`0,${TANAH} 0,280 ${420 + 800 * pintu},${TANAH} ${420 + 1000 * pintu},${TANAH}`} fill={pagi ? "#f2e6cc" : "#9fb0e8"} opacity={(pagi ? 0.2 : 0.13) * pintu} /> : null}
        {tengah}
      </>
    }
    depan={
      <>
        {depan}
        <Tiang x={20} w={110} y0={-100} />
        <Tiang x={1900} w={110} y0={-100} />
      </>
    }
    atas={atas}
    gelap={gelap}
  />
);

// 16 (292–314) Tujuh topeng di bawah gong terbesar: DARMO, lalu BIMA
const NAMA_TOPENG = ["DARMO", "SARYO", "KASMAN", "TUKIJO", "PARNO", "MARJO", ""];
export const A16: React.FC<P> = ({ T, t, f }) => {
  const masuk = ke(T, 292, 297);
  const angkat = ke(T, 307.4, 309.2);
  const balik = ke(T, 309.0, 310.4);
  const dekat = ke(T, 296, 306);
  const mekar = ke(T, 310.0, 312.4);
  const xm = 420 + 6 * 125;
  const kiri = 220;
  const sx = Math.abs(Math.cos(Math.PI * balik));
  return (
    <Dalam
      T={T}
      t={t}
      f={f}
      lampu={[0.35, 0.35, 0.35, 0.35]}
      pintu={1}
      kam={{ x: lerp(0, 190, dekat) + lerp(0, 60, mekar), y: lerp(0, 90, dekat) + lerp(0, 20, mekar), z: lerp(1.0, 1.55, dekat) + 1.4 * mekar }}
      gelap={0.28}
      tengah={
        <>
          <rect x={300} y={246} width={960} height={16} rx={6} fill="#1a0e0c" />
          {Array.from({ length: 7 }, (_, i) => {
            const x = 420 + i * 125;
            const gerak = i === 6 ? angkat : 0;
            const y = lerp(640, 560, gerak);
            const tampil = i === 6 && balik > 0.5;
            return (
              <g key={i}>
                <line x1={x} y1={262} x2={x} y2={y - 70 * 0.9} stroke="#3a2418" strokeWidth={3} />
                <g transform={`translate(${x} ${y}) scale(${i === 6 ? sx : 1} 1)`}>
                  <Topeng x={0} y={0} s={0.9} nama={i === 6 ? (tampil ? "BIMA" : undefined) : NAMA_TOPENG[i] || undefined} pudar={i === 0 ? 0.35 : 1} belakang={tampil} rot={Math.sin(t * 1.2 + i) * 1.5} />
                </g>
              </g>
            );
          })}
          {mekar > 0 ? (
            <g opacity={mekar}>
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${xm - 22 + i * 14} ${y0Teks()} q 2 ${8 + i * 3} 0 ${14 + i * 4}`} stroke="#fff" strokeWidth={3} opacity={0.6} fill="none" />)}
            </g>
          ) : null}
          <Orang spec={BIMA} x={lerp(kiri - 120, kiri + 330, masuk)} t={t} s={0.9} pose={masuk < 1 ? { langkah: t * 3.2, kepala: 8 } : { lenganR: [lerp(20, 120, angkat), lerp(20, 60, angkat)], kepala: -6, condong: 4 }} />
        </>
      }
    />
  );
};
const y0Teks = () => 590;

// 17 (314–342.8) Gamelan meledak, selendang menjerat, lampu padam, pintu dibanting, kunci diputar, Bima ngumpet
export const A17: React.FC<P> = ({ T, t, f }) => {
  const lampu = [0.9, 0.9, 0.9, 0.9].map((v, i) => v * (1 - ke(T, [324.5, 325.4, 326.3, 327.0][i], [324.5, 325.4, 326.3, 327.0][i] + 0.25)));
  const mati = lampu.filter((v) => v < 0.1).length;
  const pintu = 1 - ke(T, 327.5, 327.75);
  const getar = Math.max(T < 318.3 ? 3 : 4 - ke(T, 318.3, 324) * 2, T > 327.5 && T < 328.2 ? 14 : 0);
  const jangkau = ke(T, 318.3, 319.4);
  const tarik = ke(T, 321.6, 322.4) * (1 - ke(T, 322.6, 324));
  const seret = ke(T, 322.6, 324.2);
  const bayang = ke(T, 331.0, 331.6) * (1 - ke(T, 333.4, 334));
  const merangkak = ke(T, 336.2, 340.8);
  let bx = lerp(900, 860 - 50 * tarik, 1);
  bx = lerp(bx, 1010, seret);
  bx = lerp(bx, GONG_X - 235, merangkak);
  const sembunyi = merangkak > 0.9;
  const pergelangan: [number, number] = [bx + 52, TANAH - 150];
  const pita = (1 - ke(T, 332.4, 334)) * ke(T, 318.3, 318.6);
  return (
    <Dalam
      T={T}
      t={t}
      f={f}
      lampu={lampu}
      aktif={T < 342.8 ? 1.4 : 0}
      pintu={pintu}
      kam={{ getar, x: lerp(0, 150, ke(T, 335, 342)), z: lerp(1.0, 1.12, ke(T, 335, 342)) }}
      gelap={0.1 + mati * 0.14}
      tengah={
        <>
          <Orang
            spec={BIMA}
            x={bx}
            t={t}
            s={sembunyi ? 0.78 : 1}
            arah={tarik > 0.1 ? -1 : 1}
            pose={sembunyi ? { condong: 30, kepala: 26, lenganR: [120, 110], lenganL: [120, 110] } : merangkak > 0 ? { langkah: t * 5, condong: 40, kepala: 20 } : { lenganR: [70, 30], condong: -10 * tarik, kepala: 6 }}
          />
          {pita > 0 ? (
            <g>
              <KainMerah a={[2300, 300]} b={[lerp(2300, pergelangan[0], jangkau), lerp(300, pergelangan[1], jangkau)]} lebar={40} gel={80 - 50 * jangkau} t={t} o={pita} />
              <circle cx={pergelangan[0]} cy={pergelangan[1]} r={14 * jangkau} fill="none" stroke={MERAH} strokeWidth={6} opacity={pita} />
            </g>
          ) : null}
          {bayang > 0 ? (
            <g opacity={bayang}>
              <rect x={20} y={TANAH - 10} width={300} height={7} fill="#ffb347" opacity={0.7} />
              <ellipse cx={120} cy={TANAH - 6} rx={26} ry={5} fill="#020106" />
              <ellipse cx={190} cy={TANAH - 6} rx={26} ry={5} fill="#020106" />
            </g>
          ) : null}
        </>
      }
      depan={<Melati x={-60} y={H + 60} s={1.8} t={t} rapat={0.5} />}
    />
  );
};

// 18 (342.8–349.3) Hening total di balik gong; Bima menahan napas
export const A18: React.FC<P> = ({ T, t, f }) => (
  <Dalam
    T={T}
    t={t}
    f={f}
    lampu={[0, 0, 0, 0]}
    aktif={0}
    pintu={0}
    kam={{ x: lerp(150, 380, ke(T, 342.8, 349.2)), z: lerp(1.12, 1.4, ke(T, 342.8, 349.2)), y: lerp(0, 60, ke(T, 342.8, 349.2)) }}
    gelap={0.42}
    tengah={
      <>
        <Orang spec={BIMA} x={GONG_X - 235} t={t} s={0.78} pose={{ condong: 30 + Math.sin(t * 2.2) * 1.5, kepala: 26, lenganR: [120, 110], lenganL: [120, 110] }} />
        <Gong x={GONG_X} y={600} r={250} t={t} getar={0} />
      </>
    }
  />
);

// 19–20 (349.3–372.4) Jumpscare: wajah tepat di depan mata (rata, retak, selendang menerjang), lalu retak perlahan
// JUMPSCARE_SAMAR = true: retak di hantaman hanya separuh dan redup, sekilas (retak penuh disimpan untuk 357,8).
// false = versi sebelumnya (retak terbuka penuh dan terang di hantaman).
const JUMPSCARE_SAMAR = true;
const KRETAK_LAMA: [number, number][] = [[0, 0], [0.5, 0], [0.9, 1], [1.7, 1], [2.1, 0.1], [8.5, 0.1], [11, 1], [20, 0.9], [23, 0.45]];
const KRETAK_BARU: [number, number][] = [[0, 0], [0.5, 0], [0.75, 0.5], [1.1, 0.5], [1.5, 0.08], [8.5, 0.1], [11, 1], [20, 0.9], [23, 0.45]];
const KRETAK = JUMPSCARE_SAMAR ? KRETAK_BARU : KRETAK_LAMA;
const interp = (kf: [number, number][], t: number) => {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 0; i < kf.length - 1; i++) {
    if (t < kf[i + 1][0]) return lerp(kf[i][1], kf[i + 1][1], ke(t, kf[i][0], kf[i + 1][0]));
  }
  return kf[kf.length - 1][1];
};

export const Wajah: React.FC<P> = ({ T, f }) => {
  const u = T - 349.3;
  const retak = interp(KRETAK, u);
  const s = u < 0.15 ? lerp(2.2, 4.6, ke(u, 0, 0.12)) : u < 1.7 ? lerp(4.6, 4.0, ke(u, 0.15, 1.7)) : u < 7 ? lerp(4.0, 3.4, ke(u, 1.7, 7)) : lerp(3.4, 3.0, ke(u, 7, 23));
  const flash = Math.max(0, 1 - u / 0.1);
  const getar = 22 * Math.exp(-u * 3) + 1.2;
  const lunge = ke(T, 350.3, 350.85) * (1 - ke(T, 350.95, 351.5));
  const sungguh = ke(T, 370.2, 372.4);
  const pose: PoseNyi = {
    hadap: "depan",
    miring: u < 2 ? 0 : 4 * Math.sin(u * 0.4),
    lenganL: [lerp(10, 112, sungguh), 16, 0],
    lenganR: [lerp(10, 116, sungguh), 16, 0],
    jari: lerp(0.3, 0, sungguh),
    retak,
    nyala: JUMPSCARE_SAMAR && u < 3 ? retak * 0.3 : retak,
    angin: u > 14 ? 0.6 : 0.2,
  };
  const yPos = 470 + 352 * s;
  const arah: [number, number][] = [[-500, 40], [2400, 100], [-500, 1080], [2400, 1000]];
  const gaung = [366.0, 368.2];
  return (
    <Dunia
      frame={f}
      kam={{ getar }}
      belakang={<rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#06030a" />}
      tengah={
        <>
          <ellipse cx={960} cy={480} rx={620} ry={560} fill="#46579e" opacity={0.1 + 0.06 * retak} />
          <ellipse cx={960} cy={500} rx={260} ry={300} fill="#ffb347" opacity={0.05 * retak} />
          <NyiKenanga pose={pose} x={960} y={yPos} s={s} t={u * 1.0 + 1.2} />
          {gaung.map((g, i) => <Gelombang key={i} x={960} y={H + 120} umur={T - g} r={1600} warna="#cfd8ff" />)}
        </>
      }
      atas={
        <g>
          {lunge > 0
            ? arah.map(([ex, ey], i) => (
                <KainMerah key={i} a={[960 + (i % 2 ? 340 : -340), i < 2 ? 520 : 720]} b={[lerp(960 + (i % 2 ? 340 : -340), ex, lunge), lerp(i < 2 ? 520 : 720, ey, lunge)]} lebar={150 * lunge + 20} gel={70} t={u * 3 + i} seed={i * 1.3} o={Math.min(1, lunge * 1.4)} />
              ))
            : null}
          {flash > 0 ? <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#fff" opacity={flash * 0.95} /> : null}
        </g>
      }
    />
  );
};

// 20 (372.4–393.6) Nyi menarik diri, menoleh ke pintu; banyak suara
const POSE_MUNDUR: [number, PoseNyi][] = [
  [372.4, { hadap: "depan", lenganL: [112, 16, 0], lenganR: [116, 16, 0], jari: 0, retak: 0.45, nyala: 0.45, angin: 0.5 }],
  [378, { hadap: "depan", lenganL: [40, 20, 0], lenganR: [44, 20, 0], jari: 0.15, retak: 0.15, nyala: 0.15, angin: 0.3, miring: 8 }],
  [383.3, { hadap: "depan", lenganL: [20, 14, 0], lenganR: [24, 14, 0], jari: 0.15, retak: 0.1, nyala: 0.1, miring: 12 }],
];
const POSE_SAMPING: [number, PoseNyi][] = [
  [383.4, { hadap: "samping", melayang: 0.45, tunduk: 6, lenganR: [40, 20, 6], lenganL: [20, 14, 4], jari: 0.1, angin: 0.4 }],
  [400, { hadap: "samping", melayang: 0.45, tunduk: 6, lenganR: [40, 20, 6], lenganL: [20, 14, 4], jari: 0.1, angin: 0.4 }],
];
export const A20: React.FC<P> = ({ T, t, f }) => {
  const s = T < 383.4 ? lerp(3.0, 0.95, ke(T, 372.6, 381.4)) : 0.95;
  const y = T < 383.4 ? lerp(470 + 352 * 3.0, TANAH + 20, ke(T, 372.6, 381.4)) : TANAH + 20;
  const dalam = ke(T, 373.4, 380);
  const nyi = T < 383.4 ? poseDi(POSE_MUNDUR, T) : poseDi(POSE_SAMPING, T);
  const pantul = T >= 383.4 && T < 383.7 ? 0.2 : 1;
  const gema = ke(T, 388.7, 389.6);
  const flip = T >= 383.4 ? -1 : 1;
  const nx = T < 383.4 ? lerp(960, 1000, ke(T, 372.6, 383)) : 1000;
  return (
    <Dalam
      T={T}
      t={t}
      f={f}
      lampu={[0, 0, 0, 0]}
      pintu={0.4 * ke(T, 383.4, 390)}
      aktif={0}
      gelap={0.18}
      kam={{}}
      gong={false}
      tengah={
        <>
          <rect x={-900} y={-300} width={W + 1800} height={H + 600} fill="#06030a" opacity={1 - dalam} />
          <g transform={`translate(${nx} 0) scale(${flip} 1) translate(${-nx} 0)`} opacity={pantul}>
            {gema > 0
              ? [-70, 60, 130].map((dx, i) => (
                  <g key={i} opacity={0.14 * gema * (0.6 + 0.4 * Math.sin(t * 9 + i * 2))}>
                    <NyiKenanga pose={nyi} x={nx + dx * 0.8} y={y} s={s} t={t + i} />
                  </g>
                ))
              : null}
            <ellipse cx={nx} cy={y - 220 * s} rx={300 * s} ry={380 * s} fill="url(#haloNyi)" opacity={0.4 * dalam} />
            <NyiKenanga pose={nyi} x={nx} y={y} s={s} t={t} />
          </g>
        </>
      }
    />
  );
};

// 21 (393.6–421.4) Pintu terbuka, Warso memohon, selendang menyeretnya; topeng ketujuh bertuliskan WARSO
export const A21: React.FC<P> = ({ T, t, f }) => {
  if (T >= 414.8) {
    const wB = ke(T, 417.0, 419.2);
    const getar = 0.6 + Math.sin(t * 30) * 0.2;
    return (
      <Dunia
        frame={f}
        kam={{ getar }}
        belakang={<rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#060309" />}
        tengah={
          <>
            <ellipse cx={960} cy={560} rx={560} ry={420} fill="#46579e" opacity={0.1} />
            <rect x={-200} y={TANAH + 20} width={W + 400} height={400} fill="#0c060c" />
            <Topeng x={960} y={420} s={3.6} rot={-4} />
            <g transform="translate(960 420) rotate(-4)">
              <text x={0} y={34 * 3.6 * 1.0} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={64} letterSpacing={6} fill="#fff" opacity={1 - wB}>BIMA</text>
              <text x={0} y={34 * 3.6 * 1.0} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={64} letterSpacing={6} fill="#fff" opacity={wB}>WARSO</text>
            </g>
          </>
        }
        gelap={0.12}
      />
    );
  }
  const lompat = ke(T, 403.4, 403.9);
  const nyi = poseDi(
    [
      [393.6, { hadap: "samping", melayang: 0.45, tunduk: 6, lenganR: [40, 20, 6], lenganL: [20, 14, 4], jari: 0.1, angin: 0.4 }],
      [403.0, { hadap: "samping", melayang: 0.45, tunduk: 6, lenganR: [40, 20, 6], lenganL: [20, 14, 4], jari: 0.1, angin: 0.4 }],
      [403.9, { hadap: "samping", melayang: 0.45, tunduk: 4, lenganR: [96, 14, 6], lenganL: [20, 14, 4], jari: 0, angin: 0.7, ekor: { ujung: [690, -190], gelombang: 36, lebar: 28 } }],
      [409.6, { hadap: "samping", melayang: 0.45, tunduk: 4, lenganR: [96, 14, 6], lenganL: [20, 14, 4], jari: 0, angin: 0.7, ekor: { ujung: [250, -190], gelombang: 30, lebar: 28 } }],
    ],
    T,
  );
  const seret = ke(T, 405.5, 409.4);
  const wx = lerp(260, 700, seret);
  const pudar = 1 - ke(T, 409.8, 411.6);
  const pintu = ke(T, 393.6, 394.8) * (1 - ke(T, 411.5, 413));
  const serpih = ke(T, 409.8, 411.6);
  void lompat;
  return (
    <Dalam
      T={T}
      t={t}
      f={f}
      lampu={[0, 0, 0, 0]}
      pintu={pintu}
      aktif={0}
      gelap={0.18}
      gong={false}
      tengah={
        <>
          <g transform={`translate(1000 0) scale(-1 1) translate(-1000 0)`}>
            <ellipse cx={1000} cy={TANAH - 200} rx={300} ry={380} fill="url(#haloNyi)" opacity={0.4} />
            <NyiKenanga pose={nyi} x={1000} y={TANAH + 20} s={0.95} t={t} />
          </g>
          <g opacity={pudar}>
            <Orang
              spec={WARSO}
              x={wx}
              t={t}
              pose={{ lenganR: [lerp(10, 70, ke(T, 399.5, 401)), 50], condong: -18 * seret + 4, kepala: 4, langkah: undefined }}
            />
          </g>
          {serpih > 0
            ? Array.from({ length: 9 }, (_, i) => (
                <KainMerah key={i} a={[wx + (acak(i) - 0.5) * 60, TANAH - 150 - acak(i, 4) * 100]} b={[wx + (acak(i, 2) - 0.5) * 360, TANAH - 150 - serpih * 200 * acak(i, 7)]} lebar={14} gel={20} t={t + i} seed={i} o={(1 - ke(T, 411.4, 412.6)) * 0.9} />
              ))
            : null}
        </>
      }
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 22 (421.4–447.5) Pagi: Warso duduk menatap tembok; penguburan enam topeng
const Bersila: React.FC<{ x: number; y?: number }> = ({ x, y = TANAH + 20 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -86 0 C -104 -36 -70 -62 -44 -70 L 44 -70 C 70 -62 104 -36 86 0 Z" fill={IS} />
    <path d="M -40 -64 C -48 -130 -38 -176 -24 -190 L 24 -190 C 38 -176 48 -130 40 -64 Z" fill={IS} />
    <circle cx={0} cy={-214} r={26} fill={IS} />
    <path d="M -25 -222 L 25 -222 L 22 -246 L -22 -246 Z" fill={IS} />
  </g>
);

export const A22: React.FC<P> = ({ T, t, f }) => {
  if (T < 433.7) {
    const istri = ke(T, 424.4, 431.2);
    return (
      <Dalam
        T={T}
        t={t}
        f={f}
        lampu={[0, 0, 0, 0]}
        pintu={1}
        pagi
        aktif={0}
        gelap={0}
        kam={{ x: lerp(-30, 30, ke(t, 0, 12)), z: 1.04 }}
        tengah={
          <>
            <Bersila x={940} />
            {[300, 400, 500].map((x, i) => (
              <Orang key={x} spec={[IBU, PENABUH[0], PENABUH[1]][i]} x={x - 120} y={TANAH + 6} s={0.95} t={t + i} pose={{ kepala: 6 }} />
            ))}
            <Orang spec={IBU} x={lerp(430, 760, istri)} t={t} pose={istri < 1 ? { langkah: t * 2.6, kepala: 6 } : { lenganR: [100, 100], kepala: 10 }} />
          </>
        }
      />
    );
  }
  const u = T - 433.7;
  const timbun = ke(T, 443.0, 447.2);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-40, 40, ke(u, 0, 14)), z: lerp(1.0, 1.1, ke(u, 8, 14)) }}
      belakang={
        <>
          <Langit nada="nila" cx={0.5} cy={0.3} />
          <Bulan x={1500} y={210} r={70} />
          <Pohon x={300} s={1.2} t={t} warna="#080a18" />
        </>
      }
      tengah={
        <>
          <Tanah warna="#08070e" />
          {Array.from({ length: 9 }, (_, i) => <rect key={i} x={160 + i * 190} y={TANAH - 54 - (i % 3) * 12} width={20} height={54 + (i % 3) * 12} rx={4} fill="#05060a" opacity={0.8} />)}
          <rect x={620} y={TANAH + 4} width={560} height={46} fill="#020106" />
          {Array.from({ length: 6 }, (_, i) => {
            const turun = ke(T, 435 + i * 1.2, 436.4 + i * 1.2);
            return <Topeng key={i} x={660 + i * 100} y={TANAH - 60 + turun * 96} s={0.42} rot={-90 + 90 * 0} pudar={1 - turun * 0.5} nama={undefined} />;
          })}
          <ellipse cx={900} cy={TANAH + 8} rx={300 * (0.3 + 0.7 * timbun)} ry={36 * timbun + 2} fill="#14101a" opacity={timbun} />
          {T > 443 && timbun < 1 ? Array.from({ length: 12 }, (_, i) => <rect key={i} x={700 + acak(i) * 400} y={TANAH - 120 + ((u * 120 + i * 40) % 120)} width={5} height={5} fill="#241c28" />) : null}
          <Orang spec={BIMA} x={1300} s={1} t={t} pose={{ condong: 34, kepala: 28, lenganR: [60, 100], lenganL: [60, 100] }} />
          <Topeng x={1342} y={TANAH - 120} s={0.5} nama="DARMO" pudar={0.5} rot={-12} />
          {[1620, 1740].map((x, i) => <Orang key={x} spec={i ? PENABUH[1] : IBU} x={x} s={0.95} arah={-1} t={t + i} pose={{ kepala: 14, condong: 6 }} />)}
          <Lampu x={1540} y={TANAH - 4} nyala={0.55} t={t} />
        </>
      }
      depan={
        <>
          <Melati x={100} y={H + 40} s={1.6} t={t} rapat={0.8} />
          <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#020106" />
        </>
      }
      gelap={0.1}
    />
  );
};

// ---------------------------------------------------------------------------------------------
// 23 (447.5–485.4) Sanggar bubar; setiap malam gong tiga kali; penutup
export const A23: React.FC<P> = ({ T, t, f }) => {
  if (T < 462.3) {
    const jatuh = ke(T, 454.3, 455.6);
    const bima = T >= 459.2;
    return (
      <Dunia
        frame={f}
        kam={{ z: lerp(1.12, 1.0, ke(t, 0, 14)), x: lerp(0, -30, ke(t, 0, 14)) }}
        belakang={
          <>
            <Langit nada="pagi" cx={0.5} cy={0.3} />
            <AtapDesa x0={-600} x1={2600} warna="#3a2a34" skala={0.85} benih={41} />
          </>
        }
        tengah={
          <>
            <Tanah warna="#2c2026" atas="#4a3640" />
            <PendapaLuar x={960} s={1.0} warna="#1c1218" />
            <g transform={`translate(1440 ${TANAH - 410}) rotate(${jatuh * 78})`}>
              <g transform={`translate(0 ${jatuh * 210})`}>
                <rect x={-860} y={0} width={860} height={90} fill="#120808" />
                <rect x={-860} y={0} width={860} height={90} fill="none" stroke={EMAS} strokeWidth={3} opacity={0.4} />
                <text x={-430} y={62} textAnchor="middle" fontFamily="Anton, sans-serif" fontSize={54} letterSpacing={8} fill={EMAS} opacity={0.7}>SANGGAR LARAS MULYO</text>
              </g>
            </g>
            {bima ? <Orang spec={BIMA} x={560} t={t} pose={{ kepala: 12, condong: 6 }} /> : null}
          </>
        }
        depan={
          <>
            <Tiang x={20} w={110} y0={-100} warna="#14090f" />
            <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#14090f" opacity={0.7} />
          </>
        }
        gelap={0.2}
      />
    );
  }
  const jendela = (i: number) => 1 - ke(T, 462.8 + i * 0.85, 463.1 + i * 0.85);
  const sm = sinyal(T, RING23);
  const dekat = ke(T, 473.4, 482.8);
  const nyiO = ke(T, 477.6, 480.2) * (1 - ke(T, 481.6, 482.7)) * 0.55;
  const rumah = 1 - ke(T, 473.4, 476.4);
  const hitam = ke(T, 482.6, 485.2);
  return (
    <Dunia
      frame={f}
      kam={{ z: lerp(1.0, 4.0, dekat), x: lerp(0, 0, dekat), y: lerp(0, 660, dekat) }}
      belakang={
        <>
          <Langit nada="nila" cx={0.5} cy={0.3} />
          <Bulan x={400} y={200} r={64} />
          <AtapDesa x0={-600} x1={2600} warna="#0c1022" skala={0.7} benih={43} />
          <PendapaLuar x={960} s={0.62} seam={sm * 0.7 + 0.05 * (1 - dekat)} warna="#07040d" />
          {RING23.map((r, i) => <Gelombang key={i} x={960} y={TANAH - 120} umur={T - r} r={360} />)}
          {nyiO > 0 ? (
            <g opacity={nyiO}>
              <ellipse cx={960} cy={TANAH - 60} rx={90} ry={110} fill="#ffcf7a" opacity={0.25} />
              <NyiKenanga pose={{ hadap: "depan", miring: 7, lenganL: [10, 10, 0], lenganR: [10, 10, 0], jari: 0.2 }} x={960} y={TANAH} s={0.3} t={t} />
            </g>
          ) : null}
        </>
      }
      tengah={
        <g opacity={rumah}>
          <Tanah />
          {Array.from({ length: 7 }, (_, i) => {
            const x = 160 + i * 270;
            const s = 0.7 + (i % 3) * 0.1;
            return (
              <g key={i} transform={`translate(${x} ${TANAH}) scale(${s})`}>
                <path d="M -200 -170 L -90 -250 L 90 -250 L 200 -170 Z" fill="#06040c" />
                <rect x={-170} y={-170} width={340} height={170} fill="#06040c" />
                <rect x={-40} y={-120} width={70} height={56} fill="#ffcf7a" opacity={0.9 * jendela(i)} />
                <rect x={-40} y={-120} width={70} height={56} fill="#ffb347" opacity={0.3 * jendela(i)} />
                <line x1={-5} y1={-120} x2={-5} y2={-64} stroke="#06040c" strokeWidth={5} />
              </g>
            );
          })}
        </g>
      }
      depan={
        <g opacity={rumah}>
          <Melati x={80} y={H + 40} s={1.5} t={t} />
          <Melati x={1850} y={H + 40} s={1.4} t={t} arah={-1} />
          <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#020106" />
        </g>
      }
      gelap={hitam}
    />
  );
};

export { Kelambu, Bonang, Kendang, Pohon, Tiang as TiangX };
