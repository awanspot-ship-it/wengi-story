import React from "react";
import { Siluet } from "../../../characters/siluet/Siluet";
import { Bulan, H, Kabut, TANAH, W } from "../../../characters/siluet/latar";
import type { PotonganMusik } from "../musik";
import { gelapRect, ki, kam, lerp, piece } from "../tali/cerita";
import { KelirKidung, PohonRindang, RakBenang, SIL } from "./aset";
import { AlatTenun, ApiTangan, DARSONO, Desa, RIZKI, WARGA_K, kepalaY, syut } from "./cerita1";
import { Jembatan, JalanTanah, KebunJati, Koin, MERAH, MotorBertiga, PAMAN, KARTO, Rebah, DindingGudang, SungaiBenang, Tas, Terlilit, USTAZ } from "./aset45";
export { NASKAH4, UCAPAN4 } from "./data4";

// "Kidung Penenun Nyawa" Bagian 4 "Kejar-Kejaran" (FIKSI). T = detik berkas VO (public/kidung/vo4-final-v1.wav) + OFS4.
// Klimaks: kentongan memanggil pulang, Pak Karto jadi korban pertama, Pak Darsono kabur membawa emas dikejar benang merah.
// Jumpscare (suara termotivasi): tepat di tengah jembatan bambu papan patah dan benang menjerat kaki. Kata "Tek." dibisukan.
export const OFS4 = 1.2;
export const T_HANTAM4 = 159.5;
export const T_BERHENTI4 = 157.1; // "...di tengah.": semua latar mati, hening menjelang hantaman
export const AKHIR_KIDUNG4 = 210.9;
export const BATAS_K4 = [15.2, 25.0, 32.5, 64.8, 99.0, 149.7, 196.5];
export const BISU_TEK4: [number, number] = [158.0, 158.7]; // T: "Tek." dibisukan dari audio

// ---------- adegan ----------
// 1.2-14.9: malam itu juga, motor tua melaju di jalan tanah, tiga penumpang, bulan di belakang pepohonan jati.
const Sc1 = (t: number) => (
  <g transform={syut(t, [[0, 1.0, 960, 640, 0.08], [3.2, 2.0, 640, 640, 0.1, 0, 0], [6.4, 3.4, 560, TANAH - 230, 0.15], [10.8, 1.5, 760, 640, 0.1], [13.0, 3.0, 700, TANAH - 120, 0.2]], 15.2)}>
    <KelirKidung nada="nila" cx={0.75} cy={0.2} />
    <Bulan x={1500} y={220} r={60} warna="#d8dcea" />
    <KebunJati t={t} v={760} />
    <JalanTanah t={t} v={760} />
    <MotorBertiga x={700} t={t} />
    <Kabut t={t} kuat={0.16} warna="#8a9ac8" />
    {gelapRect(0.14)}
  </g>
);

// 15.7-25.0: sebelas kilometer, gelap, jalan berbatu; kentongan makin dekat. Lampu desa tampak di kejauhan.
const Sc2 = (t: number) => (
  <g transform={syut(t, [[15.2, 3.0, 640, TANAH - 120, 0.1], [17.2, 1.6, 760, 640, 0.1], [18.6, 3.0, 560, TANAH - 230, 0.15], [21.2, 1.2, 960, 620, 0.2]], 25.0)}>
    <KelirKidung nada="nila" cx={0.5} cy={0.2} />
    <KebunJati t={t + 20} v={820} />
    <JalanTanah t={t + 20} v={820} />
    {[1500, 1580, 1660].map((x, i) => <rect key={x} x={x} y={TANAH - 130 + i * 8} width={22} height={18} fill="#ffcf7a" opacity={0.2 + 0.6 * ki(t, 19 + i * 0.7, 24.5)} />)}
    <MotorBertiga x={700} t={t} />
    <Kabut t={t} kuat={0.18} warna="#8a9ac8" />
    {gelapRect(0.16)}
  </g>
);

