import React from "react";
import { Dunia, AtapDesa, jepit } from "../sinden/dunia";
import { KangDarman } from "./KangDarman";
import {
  Bambu, BolamGantung, C, DefsKang, Dinding, HujanLayar, JendelaHujan, Kabut, KursiBambu, Kusen, LampuTeras, LangitMalam, LantaiRumah, LemariKaca, Pintu, Pisang,
  RanjangBesi, TaliLantai, Tanah,
} from "./ruang";
import { Berbaring, DITO, H, KANG_MANUSIA, KARTO, Orang, P, Pergelangan, SARI, SARI_TALI, TANAH, W, ke, lerp } from "./umum";
import { T_HANTAM, T_HUJAN_BERHENTI } from "./waktu";

const peluruh = (T: number, t0: number, k = 6) => (T >= t0 ? Math.exp(-(T - t0) * k) : 0);

// Halaman depan rumah malam (dipakai adegan 18b-21).
const Halaman: React.FC<{ t: number; kedip?: number; terang?: number }> = ({ t, kedip = 0, terang = 1 }) => (
  <>
    <DefsKang />
    <LangitMalam terang={terang * 0.05} />
    <Bambu x={120} tinggi={900} t={t} />
    <Bambu x={1750} tinggi={880} t={t} />
    <Bambu x={1840} tinggi={760} t={t} />
    <Kabut t={t} y={TANAH - 50} kuat={0.35} />
    <LampuTeras x={1040} y={250} t={t} kedip={kedip} />
  </>
);

// 18 (366.6-409.2) Malam ketujuh: diseret dari ranjang ke pintu depan; Kang di halaman; "ikhlas" yang palsu
export const A18: React.FC<P> = ({ T, t, f }) => {
  const dalam = T < 378.0;
  if (dalam) {
    const seret = ke(T, 370.6, 377.4);
    const sx = lerp(520, 1990, seret);
    const kamX = Math.max(0, sx - 900);
    return (
      <Dunia
        frame={f}
        kam={{ x: kamX, z: 1.04, getar: seret > 0.02 && seret < 0.98 ? 4 : 0 }}
        belakang={
          <>
            <DefsKang />
            <Dinding x0={-700} x1={4200} warna="#101815" />
            <JendelaHujan x={380} y={250} w={220} h={320} t={t} terang={0.3} />
            <JendelaHujan x={1500} y={240} w={240} h={330} t={t + 1} terang={0.3} />
          </>
        }
        tengah={
          <>
            <LantaiRumah />
            <RanjangBesi x={700} />
            <LemariKaca x={1400} w={300} h={580} />
            <rect x={2060} y={TANAH - 620} width={300} height={620} fill="#0a1713" />
            <rect x={2060} y={TANAH - 620} width={300} height={620} fill={C.neon} opacity={0.14} />
            <TaliLantai pts={[[sx + 190, TANAH + 6], [2300, TANAH - 30], [2700, TANAH - 140]]} tampil={1} tebal={6} />
            {seret < 0.01 ? <Orang spec={SARI_TALI} x={560} y={TANAH - 196} t={t} s={1} arah={1} pose={{ lenganR: [80, 20] }} /> : null}
            <Berbaring spec={SARI_TALI} x={sx} y={TANAH + 22} s={1} t={t} arah={-1} />
            <Orang spec={DITO} x={sx - 360} t={t} s={1.1} arah={1} pose={{ langkah: T * 15, lenganR: [60, 10], lenganL: [60, 10], condong: 12 }} />
          </>
        }
        depan={<rect x={-400} y={H - 30} width={W + 800} height={200} fill="#010201" />}
        cahaya={{ x: 900, y: 700, r: 1000, o: 0.55 }}
        atas={<HujanLayar f={f} kuat={1.1} sudut={6} />}
      />
    );
  }
  const noleh = ke(T, 392.2, 394.2);
  const kencang = ke(T, 400.0, 400.9);
  const huyung = ke(T, 402.6, 403.2) * (1 - ke(T, 404.6, 406));
  const lean = 8 + kencang * 8 + huyung * 8 + Math.sin(T * 31) * kencang * 1.4;
  const mendongak = ke(T, 405.4, 407);
  return (
    <Dunia
      frame={f}
      kam={{ z: 1.02 + ke(T, 378, 409) * 0.08, x: 30, getar: kencang * 3 }}
      belakang={<Halaman t={t} />}
      tengah={
        <>
          <Tanah warna="#0a100b" />
          <rect x={0} y={TANAH + 70} width={W} height={400} fill="#0d0c09" />
          <Orang spec={SARI_TALI} x={330} y={TANAH + 110} t={t} s={1.25} arah={1} pose={{ lenganR: [150, 12], condong: 22, kepala: 10, lenganL: [100, 20] }} />
          <Orang spec={DITO} x={200} y={TANAH + 112} t={t} s={1.2} arah={1} pose={{ lenganR: [40, 10], kepala: 14 }} />
          <KangDarman
            x={1330}
            y={TANAH + 120}
            s={1.0}
            t={t}
            pose={{
              badan: lean,
              miring: lerp(0, 4, noleh) - mendongak * 18,
              tunduk: lerp(8, 0, noleh),
              mata: noleh,
              alis: noleh,
              tangis: noleh,
              pandang: -0.6,
              tali: { ujung: [-880, -250], kendur: 0 },
              lompat: huyung * 0.15,
            }}
          />
        </>
      }
      depan={
        <>
          <Kusen sisi="kiri" lebar={60} />
          <rect x={-400} y={H - 20} width={W + 800} height={200} fill="#010201" />
        </>
      }
      cahaya={{ x: 1200, y: 600, r: 1400, o: 0.4 }}
      atas={<HujanLayar f={f} kuat={T < T_HUJAN_BERHENTI ? 1.2 : 0} sudut={10} />}
    />
  );
};

