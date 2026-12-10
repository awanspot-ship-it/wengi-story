import React from "react";
import { Siluet } from "../../../characters/siluet/Siluet";
import type { SiluetSpec } from "../../../characters/siluet/Siluet";
import { BayanganDinding, H, TANAH, W } from "../../../characters/siluet/latar";
import type { PotonganMusik } from "../musik";
import { gelapRect, ki, kam, lerp } from "../tali/cerita";
import { BENANG, EMAS, KelirKidung, PagarTembok, Ranjang, SIL } from "./aset";
import { AlatTenun, DARSONO, Desa, RIZKI, Ruang, WARGA_K, kepalaY, syut } from "./cerita1";
import { NASKAH2 } from "./data2";
import { JANGKAR_K2 } from "./jangkar-k2";
export { NASKAH2, UCAPAN2 } from "./data2";

// "Kidung Penenun Nyawa" Bagian 2 "Bayangan di Dinding" (FIKSI). T = detik berkas VO (public/kidung/vo2-final-v1.wav) + OFS2.
// Dunia sama dengan Bagian 1 (joglo juragan, gebyok, petromaks) + lokasi baru: pasar kain. Jumpscare: pengungkapan perlahan + gerak janggal
// (bayangan di dinding tidak ikut bergerak, lalu memanjang dan menerjang). Kalimat pemicu "Kepala bayangan itu menoleh ke arahnya."
// dibisukan dari audio dan subtitle (tetap di naskah).
export const OFS2 = 1.2;
// Adegan dirancang pada waktu rekaman pertama ("T lama"). Rekaman revisi (5 Nov 2026, lebih selaras dengan Bagian 1) dipetakan
// lewat JANGKAR_K2 [T baru, T lama] (kata naskah yang sama di kedua rekaman), seperti Tali Terlupa.
const petakan = (x: number, dari: 0 | 1) => {
  const ke = 1 - dari;
  const n = JANGKAR_K2.length;
  let i = 1;
  while (i < n - 1 && x > JANGKAR_K2[i][dari]) i++;
  const [a0, a1] = [JANGKAR_K2[i - 1], JANGKAR_K2[i]];
  return a0[ke] + ((x - a0[dari]) / (a1[dari] - a0[dari])) * (a1[ke] - a0[ke]);
};
export const lama2k = (T: number) => petakan(T, 0);
export const baru2k = (t: number) => petakan(t, 1);
const H_LAMA = 156.1; // hantaman (T lama)
const BH_LAMA = 152.5; // semua latar berhenti ("...tidak ikut bergerak.")
const AKHIR_LAMA = 203.8;
export const T_HANTAM2 = baru2k(H_LAMA);
export const T_BERHENTI2 = baru2k(BH_LAMA);
export const AKHIR_KIDUNG2 = baru2k(AKHIR_LAMA);
// baris subtitle kalimat pemicu (dibisukan di audio dan disembunyikan dari subtitle)
export const PEMICU2: [number, number] = (() => {
  const r = NASKAH2.find(([, , t]) => t.includes("menoleh ke arahnya")) ?? [0, 0, ""];
  return [r[0], r[1]];
})();
// batas adegan (T lama) -> T baru: transisi torak di Bagian2.tsx (tidak di sekitar jumpscare)
export const BATAS_K2 = [16.5, 28.0, 41.4, 74.0, 95.0, 104.0, 135.0, 146.0].map(baru2k);

const MAYA: SiluetSpec = { rambut: "sanggul", rok: true, badan: 1.05, warna: SIL };
const MERAH_T = "#d8242a";
const KAIN_PUTIH = "#d8d0bc";

// ---------- aset ----------
// Bayangan di dinding: Rizki duduk (bayangan pertama, mengikuti dengan jeda) dan bayangan kedua yang menjulang.
const BayanganRizki: React.FC<{ x: number; t: number; lag?: number; kepala?: number; tangan?: number; kuat?: number; skala?: number }> = ({ x, t, lag = 0, kepala = 0, tangan = 0, kuat = 0.95, skala = 1.5 }) => (
  <BayanganDinding x={x} y={TANAH} skala={skala} kabur={4} kuat={kuat}>
    <Siluet spec={RIZKI} x={x} y={TANAH + 56} hidup={t - lag} pose={{ duduk: true, kepala: kepala, lenganR: [40 + 90 * tangan, 50 - 20 * tangan], lenganL: [30, 60] }} />
  </BayanganDinding>
);
const BayanganKedua: React.FC<{ x: number; dekat: number; t: number; tinggi?: number; kuat?: number }> = ({ x, dekat, t, tinggi = 1, kuat = 1 }) => (
  <BayanganDinding x={x} y={TANAH} skala={1.9 * tinggi} kabur={7} kuat={kuat * Math.min(1, dekat * 2)}>
    <Siluet spec={DARSONO} x={x} y={TANAH + 6} hidup={t} pose={{ kepala: 14, lenganR: [20, 20], lenganL: [20, 20] }} />
  </BayanganDinding>
);