// 25.3-32.5: Desa Karangjati; warga berkerumun di depan gudang tenun, obor, wajah pucat, tak ada yang berani masuk.
const Sc3 = (t: number) => (
  <g transform={syut(t, [[25.0, 1.15, 960, 640, 0.15], [28.5, 2.4, 1260, 660, 0.12], [30.7, 3.2, 1260, kepalaY(TANAH + 6, 1, 1) + 40, 0.2]], 32.5)}>
    <Desa t={t} malam gudang={1340} gudangTerang={0.5 + 0.1 * Math.sin(t * 6)} joglo={520} />
    {WARGA_K.concat(WARGA_K).map((sp, i) => (
      <Siluet key={i} spec={sp} x={900 + i * 62 + (i % 2) * 20} y={TANAH + 6 + (i % 3) * 8} s={0.9} arah={1} hidup={t + i} pose={{ kepala: 14 + (i % 3) * 4, lenganR: [i % 2 ? 50 : 8, 30] }} />
    ))}
    {[860, 1140].map((x) => <g key={x}><rect x={x - 4} y={TANAH - 160} width={8} height={160} fill="#1a0e0a" /><ApiTangan x={x} y={TANAH - 176} r={110} t={t} /></g>)}
    {gelapRect(0.14)}
  </g>
);

// 32.7-49.0: di dalam gudang, Pak Karto duduk kaku di depan alat tenun, tubuhnya dililit benang merah dari kaki sampai leher.
const Sc4 = (t: number) => (
  <g transform={syut(t, [[32.5, 1.3, 960, 620, 0.1], [37.9, 2.8, 960, TANAH - 220, 0.15], [41.1, 2.6, 1000, TANAH - 150, 0.2], [44.5, 3.4, 1000, kepalaY(TANAH + 56, 1, 1) + 30, 0.2], [47.8, 1.5, 960, 600, 0.2]], 49.4)}>
    <DindingGudang t={t} />
    <AlatTenun x={760} s={1.1} t={t} torak={0.5} gerak={0} />
    <rect x={1260} y={TANAH - 60} width={150} height={60} fill={SIL} />
    <Terlilit spec={KARTO} x={1000} t={t} lilit={ki(t, 41.1, 44.5)} kepala={22} />
    <SungaiBenang t={t} x0={1000} x1={1180} y={TANAH + 10} p={ki(t, 41.1, 45)} n={6} tebal={3} />
    {gelapRect(0.12)}
  </g>
);

// 49.8-64.5: Ustaz Ahmad menatap alat tenun, "Dia mulai menagih", Rizki tersadar: "Bapak mana?" Tak ada yang tahu.
const Sc5 = (t: number) => {
  const sadar = ki(t, 60.0, 61.2);
  return (
    <g transform={syut(t, [[49.4, 1.5, 960, 600, 0.1], [52.6, 3.0, 800, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.15], [60.0, 3.0, 1080, kepalaY(TANAH + 6, 1, 0.84) + 40, 0.2], [63.5, 1.4, 960, 600, 0.2, 0, 0]], 64.8)}>
      <DindingGudang t={t} />
      <AlatTenun x={600} s={1.0} t={t} torak={0.5} gerak={0} />
      <Siluet spec={USTAZ} x={820} y={TANAH + 6} hidup={t} pose={{ kepala: 14, lenganR: [30 + 20 * ki(t, 52.6, 54), 40], lenganL: [20, 20] }} />
      <Siluet spec={RIZKI} x={1100} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: 16 - 18 * sadar, condong: -6 * sadar, lenganL: [20, 30] }} />
      <Siluet spec={PAMAN} x={1260} y={TANAH + 6} arah={-1} hidup={t + 1} pose={{ kepala: 10, lenganR: [24, 30] }} />
      <Terlilit spec={KARTO} x={1480} t={t} lilit={1} kepala={22} />
      {gelapRect(0.14 + 0.1 * ki(t, 55, 60))}
    </g>
  );
};

// 65.2-74.3: bunyi pecah dari belakang rumah besar, pintu belakang terbanting, bayangan berlari keluar: Pak Darsono.
const Sc6 = (t: number) => {
  const x = piece(t, [[65.0, 1200], [69.3, 1200], [70.6, 1200], [73.2, 560]]);
  const buka = ki(t, 69.3, 69.6);
  return (
    <g transform={syut(t, [[64.8, 1.3, 960, 620, 0.1], [69.2, 2.6, 1100, 640, 0.15], [71.0, 1.5, 900, 640, 0.15], [73.3, 3.0, 640, kepalaY(TANAH + 6, 1, 1) + 40, 0.15]], 74.5)}>
      <Desa t={t} malam joglo={1250} />
      <rect x={1230} y={TANAH - 150} width={70} height={150} fill="#050308" />
      <rect x={1230} y={TANAH - 150} width={70 * (1 - buka)} height={150} fill="#1a0c10" />
      <rect x={1040} y={TANAH - 200} width={80} height={60} fill="#ffcf7a" opacity={0.4 * ki(t, 66.6, 68.2) * (1 - ki(t, 68.6, 69))} />
      {t > 70.6 ? <Siluet spec={DARSONO} x={x} y={TANAH + 6} arah={-1} hidup={undefined} pose={{ langkah: t * 8, condong: 14, kepala: 8 }} /> : null}
      <Kabut t={t} kuat={0.14} warna="#8a9ac8" />
      {gelapRect(0.16)}
    </g>
  );
};

