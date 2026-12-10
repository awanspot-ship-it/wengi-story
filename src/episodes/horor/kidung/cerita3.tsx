import React from "react";
import { Siluet } from "../../../characters/siluet/Siluet";
import type { SiluetSpec } from "../../../characters/siluet/Siluet";
import { BayanganDinding, Bukit, H, Kabut, TANAH, W } from "../../../characters/siluet/latar";
import type { PotonganMusik } from "../musik";
import { gelapRect, ki, kam, lerp, piece } from "../tali/cerita";
import { BENANG, EMAS, KelirKidung, NILA, PohonRindang, RumahJoglo, RumahLimasan, SIL } from "./aset";
import { ApiTangan, RIZKI, kepalaY, syut } from "./cerita1";
export { NASKAH3, UCAPAN3 } from "./data3";

// "Kidung Penenun Nyawa" Bagian 3 "Malam Rukiah" (FIKSI). T = detik berkas VO (public/kidung/vo3-final-v1.wav) + OFS3.
// Lokasi baru: desa sebelah, rumah Paman Fajar (kayu sederhana, hangat; beda dari joglo juragan), ruang doa, pos ronda.
// Jumpscare = suara termotivasi: satu ketukan nyata di pintu, hening, lalu semua jendela terbanting dan bayangan raksasa
// merobek dinding. Kalimat pemicu "Pintu rumah itu diketuk satu kali." dibisukan (diganti ketukan nyata).
export const OFS3 = 1.2;
export const T_KETUK3 = 116.1;
export const T_HANTAM3 = 117.7;
export const T_BERHENTI3 = 113.4; // "Kidung itu berhenti tepat di depan pintu.": semua latar mati
export const PEMICU3: [number, number] = [116.19, 118.12];
export const AKHIR_KIDUNG3 = 196.4;
export const BATAS_K3 = [14.9, 27.6, 47.0, 54.5, 73.0, 85.0, 97.2, 107.2, 169.4, 178.4];
const MERAH_T = "#d8242a";

const PAMAN: SiluetSpec = { rambut: "pendek", badan: 1.05, sarung: true, warna: SIL };
const USTAZ: SiluetSpec = { rambut: "peci", badan: 1.05, sarung: true, bungkuk: 8, warna: SIL };
const RIZKI_S = RIZKI;
const BAYANG: SiluetSpec = { rambut: "botak", tinggi: 1.18, badan: 1.1, lenganPanjang: 2.1, warna: SIL };

// ---------- aset ----------
// Sepeda kayuh siluet dengan Rizki di atasnya; roda berputar.
const Sepeda: React.FC<{ x: number; y?: number; s?: number; putar: number; condong?: number }> = ({ x, y = TANAH, s = 1, putar, condong = 8 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-90, 90].map((cx) => (
      <g key={cx} transform={`translate(${cx} -62) rotate(${putar})`}>
        <circle r={62} fill="none" stroke={SIL} strokeWidth={7} />
        {[0, 45, 90, 135].map((a) => <line key={a} x1={0} y1={-60} x2={0} y2={60} stroke={SIL} strokeWidth={2} transform={`rotate(${a})`} />)}
      </g>
    ))}
    <path d="M -90 -62 L -20 -150 L 70 -150 L 90 -62 M -20 -150 L 10 -62 L -90 -62 M 70 -150 L 60 -190 L 85 -192 M -20 -150 L -30 -176" stroke={SIL} strokeWidth={8} fill="none" strokeLinejoin="round" />
    <Siluet spec={RIZKI_S} x={-8} y={-74} s={0.8} pose={{ duduk: true, condong, kepala: 10, lenganL: [78, 8], lenganR: [78, 8] }} />
  </g>
);

// Rumah Paman Fajar dari luar: kayu sederhana beratap seng, serambi, jendela kecil, lampu teplok.
const RumahPaman: React.FC<{ x: number; s?: number; nyala?: number; malam?: boolean }> = ({ x, s = 1, nyala = 0.8, malam = false }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -240 -250 L 0 -340 L 240 -250 Z" fill={malam ? "#06040a" : "#2a1812"} />
    <rect x={-220} y={-250} width={440} height={250} fill={malam ? "#08060c" : "#321c14"} />
    {Array.from({ length: 12 }, (_, i) => -220 + i * 40).map((px) => <rect key={px} x={px} y={-250} width={3} height={250} fill="#140a08" opacity={0.7} />)}
    <rect x={-200} y={-180} width={80} height={80} fill="#ffcf7a" opacity={nyala} />
    <rect x={-164} y={-180} width={4} height={80} fill="#140a08" />
    <rect x={-60} y={-190} width={100} height={190} fill="#140a08" />
    <rect x={-250} y={-30} width={500} height={30} fill="#1c0e0a" />
    {[-230, 230].map((px) => <rect key={px} x={px - 6} y={-250} width={12} height={220} fill="#140a08" />)}
  </g>
);

