import React from "react";
import { Siluet } from "../../../characters/siluet/Siluet";
import { Bulan, H, Kabut, TANAH, W } from "../../../characters/siluet/latar";
import type { PotonganMusik } from "../musik";
import { gelapRect, ki, kam, lerp, piece } from "../tali/cerita";
import { KelirKidung, PohonRindang, RumahLimasan, SIL } from "./aset";
import { AlatTenun, DARSONO, Desa, RIZKI, kepalaY, syut } from "./cerita1";
import { Api, DindingGudang, KainWajah, MERAH, Nisan, Obor, PAMAN, SungaiBenang, Terlilit, USTAZ } from "./aset45";
export { NASKAH5, UCAPAN5 } from "./data5";

// "Kidung Penenun Nyawa" Bagian 5 "Kain Terakhir" (TAMAT, FIKSI). T = detik berkas VO (public/kidung/vo5-final-v1.wav) + OFS5.
// Klimaks di gudang: Darsono ditenun ke dalam kain, balok alat tenun patah (jumpscare suara termotivasi), api, lalu ending tertutup
// di makam. Kalimat pemicu "Pak Darsono menoleh... terakhir kali." dibisukan dari audio dan subtitle.
export const OFS5 = 1.2;
export const T_HANTAM5 = 76.8;
export const PEMICU5: [number, number] = [73.95, 77.54];
export const T_BERHENTI5 = 68.0; // "Hening.": semua latar mati menjelang hantaman
export const AKHIR_KIDUNG5 = 244.6;
export const BATAS_K5 = [5.0, 19.2, 38.0, 55.0, 92.5, 114.5, 126.0, 139.9, 154.0, 192.0, 204.2, 214.0, 230.2];

// ---------- adegan ----------
// 1.8-5.0: mereka berlari ke gudang, pintunya terbuka sendiri. 5.0-19.3: alat tenun bergerak liar, Darsono terikat di kursi, ditenun.
const Sc1 = (t: number) => {
  const buka = ki(t, 3.6, 4.4);
  const x = lerp(300, 1000, ki(t, 1.2, 3.4));
  return (
    <g transform={syut(t, [[0, 1.15, 700, 640, 0.12, 150, 0], [3.4, 2.2, 1250, 640, 0.1]], 5.0)}>
      <Desa t={t} malam gudang={1400} gudangTerang={0.15 + 0.8 * buka} pintu={buka} joglo={460} />
      {[0, 1, 2].map((i) => <Siluet key={i} spec={[USTAZ, PAMAN, RIZKI][i]} x={x - i * 90} y={TANAH + 6} hidup={undefined} pose={{ langkah: t < 3.6 ? t * 9 + i : undefined, condong: 14, lenganR: [-30, 30], lenganL: [30, 30] }} />)}
      <Kabut t={t} kuat={0.14} warna="#8a9ac8" />
      {gelapRect(0.14)}
    </g>
  );
};

const Sc2 = (t: number) => {
  const tor = 0.5 + 0.5 * Math.sin(t * 9);
  const lilit = ki(t, 12, 18.9);
  return (
    <g transform={syut(t, [[5.0, 1.15, 960, 620, 0.1], [8.7, 2.6, 960, TANAH - 230, 0.1], [12.0, 1.7, 1000, 620, 0.1], [15.6, 3.2, 1160, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.2]], 19.2, 1.4)}>
      <DindingGudang t={t} />
      <AlatTenun x={760} s={1.25} t={t} torak={tor} gerak={3} />
      <Terlilit spec={DARSONO} x={1180} t={t} lilit={lilit} kepala={14} hidup />
      <SungaiBenang t={t} x0={760} x1={1180} y={TANAH - 120} p={ki(t, 12, 17)} n={10} tebal={3} opa={0.7} />
      <Siluet spec={RIZKI} x={400} y={TANAH + 6} hidup={t} pose={{ kepala: 12, lenganL: [30, 30], lenganR: [60, 30] }} />
      {gelapRect(0.12)}
    </g>
  );
};

