import React from "react";
import { Dunia, AtapDesa, Pohon, jepit } from "../sinden/dunia";
import { KangDarman, poseKangDi } from "./KangDarman";
import {
  Bambu, BolamGantung, C, DefsKang, Dinding, Gundukan, HujanLayar, JendelaHujan, Kabut, KursiBambu, LampuTeras, LangitMalam, LantaiRumah, MejaDapur, Nisan, Obor, Pintu,
  Pisang, RanjangBesi, Tanah, Tikar, Kusen, JemuranSarung,
} from "./ruang";
import { Berbaring, DITO, H, IS, KARTO, Orang, P, PELAYAT, Pergelangan, Penanda, RumahSiluet, SARI, SARI_TALI, Sandal, TANAH, W, ke, lerp } from "./umum";
import { T_KILAT } from "./waktu";


// 1 (0-16.5) Kampung Karangsari, malam hujan; pantangan
export const A1: React.FC<P> = ({ t, f }) => (
  <Dunia
    frame={f}
    kam={{ z: 1 + t * 0.006, x: Math.sin(t * 0.3) * 10 }}
    belakang={
      <>
        <DefsKang />
        <LangitMalam />
        <AtapDesa x0={-500} x1={2500} warna="#0a1411" skala={0.8} benih={3} jendela={0.3} />
        <Kabut t={t} y={TANAH - 60} kuat={0.35} />
      </>
    }
    tengah={
      <>
        <Tanah />
        <Bambu x={160} tinggi={820} t={t} />
        <Bambu x={230} tinggi={700} t={t} />
        <RumahSiluet x={1050} s={1.7} warna="#050908" jendela={C.bolam} />
        <LampuTeras x={780} y={300} t={t} />
        <Pisang x={1700} s={1.2} t={t} />
        <Kabut t={t * 1.3} y={TANAH + 10} kuat={0.3} />
      </>
    }
    depan={
      <>
        <Pisang x={40} s={2.2} t={t} warna="#030605" />
        <Pisang x={1880} s={1.9} t={t} warna="#030605" />
        <rect x={-400} y={H - 60} width={W + 800} height={200} fill="#010302" />
      </>
    }
    atas={
      <>
        <HujanLayar f={f} />
        <Penanda teks="PANTANGAN" sub="Tali kafan dilepas di liang, tidak boleh dibawa pulang" o={Math.min(ke(t, 6.0, 7.4), 1 - ke(t, 13.6, 15.2))} />
      </>
    }
    gelap={0.1 * (1 - ke(t, 0, 1.4))}
  />
);

// 2 (16.5-40.6) Liang kubur: Sari menyelipkan tali kafan
export const A2: React.FC<P> = ({ T, t, f }) => {
  const tali = ke(T, 23.1, 24.5) * (1 - ke(T, 30.8, 33.0));
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(-20, 140, ke(t, 0, 24)), y: 40, z: 1.32 + ke(T, 28, 33) * 0.12 }}
      belakang={
        <>
          <DefsKang />
          <LangitMalam />
          <AtapDesa x0={-600} x1={2600} warna="#09100d" skala={0.7} benih={5} jendela={0.1} />
          <Pohon x={220} s={1.2} t={t} warna="#050a07" />
          <Pohon x={1800} s={1.1} t={t} warna="#050a07" />
        </>
      }
      tengah={
        <>
          <Tanah warna="#0a0f0a" />
          {PELAYAT.map((sp, i) => (
            <Orang key={i} spec={sp} x={1380 + i * 120} y={TANAH - 10 + (i % 2) * 14} s={0.84} arah={-1} t={t + i} pose={{ kepala: 18 + (i % 3) * 4 }} />
          ))}
          <Nisan x={420} s={0.8} miring={-4} />
          <Nisan x={1900} s={0.9} miring={5} />
          <rect x={1010} y={TANAH} width={330} height={300} fill="#010201" />
          <polygon points={`1000,${TANAH} 1350,${TANAH} 1330,${TANAH + 14} 1020,${TANAH + 14}`} fill="#3a2a1c" />
          <Orang spec={SARI} x={900} y={TANAH + 112} s={1} t={t} pose={{ condong: 30, kepala: 20, lenganR: [60, 50], lenganL: [30, 40] }} />
          <Gundukan x={560} w={620} h={120} />
          <polygon points={`700,${TANAH + 40} 980,${TANAH + 40} 1010,${H + 100} 640,${H + 100}`} fill="#32241a" />
          <path d={`M 660 ${TANAH + 40} Q 840 ${TANAH + 6} 1000 ${TANAH + 40} L 1010 ${H + 100} L 640 ${H + 100} Z`} fill="#32241a" />
          <Obor x={760} y={520} t={t} />
          <Obor x={1560} y={540} t={t + 1} />
          <Kabut t={t} y={TANAH + 4} kuat={0.3} />
        </>
      }
      depan={
        <>
          <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#010201" />
          <Pisang x={30} s={2.0} t={t} warna="#020403" />
        </>
      }
      cahaya={{ x: 900, y: 700, r: 1200, o: 0.5 }}
      atas={
        <>
          <HujanLayar f={f} kuat={0.8} />
          {tali > 0.02 ? <g opacity={tali}><rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.0} /><Pergelangan cx={1050} cy={760} s={0.55} lilit={0} pegang={1} o={0.0} /></g> : null}
        </>
      }
    />
  );
};