// Kemeja dibungkus kain putih (bungkusan), dengan benang merah yang bisa merayap keluar.
const Bungkusan: React.FC<{ x: number; y: number; s?: number; benang?: number; t: number; abu?: number }> = ({ x, y, s = 1, benang = 0, t, abu = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 C -100 -50 -60 -84 0 -84 C 60 -84 100 -50 90 0 Z" fill="#e8e0cc" />
    <path d="M -60 -10 C -40 -50 40 -50 60 -10" stroke="#b8ae94" strokeWidth={3} fill="none" />
    <path d="M -20 -40 C -4 -30 12 -30 24 -42" stroke="#b8ae94" strokeWidth={3} fill="none" />
    {abu > 0 ? <path d="M -70 0 C -50 -34 50 -34 70 0 Z" fill="#6a6258" opacity={abu} /> : null}
    {benang > 0
      ? [0, 1, 2].map((i) => {
          const p = Math.min(1, benang * (1 + i * 0.12));
          const bx = 20 + i * 14;
          return <path key={i} d={`M ${bx} -60 C ${bx + 40} ${-40 - Math.sin(t * 3 + i) * 12} ${bx + 80 * p} ${-14 + Math.sin(t * 2 + i) * 6} ${bx + 130 * p} 6`} stroke={BENANG} strokeWidth={4} fill="none" strokeDasharray={`${240 * p} 400`} />;
        })
      : null}
  </g>
);

// Interior rumah Paman: dinding papan kayu terang kusam, tikar pandan, pintu depan dan dua jendela berdaun.
const InteriorPaman: React.FC<{ t: number; terang?: number; jendelaBuka?: number; sobek?: number; nada?: "senja" | "malam" | "pagi" }> = ({ t, terang = 0.7, jendelaBuka = 0, sobek = 0, nada = "malam" }) => (
  <g>
    <KelirKidung nada={nada === "malam" ? "petromaks" : nada === "senja" ? "senja" : "pagi"} cx={0.45} cy={0.35} kedip={0.3 + 0.2 * Math.sin(t * 9)} />
    <rect x={-400} y={0} width={W + 800} height={TANAH} fill="#2a160e" opacity={nada === "malam" ? 0.88 : 0.62} />
    {Array.from({ length: 18 }, (_, i) => -380 + i * 140).map((px) => (
      <g key={px}>
        <rect x={px} y={0} width={4} height={TANAH} fill="#0e0604" opacity={0.7} />
        <rect x={px + 4} y={0} width={136} height={TANAH} fill={px % 280 ? "#3c2216" : "#341c12"} opacity={0.5 + 0.3 * terang} />
      </g>
    ))}
    <rect x={-400} y={250} width={W + 800} height={14} fill="#140a06" />
    {/* jendela berdaun dua (terbanting terbuka saat jumpscare) */}
    {[300, 1420].map((jx) => (
      <g key={jx}>
        <rect x={jx} y={330} width={200} height={260} fill="#0a0612" />
        <rect x={jx + 8} y={338} width={184} height={244} fill="#7a98c8" opacity={jendelaBuka * 0.9} />
        <g transform={`translate(${jx} 330)`}><rect x={0} y={0} width={100 * (1 - jendelaBuka)} height={260} fill="#3c2216" stroke="#140a06" strokeWidth={4} /></g>
        <g transform={`translate(${jx + 200} 330)`}><rect x={-100 * (1 - jendelaBuka)} y={0} width={100 * (1 - jendelaBuka)} height={260} fill="#3c2216" stroke="#140a06" strokeWidth={4} /></g>
      </g>
    ))}
    {/* pintu depan */}
    <rect x={860} y={300} width={200} height={TANAH - 300} fill="#1c0e08" stroke="#0a0504" strokeWidth={6} />
    <rect x={878} y={330} width={164} height={170} fill="none" stroke="#0e0604" strokeWidth={3} opacity={0.7} />
    <circle cx={1030} cy={600} r={9} fill="#8a6a3a" />
    <rect x={860} y={TANAH - 8} width={200} height={8} fill="#04020a" opacity={0.9} />
    {sobek > 0 ? (
      <g>
        <path d={`M 700 0 L ${720 - 30 * sobek} ${220} L ${690 + 40 * sobek} ${420} L ${740 - 50 * sobek} ${620} L ${700 + 30 * sobek} ${TANAH} L ${700 + 300 * sobek} ${TANAH} L ${760 + 340 * sobek} ${600} L ${700 + 380 * sobek} ${380} L ${770 + 320 * sobek} ${200} L ${700 + 300 * sobek} 0 Z`} fill="#04020a" />
      </g>
    ) : null}
    {/* lantai tikar */}
    <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#1c120a" />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 26 }, (_, c) => <rect key={`${r}${c}`} x={-400 + c * 100 + (r % 2) * 50} y={TANAH + r * 28 + r * r * 5} width={94} height={24 + r * 5} fill={(r + c) % 2 ? "#3a2616" : "#2a180e"} opacity={0.5} />))}
  </g>
);

// lampu teplok di lantai/meja
const Teplok: React.FC<{ x: number; y?: number; t: number; nyala?: number }> = ({ x, y = TANAH, t, nyala = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-52} r={160} fill="#ffd28a" opacity={0.16 * nyala * (0.92 + 0.08 * Math.sin(t * 17))} />
    <rect x={-18} y={-30} width={36} height={30} fill={SIL} />
    <path d="M -14 -30 Q -14 -60 0 -62 Q 14 -60 14 -30 Z" fill="#fff4cf" opacity={0.25 + 0.7 * nyala} />
    <ellipse cx={0} cy={-46} rx={6} ry={11} fill="#fffbe8" opacity={nyala} />
  </g>
);

// Pos ronda dengan kentongan bambu bergantung dan pemukul.
const PosRonda: React.FC<{ x: number; s?: number; pukul?: number }> = ({ x, s = 1, pukul = 0 }) => (
  <g transform={`translate(${x} ${TANAH}) scale(${s})`}>
    <path d="M -150 -240 L 0 -320 L 150 -240 Z" fill="#06040a" />
    {[-130, 130].map((px) => <rect key={px} x={px - 7} y={-240} width={14} height={240} fill="#06040a" />)}
    <rect x={-150} y={-110} width={300} height={14} fill="#06040a" />
    <rect x={-150} y={-240} width={300} height={12} fill="#06040a" />
    <g transform={`translate(0 -190) rotate(${Math.sin(pukul * 18) * 3 * pukul})`}>
      <rect x={-12} y={-30} width={4} height={30} fill="#06040a" />
      <rect x={12} y={-30} width={4} height={30} fill="#06040a" />
      <rect x={-70} y={0} width={140} height={44} rx={22} fill="#0c0810" stroke="#2a2030" strokeWidth={2} />
      <rect x={-52} y={18} width={104} height={7} rx={3} fill="#02010a" />
    </g>
    <g transform={`translate(${90 - 40 * pukul} -120) rotate(${-30 + 50 * pukul})`}><rect x={-5} y={-90} width={10} height={90} fill="#06040a" /></g>
  </g>
);

// Wajah/profil dekat (close-up tokoh tanpa seluruh tubuh): leher ke atas dari Siluet.
const Tangan: React.FC<{ x: number; y: number; s?: number; gemetar?: number; t: number; benang?: number; menadah?: number }> = ({ x, y, s = 1, gemetar = 0, t, benang = 0, menadah = 0 }) => (
  <g transform={`translate(${x + Math.sin(t * 40) * 2 * gemetar} ${y + Math.cos(t * 36) * 2 * gemetar}) scale(${s}) rotate(${-8 * menadah})`}>
    <path d="M -110 90 L -70 -10 C -64 -34 -40 -44 -26 -34 L -22 -64 C -20 -76 -6 -76 -6 -64 L -6 -40 L 0 -84 C 2 -96 16 -94 16 -82 L 14 -40 L 26 -78 C 30 -88 42 -84 40 -74 L 30 -34 L 46 -56 C 52 -64 62 -58 58 -50 L 38 0 C 30 30 20 56 10 90 Z" fill={SIL} />
    <path d="M -64 40 C -20 20 20 20 70 44" stroke="#e8e0cc" strokeWidth={0} fill="none" />
    {benang > 0 ? [0, 1, 2, 3].map((i) => <path key={i} d={`M ${-70 + i * 5} ${30 + i * 8} C ${-20 + i * 10} ${-10 + i * 4} ${30 - i * 6} ${70} ${70} ${40 + i * 6}`} stroke={BENANG} strokeWidth={5} fill="none" strokeDasharray={`${220 * benang} 300`} />) : null}
  </g>
);

// ---------- adegan ----------
// 1.2-14.8: Rizki mengayuh sepeda menembus kabut subuh menuju desa sebelah, tiba di rumah Paman Fajar.
const Sc1 = (t: number) => {
  const x = piece(t, [[0, 120], [11.6, 1500], [14.9, 1500]]);
  const putar = t * 480;
  return (
    <g transform={syut(t, [[0, 1.15, 460, 640, 0.1, 380, 0], [5.0, 3.0, 900, TANAH - 150, 0.2, 380, 0], [8.8, 1.4, 1100, 650, 0.1, 400, 0], [11.4, 1.5, 1500, 650, 0.12]], 14.9)}>
      <KelirKidung nada="pagi" cx={0.3} cy={0.55} />
      <Bukit geser={0} warna="#6a4a48" dasar={760} tinggi={300} benih={5} kabur={8} />
      <Bukit geser={90} warna="#4a3238" dasar={800} tinggi={200} benih={9} kabur={6} />
      <PohonRindang x={380} s={1.0} warna="#1a0e14" t={t} />
      <PohonRindang x={1020} s={0.8} warna="#1a0e14" t={t + 2} />
      <RumahPaman x={1640} s={0.95} nyala={0.5 + 0.4 * ki(t, 11, 13)} />
      <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#0e0608" />
      <Sepeda x={x} s={0.8} putar={putar} />
      <Kabut t={t} kuat={0.3} warna="#e8d8d0" />
      {gelapRect(0.12)}
    </g>
  );
};

// 15.5-27.4: Paman Fajar melihat lebam lima jari (close-up bahu), membaca buku, wajah pucat, "Kamu tidak sendirian lagi."
const Sc2 = (t: number) => {
  const lihat = ki(t, 17.6, 18.8);
  const buku = ki(t, 20.6, 21.4) * (1 - ki(t, 23.0, 23.5));
  const tepuk = ki(t, 25.4, 26.2);
  return (
    <g transform={syut(t, [[14.9, 1.35, 960, 640, 0.1], [17.6, 3.4, 1010, TANAH - 330, 0.15], [20.6, 2.8, 1000, TANAH - 240, 0.2], [23.1, 3.4, 840, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.2], [25.4, 2.2, 960, 600, 0.08]], 27.6)}>
      <InteriorPaman t={t} terang={0.6} nada="pagi" />
      <Teplok x={560} t={t} nyala={0.5} />
      <Siluet spec={RIZKI_S} x={1060} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: 20, lenganL: [20, 30] }} />
      <Siluet spec={PAMAN} x={820} y={TANAH + 6} hidup={t} pose={{ kepala: 14 + 6 * lihat, condong: 8 * lihat, lenganR: [40 + 40 * buku + 40 * tepuk, 60], lenganL: [50 * buku, 40] }} />
      {lihat > 0.2 && t < 20.5 ? <g transform="translate(1040 560)" opacity={ki(t, 17.8, 18.4)}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-60 + i * 30} cy={Math.abs(i - 2) * 6} rx={9} ry={20} fill="#3a2a8a" opacity={0.75} transform={`rotate(${(i - 2) * 12} ${-60 + i * 30} 0)`} />)}</g> : null}
      {buku > 0.1 ? <rect x={780} y={TANAH - 300} width={90} height={66} fill="#e8dcc0" opacity={buku * 0.8} /> : null}
      {gelapRect(0.1 + 0.2 * ki(t, 23.1, 24.4) * (1 - ki(t, 25.2, 25.8)))}
    </g>
  );
};