// 19.2-30: Darsono masih bisa bicara; kotak di bawah alat tenun; "Bakar semuanya. Bakar sebelum fajar."
const Sc3 = (t: number) => (
  <g transform={syut(t, [[19.2, 3.0, 1180, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.15], [22.1, 2.0, 1060, 640, 0.1], [25.8, 3.4, 1160, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.15], [28.5, 1.7, 980, 620, 0.1]], 31.0)}>
    <DindingGudang t={t} />
    <AlatTenun x={760} s={1.25} t={t} torak={0.5 + 0.5 * Math.sin(t * 4)} gerak={1} />
    <rect x={700} y={TANAH - 34} width={130} height={34} fill="#2a1a0e" stroke="#0a0504" strokeWidth={3} />
    <Terlilit spec={DARSONO} x={1180} t={t} lilit={1} kepala={14 - 8 * ki(t, 22, 23)} hidup />
    <Siluet spec={RIZKI} x={500} y={TANAH + 6} hidup={t} pose={{ kepala: 14, lenganL: [30, 30], lenganR: [60, 30] }} />
    <Siluet spec={PAMAN} x={360} y={TANAH + 6} hidup={t + 1} pose={{ kepala: 12, lenganR: [24, 30] }} />
    {gelapRect(0.12)}
  </g>
);

// 31-38: Paman Fajar menyiramkan minyak, tangannya gemetar; Ustaz Ahmad melantunkan doa sekeras-kerasnya.
const Sc4 = (t: number) => {
  const siram = ki(t, 31.2, 33);
  return (
    <g transform={syut(t, [[30.5, 1.5, 700, 620, 0.1], [31.0, 3.1, 640, TANAH - 150, 0.2], [34.6, 2.7, 420, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.15]], 38.0)}>
      <DindingGudang t={t} />
      <AlatTenun x={900} s={1.25} t={t} torak={0.5 + 0.5 * Math.sin(t * 4)} gerak={1} />
      <Siluet spec={PAMAN} x={560} y={TANAH + 6} hidup={undefined} pose={{ condong: 16, kepala: 18, lenganR: [60 + Math.sin(t * 22) * 4, 50], lenganL: [50, 40] }} bawaR={<g transform="rotate(-40)"><rect x={-9} y={-6} width={18} height={44} rx={4} fill="#2a1a0e" /></g>} />
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={640 + i * 34} cy={TANAH - 150 + ((t * 120 + i * 40) % 200)} rx={4} ry={9} fill="#d0b070" opacity={0.7 * siram} />)}
      <Siluet spec={USTAZ} x={340} y={TANAH + 6} hidup={t} pose={{ kepala: 6, lenganR: [60, 70], lenganL: [60, 70] }} />
      <Terlilit spec={DARSONO} x={1300} t={t} lilit={1} kepala={14} hidup />
      {gelapRect(0.12)}
    </g>
  );
};

// 37.9-55: Rizki menemukan kotak kayu itu; di dalamnya kain wajah-wajah kecil, wajah terakhir hampir selesai: wajah Pak Darsono.
const Sc5 = (t: number) => {
  const buka = ki(t, 40.2, 41.2);
  return (
    <g transform={syut(t, [[38.0, 1.5, 760, 640, 0.1], [40.2, 3.2, 760, TANAH - 70, 0.15], [42.7, 2.6, 960, 620, 0.1], [47.4, 2.6, 960, 600, 0.2], [51.6, 3.4, 1040, 520, 0.5], [53.4, 3.0, 1160, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.15]], 55.0)}>
      <DindingGudang t={t} />
      {t < 42.7 ? (
        <g>
          <AlatTenun x={1100} s={1.1} t={t} torak={0.5 + 0.5 * Math.sin(t * 4)} gerak={1} />
          <Siluet spec={RIZKI} x={600} y={TANAH + 6} hidup={undefined} pose={{ condong: 40 + 10 * ki(t, 38, 40), kepala: 24, lenganL: [90, 40], lenganR: [90, 40] }} />
          <rect x={700} y={TANAH - 34} width={120} height={34} fill="#2a1a0e" stroke="#0a0504" strokeWidth={3} />
          <rect x={700} y={TANAH - 34 - 24 * buka} width={120} height={14} fill="#3a2a1a" />
        </g>
      ) : t < 53.4 ? (
        <g>
          <rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#0a0305" opacity={0.5} />
          <KainWajah x={960} y={TANAH - 220} s={1.4} sorot={t >= 51.6 ? [34] : []} t={t} />
        </g>
      ) : (
        <g>
          <AlatTenun x={700} s={1.1} t={t} torak={0.5 + 0.5 * Math.sin(t * 3)} gerak={1} />
          <Terlilit spec={DARSONO} x={1180} t={t} lilit={1} kepala={14} hidup />
          <Siluet spec={RIZKI} x={860} y={TANAH + 6} arah={1} hidup={t} pose={{ kepala: 14, lenganL: [60, 40] }} />
        </g>
      )}
      {gelapRect(0.12)}
    </g>
  );
};