// 74.7-88.9: Pak Darsono dari dekat: jas kusut, wajah basah keringat, tas kulit; benang merah merambat naik di kedua lengannya.
const Sc7 = (t: number) => {
  const lilit = ki(t, 80.9, 86);
  return (
    <g transform={syut(t, [[74.5, 2.6, 960, kepalaY(TANAH + 6, 1, 1) + 90, 0.12], [77.8, 3.0, 1080, TANAH - 90, 0.15], [80.9, 3.4, 840, TANAH - 220, 0.15], [83.2, 3.2, 840, TANAH - 220, 0.2], [86.7, 1.6, 960, 640, 0.1]], 89.0)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.3} />
      <Desa t={t} malam joglo={1450} />
      <Siluet spec={DARSONO} x={900} y={TANAH + 6} hidup={t} pose={{ condong: 10, kepala: 16, lenganR: [16, 40], lenganL: [36, 40] }} />
      <Tas x={1010} y={TANAH + 6} s={0.9} buka={0.4} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${760 + i * 6} ${TANAH - 40} C ${790 + i * 6} ${TANAH - 120 - lilit * 140} ${860} ${TANAH - 160 - lilit * 200 + i * 10} ${880 + i * 10} ${TANAH - 220 - lilit * 220}`} stroke={MERAH} strokeWidth={5} fill="none" strokeDasharray={`${360 * lilit} 600`} opacity={lilit > 0 ? 0.9 : 0} />)}
      {t >= 86.7 ? <Siluet spec={RIZKI} x={380} y={TANAH + 6} hidup={t} pose={{ kepala: 6, lenganR: [20 + 50 * ki(t, 86.8, 88), 30] }} /> : null}
      {gelapRect(0.18)}
    </g>
  );
};

// 89.4-99.3: Darsono menoleh, matanya mata orang ketakutan; "Jangan dekati Bapak! Dia sudah datang!" lalu berlari ke pematang.
const Sc8 = (t: number) => {
  const lari = ki(t, 98.6, 99.4);
  return (
    <g transform={syut(t, [[89.0, 1.7, 900, 620, 0.1], [91.3, 3.8, 820, kepalaY(TANAH + 6, 1, 1) + 20, 0.15], [93.8, 3.8, 820, kepalaY(TANAH + 6, 1, 1) + 20, 0.2], [96.0, 1.7, 760, 620, 0.1], [98.5, 1.3, 960, 620, 0.2]], 99.0)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.3} />
      <Desa t={t} malam joglo={1450} />
      <Siluet spec={DARSONO} x={lerp(860, 1120, lari)} y={TANAH + 6} arah={lari > 0.1 ? 1 : -1} hidup={t} pose={{ langkah: lari > 0.1 ? t * 9 : undefined, condong: 8 + 8 * lari, kepala: 6 - 8 * ki(t, 91.3, 92.4), lenganR: [30, 50], lenganL: [30, 50] }} />
      <Siluet spec={RIZKI} x={420} y={TANAH + 6} hidup={t} pose={{ kepala: 6, lenganR: [60, 40] }} />
      {gelapRect(0.18)}
    </g>
  );
};

// 99.3-116.2: dari gudang, sesuatu mengejar: ratusan benang merah mengalir di tanah, di antara kaki warga yang menjerit.
const Sc9 = (t: number) => {
  const p = ki(t, 101.6, 108);
  return (
    <g transform={syut(t, [[99.0, 1.2, 1100, 640, 0.1], [101.6, 2.2, 560, TANAH - 40, 0.1, 500, 0], [105.0, 3.2, 1100, TANAH - 30, 0.1, 100, 0], [108.0, 1.3, 1260, 640, 0.1], [113.2, 1.15, 1000, 640, 0.1]], 116.5)}>
      <Desa t={t} malam gudang={380} gudangTerang={0.7} joglo={1600} />
      <SungaiBenang t={t} x0={420} x1={1900} y={TANAH + 46} p={p} n={18} tebal={5} />
      {WARGA_K.concat(WARGA_K).map((sp, i) => {
        const lari = ki(t, 104 + i * 0.3, 108);
        return <Siluet key={i} spec={sp} x={lerp(760 + i * 70, 1500 + i * 60, lari)} y={TANAH + 6 + (i % 3) * 8} s={0.9} arah={1} hidup={lari > 0.05 ? undefined : t + i} pose={lari > 0.05 ? { langkah: t * 8 + i, condong: 12 } : { kepala: 10, lenganR: [70, 30], lenganL: [70, 30] }} />;
      })}
      <Siluet spec={DARSONO} x={lerp(1400, 1900, ki(t, 99.4, 104))} y={TANAH + 6} hidup={undefined} pose={{ langkah: t * 9, condong: 14 }} />
      {gelapRect(0.16)}
    </g>
  );
};

// 116.2-133: "Kejar dia!" Paman Fajar menggas motor, mereka melesat menembus kebun jati; lampu motor menyorot punggung Darsono yang tersandung.
const Sc10 = (t: number) => {
  const dx = 1280 + Math.sin(t * 2.4) * 40;
  return (
    <g transform={syut(t, [[116.5, 1.4, 960, 640, 0.1], [119.2, 2.6, 520, TANAH - 150, 0.15], [123.1, 1.5, 840, 640, 0.1], [127.3, 2.4, 1120, kepalaY(TANAH + 6, 1, 1) + 90, 0.15], [132.9, 3.0, 1180, TANAH - 40, 0.15, 0, 0]], 133.1, 1.4)}>
      <KelirKidung nada="nila" cx={0.6} cy={0.2} />
      <KebunJati t={t + 40} v={1500} />
      <JalanTanah t={t + 40} v={1500} />
      <MotorBertiga x={520} t={t} getar={2} />
      <Siluet spec={DARSONO} x={dx} y={TANAH + 6} arah={1} hidup={undefined} pose={{ langkah: t * 10, condong: 14, kepala: 10 }} />
      <Tas x={dx + 70} y={TANAH - 70 + Math.sin(t * 10) * 18} s={0.7} />
      <SungaiBenang t={t} x0={-200} x1={dx - 70} y={TANAH + 40} p={ki(t, 127, 133)} n={12} tebal={4} />
      {gelapRect(0.14)}
    </g>
  );
};

// 133-149.7: Darsono membuang tas, emas berhamburan, benang melilit setiap keping lalu menyatu jadi gumpalan merah yang membengkak.
const Sc11 = (t: number) => {
  const lilit = ki(t, 141.5, 146.4);
  const gumpal = ki(t, 146.6, 149.4);
  return (
    <g transform={syut(t, [[133.0, 1.3, 1000, 640, 0.1], [136.0, 2.4, 1000, TANAH - 60, 0.1], [138.7, 3.4, 1000, TANAH - 30, 0.1], [141.5, 3.4, 980, TANAH - 30, 0.1], [146.5, 1.5, 1060, 640, 0.3]], 150.0)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.2} />
      <KebunJati t={t} v={300} />
      <JalanTanah t={t} v={300} />
      <Siluet spec={DARSONO} x={lerp(700, 460, ki(t, 133, 138))} y={TANAH + 6} hidup={undefined} pose={t < 136 ? { langkah: t * 10, condong: 14, kepala: 12 } : { condong: 12 + 6 * ki(t, 136, 138.5), kepala: 12, lenganR: [20 + 120 * Math.sin(ki(t, 136, 138.5) * Math.PI), 30], lenganL: [30, 30] }} />
      {Array.from({ length: 14 }, (_, i) => {
        const l = ki(t, 136.6 + i * 0.05, 138.8);
        return <Koin key={i} x={lerp(520, 640 + i * 70, l)} y={TANAH + 20 + (i % 4) * 22 - 90 * Math.sin(l * Math.PI) * (1 - 0.3 * (i % 3))} terlilit={lilit * (i % 3 === 2 ? 0.6 : 1)} t={t} />;
      })}
      <SungaiBenang t={t} x0={-100} x1={1900} y={TANAH + 50} p={ki(t, 141.5, 146)} n={12} tebal={4} />
      {gumpal > 0 ? <ellipse cx={1100} cy={TANAH - 40} rx={50 + 240 * gumpal} ry={30 + 150 * gumpal} fill="#6a0c14" stroke={MERAH} strokeWidth={5} opacity={0.9} /> : null}
      {gelapRect(0.18)}
    </g>
  );
};

// 150-157.2: di ujung pematang, jembatan bambu; Darsono menyeberang, papan berderak, tepat di tengah... hening.
const Sc12 = (t: number) => {
  const x = piece(t, [[149.7, 300], [152.7, 700], [154.5, 960], [157.1, 960]]);
  return (
    <g transform={syut(t, [[149.7, 1.2, 700, 620, 0.12], [152.7, 2.0, 840, TANAH - 120, 0.1], [154.5, 2.6, 960, TANAH - 40, 0.1], [156.0, 1.8, 960, 640, 0.3]], T_HANTAM4, 0.5)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.15} />
      <Bulan x={1560} y={190} r={52} warna="#d8dcea" />
      <PohonRindang x={120} s={1.0} warna="#05040a" t={t} />
      <Jembatan t={t} />
      <Siluet spec={DARSONO} x={x} y={TANAH - 10} hidup={undefined} pose={{ langkah: t < 156.2 ? t * 5 : undefined, condong: 10, kepala: 14, lenganR: t < 156.2 ? undefined : [30, 30], lenganL: t < 156.2 ? undefined : [30, 30] }} />
      {gelapRect(0.2 + 0.2 * ki(t, 155.5, 157.5))}
    </g>
  );
};

// ---------- koreografi akhir jembatan (arah layar: pengejaran bergerak ke KANAN) ----------
// Rizki dan motor ada di KIRI layar, Darsono di KANAN. Benang menjerat pergelangan kakinya dari arah KANAN (gelap di depan) sehingga ia terpeleset,
// terlentang, kepala dan tangan menghadap Rizki (kiri), lalu diseret MUNDUR menjauhi Rizki ke kanan. Rizki berlari dari kiri, mendarat di sisi
// kepala ayahnya (kiri), menggenggam kedua tangannya dan menarik ke kiri; benang menarik ke kanan.
const mulaiRebah = (u: number) => ki(u, 0.1, 0.45); // 0 = berdiri, 1 = terlentang (diputar -90 derajat di titik kaki)
const xDarsono = (T: number) => {
  if (T < T_HANTAM4) return 960;
  if (T < 161.9) return lerp(960, 1010, ki(T, T_HANTAM4, 161.9));
  if (T < 167.7) return lerp(1010, 1400, Math.pow(ki(T, 161.9, 167.7), 1.4));
  if (T < 171.2) return lerp(1400, 1440, ki(T, 167.7, 171.2));
  if (T < 194.4) return lerp(1440, 1540, ki(T, 171.2, 194.4)) + Math.sin(T * 5) * 5;
  return lerp(1540, 3600, Math.pow(ki(T, 194.4, 200.6), 1.6));
};
const XD_Y = TANAH - 30; // pivot kaki saat terlentang
const motorX = (T: number) => lerp(-420, 150, ki(T, 167.2, 168.7));
const T_LONCAT = 168.3; // Rizki melompat turun dari motor yang masih melaju
const T_LARI = 168.9; // mendarat dan berlari ke ayahnya
const T_DARAT = 170.9; // tiba di sisi kepala ayahnya (kiri) dan mulai menarik
const xRizkiTarik = (T: number) => xDarsono(T) - 425 + Math.sin(T * 7) * 6 * ki(T, 171, 172);

// Posisi dan gaya Rizki sepanjang T 167.2..210 (satu sumber agar semua adegan konsisten).
const RizkiAdegan: React.FC<{ T: number }> = ({ T }) => {
  const mx = motorX(T);
  if (T < T_LONCAT) return null; // masih duduk di motor (digambar oleh MotorBertiga)
  if (T < T_LARI) {
    const p = ki(T, T_LONCAT, T_LARI);
    const sx = mx - 34;
    return <Siluet spec={RIZKI} x={lerp(sx, 330, p)} y={lerp(TANAH - 100 + 150 * 0.84 * 0.84, TANAH + 6, p * p) - 150 * Math.sin(p * Math.PI)} s={lerp(0.84, 1.0, ki(p, 0, 0.5))} pose={{ condong: 30 - 40 * p, kepala: 8, lenganL: [110, 20], lenganR: [110, 20] }} />;
  }
  if (T < T_DARAT) {
    const x = lerp(330, xRizkiTarik(T_DARAT), ki(T, T_LARI, T_DARAT));
    return <Siluet spec={RIZKI} x={x} y={TANAH + 6} hidup={undefined} pose={{ langkah: T * 14, condong: 16, kepala: 10 }} />;
  }
  const jatuh = T >= 194.6 ? ki(T, 194.6, 195.4) : 0; // jatuh ke belakang (kiri) setelah genggaman dilepas
  const x = xRizkiTarik(Math.min(T, 194.6)) - 90 * jatuh;
  return (
    <g transform={`translate(${x} ${TANAH + 6}) rotate(${-70 * jatuh}) translate(${-x} ${-(TANAH + 6)})`}>
      <Siluet spec={RIZKI} x={x} y={TANAH + 6} arah={1} hidup={undefined} pose={T < 194.6 ? { condong: 52 + Math.sin(T * 9) * 7, kepala: 6, lenganL: [42, 6], lenganR: [42, 6] } : { condong: 10, kepala: 14, lenganL: [95, 20], lenganR: [95, 20] }} />
    </g>
  );
};

// HANTAMAN: papan bambu patah tepat di tengah, benang merah menyambar dari kegelapan di depan (kanan) dan menjerat pergelangan kaki Darsono;
// kakinya tertarik ke depan sehingga ia terpeleset jatuh terlentang.
const SceHit = (t: number) => {
  const u = t - T_HANTAM4;
  const amp = 30 * Math.exp(-u * 5) + 1;
  const gx = Math.sin(u * 120) * amp;
  const gy = Math.cos(u * 100) * amp * 0.7;
  const patah = ki(u, 0, 0.35);
  const sambar = ki(u, 0.02, 0.22);
  const rb = mulaiRebah(u);
  const xd = xDarsono(t);
  return (
    <g transform={kam(1.25 + 0.14 * Math.exp(-u * 4), 1020 + gx, 700 + gy)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.15} />
      <Jembatan t={t} patah={patah} />
      <path d={`M ${xd + 10} ${XD_Y + 20} L ${xd + 10 + 1400 * sambar} ${XD_Y + 36}`} stroke={MERAH} strokeWidth={8} fill="none" opacity={sambar} />
      <SungaiBenang t={t} x0={xd + 20} x1={xd + 1400} y={XD_Y + 26} p={sambar} n={7} tebal={4} />
      {rb < 0.02 ? (
        <Siluet spec={DARSONO} x={xd} y={TANAH - 10 + 24 * patah} hidup={undefined} pose={{ condong: -10 * patah, kepala: -10, lenganR: [60, 30], lenganL: [60, 30] }} />
      ) : (
        <Rebah spec={DARSONO} x={xd} y={lerp(TANAH - 10, XD_Y, rb)} kepala={-16} sudut={-90 * rb} tangan={[lerp(60, 165, rb), 15]} />
      )}
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#fff0c8" opacity={0.4 * Math.exp(-u * 12)} />
      {gelapRect(0.14)}
    </g>
  );
};

// 162.3-167.7: terlentang di jembatan, pergelangan kaki terjerat benang dari kanan, diseret MUNDUR ke kanan (kepala dan tangan menghadap kiri, jari mencakar papan).
const Sc13 = (t: number) => {
  const xd = xDarsono(t);
  const kejang = Math.sin(t * 17) * 3;
  return (
    <g transform={syut(t, [[161.9, 1.4, xd - 120, 680, 0.1], [164.3, 3.0, xd - 10, TANAH - 120, 0.1], [165.9, 1.6, xd - 200, 660, 0.25]], 168.0, 1.0)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.15} />
      <Jembatan t={t} patah={0.8} />
      <SungaiBenang t={t} x0={xd + 16} x1={xd + 1500} y={XD_Y + 28} p={1} n={8} tebal={4} />
      <path d={`M ${xd + 12} ${XD_Y + 24} L ${xd + 1500} ${XD_Y + 40}`} stroke={MERAH} strokeWidth={8} fill="none" />
      <Rebah spec={DARSONO} x={xd} y={XD_Y + kejang} kepala={-16} sudut={-90} tangan={[165, 15]} />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={xd - 250 - i * 40 + ((t * 60) % 40)} y={TANAH - 12 - (i % 2) * 3} width={14} height={4} fill="#3a2418" opacity={0.7} />)}
      {gelapRect(0.14)}
    </g>
  );
};

// 167.8-181.7: motor tiba dari kiri, Rizki melompat turun sebelum berhenti, berlari ke kanan, tiba di sisi kepala ayahnya dan menggenggam kedua
// tangannya, menarik ke kiri sekuat tenaga; benang menarik ke kanan. Close-up genggaman tangan yang menegang.
const Sc14 = (t: number) => {
  const xd = xDarsono(t);
  const kamera = syut(t, [
    [167.8, 1.25, 420, 680, 0.1],
    [168.3, 1.6, 520, 680, 0.1, 160, 0],
    [169.6, 1.5, 800, 670, 0.15, 300, 0],
    [170.9, 1.9, xd - 330, 660, 0.15],
    [175.3, 1.8, xd - 330, 670, 0.1],
    [177.0, 2.6, xd - 400, TANAH - 100, 0.15],
    [179.2, 1.8, xd - 330, 670, 0.15],
  ], 181.7, 1.1);
  const tegang = ki(t, 170.9, 171.9);
  return (
    <g transform={kamera}>
      <KelirKidung nada="nila" cx={0.5} cy={0.15} />
      <Jembatan t={t} patah={0.8} />
      <MotorBertiga x={motorX(t)} t={t} lampu={0.9} getar={t < 168.7 ? 1 : 0} tanpaRizki={t >= T_LONCAT} putar={t < 168.7 ? t * 900 : 168.7 * 900} />
      <SungaiBenang t={t} x0={xd + 16} x1={xd + 1500} y={XD_Y + 28} p={1} n={8} tebal={4} />
      <path d={`M ${xd + 12} ${XD_Y + 24} L ${xd + 1500} ${XD_Y + 40}`} stroke={MERAH} strokeWidth={8} fill="none" />
      <Rebah spec={DARSONO} x={xd} y={XD_Y} kepala={-16 - 6 * tegang} sudut={-90} tangan={[165, 15]} />
      <RizkiAdegan T={t} />
      {gelapRect(0.14)}
    </g>
  );
};

// 181.8-196.5: mata ayahnya melembut (kepala terangkat menatap Rizki), seperti melihat Bu Ratih; "Maafkan Bapak"; ia membuka genggamannya sendiri,
// Rizki terjengkang ke kiri dan Darsono meluncur cepat ke kanan ditarik benang ke dalam gelap.
const Sc15 = (t: number) => {
  const xd = xDarsono(t);
  const angkat = ki(t, 181.9, 184.4);
  const kamera = syut(t, [
    [181.7, 3.0, xd - 330, TANAH - 80, 0.1],
    [185.0, 1.9, xd - 330, 660, 0.12],
    [188.0, 3.2, xd - 350, TANAH - 100, 0.1],
    [190.7, 3.6, xd - 330, TANAH - 60, 0.1],
    [194.2, 1.6, xd - 330, 660, 0.1],
  ], 196.7, 0.8);
  return (
    <g transform={kamera}>
      <KelirKidung nada="nila" cx={0.5} cy={0.15} />
      <Jembatan t={t} patah={0.8} />
      <SungaiBenang t={t} x0={xd + 16} x1={xd + 1500} y={XD_Y + 28} p={1} n={8} tebal={4} />
      <path d={`M ${xd + 12} ${XD_Y + 24} L ${xd + 1500} ${XD_Y + 40}`} stroke={MERAH} strokeWidth={8} fill="none" />
      <Rebah spec={DARSONO} x={xd} y={XD_Y} kepala={-16 - 22 * angkat} sudut={-90} tangan={[t < 194.4 ? 165 : 150, 15]} />
      <RizkiAdegan T={t} />
      {t > 188 && t < 190.9 ? <g opacity={0.3 * ki(t, 188, 189) * (1 - ki(t, 190.1, 190.9))}><Siluet spec={{ rambut: "kerudung", rok: true, warna: "#8a9ac8" }} x={xRizkiTarik(t) - 90} y={TANAH + 6} s={1.1} arah={1} pose={{ kepala: 6, lenganL: [30, 40], lenganR: [30, 40] }} /></g> : null}
      {gelapRect(0.16)}
    </g>
  );
};

// 196.7-210.9: Darsono lenyap ke gelap di kanan; Rizki berlutut dan menjerit, Ustaz Ahmad berlari dari kiri menahan bahunya: "Ikuti dia!"
const Sc16 = (t: number) => {
  const xd = xDarsono(t);
  const berlutut = ki(t, 196.7, 198);
  const bangun = ki(t, 205.4, 207.2);
  const xr = xRizkiTarik(194.6) - 90;
  const xu = lerp(-200, xr - 90, ki(t, 197.4, 200.2));
  return (
    <g transform={syut(t, [[196.5, 1.3, 1100, 650, 0.1, -200, 0], [201.3, 2.2, xr + 20, kepalaY(TANAH + 6, 1, 0.84) + 90, 0.12], [205.3, 1.5, xr, 640, 0.15]], AKHIR_KIDUNG4, 0.8)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.15} />
      <Jembatan t={t} patah={0.8} />
      {t < 200.8 ? <SungaiBenang t={t} x0={xd + 16} x1={xd + 1500} y={XD_Y + 28} p={1} n={8} tebal={4} opa={1 - ki(t, 199, 200.8)} /> : null}
      {xd < 3000 ? <Rebah spec={DARSONO} x={xd} y={XD_Y} kepala={-6} sudut={-90} tangan={[150, 15]} /> : null}
      <Siluet spec={RIZKI} x={xr} y={TANAH + 6 + (1 - bangun) * 34} arah={1} hidup={t} pose={{ duduk: berlutut > 0.5 && bangun < 0.5, condong: bangun < 0.5 ? 20 + 6 * Math.sin(t * 8) * ki(t, 198, 201) : 4, kepala: bangun < 0.5 ? -24 : 10, lenganL: [bangun < 0.5 ? 140 : 40, 30], lenganR: [bangun < 0.5 ? 130 : 40, 30] }} />
      <Siluet spec={USTAZ} x={xu} y={TANAH + 6} arah={1} hidup={t < 200.2 ? undefined : t} pose={t < 200.2 ? { langkah: t * 11, condong: 12 } : { kepala: 8, lenganL: [90 * ki(t, 201, 201.8) - 50 * bangun, 30], lenganR: [24 + 80 * ki(t, 205.4, 206.3), 30], condong: 6 }} />
      {gelapRect(0.18 + 0.7 * ki(t, 209.4, AKHIR_KIDUNG4))}
    </g>
  );
};

// ---------- musik dan bunyi (T) ----------
export const MUSIK_K4: PotonganMusik[] = [
  [0.0, 64.8, "lorong", 0.5],
  [64.0, T_BERHENTI4, "teror", 0.4],
  [161.0, AKHIR_KIDUNG4, "hantu", 0.5],
];

// Gamelan lambat menekan di kejar-kejaran; berhenti sebelum hening jumpscare.
export const GAMELAN_K4: [number, number, string, number][] = [[98.4, T_BERHENTI4 - 0.4, "kidung/gamelan-gong.wav", 0.14]];

export const BUNYI_K4: [number, string, number, number?][] = [
  [T_HANTAM4, "horor/tali/atap-hantam", 0.75],
  [T_HANTAM4, "horor/tali/kayu-berat", 0.5],
  [T_HANTAM4 + 0.05, "horor/tali/pintu-tutup", 0.4],
  [T_HANTAM4 + 0.3, "horor/tali/telinga", 0.14],
  [20.5, "horor/tali/kentongan", 0.16],
  [23.0, "horor/tali/kentongan", 0.2],
  [24.8, "horor/tali/kentongan", 0.24],
  [69.4, "horor/tali/pintu-tutup", 0.4],
  [159.8, "horor/tali/lompat-tanah", 0.3],
];

export const CeritaKidung4: React.FC<{ T: number }> = ({ T }) => {
  let isi: React.ReactNode;
  if (T < 15.2) isi = Sc1(T);
  else if (T < 25.0) isi = Sc2(T);
  else if (T < 32.5) isi = Sc3(T);
  else if (T < 49.4) isi = Sc4(T);
  else if (T < 64.8) isi = Sc5(T);
  else if (T < 74.5) isi = Sc6(T);
  else if (T < 89.0) isi = Sc7(T);
  else if (T < 99.0) isi = Sc8(T);
  else if (T < 116.5) isi = Sc9(T);
  else if (T < 133.1) isi = Sc10(T);
  else if (T < 149.7) isi = Sc11(T);
  else if (T < T_HANTAM4) isi = Sc12(T);
  else if (T < 161.9) isi = SceHit(T);
  else if (T < 167.8) isi = Sc13(T);
  else if (T < 181.7) isi = Sc14(T);
  else if (T < 196.5) isi = Sc15(T);
  else isi = Sc16(T);
  const kedip = T >= T_HANTAM4 - 0.1 && T < T_HANTAM4; // kedipan gelap 3 frame tepat sebelum hantaman
  return (
    <>
      {isi}
      {kedip ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" /> : null}
    </>
  );
};

export const _P4 = [lerp, AlatTenun, RakBenang, Terlilit];