// 28.0-52.6: sore. Ustaz Ahmad membaca buku, bertanya soal kain, Rizki membuka tas: kemeja ada di dasar tas.
const Sc3 = (t: number) => {
  const geleng = Math.sin((t - 42.6) * 7) * ki(t, 42.5, 42.7) * (1 - ki(t, 43.6, 43.9));
  const buka = ki(t, 44.6, 45.8);
  return (
    <g transform={syut(t, [[27.6, 1.6, 960, 620, 0.1], [31.8, 2.8, 900, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.15], [34.8, 2.4, 1000, TANAH - 250, 0.15], [40.0, 2.6, 1040, kepalaY(TANAH + 6, 1, 0.84) + 40, 0.15, 10, 0], [44.0, 2.2, 1040, TANAH - 150, 0.3], [47.0, 3.8, 1040, TANAH - 90, 0.4]], 52.6)}>
      <InteriorPaman t={t} terang={0.5} nada="senja" />
      <Teplok x={1380} t={t} nyala={0.5} />
      <Siluet spec={USTAZ} x={840} y={TANAH + 6} hidup={t} pose={{ condong: 10, kepala: 22, lenganR: [60, 70], lenganL: [60, 70] }} />
      <Siluet spec={RIZKI_S} x={1130} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: 14 + 8 * geleng, lenganL: [20 + 50 * buka, 50 * buka] }} />
      <Siluet spec={PAMAN} x={1330} y={TANAH + 6} arah={-1} hidup={t + 1} pose={{ kepala: 12 }} />
      {t > 34.8 && t < 38 ? <rect x={800} y={TANAH - 300} width={90} height={66} fill="#e8dcc0" opacity={0.8} /> : null}
      {t > 44.6 ? <g transform={`translate(1100 ${TANAH - 40})`} opacity={ki(t, 44.6, 45.4)}><path d="M -90 0 C -90 -60 -50 -90 0 -90 C 50 -90 90 -60 90 0 Z" fill="#3a2a20" stroke="#140a06" strokeWidth={4} /><rect x={-60} y={-52} width={120} height={30} fill="#1c2340" opacity={ki(t, 47.2, 48.4)} /><path d="M -30 -50 L 0 -34 L 30 -50" stroke={BENANG} strokeWidth={3} fill="none" opacity={ki(t, 49.5, 51)} /></g> : null}
      {gelapRect(0.14 + 0.1 * ki(t, 47, 50))}
    </g>
  );
};