// 55-64: Darsono tersenyum, air matanya mengalir: "Bapak yang berjanji. Bapak yang membayar. Bukan kamu."
const Sc6 = (t: number) => (
  <g transform={syut(t, [[55.0, 3.4, 1180, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.15], [59.0, 3.8, 1180, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.15], [62.4, 1.8, 1020, 620, 0.1]], 64.0)}>
    <DindingGudang t={t} />
    <AlatTenun x={700} s={1.1} t={t} torak={0.5 + 0.5 * Math.sin(t * 2.5)} gerak={0.6} />
    <Terlilit spec={DARSONO} x={1180} t={t} lilit={1} kepala={6 + 4 * Math.sin(t * 1.2)} hidup />
    {t > 56 ? <ellipse cx={1214} cy={TANAH - 238 + (((t - 56) * 34) % 56)} rx={4} ry={8} fill="#cfd8f0" opacity={0.8 * ki(t, 56, 56.6)} /> : null}
    <Siluet spec={RIZKI} x={780} y={TANAH + 6} hidup={t} pose={{ kepala: 18, lenganL: [30, 40], lenganR: [30, 40] }} />
    {gelapRect(0.12)}
  </g>
);

// 64-74: Rizki mendekap kotak itu, mereka mundur ke pintu; hening; alat tenun berhenti, torak berhenti.
const Sc7 = (t: number) => {
  const berhenti = ki(t, 69.8, 71.2);
  const mundur = ki(t, 66.3, 68.0);
  return (
    <g transform={syut(t, [[64.0, 1.4, 900, 620, 0.1], [66.3, 1.6, 700, 620, 0.1, 100, 0], [69.6, 1.7, 840, 620, 0.2], [72.6, 2.6, 1160, kepalaY(TANAH + 56, 1, 1.0) + 40, 0.3]], T_HANTAM5, 0.5)}>
      <DindingGudang t={t} merah={1 - 0.7 * berhenti} />
      <AlatTenun x={900} s={1.15} t={t} torak={0.5 + 0.5 * Math.sin(t * 2.5) * (1 - berhenti)} gerak={0.6 * (1 - berhenti)} />
      <Terlilit spec={DARSONO} x={1340} t={t} lilit={1} kepala={14} />
      <Siluet spec={RIZKI} x={lerp(700, 420, mundur)} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: 14, condong: -6, lenganL: [60, 80], lenganR: [60, 80] }} />
      <Siluet spec={PAMAN} x={lerp(580, 300, mundur)} y={TANAH + 6} arah={-1} hidup={t + 1} pose={{ kepala: 12, lenganR: [24, 30] }} />
      <Siluet spec={USTAZ} x={lerp(480, 200, mundur)} y={TANAH + 6} arah={-1} hidup={t + 2} pose={{ kepala: 6, lenganR: [60, 70], lenganL: [60, 70] }} />
      {gelapRect(0.14 + 0.25 * ki(t, 70, 73))}
    </g>
  );
};

// HANTAMAN: balok utama alat tenun patah dengan bunyi sangat keras, torak melesat menghantam dinding tepat di samping kepala Rizki.
const SceHit = (t: number) => {
  const u = t - T_HANTAM5;
  const amp = 30 * Math.exp(-u * 5) + 1;
  const gx = Math.sin(u * 120) * amp;
  const gy = Math.cos(u * 100) * amp * 0.7;
  const patah = ki(u, 0, 0.3);
  const terbang = ki(u, 0, 0.14);
  return (
    <g transform={kam(1.15 + 0.12 * Math.exp(-u * 4), 800 + gx, 620 + gy)}>
      <DindingGudang t={t} merah={0.3} />
      <g transform={`rotate(${22 * patah} 760 ${TANAH - 360})`}>
        <AlatTenun x={900} s={1.15} t={t} torak={0.9} gerak={0} />
      </g>
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#e8d0a0" opacity={0.35 * Math.exp(-u * 11)} />
      <g transform={`translate(${lerp(980, 380, terbang)} ${lerp(TANAH - 260, TANAH - 330, terbang)}) rotate(${-14})`}><rect x={-60} y={-9} width={120} height={18} fill="#3a2010" /></g>
      <Siluet spec={RIZKI} x={400} y={TANAH + 6} arah={-1} hidup={undefined} pose={{ condong: -24 * patah, kepala: -16, lenganL: [120, 40], lenganR: [110, 40] }} />
      <Siluet spec={PAMAN} x={280} y={TANAH + 6} arah={-1} hidup={undefined} pose={{ condong: -10 * patah, kepala: -10, lenganR: [60, 30] }} />
      <Terlilit spec={DARSONO} x={1340} t={t} lilit={1} kepala={-20} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={360 + i * 26} y={TANAH - 300 + ((u * 260 + i * 50) % 260)} width={5} height={5} fill="#c8b48c" opacity={Math.max(0, 0.8 - u * 0.5)} />)}
      {gelapRect(0.14)}
    </g>
  );
};

