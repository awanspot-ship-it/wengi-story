import React from "react";
import { Dunia, jepit } from "../sinden/dunia";
import { KangDarman, poseKangDi } from "./KangDarman";
import {
  BolamGantung, C, DefsKang, Dinding, HujanLayar, JendelaHujan, KursiBambu, LantaiRumah, LemariKaca, MejaDapur, Pintu, RanjangBesi, TaliLantai,
} from "./ruang";
import { Berbaring, DITO, H, KARTO, Orang, P, Pergelangan, SARI, SARI_TALI, TANAH, W, ke, lerp } from "./umum";
import { Kamar } from "./adegan1";
import { T_BRAAK, T_CERMIN, T_KOREK_MUKA, T_PADAM_API, fm } from "./waktu";

const peluruh = (T: number, t0: number, k = 6) => (T >= t0 ? Math.exp(-(T - t0) * k) : 0);

// 9 (187.5-198.95) Malam keempat: hujan deras, hening 4,8 dtk (hanya hujan dan detak jam)
export const A9: React.FC<P> = ({ T, t, f }) => (
  <Kamar
    t={t}
    f={f}
    kam={{ z: 1.02 + ke(t, 0, 11.4) * 0.16, y: ke(t, 0, 11.4) * 30, x: -20 }}
    ayun={0.5}
    nyala={0.96 - 0.12 * Math.sin(T * 0.7) ** 2}
    isi={
      <>
        <Berbaring spec={SARI} x={1030} y={TANAH - 196} s={1} t={t} />
        <Berbaring spec={DITO} x={1030} y={TANAH - 164} s={1} t={t} />
      </>
    }
    atas={<HujanLayar f={f} kuat={0.9} sudut={4} />}
  />
);

// 10 (198.95-223.4) BRAAK, senandung, Sari berlari menggedor, pintu terbuka sendiri
export const A10: React.FC<P> = ({ T, t, f }) => {
  const braak = peluruh(T, T_BRAAK, 7);
  const lari = ke(T, fm(208.34), fm(209.5));
  const gedor = T > fm(210.7) && T < fm(212.9) ? Math.abs(Math.sin(T * 20)) : 0;
  const buka = ke(T, fm(213.8), fm(216.5)) * 0.82;
  const sx = lerp(360, 1010, lari);
  const sari = T < fm(208.34);
  return (
    <Dunia
      frame={f}
      kam={{ getar: braak * 14 + gedor * 2.4, z: 1.04, x: lerp(0, 120, ke(T, 198.95, 223)) }}
      belakang={
        <>
          <DefsKang />
          <Dinding warna="#121b18" />
          <JendelaHujan x={260} y={240} w={220} h={320} t={t} terang={0.35} />
        </>
      }
      tengah={
        <>
          <LantaiRumah />
          <Pintu x={1250} w={260} h={600} buka={buka} luar={<rect x={1250} y={TANAH - 600} width={260} height={600} fill={C.neon} opacity={0.0} />} />
          <rect x={1250} y={TANAH - 600} width={260} height={600} fill="#0d1a15" opacity={buka * 0.5} />
          <Orang spec={SARI} x={sx} t={t} s={1.05} arah={1} pose={sari ? { condong: -6 - braak * 8, kepala: -8, lenganR: [60 * braak, 30], lenganL: [30 * braak, 30] } : { langkah: lari < 0.98 ? T * 14 : undefined, lenganR: gedor ? [80, 30 + gedor * 20] : [10, 10], condong: 8 }} />
          <rect x={0} y={0} width={W} height={H} fill="#fff" opacity={braak * 0.35} />
        </>
      }
      depan={
        <>
          <BolamGantung x={760} t={t} nyala={0.8 + braak * 0.2} ayun={0.5 + braak * 4} />
          <rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" />
        </>
      }
      cahaya={{ x: 800, y: 640, r: 1000, o: 0.5 }}
      atas={<HujanLayar f={f} kuat={0.7} sudut={5} />}
    />
  );
};