// 54.7-72.6: malam Jumat Kliwon: ruang tengah, doa. Rizki di tengah, bungkusan kain putih di depannya.
const Sc4 = (t: number) => {
  const tadah = ki(t, 63.9, 64.6);
  return (
    <g transform={syut(t, [[52.6, 1.45, 960, 620, 0.08], [57.1, 2.6, 960, TANAH - 120, 0.15], [59.2, 3.2, 960, TANAH - 90, 0.2], [63.9, 2.6, 860, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.15], [67.7, 2.6, 1090, kepalaY(TANAH + 6, 1, 1.05) + 40, 0.15], [70.7, 1.5, 960, 620, 0.08]], 73.0)}>
      <InteriorPaman t={t} terang={0.8} nada="malam" />
      <Teplok x={560} t={t} nyala={0.9} />
      <Teplok x={1400} t={t + 1} nyala={0.9} />
      <Bungkusan x={960} y={TANAH + 6} s={1.0} t={t} />
      <Siluet spec={USTAZ} x={740} y={TANAH + 56} hidup={t} pose={{ duduk: true, kepala: 22, condong: 6, lenganR: [60 + 20 * tadah, 70 - 20 * tadah], lenganL: [60 + 20 * tadah, 70 - 20 * tadah] }} />
      <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={-1} hidup={t + 2} pose={{ duduk: true, kepala: 26, lenganL: [40, 70], lenganR: [40, 70] }} />
      <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 22, lenganR: [60 + 14 * Math.sin(t * 1.6), 70], lenganL: [60, 70] }} />
      {gelapRect(0.1)}
    </g>
  );
};