// 79.4-92.7: Paman Fajar menyalakan korek dan melemparkannya; api menjilat alat tenun.
const Sc8 = (t: number) => {
  const nyala = ki(t, 87.8, 88.5);
  const lempar = ki(t, 88.6, 89.6);
  return (
    <g transform={syut(t, [[78.9, 1.3, 760, 620, 0.1], [82.2, 2.8, 380, kepalaY(TANAH + 6, 1, 1.0) + 40, 0.15], [87.7, 3.4, 400, TANAH - 220, 0.1], [88.6, 1.5, 700, 620, 0.2], [90.1, 1.4, 960, 620, 0.2]], 92.5)}>
      <DindingGudang t={t} merah={0.5} />
      <AlatTenun x={1000} s={1.2} t={t} torak={0.9} gerak={0} />
      <Terlilit spec={DARSONO} x={1440} t={t} lilit={1} kepala={14} />
      <Siluet spec={PAMAN} x={360} y={TANAH + 6} hidup={undefined} pose={{ condong: 8, kepala: 12, lenganR: [60 + 60 * lempar, 40], lenganL: [40, 40] }} />
      {nyala > 0 && lempar < 1 ? <circle cx={lerp(440, 900, lempar)} cy={lerp(TANAH - 230, TANAH - 120, lempar) - 80 * Math.sin(lempar * Math.PI)} r={11} fill="#ffcf60" opacity={nyala} /> : null}
      <Api x={1000} y={TANAH + 10} t={t} s={1.0} kuat={ki(t, 89.6, 91.6)} lebar={1.4} />
      <rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#ff7a20" opacity={0.08 * ki(t, 89.6, 92)} />
      {gelapRect(0.1)}
    </g>
  );
};

// 92.7-113.8: api melahap, benang menjerit, alat tenun runtuh jadi bara; di dalam api Rizki melihat ayahnya: tidak lagi terikat.
const Sc9 = (t: number) => {
  const runtuh = ki(t, 98.0, 101.8);
  const bapak = ki(t, 105.0, 107.6);
  return (
    <g transform={syut(t, [[92.5, 1.3, 960, 600, 0.1], [97.7, 2.4, 1000, TANAH - 200, 0.1], [102.0, 1.8, 960, 520, 0.12], [105.0, 2.8, 1020, 500, 0.3], [108.0, 2.4, 1040, 480, 0.2], [111.5, 1.6, 960, 560, 0.2]], 114.6)}>
      <DindingGudang t={t} merah={0.2} />
      <g transform={`translate(0 ${TANAH}) scale(1 ${1 - 0.5 * runtuh}) translate(0 ${-TANAH})`} opacity={1 - 0.4 * runtuh}>
        <AlatTenun x={1000} s={1.2} t={t} torak={0.9} gerak={0} />
      </g>
      <Api x={1000} y={TANAH + 10} t={t} s={1.3} kuat={1.2 - 0.3 * runtuh} lebar={2.0} />
      {bapak > 0 ? <g opacity={0.8 * bapak * (1 - ki(t, 112, 113.6))}><Siluet spec={{ ...DARSONO, warna: "#ffe7c0" }} x={1010} y={TANAH + 6} s={1.1} hidup={t} pose={{ kepala: -8, lenganL: [30, 30], lenganR: [30, 30] }} /></g> : null}
      <Siluet spec={RIZKI} x={400} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: -6, lenganL: [90, 40], lenganR: [90, 40] }} />
      <Siluet spec={PAMAN} x={280} y={TANAH + 6} arah={-1} hidup={t + 1} pose={{ kepala: 0, lenganR: [40, 40] }} />
      <rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#ff7a20" opacity={0.1} />
      {gelapRect(0.1 + 0.2 * ki(t, 112, 114.5))}
    </g>
  );
};