// 19 (409.2-422.4) Hujan berhenti; tiga lompatan mendekat dalam hening; kedip gelap sebelum hantaman
export const A19: React.FC<P> = ({ T, t, f }) => {
  const hops = [414.5, 417.6, 420.2];
  const langkah = hops.reduce((n, h) => n + ke(T, h, h + 0.5), 0);
  const fase = hops.reduce((m, h) => Math.max(m, T >= h && T < h + 0.5 ? Math.sin(((T - h) / 0.5) * Math.PI) : 0), 0);
  const s = lerp(1.0, 1.9, langkah / 3);
  const x = lerp(1330, 980, langkah / 3);
  const gelapKedip = T > T_HANTAM - 0.12 && T < T_HANTAM - 0.0 ? 1 : 0;
  return (
    <Dunia
      frame={f}
      kam={{ z: 1.1 + langkah * 0.07, x: 40 + langkah * 40, getar: fase * 1.2 }}
      belakang={<Halaman t={t * 0.2} kedip={ke(T, 421.0, 421.4) * 0.8} />}
      tengah={
        <>
          <Tanah warna="#0a100b" />
          <rect x={0} y={TANAH + 70} width={W} height={400} fill="#0d0c09" />
          <Orang spec={SARI_TALI} x={330} y={TANAH + 110} t={t * 0.2} s={1.25} arah={1} pose={{ lenganR: [150, 12], condong: 22, kepala: 10, lenganL: [100, 20] }} />
          <Orang spec={DITO} x={200} y={TANAH + 112} t={t * 0.2} s={1.2} arah={1} pose={{ lenganR: [40, 10], kepala: 14 }} />
          <KangDarman x={x} y={TANAH + 120 + (s - 1) * 60} s={s} t={t * 0.3} pose={{ badan: lerp(8, 2, langkah / 3), miring: 6, tunduk: 0, mata: 1, alis: 1, tangis: 1, lompat: fase * 0.45, tali: { ujung: [(330 - x) / s, -250], kendur: 0.5 } }} />
        </>
      }
      depan={
        <>
          <Kusen sisi="kiri" lebar={60} />
          <rect x={-400} y={H - 20} width={W + 800} height={200} fill="#010201" />
        </>
      }
      cahaya={{ x: 1100, y: 600, r: 1300, o: 0.4 + gelapKedip * 0.6 }}
      gelap={gelapKedip * 0.9}
    />
  );
};