// 73.1-85.0: dari kejauhan "tek tek tek": close-up jendela dan wajah menoleh.
const Sc5 = (t: number) => {
  const toleh = ki(t, 73.5, 74.6);
  const getar = Math.sin(t * 60) * 1.5 * (ki(t, 75.7, 76) + ki(t, 77.2, 77.5) + ki(t, 78.7, 79) > 0 ? 1 : 0);
  return (
    <g transform={syut(t, [[73.0, 1.8, 1100, 640, 0.1], [75.7, 3.1, 380, 520, 0.2], [80.2, 3.0, 1030, kepalaY(TANAH + 50, 1, 0.84) + 40, 0.25], [82.0, 1.9, 960, 600, 0.08]], 85.0)}>
      <InteriorPaman t={t} terang={0.7} nada="malam" />
      <Teplok x={1400} t={t} nyala={0.85 - 0.2 * ki(t, 75.7, 79)} />
      <Siluet spec={USTAZ} x={740} y={TANAH + 56} hidup={t} pose={{ duduk: true, kepala: 22, lenganR: [70, 60], lenganL: [70, 60] }} />
      <Siluet spec={RIZKI_S} x={1010 + getar} y={TANAH + 50} arah={toleh > 0.5 ? 1 : -1} hidup={t + 2} pose={{ duduk: true, kepala: 22 - 18 * toleh, lenganL: [40, 70], lenganR: [40, 70] }} />
      <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 18 - 10 * toleh }} />
      <Bungkusan x={960} y={TANAH + 6} t={t} />
      {gelapRect(0.16)}
    </g>
  );
};

// 85.2-97.2: kidung terbawa angin, semakin dekat: kamera maju ke jendela gelap; cahaya lampu menggigil.
const Sc6 = (t: number) => (
  <g transform={syut(t, [[85.0, 1.6, 960, 640, 0.1], [89.7, 3.1, 330, 520, 0.4, 20, 0], [92.9, 2.4, 1010, kepalaY(TANAH + 50, 1, 0.84) + 40, 0.3], [95.6, 3.4, 1010, kepalaY(TANAH + 50, 1, 0.84) + 40, 0.35]], 97.2)}>
    <InteriorPaman t={t} terang={0.6} nada="malam" />
    <Teplok x={1400} t={t} nyala={0.6 + 0.2 * Math.sin(t * 5)} />
    <Siluet spec={USTAZ} x={740} y={TANAH + 56} hidup={t} pose={{ duduk: true, kepala: 22, lenganR: [70, 60], lenganL: [70, 60] }} />
    <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={1} hidup={t + 2} pose={{ duduk: true, kepala: 8, lenganL: [40, 70], lenganR: [40, 70] }} />
    <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 18 }} />
    <Bungkusan x={960} y={TANAH + 6} t={t} />
    {gelapRect(0.2 + 0.1 * ki(t, 92, 97))}
  </g>
);

// 97.5-107.2: kerah mengencang; benang merah merayap keluar dari kain putih, melilit pergelangan.
const Sc7 = (t: number) => {
  const benang = ki(t, 100.0, 103.8);
  const lilit = ki(t, 103.6, 106.8);
  return (
    <g transform={syut(t, [[97.2, 3.2, 1030, kepalaY(TANAH + 50, 1, 0.84) + 60, 0.2], [100.0, 3.0, 960, TANAH - 90, 0.15], [102.6, 3.6, 1060, TANAH - 160, 0.3], [106.0, 2.0, 960, 620, 0.1]], 107.2)}>
      <InteriorPaman t={t} terang={0.6} nada="malam" />
      <Teplok x={1400} t={t} nyala={0.6} />
      <Bungkusan x={960} y={TANAH + 6} s={1.0} t={t} benang={benang} />
      <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={-1} hidup={t} pose={{ duduk: true, kepala: 30 - 10 * ki(t, 97.5, 99), condong: 8, lenganL: [30 + 30 * ki(t, 97.5, 98.5), 80 * ki(t, 97.5, 98.5)], lenganR: [50, 60 - 10 * lilit] }} />
      {t > 103 ? <Tangan x={1090} y={TANAH - 80} s={0.9} t={t} benang={lilit} gemetar={0.6} /> : null}
      {gelapRect(0.14)}
    </g>
  );
};

// 107.4-113.3: Ustaz lantang berdoa, kidung berhenti: semua latar mati.
const Sc8 = (t: number) => (
  <g transform={syut(t, [[107.2, 3.2, 740, kepalaY(TANAH + 56, 1, 1.05) + 40, 0.2], [109.5, 2.6, 800, 640, 0.2], [111.2, 1.8, 960, 600, 0.3]], T_BERHENTI3 + 1.2, 0.6)}>
    <InteriorPaman t={t} terang={0.6} nada="malam" />
    <Teplok x={1400} t={t} nyala={0.7} />
    <Bungkusan x={960} y={TANAH + 6} t={t} benang={1} />
    <Siluet spec={USTAZ} x={740} y={TANAH + 56} hidup={t} pose={{ duduk: true, kepala: 12 - 8 * ki(t, 109.5, 110.5), condong: 4, lenganR: [70, 50], lenganL: [70, 50] }} />
    <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={-1} hidup={t} pose={{ duduk: true, kepala: 24, lenganL: [40, 70], lenganR: [50, 50] }} />
    <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 20 }} />
    {gelapRect(0.14)}
  </g>
);

// 114.3-117.7: hening. Pintu dari dalam, kamera merayap; ketukan satu kali (pintu bergetar); lalu hantaman.
const Sc9 = (t: number) => {
  const tok = t >= T_KETUK3 ? Math.exp(-(t - T_KETUK3) * 18) * Math.sin((t - T_KETUK3) * 80) * 4 : 0;
  return (
    <g transform={syut(t, [[T_BERHENTI3 + 1.2, 1.2, 960, 620, 0.5, 0, 20], [T_KETUK3 - 0.4, 2.0, 960, 600, 0.12]], T_HANTAM3, 0.4)}>
      <InteriorPaman t={t} terang={0.35} nada="malam" />
      <Teplok x={1400} t={t} nyala={0.3} />
      <g transform={`translate(${tok} 0)`}>
        <Siluet spec={USTAZ} x={740} y={TANAH + 56} pose={{ duduk: true, kepala: 8, lenganR: [70, 50], lenganL: [70, 50] }} />
        <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={-1} pose={{ duduk: true, kepala: 12, lenganL: [40, 70], lenganR: [50, 50] }} />
        <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} pose={{ duduk: true, kepala: 12 }} />
      </g>
      {gelapRect(0.26 + 0.18 * ki(t, 114.5, 116))}
    </g>
  );
};