// 114.7-125.7: saat fajar gudang tinggal abu; jam di dinding rumah besar berhenti tepat pukul dua belas.
const Sc10 = (t: number) => (
  <g transform={syut(t, [[114.5, 1.2, 900, 640, 0.1], [118.1, 3.0, 960, 480, 0.15], [122.8, 1.3, 960, 620, 0.1]], 126.0)}>
    <KelirKidung nada="pagi" cx={0.4} cy={0.5} />
    {t < 118.1 ? (
      <g>
        <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#16101a" />
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={300 + i * 90} y={TANAH - 18 - (i % 3) * 14} width={60} height={18 + (i % 3) * 14} fill="#0a0810" />)}
        {[0, 1, 2].map((i) => <ellipse key={i} cx={760 + i * 180} cy={TANAH - 30} rx={70} ry={18} fill="#2a2430" />)}
        <Kabut t={t} kuat={0.3} warna="#e8d8d0" />
      </g>
    ) : (
      <g>
        <rect x={-400} y={0} width={W + 800} height={TANAH} fill="#2a1a14" />
        <circle cx={960} cy={420} r={150} fill="#f0e4c8" stroke="#1a0e0a" strokeWidth={14} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={955} y={282} width={10} height={20} fill="#1a0e0a" transform={`rotate(${i * 30} 960 420)`} />)}
        <line x1={960} y1={420} x2={960} y2={310} stroke="#1a0e0a" strokeWidth={9} strokeLinecap="round" />
        <line x1={960} y1={420} x2={960} y2={290} stroke="#1a0e0a" strokeWidth={6} strokeLinecap="round" />
        <circle cx={960} cy={420} r={10} fill="#1a0e0a" />
        <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#0a0608" />
      </g>
    )}
    {gelapRect(0.08)}
  </g>
);

// 122.8-139.4: kabar dari kota: toko kain terbakar, gudang stok ludes, utang-utang muncul, kekayaan habis.
const Sc11 = (t: number) => (
  <g transform={syut(t, [[126.0, 1.2, 960, 640, 0.1], [128.2, 2.4, 960, TANAH - 200, 0.15], [130.9, 1.5, 1000, 620, 0.1], [134.5, 1.3, 960, 620, 0.2], [138.1, 3.0, 960, TANAH - 100, 0.1]], 139.9)}>
    <KelirKidung nada="senja" cx={0.5} cy={0.5} />
    <RumahLimasan x={760} s={1.4} warna="#2a1418" />
    <RumahLimasan x={1160} s={1.2} warna="#1c0e14" />
    <Api x={760} y={TANAH} t={t} s={1.0} kuat={ki(t, 126.2, 128.4)} lebar={1.6} />
    <Api x={1160} y={TANAH} t={t + 1} s={0.8} kuat={ki(t, 128.2, 130.4)} lebar={1.2} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={380 + i * 120 + ((t * 40 + i * 77) % 60)} y={300 + ((t * 70 + i * 90) % 480)} width={26} height={34} fill="#e8dcc0" opacity={0.7 * ki(t, 131 + i * 0.1, 133)} transform={`rotate(${i * 30 + t * 40} ${400 + i * 120} 500)`} />)}
    <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#0a0608" />
    {gelapRect(0.12 + 0.3 * ki(t, 137.5, 139.9))}
  </g>
);

// 139.9-154.2: Rizki kehilangan segalanya tapi masih hidup; pindah ke rumah Paman Fajar, bersekolah lagi, belajar mengaji.
const Sc12 = (t: number) => {
  const x = piece(t, [[139.0, 400], [146.5, 1100], [147.4, 1100]]);
  return (
    <g transform={syut(t, [[139.9, 2.6, 620, kepalaY(TANAH + 6, 1, 0.84) + 40, 0.1], [142.4, 1.4, 760, 640, 0.15, 300, 0], [144.4, 1.3, 960, 620, 0.1], [147.9, 2.0, 960, TANAH - 120, 0.1], [149.5, 1.6, 1000, 620, 0.1], [152.2, 1.2, 960, 620, 0.1]], 154.2)}>
      {t < 147.9 ? (
        <g>
          <KelirKidung nada="pagi" cx={0.5} cy={0.5} />
          <PohonRindang x={200} s={1.1} warna="#1a0c12" t={t} />
          <RumahLimasan x={1500} s={1.0} warna="#2a1418" />
          <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#0e0608" />
          <Siluet spec={RIZKI} x={x} y={TANAH + 6} hidup={undefined} pose={{ langkah: t < 146.5 ? t * 4 : undefined, kepala: t < 143 ? 26 : 8, lenganR: [24, 30] }} />
        </g>
      ) : (
        <g>
          <KelirKidung nada="pagi" cx={0.4} cy={0.4} />
          <rect x={-400} y={0} width={W + 800} height={TANAH} fill="#3a2418" opacity={0.7} />
          <rect x={700} y={TANAH - 90} width={500} height={14} fill="#1a0e0a" />
          {[760, 1140].map((px) => <rect key={px} x={px} y={TANAH - 90} width={14} height={90} fill="#1a0e0a" />)}
          <rect x={780} y={TANAH - 110} width={70} height={20} fill="#e8dcc0" />
          <Siluet spec={RIZKI} x={960} y={TANAH + 36} hidup={t} pose={{ duduk: true, kepala: 24 + 4 * Math.sin(t * 0.9), lenganR: [50, 60] }} />
          {t >= 149.5 ? <Siluet spec={USTAZ} x={1300} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: 6, lenganR: [40, 60] }} /> : null}
          {t >= 149.5 ? <rect x={1100} y={TANAH - 70} width={80} height={14} fill="#6a1218" /> : null}
        </g>
      )}
      {gelapRect(0.06)}
    </g>
  );
};