// 20 (422.4-431.9) Hantaman: kain wajah tersobek, wajah menerjang kamera; putih sekejap, gelap, dengung
export const A20: React.FC<P> = ({ T, t, f }) => {
  const u = T - T_HANTAM;
  const tahap = Math.min(1, u / 0.32);
  const s = lerp(2.4, 7.6, tahap * tahap);
  const hantam = u < 0.9;
  const lenyap = ke(T, T_HANTAM + 0.75, T_HANTAM + 1.5);
  const kilat = Math.max(0, 1 - u / 0.11);
  const sesudah = T > T_HANTAM + 1.9;
  const tenang = ke(T, T_HANTAM + 1.9, T_HANTAM + 3.2);
  return (
    <Dunia
      frame={f}
      kam={{ getar: hantam ? 16 * (1 - lenyap) : 0, z: sesudah ? 1.12 : 1.0 }}
      belakang={sesudah ? <Halaman t={t * 0.3} /> : <><DefsKang /><rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#020403" /></>}
      tengah={
        sesudah ? (
          <>
            <Tanah warna="#0a100b" />
            <rect x={0} y={TANAH + 70} width={W} height={400} fill="#0d0c09" />
            <TaliLantai pts={[[600, TANAH + 118], [900, TANAH + 120]]} tampil={tenang} />
            <Orang spec={SARI_TALI} x={760} y={TANAH + 150} t={t} s={1.15} arah={1} pose={{ condong: 36, kepala: 30, lenganR: [60, 80], lenganL: [50, 80] }} />
            <Orang spec={DITO} x={640} y={TANAH + 130} t={t} s={1.1} arah={1} pose={{ condong: 20, kepala: 20, lenganR: [70, 40] }} />
          </>
        ) : (
          <g opacity={1 - lenyap}>
            <KangDarman x={960 + Math.sin(T * 60) * 8} y={470 + 372 * s} s={s} t={t} pose={{ robek: Math.min(1, 0.4 + tahap), mata: 1, alis: -0.8, miring: -3, lenganL: [78, 30], lenganR: [78, 30], lompat: 0, badan: 0 }} />
          </g>
        )
      }
      depan={sesudah ? <rect x={-400} y={H - 20} width={W + 800} height={200} fill="#010201" /> : null}
      cahaya={sesudah ? { x: 760, y: 760, r: 1100, o: 0.62 - tenang * 0.1 } : undefined}
      gelap={sesudah ? 0.35 * (1 - tenang) : 0}
      atas={
        <>
          <rect x={0} y={0} width={W} height={H} fill="#fff" opacity={kilat} />
          <rect x={0} y={0} width={W} height={H} fill="#000" opacity={lenyap * (1 - tenang)} />
          {sesudah ? <HujanLayar f={f} kuat={0.3 * tenang} /> : null}
        </>
      }
    />
  );
};

// 21 (431.9-468) Kenangan "aku pulang cepat ya", Sari melepas tiga simpul
export const A21: React.FC<P> = ({ T, t, f }) => {
  const kenang = ke(T, 435.6, 436.8) * (1 - ke(T, 440.4, 441.8));
  const dekat = ke(T, 444.6, 446.0);
  const simpul = ke(T, 456.2, 457.0) + ke(T, 461.9, 462.6) + ke(T, 463.3, 464.0);
  const jatuh = ke(T, 464.2, 467.0);
  return (
    <Dunia
      frame={f}
      kam={{ z: 1.1, x: 20 }}
      belakang={<Halaman t={t * 0.3} />}
      tengah={
        <>
          <Tanah warna="#0a100b" />
          <rect x={0} y={TANAH + 70} width={W} height={400} fill="#0d0c09" />
          <TaliLantai pts={[[600, TANAH + 118], [1100, TANAH + 128], [1500, TANAH + 118]]} tampil={0.9 * (1 - jatuh * 0.0)} kusut={2} />
          <Orang spec={SARI_TALI} x={760} y={TANAH + 150} t={t} s={1.15} arah={1} pose={{ condong: 36, kepala: 30 + dekat * 10, lenganR: [60, 80], lenganL: [50, 80] }} />
          <Orang spec={DITO} x={620} y={TANAH + 130} t={t} s={1.1} arah={1} pose={{ condong: 20, kepala: 20, lenganR: [70, 40] }} />
        </>
      }
      depan={<rect x={-400} y={H - 20} width={W + 800} height={200} fill="#010201" />}
      cahaya={{ x: 760, y: 760, r: 1100, o: 0.62 }}
      atas={
        <>
          <HujanLayar f={f} kuat={0.25} />
          {/* kenangan hangat: Kang berangkat mengojek */}
          <g opacity={kenang}>
            <circle cx={1330} cy={420} r={330} fill="#1d1208" />
            <circle cx={1330} cy={420} r={330} fill="url(#halo)" opacity={0.7} />
            <clipPath id="kenangCrop"><circle cx={1330} cy={420} r={320} /></clipPath>
            <g clipPath="url(#kenangCrop)">
              <rect x={1000} y={100} width={660} height={640} fill="#3a2a1a" opacity={0.8} />
              <rect x={1000} y={560} width={660} height={200} fill="#2a1d12" />
              <Orang spec={KANG_MANUSIA} x={1330} y={600} t={t} s={0.95} arah={1} pose={{ lenganL: [150, 20] }} />
            </g>
          </g>
          <rect x={0} y={0} width={W} height={H} fill="#000" opacity={0.86 * dekat * (1 - ke(T, 467.0, 468))} />
          <Pergelangan cx={880} cy={560} s={1.1} lilit={3} simpul={simpul} jatuh={jatuh} o={dekat * (1 - ke(T, 467.0, 468))} />
        </>
      }
    />
  );
};

// 22 (468-490.4) Kain jatuh: wajah suami yang lelah; ia mengangguk, berbalik, berjalan pergi dan lenyap
export const A22: React.FC<P> = ({ T, t, f }) => {
  const lepas = ke(T, 469.6, 471.2);
  const nod = Math.sin(ke(T, 480.4, 481.6) * Math.PI) * 6;
  const pergi = ke(T, 484.0, 490.0);
  const samping = T > 482.8;
  const kx = samping ? lerp(1330, 2200, pergi) : 1330;
  const bob = samping ? Math.abs(Math.sin(T * 5)) * 0.12 : 0;
  return (
    <Dunia
      frame={f}
      kam={{ z: 1.02 + ke(T, 468, 478) * 0.05, x: 40 }}
      belakang={<Halaman t={t * 0.4} />}
      tengah={
        <>
          <Tanah warna="#0a100b" />
          <rect x={0} y={TANAH + 70} width={W} height={400} fill="#0d0c09" />
          <TaliLantai pts={[[420, TANAH + 100], [1050, TANAH + 112]]} tampil={1 - ke(T, 470, 471.5) * 0.0} kusut={2} />
          <g opacity={1 - ke(T, 486.0, 489.6)}>
            <KangDarman x={kx} y={TANAH + 120} s={1.0} t={t * 0.8} pose={{ hadap: samping ? "samping" : "depan", lepas, miring: 4 - nod * 0.4, tunduk: 8 - lepas * 4 + nod, badan: samping ? 3 : 0, lompat: bob, mata: 0.4 }} />
          </g>
          <Orang spec={SARI_TALI} x={420} y={TANAH + 150} t={t} s={1.15} arah={1} pose={{ condong: 12 }} />
          <Orang spec={DITO} x={540} y={TANAH + 130} t={t} s={1.1} arah={1} pose={{ lenganR: [20, 10] }} />
          <Kabut t={t * 1.4} y={TANAH + 60} kuat={0.18 + pergi * 0.35} />
        </>
      }
      depan={<><Kusen sisi="kanan" lebar={90} /><rect x={-400} y={H - 20} width={W + 800} height={200} fill="#010201" /></>}
      cahaya={{ x: 1300, y: 600, r: 1500, o: 0.38 - lepas * 0.1 }}
      atas={<HujanLayar f={f} kuat={Math.max(0, 0.3 - ke(T, 468, 486) * 0.3)} />}
    />
  );
};

// 23 (490.4-505) Pagi: Mbah Karto membakar tali; Dito bertanya
export const A23: React.FC<P> = ({ T, t, f }) => (
  <Dunia
    frame={f}
    kam={{ x: lerp(-30, 40, ke(T, 490.4, 505)), z: 1.1 }}
    belakang={
      <>
        <DefsKang />
        <rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#7d8c84" />
        <rect x={-900} y={-400} width={W + 1800} height={600} fill="#4b5a53" opacity={0.6} />
        <AtapDesa x0={-600} x1={2600} warna="#35433c" skala={0.9} benih={4} jendela={0} />
        <Bambu x={150} tinggi={820} warna="#2b3832" t={t} />
        <Bambu x={1790} tinggi={760} warna="#2b3832" t={t} />
        <Kabut t={t} y={TANAH - 30} kuat={0.55} />
      </>
    }
    tengah={
      <>
        <Tanah warna="#252d26" atas="#37433a" />
        <rect x={0} y={TANAH + 50} width={W} height={400} fill="#2f2f27" />
        <Orang spec={KARTO} x={1050} y={TANAH + 90} t={t} s={1.2} arah={1} pose={{ condong: 22, lenganR: [60, 50], kepala: 14 }} />
        <ellipse cx={1250} cy={TANAH + 112} rx={46} ry={12} fill="#1a120b" />
        <path d={`M 1214 ${TANAH + 108} Q ${1250 + Math.sin(t * 9) * 6} ${TANAH + 40 - Math.sin(t * 7) * 6} 1286 ${TANAH + 108} Z`} fill="#ff9a2e" />
        <path d={`M 1230 ${TANAH + 108} Q ${1250 + Math.sin(t * 11) * 4} ${TANAH + 66} 1270 ${TANAH + 108} Z`} fill="#ffe08a" />
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={1250 + Math.sin(t * 1.3 + i) * 16 + i * 4} cy={TANAH + 20 - ((t * 36 + i * 24) % 150)} rx={9 + i} ry={6 + i} fill="#c9d3cc" opacity={0.25 * (1 - ((t * 36 + i * 24) % 150) / 150)} />)}
        <Orang spec={SARI} x={640} y={TANAH + 90} t={t} s={1.15} arah={1} pose={{ lenganR: ke(T, 497.8, 499.2) > 0.2 ? [60, 60] : [10, 10], kepala: 8 }} />
        <Orang spec={DITO} x={780} y={TANAH + 90} t={t} s={1.1} arah={-1} pose={{ kepala: -6, lenganR: [10, 10] }} />
      </>
    }
    depan={<rect x={-400} y={H - 20} width={W + 800} height={200} fill="#0c110e" />}
    gelap={0.06}
    atas={<rect x={0} y={0} width={W} height={H} fill="#0a1812" opacity={0.14} />}
  />
);