// HANTAMAN: semua jendela terbanting terbuka bersamaan, cahaya biru masuk, dinding robek seperti kain disobek, bayangan raksasa terbentang.
const SceHit = (t: number) => {
  const u = t - T_HANTAM3;
  const amp = 30 * Math.exp(-u * 5) + 1;
  const gx = Math.sin(u * 120) * amp;
  const gy = Math.cos(u * 100) * amp * 0.7;
  const buka = ki(u, 0, 0.12);
  const sobek = ki(u, 0.05, 0.4);
  const kilat = Math.exp(-u * 9);
  return (
    <g transform={kam(1.05 + 0.1 * Math.exp(-u * 4), 960 + gx, 620 + gy)}>
      <InteriorPaman t={t} terang={0.5} nada="malam" jendelaBuka={buka} sobek={sobek} />
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#9ab4e8" opacity={0.28 * buka * (1 - ki(u, 0.2, 1.4))} />
      <Teplok x={1400} t={t} nyala={0.25} />
      <Siluet spec={USTAZ} x={740} y={TANAH + 56} pose={{ duduk: true, kepala: -10, condong: -10 * ki(u, 0, 0.3), lenganR: [110, 40], lenganL: [110, 40] }} />
      <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={-1} pose={{ duduk: true, kepala: -16, condong: -20 * ki(u, 0, 0.25), lenganL: [120, 40], lenganR: [100, 40] }} />
      <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} pose={{ duduk: true, kepala: -10, condong: -14 * ki(u, 0, 0.3) }} />
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#e8f0ff" opacity={0.55 * kilat} />
      {gelapRect(0.1)}
    </g>
  );
};

// bayangan hitam setinggi atap di dinding: jari terlalu panjang seperti benang; kamera mendorong pelan.
const BayanganRaksasa: React.FC<{ t: number; x?: number; skala?: number; kuat?: number; jari?: number; kabur?: number }> = ({ t, x = 960, skala = 2.4, kuat = 1, jari = 1, kabur = 4 }) => (
  <g>
    <BayanganDinding x={x} y={TANAH} skala={skala} kabur={kabur} kuat={kuat}>
      <Siluet spec={BAYANG} x={x} y={TANAH + 6} hidup={t} pose={{ kepala: 18 + 4 * Math.sin(t * 0.8), lenganR: [26 + 6 * Math.sin(t * 1.3), 10], lenganL: [26 - 6 * Math.sin(t * 1.1), 10] }} />
    </BayanganDinding>
    {jari > 0
      ? [-2, -1, 0, 1, 2].map((i) => (
          <path key={i} d={`M ${x + 140 + i * 6} ${TANAH - 330} C ${x + 220 + i * 18} ${TANAH - 300 + Math.sin(t * 2 + i) * 14} ${x + 300 + i * 34} ${TANAH - 260 + Math.cos(t * 1.7 + i) * 18} ${x + 420 + i * 60 * jari} ${TANAH - 200 + i * 20}`} stroke={SIL} strokeWidth={5 - Math.abs(i) * 0.6} fill="none" opacity={0.85 * kuat} />
        ))
      : null}
  </g>
);

// 117.9-136: bayangan terbentang, jari seperti benang, suaranya seperti kain dirobek; "Yang sudah berjanji... harus membayar."
const Sc10 = (t: number) => (
  <g transform={syut(t, [[117.7, 1.1, 960, 560, 0.12], [120.4, 1.5, 1060, 440, 0.1], [124.7, 2.9, 1300, TANAH - 210, 0.2, -80, 0], [128.7, 1.3, 960, 520, 0.2], [132.2, 1.0, 960, 560, 0.1], [135.8, 1.5, 960, 480, 0.2]], 139.7, 0.8)}>
    <InteriorPaman t={t} terang={0.4} nada="malam" jendelaBuka={1} sobek={1} />
    <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#9ab4e8" opacity={0.1} />
    <BayanganRaksasa t={t} x={860} skala={2.6} jari={ki(t, 122.4, 125)} />
    <Siluet spec={USTAZ} x={740} y={TANAH + 56} hidup={t} pose={{ duduk: true, kepala: 0, lenganR: [80, 50], lenganL: [80, 50] }} />
    <Siluet spec={RIZKI_S} x={1010} y={TANAH + 50} arah={-1} hidup={t} pose={{ duduk: true, kepala: -8, condong: -10, lenganL: [100, 40], lenganR: [90, 40] }} />
    <Siluet spec={PAMAN} x={1190} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: -4, condong: -8 }} />
    {gelapRect(0.1)}
  </g>
);