// 11 (223.4-236.4) Kamar sebelah kosong: jendela terbuka, jejak kaki telanjang sampai ranjang; Dito tidur
export const A11: React.FC<P> = ({ T, t, f }) => {
  const jejak = ke(T, 223.6, 230.4);
  const kaki = Array.from({ length: 14 }, (_, i) => {
    const u = i / 13;
    return { x: lerp(1560, 1010, u) + (i % 2 ? 12 : -12), y: TANAH + 40 + (i % 2 ? 10 : -4) + Math.sin(u * 3) * 6, on: jejak * 14 > i };
  });
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-30, 40, ke(T, 223.4, 236.4)), z: 1.1 }}
      belakang={
        <>
          <DefsKang />
          <Dinding warna="#101815" />
          <rect x={1370} y={230} width={300} height={400} fill="#020504" />
          <rect x={1370} y={230} width={300} height={400} fill={C.neon} opacity={0.12} />
          <path d={`M 1350 220 Q ${1400 + Math.sin(t * 2) * 20} 400 1380 ${620 + Math.sin(t * 3) * 8} L 1330 620 Q 1320 400 1350 220 Z`} fill="#8a8c7c" opacity={0.55} />
          <path d={`M 1690 220 Q ${1650 - Math.sin(t * 2.2) * 24} 400 1670 ${620 + Math.sin(t * 3.1) * 8} L 1720 620 Q 1740 400 1690 220 Z`} fill="#8a8c7c" opacity={0.55} />
        </>
      }
      tengah={
        <>
          <LantaiRumah />
          <RanjangBesi x={720} />
          <Berbaring spec={DITO} x={800} y={TANAH - 170} s={1} t={t} />
          {kaki.map((k, i) => (k.on ? <ellipse key={i} cx={k.x} cy={k.y} rx={20} ry={7} fill="#0a1513" stroke="#7fa898" strokeWidth={1.2} opacity={0.75} /> : null))}
          <Orang spec={SARI} x={340} t={t} s={1.05} arah={1} pose={{ kepala: ke(T, 230.2, 231.2) * 8, lenganR: [20, 20] }} />
        </>
      }
      depan={<><BolamGantung x={1000} t={t} nyala={0.6} ayun={0.6} /><rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" /></>}
      cahaya={{ x: 900, y: 640, r: 1100, o: 0.5 }}
      atas={<HujanLayar f={f} kuat={0.5} sudut={22} />}
    />
  );
};