// Lemari jati dua pintu (tempat menyembunyikan kemeja).
const Lemari: React.FC<{ x: number; buka: number }> = ({ x, buka }) => (
  <g transform={`translate(${x} ${TANAH})`}>
    <rect x={-120} y={-440} width={240} height={440} fill="#1c0e0e" />
    <rect x={-120} y={-452} width={240} height={14} fill={SIL} />
    <rect x={-112} y={-430} width={104} height={410} fill="#26120f" transform={`skewY(${-10 * buka})`} />
    <rect x={8} y={-430} width={104} height={410} fill="#26120f" transform={`skewY(${10 * buka})`} />
    <path d="M -60 -300 L -30 -250 L -60 -200 L -90 -250 Z" fill="none" stroke={EMAS} strokeWidth={2} opacity={0.3} />
    <path d="M 60 -300 L 90 -250 L 60 -200 L 30 -250 Z" fill="none" stroke={EMAS} strokeWidth={2} opacity={0.3} />
    <rect x={-120} y={-8} width={240} height={8} fill={SIL} />
    {buka > 0.3 ? <rect x={-90} y={-420} width={180} height={400} fill="#05020a" opacity={buka * 0.9} /> : null}
  </g>
);

// Kemeja nila terlipat (versi sendiri agar bisa dipakai di banyak shot).
const KemejaLipat: React.FC<{ x: number; y: number; s?: number; sulam?: number }> = ({ x, y, s = 1, sulam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-36} width={220} height={40} rx={6} fill="#1c2340" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-104 + i * 26} -30 l 8 -4 l 8 4 l -8 4 Z`} fill={EMAS} opacity={0.35} />)}
    <path d="M -46 -36 L 0 -10 L 46 -36 L 30 -48 L 0 -30 L -30 -48 Z" fill="#161c34" />
    <path d="M -30 -48 L 0 -30 L 30 -48" stroke={BENANG} strokeWidth={3} fill="none" opacity={sulam} />
    <text x={0} y={-16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={13} letterSpacing={3} fill={MERAH_T} opacity={sulam}>RIZKI</text>
  </g>
);

// Buku catatan bersampul kain: tertutup atau terbuka dengan baris tulisan tangan.
const Buku: React.FC<{ x: number; y: number; s?: number; buka?: number; baris?: number; berantakan?: number; merah?: number }> = ({ x, y, s = 1, buka = 1, baris = 8, berantakan = 0, merah = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {buka < 0.5 ? (
      <g>
        <rect x={-70} y={-100} width={140} height={190} rx={6} fill="#3a1a24" />
        <rect x={-70} y={-100} width={14} height={190} fill="#240e16" />
        <rect x={-40} y={-70} width={90} height={50} fill="none" stroke={EMAS} strokeWidth={2} opacity={0.5} />
        <path d="M -20 -30 L 10 -30" stroke={EMAS} strokeWidth={2} opacity={0.5} />
      </g>
    ) : (
      <g>
        <rect x={-190} y={-110} width={380} height={210} rx={8} fill="#3a1a24" />
        <rect x={-180} y={-100} width={176} height={190} fill="#e8dcc0" />
        <rect x={4} y={-100} width={176} height={190} fill="#efe4c8" />
        <line x1={0} y1={-100} x2={0} y2={90} stroke="#8a7a58" strokeWidth={3} />
        {Array.from({ length: 8 }, (_, i) => {
          const k = Math.sin(i * 12.9) * 6 * berantakan;
          return i < baris ? <path key={i} d={`M ${-168} ${-78 + i * 22} q ${40 + k} ${-6 + k} ${80} ${k * 0.4} t ${72} ${k}`} stroke="#2a1a14" strokeWidth={2.4} fill="none" opacity={0.7} /> : null;
        })}
        <g opacity={merah}>
          {[0, 1, 2].map((i) => <path key={i} d={`M 18 ${-60 + i * 40} q 44 ${-10} 80 ${i % 2 ? 6 : -4} t 60 ${4}`} stroke="#b3141c" strokeWidth={4} fill="none" />)}
        </g>
      </g>
    )}
  </g>
);

// Pasar kain: lapak beratap terpal, gulungan kain warna-warni, kerumunan siluet kecil.
const Pasar: React.FC<{ t: number; geser?: number }> = ({ t, geser = 0 }) => (
  <g>
    <KelirKidung nada="senja" cx={0.5} cy={0.4} />
    <rect x={-400} y={TANAH - 70} width={W + 800} height={H} fill="#12060a" />
    {[200, 760, 1320, 1880].map((x, i) => (
      <g key={x} transform={`translate(${x + geser} ${TANAH})`}>
        <path d={`M -220 -300 L 220 -300 L 250 -250 L -250 -250 Z`} fill={["#4a1a22", "#1c2340", "#5a3a18", "#2a0e1c"][i]} />
        {[-190, -110, -30, 50, 130, 210].map((px) => <line key={px} x1={px} y1={-300} x2={px + 6} y2={-250} stroke="#08040a" strokeWidth={4} opacity={0.5} />)}
        <rect x={-200} y={-250} width={10} height={250} fill={SIL} />
        <rect x={190} y={-250} width={10} height={250} fill={SIL} />
        <rect x={-190} y={-100} width={380} height={14} fill={SIL} />
        {[-150, -90, -30, 30, 90, 150].map((px, k) => <rect key={px} x={px - 22} y={-170 - (k % 2) * 8} width={44} height={70 + (k % 2) * 8} rx={8} fill={[MERAH_T, "#2a3a7a", EMAS, "#6a1a58", "#1a5a5a", "#8a3a18"][k]} opacity={0.62} />)}
      </g>
    ))}
    {[[420, 0.7], [640, 0.78], [1040, 0.7], [1500, 0.74]].map(([x, sk], i) => (
      <Siluet key={i} spec={WARGA_K[i % 4]} x={(x as number) + geser + Math.sin(t * 0.4 + i) * 12} y={TANAH + 8} s={sk as number} arah={i % 2 ? -1 : 1} hidup={t + i} pose={{ langkah: t * 3.2 + i, kepala: 6 }} />
    ))}
  </g>
);

const Kalender: React.FC<{ x: number; y: number; s?: number; lingkar: number }> = ({ x, y, s = 1, lingkar }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-170} width={240} height={340} rx={6} fill="#e8dcc0" />
    <rect x={-120} y={-170} width={240} height={56} rx={6} fill="#7a1218" />
    <text x={0} y={-132} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={22} letterSpacing={4} fill="#f0e4c8">NOVEMBER</text>
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c) => {
      const n = r * 7 + c + 1;
      return n >= 1 && n <= 30 ? <text key={`${r}${c}`} x={-90 + c * 30} y={-80 + r * 44} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={600} fontSize={20} fill={c === 5 ? "#8a1218" : "#3a2a20"}>{n}</text> : null;
    }))}
    <circle cx={-90 + 5 * 30} cy={-84 + 2 * 44 + 4} r={22 * lingkar} fill="none" stroke="#b3141c" strokeWidth={4} opacity={lingkar} strokeDasharray={`${140 * lingkar} 200`} />
    <rect x={-6} y={-188} width={12} height={22} fill={SIL} />
  </g>
);

// ---------- adegan ----------
// 1.2-16.1: melayat. Halaman joglo penuh pelayat; Darsono dipeluk dan ditepuk bahunya.
const Sc1 = (t: number) => {
  const peluk = ki(t, 6.7, 8.2) * (1 - ki(t, 10.8, 11.6));
  return (
    <g transform={syut(t, [[0, 1.05, 1000, 620, 0.08, -100], [4.6, 1.9, 980, 600, 0.08], [9.0, 3.2, 1040, kepalaY(TANAH + 6, 1, 1) + 50, 0.2], [12.0, 1.9, 920, 600, 0.08]], 16.5)}>
      <Desa t={t} joglo={1100} />
      <PagarTembok x0={400} x1={1500} />
      {[[360, 1], [520, 1], [700, 1]].map(([x, a], i) => (
        <Siluet key={x} spec={WARGA_K[i]} x={(x as number) + 200 * ki(t, 0.6 + i * 0.5, 5)} y={TANAH + 6} s={0.9} arah={a as 1 | -1} hidup={t + i} pose={{ langkah: t < 5.4 ? t * 3.4 + i : undefined, kepala: 16 }} />
      ))}
      <Siluet spec={DARSONO} x={980} y={TANAH + 6} hidup={t} pose={{ kepala: 14, lenganL: [20 + 30 * peluk, 40], lenganR: [20 + 30 * peluk, 40] }} />
      <Siluet spec={WARGA_K[2]} x={lerp(760, 880, ki(t, 6.4, 7.6))} y={TANAH + 6} hidup={t + 1} pose={{ condong: 12 * peluk, kepala: 18, lenganR: [80 * peluk, 20], lenganL: [80 * peluk, 20] }} />
      <Siluet spec={WARGA_K[1]} x={lerp(1260, 1120, ki(t, 11.4, 12.4))} y={TANAH + 6} arah={-1} hidup={t + 2} pose={{ condong: 14 * ki(t, 11.8, 12.6), kepala: 20, lenganR: [60 * ki(t, 12.2, 13), 40] }} />
      {gelapRect(0.12)}
    </g>
  );
};

// 17.0-27.6: kain kafan ditenun sendiri semalam suntuk di gudang (alat tenun menenun kain putih).
const Sc2 = (t: number) => {
  const tor = 0.5 + 0.5 * Math.sin(t * 3.0);
  return (
    <g transform={syut(t, [[16.5, 1.35, 960, 600, 0.1], [22.1, 2.8, 980 + 0, TANAH - 170, 0.2, 0, 0], [24.7, 1.7, 1060, 640, 0.1]], 28.0)}>
      <KelirKidung nada="gudang" cx={0.4} cy={0.35} kedip={0.5 + 0.3 * Math.sin(t * 7)} />
      {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => <rect key={px} x={px} y={-300} width={4} height={TANAH + 300} fill="#0a0406" opacity={0.6} />)}
      <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#0a0305" />
      <AlatTenun x={900} s={1.25} t={t} torak={tor} gerak={1} kain={KAIN_PUTIH} />
      <Siluet spec={DARSONO} x={1180} y={TANAH + 6} s={1.1} arah={-1} hidup={t} pose={{ duduk: false, kepala: 18, lenganR: [60 + 14 * Math.sin(t * 3), 50], lenganL: [60 - 14 * Math.sin(t * 3), 50], condong: 12 }} />
      {gelapRect(0.12)}
    </g>
  );
};

// 28.3-41.0: Rizki menyembunyikan kemeja di lemari; paginya kemeja kembali di kasur.
const Sc3 = (t: number) => {
  const buka = ki(t, 33.0, 33.6) * (1 - ki(t, 35.0, 35.5));
  const pagi = t >= 36.6;
  return (
    <Ruang t={t} nada={pagi ? "pagi" : "nila"} nyala={pagi ? 0.7 : 0.3} petromaks={760} cam={[1, 960, 540]} gelap={pagi ? 0.04 : 0.22}
      syutT={syut(t, [[28.0, 1.6, 1000, 640, 0.1], [33.0, 3.2, 840, TANAH - 280, 0.15], [36.6, 1.8, 1080, 640, 0.08], [38.6, 3.2, 1220, TANAH - 120, 0.2]], 41.4)}>
      <Lemari x={760} buka={buka} />
      <Ranjang x={1300} lebar={360} />
      {pagi ? <KemejaLipat x={1300} y={TANAH - 104} /> : null}
      <Siluet spec={RIZKI} x={lerp(1000, 880, ki(t, 31.4, 33))} y={TANAH + 6} arah={pagi ? 1 : -1} hidup={t} pose={{ kepala: 20 + (pagi ? -14 * ki(t, 37.4, 38.4) : 0), lenganL: pagi ? [20, 30] : [60 + 20 * buka, 40], lenganR: pagi ? [20, 30] : [50, 60] }} />
    </Ruang>
  );
};

// 41.7-74.0: bayangan di dinding kamar. Sudut mata → lebih panjang → dua bayangan → berdiri lebih dekat.
const Sc4 = (t: number) => {
  const lag = lerp(0.2, 0.9, ki(t, 46.9, 52));
  const kedua = ki(t, 56.9, 59.5);
  const dekat = ki(t, 61.7, 73);
  const panjang = 1 + 0.35 * ki(t, 52.4, 56);
  return (
    <Ruang t={t} nada="petromaks" nyala={0.75} petromaks={1500} cam={[1, 960, 540]} gelap={0.1}
      syutT={syut(t, [[41.4, 1.5, 960, 640, 0.08], [44.5, 3.0, 1060, kepalaY(TANAH + 56, 1, 0.84) + 40, 0.15, 30, 0], [46.9, 1.45, 940, 590, 0.1], [52.4, 1.2, 960, 540, 0.12], [56.9, 1.35, 900, 560, 0.1], [61.7, 2.2, 900, 540, 0.3, 80, 0], [65.8, 3.2, 1010, kepalaY(TANAH + 56, 1, 0.84) + 40, 0.25]], 74.0, 0.8)}>
      <BayanganRizki x={960} t={t} lag={lag} kepala={10 + 6 * Math.sin(t * 0.7)} skala={1.5 * panjang} />
      {kedua > 0 ? <BayanganKedua x={lerp(480, 840, dekat)} dekat={kedua} t={t} /> : null}
      <Ranjang x={1360} lebar={360} />
      <Siluet spec={RIZKI} x={1060} y={TANAH + 56} arah={-1} hidup={t} pose={{ duduk: true, kepala: 16 + 4 * Math.sin(t * 0.8) - 14 * ki(t, 44.5, 45.3) * (1 - ki(t, 45.4, 46.2)) }} />
    </Ruang>
  );
};

// 74.2-95.0: pasar kain; Mbak Maya menarik lengan Rizki ke balik lapak; bisikan "Ibumu dibayarkan."
const Sc5 = (t: number) => {
  const tarik = ki(t, 76.6, 77.8);
  const bisik = ki(t, 84.0, 85.2);
  const rx = lerp(540, 760, ki(t, 74.2, 76.6)) + 260 * tarik;
  const mx = lerp(1180, 900, tarik) + 160 * tarik;
  return (
    <g transform={syut(t, [[74.0, 1.15, 960, 620, 0.08], [76.4, 2.3, rx + 120, 630, 0.1], [78.4, 1.8, 1080, 620, 0.08], [84.0, 3.0, 1080, kepalaY(TANAH + 6, 1, 1.0) + 30, 0.25]], 95.0)}>
      <Pasar t={t} />
      <Siluet spec={RIZKI} x={rx} y={TANAH + 6} hidup={t} pose={{ langkah: t < 76.4 ? t * 3.4 : undefined, kepala: 6 + 6 * tarik, condong: 10 * tarik }} />
      <Siluet spec={MAYA} x={mx} y={TANAH + 6} arah={-1} hidup={t + 1} pose={{ kepala: 10 - 10 * bisik, condong: 6 + 14 * bisik, lenganL: [40 + 60 * tarik, 30], lenganR: [20, 30] }} />
      {gelapRect(0.1)}
    </g>
  );
};

// 91-103.3: buku kecil diselipkan ke tangan Rizki.
const Sc6 = (t: number) => (
  <g transform={syut(t, [[91.0, 3.0, 1040, TANAH - 220, 0.1], [95.0, 2.6, 980, TANAH - 210, 0.15]], 104.0)}>
    <KelirKidung nada="senja" cx={0.5} cy={0.4} />
    <rect x={-400} y={TANAH - 70} width={W + 800} height={H} fill="#12060a" />
    <Siluet spec={RIZKI} x={1000} y={TANAH + 6} s={1} hidup={t} pose={{ kepala: 14, lenganR: [60, 80] }} />
    <Siluet spec={MAYA} x={1120} y={TANAH + 6} s={1} arah={-1} hidup={t + 1} pose={{ kepala: 10, lenganL: [70, 10], lenganR: [24, 30] }} />
    <Buku x={lerp(1070, 1010, ki(t, 91.4, 93.4))} y={lerp(TANAH - 200, TANAH - 190, ki(t, 91.4, 93.4))} s={0.3} buka={0} />
    {gelapRect(0.1)}
  </g>
);

// 104.2-135: malam, lampu minyak, Rizki membuka buku; close-up halaman tulisan ibu; benang merah di jari kaki.
const Sc7 = (t: number) => {
  const buka = ki(t, 106.5, 108);
  const kaki = ki(t, 129.7, 130.4) * (1 - ki(t, 133.4, 134.2));
  return (
    <Ruang t={t} nada="petromaks" nyala={0.7} petromaks={1500} cam={[1, 960, 540]} gelap={0.12}
      syutT={syut(t, [[104.0, 1.7, 1000, 640, 0.1], [108.8, 3.2, 1000, TANAH - 150, 0.15], [111.6, 2.8, 1000, TANAH - 150, 0.2], [115.8, 3.4, 1000, TANAH - 140, 0.3], [124.3, 3.2, 1000, TANAH - 140, 0.2], [129.6, 3.6, 980, TANAH - 40, 0.2], [134.3, 2.8, 1000, TANAH - 150, 0.2]], 135.0, 0.9)}>
      <Ranjang x={1300} lebar={360} />
      {kaki < 0.1 ? <Siluet spec={RIZKI} x={900} y={TANAH + 56} hidup={t} pose={{ duduk: true, kepala: 26, lenganR: [60, 70], lenganL: [60, 70] }} /> : null}
      {kaki < 0.1 ? <Buku x={1000} y={TANAH - 36} s={0.55} buka={buka} baris={8} berantakan={ki(t, 111.6, 115)} /> : null}
      {kaki >= 0.1 ? (
        <g opacity={kaki}>
          <rect x={880} y={TANAH - 60} width={200} height={40} rx={18} fill={SIL} />
          <rect x={1060} y={TANAH - 52} width={18} height={26} rx={6} fill={SIL} />
          <circle cx={1068} cy={TANAH - 30} r={9} fill="none" stroke={BENANG} strokeWidth={4} />
          <line x1={1068} y1={TANAH - 30} x2={1180} y2={TANAH - 6} stroke={BENANG} strokeWidth={3} />
        </g>
      ) : null}
    </Ruang>
  );
};

// 135.1-146.2: tangan gemetar membalik halaman, lampu berkedip, bayangan ikut membaca, menunduk, diam.
const Sc8 = (t: number) => {
  const kedip = Math.sin(t * 24) > 0.7 && t > 138.2 && t < 139.7 ? 0.35 : 1;
  const lag = lerp(0.4, 1.4, ki(t, 135, 146));
  return (
    <Ruang t={t} nada="petromaks" nyala={0.7 * kedip} petromaks={1500} cam={[1, 960, 540]} gelap={0.1 + 0.15 * (1 - kedip)}
      syutT={syut(t, [[135.0, 3.0, 1000, TANAH - 130, 0.2, 0, 0], [138.0, 1.6, 980, 600, 0.1], [140.3, 1.5, 960, 560, 0.15], [143.3, 2.2, 960, 560, 0.3]], 146.2, 0.9)}>
      <BayanganRizki x={960} t={t} lag={lag} kepala={20 + 10 * ki(t, 143.3, 144.2)} skala={1.5} />
      <Ranjang x={1360} lebar={360} />
      <Siluet spec={RIZKI} x={1060} y={TANAH + 56} arah={-1} hidup={t} pose={{ duduk: true, kepala: 26, lenganR: [60 + Math.sin(t * 22) * 4, 70], lenganL: [60, 70] }} />
      <Buku x={1010} y={TANAH - 36} s={0.4} buka={1} baris={8} berantakan={1} />
    </Ruang>
  );
};

// 146.2-152.8: Rizki mengangkat tangan kanan; bayangan TIDAK ikut. Lalu hening menjelang hantaman.
const Sc9 = (t: number) => {
  const angkat = ki(t, 146.4, 148.0);
  return (
    <Ruang t={t} nada="petromaks" nyala={0.7} petromaks={1500} cam={[1, 960, 540]} gelap={0.1}
      syutT={syut(t, [[146.2, 1.5, 960, 600, 0.1], [148.9, 2.3, 960, 560, 0.12, 20, 0], [151.4, 3.0, 1000, kepalaY(TANAH + 56, 1, 0.84) + 40, 0.15]], H_LAMA, 0.6)}>
      <BayanganRizki x={960} t={t} lag={9} kepala={26} tangan={0} skala={1.5} />
      <Ranjang x={1360} lebar={360} />
      <Siluet spec={RIZKI} x={1060} y={TANAH + 56} arah={-1} hidup={t} pose={{ duduk: true, kepala: 24, lenganR: [60 + 90 * angkat, 70 - 30 * angkat], lenganL: [60, 70] }} />
    </Ruang>
  );
};

// 152.8-156.1: hening. Cahaya merosot, bayangan menoleh pelan (dibisukan di suara), Rizki membeku.
const Sc10 = (t: number) => {
  const toleh = ki(t, 153.9, 155.6);
  return (
    <Ruang t={t} nada="petromaks" nyala={0.7 - 0.4 * ki(t, 153, 156)} petromaks={1500} cam={[1, 960, 540]} gelap={0.1 + 0.2 * ki(t, 154, 156)}
      syutT={syut(t, [[152.8, 2.0, 960, 580, 0.5, 20, 0]], H_LAMA, 0.4)}>
      <BayanganRizki x={960} t={t} lag={9} kepala={26 - 40 * toleh} skala={1.5} />
      <Ranjang x={1360} lebar={360} />
      <Siluet spec={RIZKI} x={1060} y={TANAH + 56} arah={-1} hidup={undefined} pose={{ duduk: true, kepala: 24, lenganR: [150, 40], lenganL: [60, 70] }} />
    </Ruang>
  );
};

// HANTAMAN: bayangan memanjang dan menerjang ke kamera, petromaks padam sekejap lalu menyala, dinding berderak.
const SceHit = (t: number) => {
  const u = t - H_LAMA;
  const amp = 30 * Math.exp(-u * 5) + 1;
  const gx = Math.sin(u * 120) * amp;
  const gy = Math.cos(u * 100) * amp * 0.7;
  const tajam = ki(u, 0, 0.16);
  const padam = ki(u, 0.12, 0.3) * (1 - ki(u, 0.45, 0.6)); // petromaks mati sekejap lalu menyala lagi
  const terang = 1 - 0.85 * padam;
  return (
    <g transform={kam(1.15 + 0.12 * Math.exp(-u * 4), 960 + gx, 470 + gy)}>
      <KelirKidung nada="petromaks" cx={0.78} cy={0.35} />
      {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => <rect key={px} x={px} y={-300} width={156} height={TANAH + 300} fill="#3a1a14" opacity={0.55 * terang} />)}
      {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => <rect key={`b${px}`} x={px + 156} y={-300} width={4} height={TANAH + 300} fill="#12060a" />)}
      <BayanganDinding x={960} y={TANAH} skala={1.9 + 1.5 * tajam} kabur={Math.max(2.5, 6 - 3 * tajam)} kuat={1}>
        <Siluet spec={DARSONO} x={960} y={TANAH + 6} hidup={t} pose={{ kepala: 14 - 10 * tajam, lenganR: [20 + 120 * tajam, 20], lenganL: [20 + 120 * tajam, 20] }} />
      </BayanganDinding>
      <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#0a0406" />
      <Siluet spec={RIZKI} x={1160 + 90 * ki(u, 0, 0.3)} y={TANAH + 56} arah={-1} hidup={t} pose={{ duduk: true, condong: -24 * ki(u, 0, 0.25), kepala: -20, lenganR: [130, 50], lenganL: [100, 40] }} />
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#fff0c8" opacity={0.5 * Math.exp(-u * 10)} />
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#02010a" opacity={0.78 * padam} />
    </g>
  );
};

// 158.7-170.7: lampu menyala lagi, bayangan normal satu, Rizki gemetar; buku jatuh terbuka di lantai.
const Sc11 = (t: number) => {
  const gemetar = Math.sin(t * 40) * 1.6;
  return (
    <Ruang t={t} nada="petromaks" nyala={0.7 * ki(t, 158.7, 159.6)} petromaks={1500} cam={[1, 960, 540]} gelap={0.1 + 0.2 * (1 - ki(t, 158.7, 159.6))}
      syutT={syut(t, [[158.1, 1.5, 980, 600, 0.08], [161.0, 2.6, 960, 560, 0.1], [164.2, 3.0, 1040, kepalaY(TANAH + 56, 1, 0.84) + 40, 0.15], [167.3, 2.4, 1000, TANAH - 40, 0.2]], 170.7)}>
      <BayanganRizki x={960} t={t} lag={0.3} kepala={22} skala={1.5} kuat={0.6} />
      <Ranjang x={1360} lebar={360} />
      <Siluet spec={RIZKI} x={1060 + gemetar} y={TANAH + 56} arah={-1} hidup={t} pose={{ duduk: true, condong: 6, kepala: 24, lenganR: [40, 60], lenganL: [40, 60] }} />
      {t > 167.3 ? <Buku x={820} y={TANAH - 30} s={0.5} buka={1} baris={0} /> : null}
    </Ruang>
  );
};

// 170.7-188.5: buku terbuka di halaman terakhir; tulisan muncul; tulisan ayah (cocok dengan nota toko).
const Sc12 = (t: number) => (
  <g transform={syut(t, [[170.6, 2.0, 960, TANAH - 100, 0.3], [175.2, 2.8, 1000, TANAH - 90, 0.15], [179.3, 2.8, 960, TANAH - 90, 0.2], [183.6, 2.8, 960, TANAH - 90, 0.3]], 188.9)}>
    <KelirKidung nada="nila" cx={0.5} cy={0.55} />
    <rect x={-400} y={TANAH - 40} width={W + 800} height={H} fill="#0c0508" />
    <Buku x={960} y={TANAH - 90} s={1.6} buka={1} baris={7} berantakan={0.4} merah={ki(t, 177.2, 180)} />
    {t > 183.6 ? <g opacity={ki(t, 183.6, 184.6)} transform={`translate(1340 ${TANAH - 120}) rotate(6)`}><rect x={-80} y={-60} width={160} height={110} fill="#efe4c8" /><path d="M -60 -30 q 40 -10 80 0 M -60 -6 q 30 -8 70 0 M -60 18 q 36 -8 56 0" stroke="#b3141c" strokeWidth={3} fill="none" /><text x={-60} y={46} fontFamily="Poppins" fontSize={10} fill="#3a2a20">NOTA TOKO KAIN</text></g> : null}
    {gelapRect(0.12)}
  </g>
);

// 189.1-196: tulisan ayahnya, baris demi baris, makin besar.
const Sc13 = (t: number) => {
  const baris = [
    [189.06, "Ratih sudah lunas."],
    [191.82, "Berikutnya: Rizki."],
    [194.32, "Malam Jumat Kliwon."],
  ] as [number, string][];
  return (
    <g transform={syut(t, [[188.9, 0.95, 960, 540, 0.08], [194.2, 1.05, 960, 560, 0.1]], 196.3)}>
      <KelirKidung nada="gudang" cx={0.5} cy={0.5} />
      <rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#0a0305" opacity={0.7} />
      <rect x={440} y={260} width={1040} height={520} rx={10} fill="#efe4c8" opacity={0.92} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={500} y1={320 + i * 54} x2={1420} y2={320 + i * 54} stroke="#8a7a58" strokeWidth={1.5} opacity={0.45} />)}
      {baris.map(([a, teks], i) => (
        <text key={i} x={540} y={390 + i * 130} fontFamily="'Caveat', 'Segoe Script', cursive" fontSize={64 + i * 6} fontWeight={700} fill="#b3141c" opacity={ki(t, a, a + 0.9)} letterSpacing={2}>
          {teks}
        </text>
      ))}
      {gelapRect(0.12)}
    </g>
  );
};

// 196.3-203.8: Rizki menoleh ke kalender; Malam Jumat Kliwon... adalah besok.
const Sc14 = (t: number) => {
  const toleh = ki(t, 196.6, 198);
  return (
    <Ruang t={t} nada="nila" nyala={0.4} petromaks={760} cam={[1, 960, 540]} gelap={0.2 + 0.8 * ki(t, 202.4, 203.8)}
      syutT={syut(t, [[196.3, 1.7, 1000, 640, 0.05], [198.7, 2.2, 1280, TANAH - 330, 0.2], [200.0, 3.0, 1280, TANAH - 330, 0.7]], AKHIR_LAMA)}>
      <Ranjang x={820} lebar={360} />
      <Kalender x={1280} y={TANAH - 330} s={1.0} lingkar={ki(t, 199.2, 201)} />
      <Siluet spec={RIZKI} x={1040} y={TANAH + 6} arah={1} hidup={t} pose={{ kepala: 10 - 24 * toleh, condong: -4 * toleh }} />
    </Ruang>
  );
};

// ---------- musik dan bunyi (T) ----------
const MUSIK_LAMA: PotonganMusik[] = [
  [38.0, 74.6, "lorong", 0.5],
  [95.0, 118.0, "gua", 0.47],
  [117.4, BH_LAMA, "lorong", 0.52],
  [160.0, 189.0, "hantu", 0.5],
  [188.4, AKHIR_LAMA, "lorong", 0.45],
];

// Gamelan: gong lambat saat melayat (duka), ramai saat pasar kain (lalu hilang menjelang bisikan Mbak Maya).
const GAMELAN_LAMA: [number, number, string, number][] = [
  [0.0, 30.0, "kidung/gamelan-gong.wav", 0.16],
  [73.6, 86.6, "kidung/gamelan-ramai.wav", 0.108],
];

const BUNYI_LAMA: [number, string, number, number?][] = [
  [34.7, "horor/tali/pintu-tutup", 0.2], // pintu lemari
  [H_LAMA, "horor/tali/atap-hantam", 0.7],
  [H_LAMA, "horor/tali/kayu-berat", 0.45],
  [H_LAMA + 0.3, "horor/tali/telinga", 0.14],
  [154.4, "horor/tali/lantai-derit", 0.5],
];

export const MUSIK_K2: PotonganMusik[] = MUSIK_LAMA.map(([a, b, n, v]) => [baru2k(a), baru2k(b), n, v] as PotonganMusik);
export const GAMELAN_K2: [number, number, string, number][] = GAMELAN_LAMA.map(([a, b, f, v]) => [baru2k(a), baru2k(b), f, v]);
export const BUNYI_K2: [number, string, number, number?][] = BUNYI_LAMA.map(([w, f, v, d]) => [baru2k(w), f, v, d] as [number, string, number, number?]);

export const CeritaKidung2: React.FC<{ T: number }> = ({ T: Tb }) => {
  const T = lama2k(Tb);
  let isi: React.ReactNode;
  if (T < 16.5) isi = Sc1(T);
  else if (T < 28.0) isi = Sc2(T);
  else if (T < 41.4) isi = Sc3(T);
  else if (T < 74.0) isi = Sc4(T);
  else if (T < 91.0) isi = Sc5(T);
  else if (T < 104.0) isi = Sc6(T);
  else if (T < 135.0) isi = Sc7(T);
  else if (T < 146.2) isi = Sc8(T);
  else if (T < 152.8) isi = Sc9(T);
  else if (T < H_LAMA) isi = Sc10(T);
  else if (T < 158.1) isi = SceHit(T);
  else if (T < 170.6) isi = Sc11(T);
  else if (T < 188.9) isi = Sc12(T);
  else if (T < 196.3) isi = Sc13(T);
  else isi = Sc14(T);
  const kedip = T >= H_LAMA - 0.1 && T < H_LAMA; // kedipan gelap 3 frame tepat sebelum hantaman
  return (
    <>
      {isi}
      {kedip ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" /> : null}
    </>
  );
};