// 3 (40.6-52.6) Kamar Sari: rumah sunyi, Dito tidur memeluk kaus bapak
export const Kamar: React.FC<{ t: number; f: number; kam?: { x?: number; z?: number; y?: number; getar?: number }; nyala?: number; kilat?: number; ayun?: number; isi?: React.ReactNode; depanTambah?: React.ReactNode; gelap?: number; atas?: React.ReactNode; cahaya?: { x: number; y: number; r: number; o: number } }> = ({
  t, f, kam, nyala = 1, kilat = 0, ayun = 0.4, isi, depanTambah, gelap = 0.1, atas, cahaya,
}) => (
  <Dunia
    frame={f}
    kam={kam}
    belakang={
      <>
        <DefsKang />
        <Dinding />
        <JendelaHujan x={1330} y={230} w={300} h={400} t={t} terang={0.6} kilat={kilat} />
        <JendelaHujan x={300} y={260} w={220} h={340} t={t + 2} terang={0.4} kilat={kilat} />
      </>
    }
    tengah={
      <>
        <LantaiRumah />
        <RanjangBesi x={820} />
        <KursiBambu x={1560} />
        {isi}
      </>
    }
    depan={
      <>
        <BolamGantung x={900} t={t} nyala={nyala} ayun={ayun} />
        {depanTambah}
        <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#010201" />
      </>
    }
    cahaya={cahaya ?? { x: 900, y: 640, r: 1100, o: 0.45 * nyala + 0.5 * (1 - nyala) }}
    gelap={gelap}
    atas={atas ?? <HujanLayar f={f} kuat={0.15} />}
  />
);

export const A3: React.FC<P> = ({ t, f }) => (
  <Kamar
    t={t}
    f={f}
    kam={{ x: lerp(60, -40, ke(t, 0, 12)), z: 1.06 }}
    isi={
      <>
        <Berbaring spec={DITO} x={820} y={TANAH - 170} s={1} t={t} arah={1} />
        <Orang spec={SARI} x={420} t={t} s={1} arah={1} pose={{ kepala: 10, lenganR: [20, 12] }} />
      </>
    }
  />
);

// 4 (52.6-66) Tiga lilitan, simpul mati, bisikan
export const A4: React.FC<P> = ({ T, t, f }) => {
  const lilit = ke(T, 54.7, 55.7) + ke(T, 56.2, 57.0) + ke(T, 57.6, 58.6);
  return (
    <Kamar
      t={t}
      f={f}
      kam={{ z: 1.1 + ke(t, 0, 13) * 0.1, x: 30 }}
      isi={
        <>
          <Berbaring spec={DITO} x={820} y={TANAH - 170} s={1} t={t} arah={1} />
          <Orang spec={SARI_TALI} x={560} y={TANAH - 14} t={t} s={1} arah={1} pose={{ duduk: true, kepala: 22, lenganR: [40, 60] }} />
        </>
      }
      gelap={0.18 * ke(T, 54.3, 55.0)}
      atas={
        <>
          <rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.7 * ke(T, 54.3, 55.2) * (1 - ke(T, 63.4, 64.8))} />
          <Pergelangan cx={1000} cy={560} s={1.05} lilit={lilit} o={ke(T, 54.3, 55.2) * (1 - ke(T, 63.4, 64.8))} />
          <HujanLayar f={f} kuat={0.12} />
        </>
      }
    />
  );
};