// 12 (236.4-275.5) Malam kelima: tali memanjang, senter ke lemari kaca, lega, melangkah pergi
export const A12: React.FC<P> = ({ T, t, f }) => {
  const susur = ke(T, 256.9, 261.4);
  const lega = ke(T, 266.2, 268.4);
  const balik = ke(T, 269.2, 270.4);
  const jalanPergi = ke(T, 269.6, 275.7);
  const arah: 1 | -1 = balik > 0.5 ? -1 : 1;
  const sx = T < 269.2 ? lerp(420, 1120, susur) : lerp(1120, 760, jalanPergi);
  const taliPendek = 1 - 0.08 * ke(T, 244, 255);
  const cermin = T >= T_CERMIN;
  const kejut = peluruh(T, T_CERMIN, 8);
  return (
    <Dunia
      frame={f}
      kam={{ y: 60 * (1 - ke(T, T_CERMIN - 1.2, T_CERMIN + 0.3)), x: ke(T, T_CERMIN - 1.5, T_CERMIN + 0.3) * 520, z: 1 + ke(T, T_CERMIN - 1.2, T_CERMIN + 0.35) * 0.55, getar: kejut * 10 }}
      belakang={
        <>
          <DefsKang />
          <Dinding warna="#111a17" />
          <JendelaHujan x={380} y={250} w={220} h={320} t={t} terang={0.3} />
          <rect x={780} y={220} width={150} height={640} fill="#030504" />
        </>
      }
      tengah={
        <>
          <LantaiRumah />
          <LemariKaca x={1600} w={300} h={580}>
            {cermin ? (
              <g opacity={jepit(1 - ke(T, 284.4, 284.8), 0, 1)}>
                <g transform="translate(-30 0)">
                  <Orang spec={SARI} x={0} y={0} s={0.5} arah={1} t={t} pose={{ kepala: 3 }} />
                </g>
                <KangDarman x={26} y={0} s={0.58} t={t} pose={poseKangDi([[0, { miring: 18, mata: 0.5, alis: 0.4, tunduk: 4 }], [3, { miring: 22, mata: 0.6, alis: 0.5 }]], T - T_CERMIN)} />
              </g>
            ) : null}
          </LemariKaca>
          <TaliLantai pts={[[470, TANAH + 14], [800, TANAH + 24], [1200, TANAH + 16], [1540, TANAH + 28]]} tampil={taliPendek} tebal={8} kusut={T > 262 ? 3 : 0} />
          <Orang spec={SARI_TALI} x={sx} y={TANAH + 6} t={t} s={1.05} arah={arah} pose={{ langkah: T > 256.9 && (T < 261.4 || T > 269.6) ? T * 6 : undefined, kepala: lega * 14 - 4, lenganR: [T > 256.9 && T < 266 ? 60 : 20, 14] }} />
          {T > 256.9 && T < 270 ? <polygon points={`${sx + 60},${TANAH - 70} ${sx + 520},${TANAH + 80} ${sx + 520},${TANAH + 24}`} fill="#fff6d0" opacity={0.16} /> : null}
        </>
      }
      depan={<><BolamGantung x={1100} t={t} nyala={0.55} ayun={0.5} /><rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" /></>}
      cahaya={{ x: sx + 200, y: 700, r: 900, o: 0.62 }}
      atas={<HujanLayar f={f} kuat={0.3} />}
    />
  );
};

// 13 (275.5-294.2) Setelah cermin: Sari berbalik, tidak ada siapa pun; embun telapak tangan
export const A13: React.FC<P> = ({ T, t, f }) => {
  const embun = ke(T, 287.4, 290.4);
  const balik = ke(T, 283.6, 284.6);
  return (
    <Dunia
      frame={f}
      kam={{ x: 520, z: 1.5 + ke(T, 275.5, 294) * 0.15, getar: peluruh(T, 275.7, 6) * 8 }}
      belakang={<><DefsKang /><Dinding warna="#111a17" /></>}
      tengah={
        <>
          <LantaiRumah />
          <LemariKaca x={1600} w={300} h={580}>
            {T < 284.5 ? (
              <>
                <Orang spec={SARI} x={-30} y={0} s={0.5} arah={1} t={t} />
                <KangDarman x={26} y={0} s={0.58} t={t} pose={{ miring: 20, mata: 0.55, alis: 0.5 }} />
              </>
            ) : null}
            <g opacity={embun}>
              <ellipse cx={0} cy={-300} rx={46} ry={56} fill="#cfe9de" opacity={0.5} />
              {[-30, -15, 0, 15, 30].map((fx, i) => <rect key={i} x={fx - 6} y={-420 - Math.abs(fx) * 0.3 - (i === 2 ? 16 : 0)} width={12} height={80 + (i === 2 ? 16 : 0)} rx={6} fill="#cfe9de" opacity={0.5} />)}
            </g>
          </LemariKaca>
          <Orang spec={SARI_TALI} x={lerp(980, 1200, balik)} t={t} s={1.05} arah={balik > 0.4 ? 1 : -1} pose={{ kepala: -4, condong: balik * 4 }} />
        </>
      }
      depan={<rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" />}
      cahaya={{ x: 1500, y: 560, r: 900, o: 0.62 }}
      gelap={0.08}
      atas={<HujanLayar f={f} kuat={0.25} />}
    />
  );
};

// 14 (294.2-318) Siang: gunting tak mampu memutus tali; rintihan dari lorong
export const A14: React.FC<P> = ({ T, t, f }) => {
  const dekat = ke(T, 296.2, 297.2) * (1 - ke(T, 307.4, 308.4));
  const gunting = T > 297.4 ? Math.max(0, Math.sin((T - 297.4) * 5.5)) * 24 * (T < 302 ? 1 : 0.4) + 6 : 6;
  const luka = ke(T, 301.8, 303.6) * (1 - ke(T, 310, 314));
  const tutup = ke(T, 311.4, 312.4);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-40, 60, ke(T, 294.2, 318)), z: 1.15, getar: T > 308 && T < 312 ? 1.2 : 0 }}
      belakang={
        <>
          <DefsKang />
          <Dinding warna="#4d5a52" noda={0.5} />
          <JendelaHujan x={1300} y={220} w={320} h={380} t={t} terang={1.2} warna="#a9bcb2" />
          <rect x={150} y={150} width={240} height={TANAH - 150} fill="#020403" />
        </>
      }
      tengah={
        <>
          <LantaiRumah warna="#262b25" />
          <MejaDapur x={900} s={1.1} />
          <Orang spec={SARI_TALI} x={600} t={t} s={1.1} arah={1} pose={{ kepala: 14 + tutup * 8, lenganR: tutup ? [140, 120] : [50, 60], lenganL: tutup ? [140, 120] : [30, 40], condong: tutup * 10 }} />
          <rect x={150} y={150} width={240} height={TANAH - 150} fill="#020403" opacity={ke(T, 307.8, 308.6)} />
        </>
      }
      depan={<rect x={-400} y={H - 20} width={W + 800} height={200} fill="#0a0d0b" />}
      gelap={0.06}
      atas={
        <>
          <rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.78 * dekat} />
          <Pergelangan cx={880} cy={560} s={1.1} lilit={3} o={dekat} />
          <g opacity={dekat} transform={`translate(1290 560) scale(-1 1)`}>
            {(() => {
              const a = 5 + gunting * 0.5;
              const bilah = (r: number, c: string) => (
                <g transform={`rotate(${r})`}>
                  <path d="M 0 -9 L 330 -2 L 340 0 L 330 2 L 0 9 Z" fill={c} stroke="#e8f0ee" strokeWidth={1.5} />
                  <path d="M 20 -4 L 300 -1" stroke="#fff" strokeWidth={1.4} opacity={0.5} />
                </g>
              );
              return (
                <>
                  <g transform={`rotate(${-a} 0 0)`}>
                    {bilah(0, "#9aa3a0")}
                    <path d="M 0 0 L -120 -20 C -190 -40 -230 10 -190 40 C -150 70 -80 40 -50 12 Z" fill="#26231d" />
                  </g>
                  <g transform={`rotate(${a} 0 0)`}>
                    {bilah(0, "#b9c2bf")}
                    <path d="M 0 0 L -120 20 C -190 40 -230 -10 -190 -40 C -150 -70 -80 -40 -50 -12 Z" fill="#2f2b24" />
                  </g>
                  <circle cx={0} cy={0} r={11} fill="#6c7571" stroke="#e8f0ee" strokeWidth={2} />
                </>
              );
            })()}
          </g>
          <g opacity={dekat * luka}>
            <ellipse cx={880} cy={560} rx={12} ry={100} fill="none" stroke="#8a1018" strokeWidth={8} opacity={0.0} />
            <path d="M 904 478 C 930 540 930 600 904 650" stroke="#9a141c" strokeWidth={5} fill="none" opacity={0.7} />
          </g>
        </>
      }
    />
  );
};