// 24 (505-523.4) Malam Jumat: bekas lilitan memutih dan menghangat, seperti digenggam lalu dilepas
export const A24: React.FC<P> = ({ T, t, f }) => {
  const pucat = ke(T, 508.4, 511.4);
  const genggam = ke(T, 516.2, 517.8) * (1 - ke(T, 519.4, 521.4));
  const kam = ke(T, 505, 523);
  return (
    <Dunia
      frame={f}
      kam={{ z: 1 + kam * 0.05 }}
      belakang={<><DefsKang /><rect x={-900} y={-400} width={W + 1800} height={H + 800} fill="#040605" /><JendelaHujan x={1400} y={160} w={300} h={380} t={t} terang={0.2} /></>}
      tengah={null}
      atas={
        <>
          <Pergelangan cx={900} cy={600} s={1.25} lilit={0} pucat={pucat} hangat={0.55 * pucat + 0.3 * genggam} denyut={t * 1.4} />
          {pucat > 0 ? (
            <g transform="translate(900 600) scale(1.25)" opacity={pucat * (0.7 + 0.3 * Math.sin(t * 1.4))}>
              {[-70, -26, 18].map((x, i) => <path key={i} d={`M ${x} -84 C ${x + 24} -40 ${x + 24} 40 ${x} 90`} stroke="#f1e9d9" strokeWidth={7} fill="none" opacity={0.55} />)}
            </g>
          ) : null}
          {genggam > 0 ? (
            <g opacity={genggam * 0.14} transform="translate(900 600) scale(1.25)">
              <path d="M -140 -120 C -60 -150 60 -150 150 -100 C 190 -40 190 40 150 100 C 60 150 -60 150 -140 120 C -170 60 -170 -60 -140 -120 Z" fill="#cfe9de" />
              {[-90, -45, 0, 45, 90].map((y, i) => <rect key={i} x={-190} y={y - 16} width={110} height={30} rx={15} fill="#cfe9de" />)}
            </g>
          ) : null}
          <HujanLayar f={f} kuat={0.08} />
        </>
      }
    />
  );
};

void jepit;
void BolamGantung;
void KursiBambu;
void LemariKaca;
void Pintu;
void Pisang;
void RanjangBesi;
void SARI;
void peluruh;