// 154.2-167: kain berwajah-wajah dikuburkan malam Jumat Kliwon di samping nisan Bu Ratih; doa dilantunkan panjang dan tenang.
const MakamMalam: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <KelirKidung nada="nila" cx={0.6} cy={0.2} />
    <Bulan x={1560} y={190} r={52} warna="#d8dcea" />
    <PohonRindang x={140} s={1.1} warna="#05040a" t={t} />
    <PohonRindang x={1780} s={1.0} warna="#05040a" t={t + 1} />
    <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#060410" />
    <Nisan x={700} s={1.5} nama="RATIH" />
    <Nisan x={1240} s={1.5} nama="DARSONO" />
    <Obor x={400} t={t} />
    <Obor x={1560} t={t + 1} />
    <Kabut t={t} kuat={0.14} warna="#8a9ac8" />
    {children}
  </g>
);

const Sc13 = (t: number) => (
  <g transform={syut(t, [[154.0, 1.2, 960, 620, 0.1], [158.2, 2.2, 700, 640, 0.1], [163.1, 2.4, 760, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.15]], 167.0)}>
    <MakamMalam t={t}>
      <rect x={780} y={TANAH + 4} width={360} height={26} fill="#16101a" />
      <Siluet spec={USTAZ} x={560} y={TANAH + 6} hidup={t} pose={{ kepala: 8, lenganR: [70, 70], lenganL: [70, 70] }} />
      <Siluet spec={RIZKI} x={900} y={TANAH + 6} hidup={t} pose={{ kepala: 22, condong: 10, lenganL: [30, 50] }} />
      <Siluet spec={PAMAN} x={1010} y={TANAH + 6} hidup={t + 1} pose={{ kepala: 16, lenganR: [20, 30] }} />
    </MakamMalam>
    {gelapRect(0.1)}
  </g>
);