// 15 (318-332.5) Malam keenam: listrik padam, korek ketiga menyala
export const A15: React.FC<P> = ({ T, t, f }) => {
  const padam = T >= fm(314.76);
  const nyalaBolam = padam ? 0 : 0.9 + Math.sin(T * 30) * 0.08 * ke(T, 318.9, 319.5);
  const flare1 = T >= fm(323.14) && T < fm(323.14) + 0.16;
  const flare2 = T >= fm(324.42) && T < fm(324.42) + 0.4;
  const nyala = T >= fm(326.72) ? Math.min(1, (T - fm(326.72)) * 3.5) : flare1 ? 0.5 : flare2 ? 0.7 : 0;
  const gelapAtas = padam ? 0.9 : 0;
  return (
    <Dunia
      frame={f}
      kam={{ x: 40, z: 1.12 + ke(T, 318, 332.5) * 0.05, getar: padam && T < fm(314.76) + 0.5 ? 2 : 0 }}
      belakang={
        <>
          <DefsKang />
          <Dinding warna="#101815" />
          <JendelaHujan x={1330} y={230} w={300} h={400} t={t} terang={padam ? 0.25 : 0.6} />
        </>
      }
      tengah={
        <>
          <LantaiRumah />
          <RanjangBesi x={740} />
          <KursiBambu x={1560} />
          <Orang spec={SARI_TALI} x={760} y={TANAH - 14} t={t} s={1.05} arah={1} pose={{ duduk: true, kepala: 18, lenganR: padam ? [50 + nyala * 20, 70 - nyala * 30] : [40, 50] }} />
        </>
      }
      depan={<><BolamGantung x={900} t={t} nyala={nyalaBolam} ayun={0.4} /><rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" /></>}
      cahaya={padam ? { x: 1040, y: 640, r: 360 + nyala * 220, o: 0.97 - nyala * 0.03 } : { x: 900, y: 640, r: 1100, o: 0.5 }}
      gelap={gelapAtas * (1 - nyala) * 0.1}
      atas={
        <>
          <HujanLayar f={f} kuat={padam ? 1.0 : 0.6} sudut={6} />
          {nyala > 0 ? (
            <g>
              <circle cx={1060} cy={560} r={260 * nyala + Math.sin(T * 24) * 6} fill="url(#halo)" opacity={0.8} />
              <path d={`M 1054 560 Q ${1060 + Math.sin(T * 25) * 4} ${520 - nyala * 10} 1066 560 Z`} fill="#ffe08a" />
            </g>
          ) : null}
        </>
      }
    />
  );
};

// 16 (332.5-356.8) Wajah memohon di cahaya korek (jumpscare 4), api padam, bisikan
export const A16: React.FC<P> = ({ T, t, f }) => {
  const api = T < T_PADAM_API ? 1 : 0;
  const muncul = ke(T, T_KOREK_MUKA - 0.04, T_KOREK_MUKA + 0.06);
  const maju = ke(T, T_KOREK_MUKA, T_KOREK_MUKA + 9);
  const kedip = 0.9 + Math.sin(T * 23) * 0.1;
  const kej = peluruh(T, T_KOREK_MUKA, 9);
  const pose = { miring: 8, tunduk: 5, mata: 1, alis: 1, tangis: 1, pandang: 0.3 };
  return (
    <Dunia
      frame={f}
      kam={{ x: 40, z: 1.17, getar: kej * 6 }}
      belakang={<><DefsKang /><Dinding warna="#101815" /><JendelaHujan x={1330} y={230} w={300} h={400} t={t} terang={0.25} /></>}
      tengah={
        <>
          <LantaiRumah />
          <RanjangBesi x={740} />
          <KursiBambu x={1560} />
          <Orang spec={SARI_TALI} x={760} y={TANAH - 14} t={t} s={1.05} arah={1} pose={{ duduk: true, kepala: 8, lenganR: [76, 20], condong: -2 }} />
          <g opacity={muncul * api}>
            <KangDarman x={1190} y={TANAH + 175} s={lerp(1.3, 1.7, maju)} t={t} pose={pose} />
          </g>
        </>
      }
      depan={<rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" />}
      cahaya={api ? { x: 1100, y: 560, r: 520 * kedip, o: 0.985 } : { x: 1100, y: 560, r: 10, o: 1 }}
      atas={
        <>
          <HujanLayar f={f} kuat={0.9} sudut={6} />
          {api ? (
            <g>
              <circle cx={1060} cy={560} r={300 * kedip} fill="url(#halo)" opacity={0.7} />
              <path d={`M 1054 560 Q ${1060 + Math.sin(T * 25) * 4} 520 1066 560 Z`} fill="#ffe08a" />
            </g>
          ) : null}
          <rect x={0} y={0} width={W} height={H} fill="#000" opacity={api ? 0 : 0.97} />
          {!api ? <JendelaGlow t={t} /> : null}
        </>
      }
    />
  );
};

const JendelaGlow: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={1260} y={170} width={360} height={470} fill={C.neon} opacity={0.05 + Math.sin(t * 0.7) * 0.01} />
  </g>
);

// 17 (356.8-366.6) Sari terduduk, mengerti
export const A17: React.FC<P> = ({ T, t, f }) => (
  <Dunia
    frame={f}
    kam={{ z: 1.1 + ke(T, 356.8, 366.6) * 0.25, y: ke(T, 356.8, 366.6) * 90, x: 20 }}
    belakang={<><DefsKang /><Dinding warna="#0e1613" /><JendelaHujan x={1330} y={230} w={300} h={400} t={t} terang={0.3} /></>}
    tengah={
      <>
        <LantaiRumah />
        <RanjangBesi x={740} />
        <TaliLantai pts={[[800, TANAH + 24], [1100, TANAH + 34], [1500, TANAH + 26]]} tampil={0.92} tebal={8} kusut={3} />
        <Orang spec={SARI_TALI} x={880} y={TANAH + 70} t={t} s={1.1} arah={1} pose={{ duduk: true, kepala: 26, lenganR: [30, 100], lenganL: [20, 90], condong: 14 }} />
      </>
    }
    depan={<rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" />}
    cahaya={{ x: 900, y: 760, r: 760, o: 0.82 }}
    atas={<HujanLayar f={f} kuat={0.9} sudut={6} />}
  />
);

void KARTO;
void Pergelangan;
void DITO;
void W;
void lerp;
void H;
void KursiBambu;
void MejaDapur;
void Pintu;
void SARI;