// 139.8-148: Ustaz berdiri, tangannya tidak gemetar, menjawab bayangan.
const Sc11 = (t: number) => {
  const berdiri = ki(t, 139.8, 140.8);
  return (
    <g transform={syut(t, [[139.7, 1.3, 900, 560, 0.15], [141.4, 3.4, 730, TANAH - 210, 0.1], [142.4, 1.7, 900, 600, 0.12], [146.0, 3.0, 740, kepalaY(TANAH + 6, 1, 1.05) + 60, 0.15]], 148.3, 0.7)}>
      <InteriorPaman t={t} terang={0.4} nada="malam" jendelaBuka={1} sobek={1} />
      <BayanganRaksasa t={t} x={1000} skala={2.6} jari={1} />
      <Siluet spec={PAMAN} x={1260} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 0, condong: -8 }} />
      <Siluet spec={RIZKI_S} x={1130} y={TANAH + 50} arah={-1} hidup={t} pose={{ duduk: true, kepala: -8, condong: -10, lenganL: [100, 40], lenganR: [90, 40] }} />
      <g transform={`translate(0 ${(1 - berdiri) * 54})`}>
        <Siluet spec={USTAZ} x={760} y={TANAH + 6 + (1 - berdiri) * 50} hidup={t} pose={{ kepala: -4, lenganR: [24, 10], lenganL: [24, 10], condong: -2 }} />
      </g>
      {gelapRect(0.1)}
    </g>
  );
};

// 148.3-159.6: doa dilantunkan; benang di pergelangan mengendur dan putus; bayangan mengerut dan merayap ke celah pintu.
const Sc12 = (t: number) => {
  const kendur = ki(t, 150.3, 152.7);
  const putus = ki(t, 152.9, 154.4);
  const kecil = ki(t, 154.9, 159.6);
  return (
    <g transform={syut(t, [[148.3, 1.8, 900, 640, 0.1], [150.3, 3.4, 1090, TANAH - 90, 0.2], [153.0, 3.6, 1090, TANAH - 90, 0.3], [154.9, 1.2, 960, 560, 0.1], [157.6, 2.0, 960, 640, 0.1, 100, 0]], 159.85)}>
      <InteriorPaman t={t} terang={0.5} nada="malam" jendelaBuka={1} sobek={1 - 0.7 * kecil} />
      {kecil < 0.98 ? <BayanganRaksasa t={t} x={lerp(1000, 960, kecil)} skala={lerp(2.6, 0.5, kecil)} jari={1 - kecil} kuat={1 - 0.3 * kecil} /> : null}
      <Teplok x={1400} t={t} nyala={0.5} />
      <Siluet spec={USTAZ} x={760} y={TANAH + 6} hidup={t} pose={{ kepala: 6, lenganR: [40, 60], lenganL: [40, 60] }} />
      <Siluet spec={PAMAN} x={1260} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 12 }} />
      <Siluet spec={RIZKI_S} x={1130} y={TANAH + 50} arah={-1} hidup={t} pose={{ duduk: true, kepala: 24, lenganL: [40, 70], lenganR: [60, 50] }} />
      {t >= 150.3 && t < 154.9 ? <Tangan x={1090} y={TANAH - 70} s={0.9} t={t} benang={(1 - kendur * 0.4) * (1 - putus)} gemetar={0.4 * (1 - kendur)} /> : null}
      {gelapRect(0.1 + 0.2 * kecil)}
    </g>
  );
};

// 159.9-168.8: bisikan terakhir "Kalau begitu... yang berjanji." dari celah pintu; hening.
const Sc13 = (t: number) => (
  <g transform={syut(t, [[159.85, 1.8, 960, 700, 0.8, 0, -60], [163.6, 3.2, 960, TANAH - 120, 0.1], [167.6, 1.9, 960, 640, 0.1]], 169.4, 0.5)}>
    <InteriorPaman t={t} terang={0.3} nada="malam" jendelaBuka={1} />
    <rect x={956} y={TANAH - 12} width={108} height={12} fill="#02010a" />
    <rect x={956} y={TANAH - 12} width={108 * (0.5 + 0.5 * Math.sin(t * 2))} height={2} fill="#6a1218" opacity={0.6 * ki(t, 163.4, 164.2) * (1 - ki(t, 165.4, 167))} />
    <Teplok x={1400} t={t} nyala={0.25} />
    {gelapRect(0.34 + 0.2 * ki(t, 167, 169))}
  </g>
);

// 169.6-178.2: Paman memeluk Rizki yang menangis; kemeja menjadi abu di dalam kain putih tanpa api.
const Sc14 = (t: number) => {
  const abu = ki(t, 172.7, 175.2);
  return (
    <g transform={syut(t, [[169.4, 2.0, 1120, 640, 0.15], [172.7, 3.4, 960, TANAH - 60, 0.1], [175.9, 1.6, 1120, 640, 0.08]], 178.4)}>
      <InteriorPaman t={t} terang={0.7} nada="malam" jendelaBuka={0} />
      <Teplok x={560} t={t} nyala={0.85} />
      <Teplok x={1400} t={t} nyala={0.85} />
      <Bungkusan x={960} y={TANAH + 6} t={t} abu={abu} />
      <Siluet spec={PAMAN} x={1060} y={TANAH + 6} hidup={t} pose={{ condong: 10, kepala: 18, lenganR: [70, 30], lenganL: [70, 30] }} />
      <Siluet spec={RIZKI_S} x={1180} y={TANAH + 6} arah={-1} hidup={t + 1} pose={{ condong: 20, kepala: 30 + 6 * Math.sin(t * 9), lenganL: [40, 70], lenganR: [40, 70] }} />
      <Siluet spec={USTAZ} x={760} y={TANAH + 6} hidup={t + 2} pose={{ kepala: 20, lenganR: [24, 30], lenganL: [24, 30] }} />
      {gelapRect(0.1)}
    </g>
  );
};