// 5 (66-91) Langkah sandal, bau tanah, ketukan
export const A5: React.FC<P> = ({ T, t, f }) => {
  const ketuk = [85.3, 86.1, 86.8].reduce((m, k) => Math.max(m, T >= k ? Math.exp(-(T - k) * 9) : 0), 0);
  const dekat = ke(T, 70.4, 76.3);
  return (
    <Dunia
      frame={f}
      kam={{ z: 1 + t * 0.004, x: Math.sin(t * 8) * ketuk * 6, y: 20 }}
      belakang={
        <>
          <DefsKang />
          <Dinding warna="#141d1a" />
          <JendelaHujan x={300} y={230} w={240} h={340} t={t} terang={0.35} />
        </>
      }
      tengah={
        <>
          <LantaiRumah />
          <Pintu x={1020} w={260} h={600} celah={dekat} t={t} />
          <rect x={1020} y={TANAH - 6} width={260} height={6} fill={C.neon} opacity={0.2 * dekat} />
          {/* bayangan kaki di celah bawah pintu */}
          <ellipse cx={1090 + (1 - dekat) * 120} cy={TANAH - 3} rx={26} ry={3} fill="#000" opacity={0.8 * ke(T, 71, 72) * (T < 76.3 ? 1 : 0.8)} />
          <ellipse cx={1190 + (1 - dekat) * 120} cy={TANAH - 3} rx={24} ry={3} fill="#000" opacity={0.7 * ke(T, 72, 73) * (T < 76.3 ? 1 : 0.8)} />
          <Orang spec={SARI_TALI} x={560 + ke(T, 78, 84) * 60} t={t} s={1.05} arah={1} pose={{ kepala: -2, lenganR: [24, 22] }} />
        </>
      }
      depan={
        <>
          <BolamGantung x={620} t={t} nyala={0.85} ayun={0.3} />
          <rect x={-400} y={H - 40} width={W + 800} height={200} fill="#010201" />
        </>
      }
      cahaya={{ x: 700, y: 640, r: 1000, o: 0.55 }}
      atas={<HujanLayar f={f} kuat={0.25} />}
    />
  );
};

// 6 (91-124.4) Teras: sosok putih (sarung) lalu sandal berlumpur
export const A6: React.FC<P> = ({ T, t, f }) => {
  const kilat = T >= T_KILAT && T < T_KILAT + 0.9 ? Math.max(0, 1 - (T - T_KILAT) / 0.25) * (Math.sin((T - T_KILAT) * 40) > -0.6 ? 1 : 0.3) : 0;
  const lega = ke(T, 111.2, 112.4);
  const turun = ke(T, 114.2, 117.5);
  return (
    <Dunia
      frame={f}
      kam={{ x: lerp(0, 90, ke(T, 92, 110)), y: lerp(0, 250, turun), z: 1.03 + turun * 0.5 }}
      belakang={
        <>
          <DefsKang />
          <LangitMalam kilat={kilat} />
          <Bambu x={160} tinggi={900} t={t} />
          <Bambu x={260} tinggi={760} t={t} />
          <Bambu x={1790} tinggi={880} t={t} />
          <Kabut t={t} y={TANAH - 40} kuat={0.35} />
        </>
      }
      tengah={
        <>
          <Tanah warna="#0a100b" />
          <LampuTeras x={1400} y={250} t={t} />
          <g opacity={1 - 0.0}>
            <JemuranSarung x={1250} t={t} angin={1.2} s={1.18} />
            <rect x={1000} y={0} width={500} height={H} fill="#000" opacity={T < T_KILAT ? 0.45 : 0.45 * (1 - kilat)} />
          </g>
          <rect x={0} y={TANAH + 70} width={W} height={400} fill="#0d0c09" />
          <rect x={0} y={TANAH + 70} width={W} height={6} fill="#241a10" />
          <Orang spec={SARI_TALI} x={470} y={TANAH + 110} t={t} s={1.15} arah={1} pose={{ kepala: -2 + lega * 16, lenganR: [34, 40], lenganL: [20, 14], condong: lega * 6 }} />
          <Sandal x={820} y={TANAH + 125} s={1.1} />
        </>
      }
      depan={
        <>
          <Kusen lebar={150} />
          <rect x={-400} y={H - 20} width={W + 800} height={200} fill="#010201" />
        </>
      }
      cahaya={{ x: 1200, y: 540, r: 1400, o: 0.35 + 0.0 }}
      atas={<HujanLayar f={f} kuat={1.1} sudut={10} />}
    />
  );
};