// 167-191.5: wajah-wajah di kain satu per satu memudar; wajah Rizki yang separuh jadi ikut memudar; tersisa wajah ayah dan ibu, tersenyum, lalu hilang.
const Sc14 = (t: number) => {
  const pudar = ki(t, 168.0, 181);
  const akhir = ki(t, 188.8, 191.3);
  return (
    <g transform={syut(t, [[167.0, 1.3, 960, 640, 0.15], [168.9, 2.2, 960, TANAH - 120, 0.1], [175.4, 2.8, 960, TANAH - 140, 0.1], [181.4, 3.0, 960, TANAH - 140, 0.1], [187.6, 3.2, 960, TANAH - 140, 0.1]], 192.0)}>
      <MakamMalam t={t} />
      <g opacity={1 - ki(t, 190.8, 191.7)}>
        <KainWajah x={960} y={TANAH - 180} s={1.4} pudar={t < 181 ? pudar * 0.84 : 0.84 + 0.16 * ki(t, 181, 188)} sorot={[19, 24]} setengah={22} t={t} />
      </g>
      {akhir > 0 ? <rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#f0e4c8" opacity={0.06 * akhir} /> : null}
      {gelapRect(0.12)}
    </g>
  );
};

// 192-204: malam itu untuk pertama kalinya tak ada tek, tak ada kidung; hanya angin dan jangkrik, doa yang perlahan reda.
const Sc15 = (t: number) => (
  <g transform={syut(t, [[192.0, 1.2, 960, 620, 0.12], [197.6, 2.0, 960, 560, 0.1], [199.0, 1.4, 900, 620, 0.1]], 204.2, 0.6)}>
    <MakamMalam t={t}>
      <Siluet spec={RIZKI} x={960} y={TANAH + 6} hidup={t} pose={{ kepala: 10 - 6 * ki(t, 199, 203), lenganL: [20, 30], lenganR: [20, 30] }} />
      <Siluet spec={USTAZ} x={760} y={TANAH + 6} hidup={t + 1} pose={{ kepala: 12, lenganR: [60 - 40 * ki(t, 199, 203), 60], lenganL: [60 - 40 * ki(t, 199, 203), 60] }} />
    </MakamMalam>
    {gelapRect(0.18)}
  </g>
);

// 204.3-214: benang merah di jari kaki Rizki memutih lalu lenyap.
const Sc16 = (t: number) => {
  const putih = ki(t, 205.8, 209.4);
  const lenyap = ki(t, 209.4, 211.4);
  return (
    <g transform={syut(t, [[204.2, 3.2, 960, TANAH - 40, 0.2]], 214.0, 0.5)}>
      <KelirKidung nada="nila" cx={0.5} cy={0.3} />
      <rect x={-400} y={TANAH - 10} width={W + 800} height={H} fill="#0a0812" />
      <path d="M 700 760 C 760 700 940 690 1040 730 L 1120 760 C 1150 790 1130 840 1060 850 L 760 856 C 700 850 680 800 700 760 Z" fill="#14101c" stroke="#2a2438" strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={1090 - i * 8} cy={766 + i * 12} rx={16 - i} ry={12} fill="#14101c" stroke="#2a2438" strokeWidth={2} />)}
      <path d="M 1076 790 C 1040 800 1000 780 990 760" stroke={putih > 0.5 ? "#e8e0d0" : MERAH} strokeWidth={6} fill="none" opacity={1 - lenyap} strokeLinecap="round" />
      <path d="M 1076 790 C 1040 800 1000 780 990 760" stroke="#e8e0d0" strokeWidth={6} fill="none" opacity={putih * (1 - lenyap)} strokeLinecap="round" />
      {gelapRect(0.2)}
    </g>
  );
};