// 178.8-196.4: dari arah Desa Karangjati sebelas kilometer: kentongan dipukul satu-satu; Rizki mendengar.
const Sc15 = (t: number) => {
  const pukul = [186.5, 188.0, 190.2].reduce((a, k) => a + (t > k ? Math.exp(-(t - k) * 5) : 0), 0);
  const dengar = ki(t, 184.0, 186);
  return (
    <g transform={syut(t, [[178.4, 1.2, 1240, 640, 0.25, -100, 0], [184.0, 3.0, 1040, kepalaY(TANAH + 6, 1, 0.84) + 50, 0.15], [190.8, 3.4, 1040, kepalaY(TANAH + 6, 1, 0.84) + 40, 0.25]], AKHIR_KIDUNG3, 0.7)}>
      {t < 183.9 ? (
        <g>
          <KelirKidung nada="nila" cx={0.8} cy={0.25} />
          <PohonRindang x={180} s={1.0} warna="#05040a" t={t} />
          <RumahJoglo x={1480} s={0.55} jendela={0.15} warna="#05030a" />
          <RumahLimasan x={1120} s={0.55} warna="#05030a" />
          <PosRonda x={740} s={0.85} pukul={Math.min(1, pukul)} />
          <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#030208" />
          <Kabut t={t} kuat={0.14} warna="#8a9ac8" />
        </g>
      ) : (
        <g>
          <InteriorPaman t={t} terang={0.3} nada="malam" />
          <Teplok x={560} t={t} nyala={0.5} />
          <Siluet spec={RIZKI_S} x={1040} y={TANAH + 6} hidup={t} pose={{ kepala: 14 - 20 * dengar, condong: -4 * dengar, lenganL: [20, 30] }} />
        </g>
      )}
      {gelapRect(0.2 + 0.7 * ki(t, 194.4, AKHIR_KIDUNG3))}
    </g>
  );
};

// ---------- musik dan bunyi (T) ----------
export const MUSIK_K3: PotonganMusik[] = [
  [0.0, 52.6, "lorong", 0.45],
  [52.0, 73.6, "lorong", 0.4],
  [72.6, T_BERHENTI3 + 0.6, "gua", 0.47],
  [120.0, 167.0, "hantu", 0.5],
  [168.2, 178.8, "lorong", 0.45],
  [178.0, AKHIR_KIDUNG3, "hantu", 0.4],
];

// Gamelan gong lambat menemani kidung yang terbawa angin (lirih).
export const GAMELAN_K3: [number, number, string, number][] = [[84.4, T_BERHENTI3 + 0.4, "kidung/gamelan-gong.wav", 0.14]];

// "tek" alat tenun dari kejauhan (ketukan nyata dipelankan), dan hantaman jendela terbanting.
const TEK3 = [75.7, 77.2, 78.7];
const TEK_ALAT3 = Array.from({ length: 60 }, (_, i) => 80.2 + i * 0.55).filter((t) => t < T_BERHENTI3);
export const BUNYI_K3: [number, string, number, number?][] = [
  ...TEK3.map((t) => [t, "horor/tali/ketok-asli", 0.12] as [number, string, number]),
  ...TEK_ALAT3.map((t, i) => [t, "horor/tali/ketok-asli", 0.04 + (i % 2) * 0.015] as [number, string, number]),
  [T_KETUK3, "horor/tali/ketok-asli", 0.55],
  [T_HANTAM3, "horor/tali/atap-hantam", 0.75],
  [T_HANTAM3, "horor/tali/kayu-berat", 0.45],
  [T_HANTAM3, "horor/tali/pintu-tutup", 0.4],
  [T_HANTAM3 + 0.06, "horor/tali/pintu-tutup", 0.32],
  [T_HANTAM3 + 0.13, "horor/tali/pintu-tutup", 0.28],
  [T_HANTAM3 + 0.3, "horor/tali/telinga", 0.14],
  [186.5, "horor/tali/kentongan", 0.3],
  [188.0, "horor/tali/kentongan", 0.24],
  [190.2, "horor/tali/kentongan", 0.2],
];

export const CeritaKidung3: React.FC<{ T: number }> = ({ T }) => {
  let isi: React.ReactNode;
  if (T < 14.9) isi = Sc1(T);
  else if (T < 27.6) isi = Sc2(T);
  else if (T < 52.6) isi = Sc3(T);
  else if (T < 73.0) isi = Sc4(T);
  else if (T < 85.0) isi = Sc5(T);
  else if (T < 97.2) isi = Sc6(T);
  else if (T < 107.2) isi = Sc7(T);
  else if (T < T_BERHENTI3 + 1.2) isi = Sc8(T);
  else if (T < T_HANTAM3) isi = Sc9(T);
  else if (T < 117.9) isi = SceHit(T);
  else if (T < 139.7) isi = Sc10(T);
  else if (T < 148.3) isi = Sc11(T);
  else if (T < 159.85) isi = Sc12(T);
  else if (T < 169.4) isi = Sc13(T);
  else if (T < 178.4) isi = Sc14(T);
  else isi = Sc15(T);
  const kedip = T >= T_HANTAM3 - 0.1 && T < T_HANTAM3; // kedipan gelap 3 frame tepat sebelum hantaman
  return (
    <>
      {isi}
      {kedip ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" /> : null}
    </>
  );
};

// pemakaian warna agar impor tidak dianggap tak terpakai
export const _PAL3 = [EMAS, NILA, MERAH_T, ApiTangan];