// 7 (124.4-158.5) Nasi habis, Dito melihat Bapak di kursi
export const A7: React.FC<P> = ({ T, t, f }) => {
  const dapur = T < 133.4;
  const hantu = ke(T, 137.4, 139.6) * (1 - ke(T, 143.6, 144.4));
  if (dapur) {
    return (
      <Dunia
        frame={f}
        kam={{ x: lerp(-40, 50, ke(T, 124.4, 133.4)), y: 150, z: 1.2 }}
        belakang={<><DefsKang /><Dinding warna="#131c18" /><JendelaHujan x={1400} y={230} w={260} h={320} t={t} terang={0.4} /></>}
        tengah={
          <>
            <LantaiRumah />
            <MejaDapur x={1060} />
            <Tikar x={760} y={TANAH + 6} />
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={690 + i * 34 + (i % 2) * 10} cy={TANAH + 34 + (i % 3) * 8} rx={13} ry={6.5} fill="#e8e0c8" opacity={0.9} />)}
            <ellipse cx={760} cy={TANAH + 58} rx={120} ry={22} fill="#0a0f0c" opacity={0.0} />
          </>
        }
        depan={<><BolamGantung x={1000} t={t} ayun={0.3} /><rect x={-400} y={H - 40} width={W + 800} height={200} fill="#010201" /></>}
        cahaya={{ x: 760, y: 760, r: 900, o: 0.5 }}
        atas={<HujanLayar f={f} kuat={0.12} />}
      />
    );
  }
  const senyum = ke(T, 153.0, 154.4);
  return (
    <Kamar
      t={t}
      f={f}
      kam={{ x: lerp(30, -50, ke(T, 133.4, 158)), z: 1.1 }}
      nyala={1}
      isi={
        <>
          <Orang spec={DITO} x={780} y={TANAH - 154} t={t} s={1} arah={1} pose={{ duduk: true, kepala: 12, lenganR: [20, 90] }} />
          <KursiBambu x={1560} lesak={ke(T, 144.7, 146) } />
          <g opacity={hantu * 0.5}>
            <KangDarman x={1560} y={TANAH + 4} s={0.82} t={t} pose={{ tunduk: 10, miring: 6, mata: 0.4, alis: 0.6, tangis: 1 }} />
          </g>
          <Orang spec={SARI} x={420} t={t} s={1} arah={1} pose={{ kepala: ke(T, 140.8, 144) * -4 + senyum * 6, lenganR: [30, 24] }} />
        </>
      }
      atas={<><HujanLayar f={f} kuat={0.15} /><rect x={0} y={0} width={W} height={H} fill="#ffcf7a" opacity={0.05 * senyum} /></>}
    />
  );
};

// 8 (158.5-187.5) Pagi mendung: Mbah Karto melihat tali
export const A8: React.FC<P> = ({ T, t, f }) => (
  <Dunia
    frame={f}
    kam={{ x: lerp(-40, 40, ke(T, 158.5, 187)), z: 1.1 + ke(T, 161.8, 165.8) * 0.28, y: ke(T, 161.8, 165.8) * 40 }}
    belakang={
      <>
        <DefsKang />
        <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#5b6a63" />
        <rect x={-900} y={-400} width={W + 1800} height={700} fill="#3f4c46" opacity={0.7} />
        <AtapDesa x0={-600} x1={2600} warna="#2a3631" skala={0.9} benih={4} jendela={0} />
        <Bambu x={160} tinggi={820} warna="#26322c" t={t} />
        <Bambu x={1780} tinggi={760} warna="#26322c" t={t} />
        <Kabut t={t} y={TANAH - 30} kuat={0.5} />
      </>
    }
    tengah={
      <>
        <Tanah warna="#1d251f" atas="#2c382f" />
        <rect x={0} y={TANAH + 50} width={W} height={400} fill="#2a2a23" />
        <Orang spec={KARTO} x={1130} y={TANAH + 70} t={t} s={1.2} arah={-1} pose={{ lenganR: [50, 40], kepala: 8 }} />
        <Orang spec={SARI_TALI} x={800} y={TANAH + 70} t={t} s={1.15} arah={1} pose={{ lenganR: [48, 34], kepala: ke(T, 172, 174) * 6 - ke(T, 185.2, 186.5) * 6 }} />
      </>
    }
    depan={<rect x={-400} y={H - 20} width={W + 800} height={200} fill="#0c110e" />}
    gelap={0.1}
    atas={<rect x={0} y={0} width={W} height={H} fill="#0a1812" opacity={0.18} />}
  />
);

void jepit;
void Pergelangan;
void SARI;
void IS;
void KARTO;
void Obor;
void RanjangBesi;
void poseKangDi;