// 214.0-230.2: ia tumbuh; memakai baju yang dibeli; tiap Jumat Kliwon datang ke makam orang tuanya membawa bunga, duduk lama, tidak takut lagi.
const Sc17 = (t: number) => {
  const tumbuh = ki(t, 214.0, 217.8);
  const jalan = piece(t, [[222.1, 300], [226.0, 860], [231, 860]]);
  return (
    <g transform={syut(t, [[214.0, 1.2, 960, 640, 0.1], [218.3, 2.2, 700, 640, 0.1], [222.1, 1.2, 760, 620, 0.1], [226.0, 2.4, 940, kepalaY(TANAH + 6, 1.1, 0.84) + 40, 0.1], [228.7, 1.6, 960, 600, 0.1]], 230.2)}>
      {t < 222.1 ? (
        <g>
          <KelirKidung nada="pagi" cx={0.5} cy={0.5} />
          <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#0e0608" />
          {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${520 + i * 220} ${TANAH - 260})`}><rect x={-6} y={0} width={12} height={20} fill={SIL} /><path d="M -50 22 L 50 22 L 62 150 L -62 150 Z" fill={["#2a3a7a", "#6a1a58", "#1a5a5a", "#8a3a18"][i]} opacity={0.8} /></g>)}
          <Siluet spec={RIZKI} x={lerp(700, 1100, tumbuh)} y={TANAH + 6} s={lerp(0.84, 1.0, tumbuh)} hidup={t} pose={{ kepala: 6, lenganR: [24, 30] }} />
        </g>
      ) : (
        <g>
          <KelirKidung nada="senja" cx={0.5} cy={0.5} />
          <PohonRindang x={140} s={1.1} warna="#1a0c12" t={t} />
          <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#0e0608" />
          <Nisan x={1180} s={1.4} nama="RATIH" />
          <Nisan x={1480} s={1.4} nama="DARSONO" />
          <Siluet spec={RIZKI} x={t < 226 ? jalan : 1000} y={TANAH + 6 + (t >= 226.4 ? 40 : 0)} hidup={t < 226 ? undefined : t} pose={t < 226 ? { langkah: t * 4, kepala: 12, lenganR: [60, 30] } : { duduk: t >= 226.4, kepala: 10, lenganR: [40, 30] }} />
          {t >= 226 ? <g transform={`translate(1090 ${TANAH - 6})`}>{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 12 - 12} cy={-i % 2 * 6} rx={7} ry={12} fill={["#e8c8d0", "#f0e0a8", "#e8c8d0"][i]} />)}</g> : null}
        </g>
      )}
      {gelapRect(0.08)}
    </g>
  );
};

// 230.2-244.6: karena kini ia tahu... yang berjanji telah membayar; yang tidak pernah berjanji berhak bebas. Kidung itu pun selesai.
const Sc18 = (t: number) => (
  <g transform={syut(t, [[230.2, 1.4, 960, 600, 0.12], [238.2, 1.8, 1060, 560, 0.18]], AKHIR_KIDUNG5, 0.6)}>
    <KelirKidung nada="pagi" cx={0.5} cy={0.45} />
    <Bulan x={1500} y={230} r={0} />
    <rect x={-400} y={TANAH} width={W + 800} height={H} fill="#0e0608" />
    <PohonRindang x={160} s={1.2} warna="#1a0c12" t={t} />
    <Nisan x={900} s={1.6} nama="RATIH" />
    <Nisan x={1240} s={1.6} nama="DARSONO" />
    <Siluet spec={RIZKI} x={1060} y={TANAH + 46} s={1.0} hidup={t} pose={{ duduk: true, kepala: 8, lenganR: [30, 30] }} />
    <Kabut t={t} kuat={0.2} warna="#f0e4d0" />
    {gelapRect(0.04 + 0.96 * ki(t, 242.4, AKHIR_KIDUNG5))}
  </g>
);

// ---------- musik dan bunyi (T) ----------
export const MUSIK_K5: PotonganMusik[] = [
  [0.0, 36.0, "teror", 0.4],
  [35.0, T_BERHENTI5, "lorong", 0.5],
  [80.0, 114.5, "teror", 0.4],
  [114.0, 140.0, "hantu", 0.4],
  [154.0, 192.5, "lorong", 0.5],
  [192.0, AKHIR_KIDUNG5, "hantu", 0.4],
];

// Gamelan gong lambat saat penguburan dan doa (khidmat); berhenti saat "tak ada kidung".
export const GAMELAN_K5: [number, number, string, number][] = [[154.4, 197.0, "kidung/gamelan-gong.wav", 0.14]];

export const BUNYI_K5: [number, string, number, number?][] = [
  [3.9, "horor/tali/pintu-tutup", 0.4],
  [T_HANTAM5, "horor/tali/atap-hantam", 0.8],
  [T_HANTAM5, "horor/tali/kayu-berat", 0.55],
  [T_HANTAM5 + 0.05, "horor/tali/pintu-tutup", 0.45],
  [T_HANTAM5 + 0.1, "horor/tali/lompat-tanah", 0.35],
  [T_HANTAM5 + 0.3, "horor/tali/telinga", 0.14],
  [226.6, "yang-mengetuk/dragon-studio-rooster-crowing-364473.mp3", 0.05, 2.1],
];

export const CeritaKidung5: React.FC<{ T: number }> = ({ T }) => {
  let isi: React.ReactNode;
  if (T < 5.0) isi = Sc1(T);
  else if (T < 19.2) isi = Sc2(T);
  else if (T < 30.5) isi = Sc3(T);
  else if (T < 38.0) isi = Sc4(T);
  else if (T < 55.0) isi = Sc5(T);
  else if (T < 64.0) isi = Sc6(T);
  else if (T < T_HANTAM5) isi = Sc7(T);
  else if (T < 78.9) isi = SceHit(T);
  else if (T < 92.5) isi = Sc8(T);
  else if (T < 114.5) isi = Sc9(T);
  else if (T < 126.0) isi = Sc10(T);
  else if (T < 139.9) isi = Sc11(T);
  else if (T < 154.0) isi = Sc12(T);
  else if (T < 167.0) isi = Sc13(T);
  else if (T < 192.0) isi = Sc14(T);
  else if (T < 204.2) isi = Sc15(T);
  else if (T < 214.0) isi = Sc16(T);
  else if (T < 230.2) isi = Sc17(T);
  else isi = Sc18(T);
  const kedip = T >= T_HANTAM5 - 0.1 && T < T_HANTAM5; // kedipan gelap 3 frame tepat sebelum hantaman
  return (
    <>
      {isi}
      {kedip ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" /> : null}
    </>
  );
};

export const _P5 = [Obor, DARSONO];
