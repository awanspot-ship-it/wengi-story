import React from "react";
import { Siluet } from "../../../characters/siluet/Siluet";
import type { SiluetSpec } from "../../../characters/siluet/Siluet";
import { BayanganDinding, Bulan, H, Kabut, TANAH, W } from "../../../characters/siluet/latar";
import type { PotonganMusik } from "../musik";
import { gelapRect, ki, kam, lerp, piece } from "../tali/cerita";
import { AlatTenunLatar, BENANG, EMAS, GudangTenun, InteriorJoglo, KelirKidung, LantaiUbin, MejaJati, NILA, PagarTembok, Petromaks, PohonRindang, RakBenang, Ranjang, RumahJoglo, RumahLimasan, SIL } from "./aset";
export { NASKAH1, UCAPAN1 } from "./data1";

// "Kidung Penenun Nyawa" Bagian 1 "Kidung Tengah Malam" (FIKSI). T = detik berkas VO (public/kidung/vo1-final-v1.wav) + OFS1.
// Identitas visual sendiri (aset.tsx): rumah joglo juragan, gebyok, ubin, petromaks, gudang tenun; palet marun-nila; benang merah.
// Kalimat pemicu "Rizki merasakan napas hangat di tengkuknya." dibisukan (tetap di naskah): hening panjang lalu hantaman (delayed scare).
export const JUDUL_KIDUNG = "KIDUNG PENENUN NYAWA";
export const OFS1 = 1.2;
export const T_HANTAM1 = 155.6; // ayah tiba-tiba berdiri di belakang Rizki; narasi "Kamu belum waktunya..." masuk 158,15
export const PEMICU1: [number, number] = [152.67, 155.94]; // baris subtitle yang disembunyikan
export const T_BERHENTI1 = 147.5; // "Lalu kidung itu berhenti.": semua latar berhenti
export const AKHIR_KIDUNG1 = 219.4;
export const TEK_VO = [66.2, 67.2, 68.2]; // pencerita mengucap "tek" (bunyi alat tenun ditempel di sini)
// batas adegan (transisi torak dipasang di Bagian1.tsx; sekitar jumpscare potong langsung)
export const BATAS_K1 = [8.1, 13.8, 25.0, 32.4, 50.3, 63.3, 74.3, 82.2, 98.8, 118.4, 123.8, 147.5, 170.5, 174.3, 178.6, 183.0, 201.4];

export const DARSONO: SiluetSpec = { rambut: "peci", badan: 1.15, jaket: true, warna: SIL };
export const RATIH: SiluetSpec = { rambut: "kerudung", rok: true, warna: SIL };
export const RIZKI: SiluetSpec = { rambut: "pendek", tinggi: 0.84, badan: 0.92, warna: SIL };
export const DOKTER: SiluetSpec = { rambut: "pendek", tas: true, warna: SIL };
export const WARGA_K: SiluetSpec[] = [
  { rambut: "peci", sarung: true, warna: SIL },
  { rambut: "kerudung", rok: true, warna: SIL },
  { rambut: "pendek", sarung: true, badan: 1.08, warna: SIL },
  { rambut: "sanggul", rok: true, warna: SIL },
];

// ---------- aset khusus adegan ----------
// Alat tenun bukan mesin (ATBM): dua tiang, balok atas, gun naik-turun, torak meluncur, kain merah tua yang bisa menetes.
export const AlatTenun: React.FC<{ x: number; y?: number; s?: number; t: number; torak?: number; gerak?: number; basah?: number; kain?: string }> = ({ x, y = TANAH, s = 1, t, torak = 0.5, gerak = 0, basah = 0, kain = "#8a1218" }) => {
  const sisir = -232 + Math.sin(t * 11) * 10 * gerak;
  const tx = -150 + 300 * torak;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-360} width={20} height={360} fill={SIL} />
      <rect x={180} y={-360} width={20} height={360} fill={SIL} />
      <rect x={-220} y={-372} width={440} height={22} fill={SIL} />
      <rect x={-210} y={-130} width={420} height={18} fill={SIL} />
      <rect x={-170} y={-60} width={340} height={14} fill={SIL} />
      {Array.from({ length: 22 }, (_, i) => -160 + i * 15.2).map((lx) => (
        <line key={lx} x1={lx} y1={-350} x2={lx} y2={-180} stroke={BENANG} strokeWidth={2} opacity={0.6} />
      ))}
      <rect x={-166} y={sisir} width={332} height={10} fill={SIL} />
      <rect x={-160} y={-180} width={320} height={52} fill={kain} />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-160} x2={160} y1={-176 + i * 7} y2={-176 + i * 7} stroke="#4a080c" strokeWidth={2} />)}
      <path d={`M ${tx - 34} -190 L ${tx + 34} -190 L ${tx + 22} -182 L ${tx - 22} -182 Z`} fill="#3a2010" />
      {basah > 0
        ? [-120, -60, 10, 70, 130].map((dx, i) => {
            const u = (t * 0.9 + i * 0.37) % 1;
            return <ellipse key={dx} cx={dx} cy={-124 + u * 120} rx={3} ry={5} fill="#8a1218" opacity={basah * (1 - u)} />;
          })
        : null}
      {basah > 0 ? <ellipse cx={0} cy={-2} rx={150 * basah} ry={8} fill="#3a0608" opacity={0.85} /> : null}
      <rect x={-120} y={-92} width={240} height={14} fill={SIL} />
      <rect x={-110} y={-80} width={12} height={80} fill={SIL} />
      <rect x={98} y={-80} width={12} height={80} fill={SIL} />
    </g>
  );
};

// Dinding papan gudang dari dekat dengan satu celah bercahaya merah (adegan mengintip).
export const DindingPapan: React.FC<{ terang: number; t: number }> = ({ terang, t }) => (
  <g>
    <rect x={-400} y={-300} width={W + 800} height={TANAH + 300} fill="#140809" />
    {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => (
      <g key={px}>
        <rect x={px} y={-300} width={156} height={TANAH + 300} fill="#1e0d0f" />
        <line x1={px + 40} y1={-300} x2={px + 46} y2={TANAH} stroke="#0e0506" strokeWidth={3} />
        <line x1={px + 110} y1={-300} x2={px + 104} y2={TANAH} stroke="#0e0506" strokeWidth={2} />
      </g>
    ))}
    <rect x={1116} y={-300} width={8} height={TANAH + 300} fill="#ff8a4a" opacity={terang * (0.85 + 0.15 * Math.sin(t * 9))} />
    <rect x={1060} y={-300} width={120} height={TANAH + 300} fill="#ff4a2a" opacity={terang * 0.12} />
    <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#070305" />
  </g>
);

// Kemeja tenun nila terlipat di atas kasur, nama disulam benang merah di kerah.
export const Kemeja: React.FC<{ x: number; y: number; s?: number; sulam?: number }> = ({ x, y, s = 1, sulam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-36} width={220} height={40} rx={6} fill={NILA} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-104 + i * 26} -30 l 8 -4 l 8 4 l -8 4 Z`} fill={EMAS} opacity={0.35} />)}
    <path d="M -46 -36 L 0 -10 L 46 -36 L 30 -48 L 0 -30 L -30 -48 Z" fill="#161c34" />
    <path d="M -30 -48 L 0 -30 L 30 -48" stroke={BENANG} strokeWidth={3} fill="none" opacity={sulam} />
    <text x={0} y={-16} textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight={700} fontSize={13} letterSpacing={3} fill="#d8242a" opacity={sulam}>RIZKI</text>
  </g>
);

// Pelita/petromaks yang dibawa tangan: titik api dengan pendar putih-hangat.
export const ApiTangan: React.FC<{ x: number; y: number; r?: number; t: number; kuat?: number }> = ({ x, y, r = 120, t, kuat = 1 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#ffe0a0" opacity={0.2 * kuat * (0.9 + 0.1 * Math.sin(t * 13))} />
    <ellipse cx={x} cy={y} rx={8} ry={11} fill="#fffbe8" opacity={kuat} />
  </g>
);

// Ruang dalam rumah joglo (ruang makan / kamar ibu / kamar Rizki).
export const Ruang: React.FC<{ t: number; cam: [number, number, number]; syutT?: string; nada?: "petromaks" | "pagi" | "nila"; nyala?: number; gelap?: number; petromaks?: number; jendela?: { x: number; warna: string; o: number }; children?: React.ReactNode }> = ({ t, cam, syutT, nada = "petromaks", nyala = 1, gelap = 0.15, petromaks = 960, jendela, children }) => (
  <g transform={syutT ?? kam(cam[0], cam[1], cam[2])}>
    <KelirKidung nada={nada} cx={petromaks / W} cy={0.35} kedip={0.3 + 0.2 * Math.sin(t * 9)} />
    <InteriorJoglo terang={nada === "nila" ? 0.2 : nyala} jendela={jendela} />
    <LantaiUbin terang={nada === "nila" ? 0.25 : 0.4 + 0.4 * nyala} />
    {nada !== "pagi" ? <Petromaks x={petromaks} nyala={nyala} t={t} /> : null}
    {children}
    {gelapRect(gelap)}
  </g>
);

export const Tidur: React.FC<{ spec: SiluetSpec; x: number; t: number }> = ({ spec, x, t }) => (
  <g transform={`translate(${x} ${TANAH - 110}) rotate(-90)`}><Siluet spec={spec} x={0} y={0} s={1} hidup={t} /></g>
);

// Luar ruangan desa juragan (senja / malam nila)
export const Desa: React.FC<{ t: number; malam?: boolean; joglo?: number; gudang?: number; gudangTerang?: number; pintu?: number; warga?: boolean }> = ({ t, malam = false, joglo, gudang, gudangTerang = 0, pintu = 0 }) => (
  <>
    <KelirKidung nada={malam ? "nila" : "senja"} cx={malam ? 0.78 : 0.3} cy={malam ? 0.25 : 0.5} />
    {malam ? <Bulan x={1560} y={190} r={56} warna="#d8dcea" /> : null}
    <PohonRindang x={180} s={1.1} t={t} warna={malam ? "#05040a" : "#1a0c12"} />
    <PohonRindang x={1760} s={1.0} t={t + 1} warna={malam ? "#05040a" : "#1a0c12"} />
    {!malam ? [380, 1560].map((x) => <RumahLimasan key={x} x={x} s={0.75} />) : null}
    {gudang !== undefined ? <GudangTenun x={gudang} s={0.95} terang={gudangTerang} pintu={pintu} /> : null}
    {joglo !== undefined ? <RumahJoglo x={joglo} s={1} jendela={malam ? 0.12 : 0.85} warna={malam ? "#05030a" : SIL} /> : null}
    <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill={malam ? "#030208" : "#0c0508"} />
    <Kabut t={t} kuat={malam ? 0.12 : 0.1} warna={malam ? "#8a9ac8" : "#f0c8a8"} />
  </>
);

// ---------- bahasa kamera ----------
// Tiap adegan dipecah jadi beberapa SHOT (potong keras di antara shot): [mulai, skala, x, y, dSkala?, dx?, dy?].
// Kamera bergerak pelan selama shot (dorong/geser) + goyang tangan halus. Skala acuan (portrait): 1,2 lebar · 1,8 medium · 2,8-3,4 close-up.
// Pusat kepala siluet = y - 292 × skala × tinggi (Rizki tinggi 0,84).
export type Shot = [number, number, number, number, number?, number?, number?];
export const syut = (t: number, daftar: Shot[], akhir: number, goyang = 1) => {
  let i = 0;
  while (i < daftar.length - 1 && t >= daftar[i + 1][0]) i++;
  const [a, s, x, y, ds = s * 0.06, dx = 0, dy = 0] = daftar[i];
  const b = i + 1 < daftar.length ? daftar[i + 1][0] : akhir;
  const p = ki(t, a, b);
  const sk = s + ds * p;
  const gx = ((Math.sin(t * 0.73) * 5 + Math.sin(t * 1.91) * 2) * goyang) / sk;
  const gy = ((Math.cos(t * 0.87) * 4 + Math.sin(t * 1.37) * 1.5) * goyang) / sk;
  return kam(sk, x + dx * p + gx, y + dy * p + gy);
};
export const kepalaY = (y: number, s = 1, tg = 1) => y - 292 * s * tg;


// Close-up wajah Bu Ratih berbaring (profil menghadap ke atas di atas bantal): bibir bisa bergerak tanpa suara.
const CloseIbu = (t: number, bibir: number, dorong: number) => (
  <g transform={kam(1.25 + 0.25 * dorong, 960 + Math.sin(t * 0.7) * 4, 600)}>
    <KelirKidung nada="petromaks" cx={0.35} cy={0.25} kedip={0.3 + 0.2 * Math.sin(t * 9)} />
    <rect x={-400} y={-300} width={W + 800} height={H + 600} fill="#1a070c" opacity={0.55} />
    <rect x={560} y={640} width={820} height={150} rx={60} fill="#e8dcc0" opacity={0.16} />
    <rect x={-400} y={760} width={W + 800} height={600} fill="#120509" />
    <g transform="translate(980 680) rotate(-90) scale(1.7)">
      <path d={`M -90 80 C -120 30 -120 -60 -60 -118 C -10 -140 30 -130 46 -108 C 62 -86 70 -70 70 -58 L 74 -40 C 86 -26 100 -14 100 -8 C 96 0 86 2 78 4 C 84 10 86 16 84 18 C ${80 - 2 * bibir} ${24 + 2 * bibir} 76 ${26 + 3 * bibir} 74 ${28 + 3 * bibir} C 80 ${32 + 4 * bibir} 84 ${36 + 5 * bibir} 82 ${40 + 5 * bibir} C 80 54 76 64 70 70 C 56 86 38 94 26 96 L 14 150 L -70 150 Z`} fill={SIL} />
      <path d={`M 46 -108 C 62 -86 70 -70 70 -58 L 74 -40 C 86 -26 100 -14 100 -8 C 96 0 86 2 78 4 C 84 10 86 16 84 18 M 82 ${40 + 5 * bibir} C 80 54 76 64 70 70 C 56 86 38 94 26 96`} stroke="#ffd8a0" strokeWidth={2.2} fill="none" opacity={0.55} />
      <circle cx={52} cy={-46} r={2.4} fill="#fff4dc" opacity={0.8} />
      <path d="M 46 -108 C 10 -150 -70 -150 -112 -70 C -136 -20 -130 60 -92 160 L 30 160 C 20 120 22 104 26 96 C -20 110 -60 60 -50 0 C -44 -50 -10 -96 46 -108 Z" fill="#1c0c16" />
      <path d="M 46 -108 C 10 -150 -70 -150 -112 -70 C -136 -20 -130 60 -92 160" stroke={EMAS} strokeWidth={2} fill="none" opacity={0.25} />
    </g>
    {gelapRect(0.12)}
  </g>
);

// ---------- adegan ----------
const Sc1 = (t: number) => {
  const xd = lerp(560, 900, ki(t, 1, 8));
  const sapa = ki(t, 4.6, 5.2) * (1 - ki(t, 6.4, 7));
  return (
    <g transform={syut(t, [[0, 1.05, 900, 620, 0.08], [3.6, 1.9, xd - 40, 600, 0.1]], 8.1)}>
      <Desa t={t} joglo={960} />
      <PagarTembok x0={520} x1={1400} />
      <Siluet spec={DARSONO} x={xd} y={TANAH + 6} hidup={t} pose={{ langkah: t * 4.2, kepala: 4, lenganR: sapa > 0 ? [60 + 70 * sapa, 40] : undefined }} />
      {[[1080, -1], [1200, -1], [700, 1]].map(([x, a], i) => {
        const tunduk = ki(t, 4.4 + i * 0.5, 5.2 + i * 0.5);
        return <Siluet key={x} spec={WARGA_K[i]} x={x} y={TANAH + 6} s={0.9} arah={a as 1 | -1} hidup={t + i} pose={{ kepala: 10 + 16 * tunduk, condong: 14 * tunduk, lenganR: [20 * tunduk, 60 * tunduk] }} />;
      })}
      {gelapRect(0.06)}
    </g>
  );
};

const Sc2 = (t: number) => {
  const beri = ki(t, 9.0, 10.2);
  const angguk = Math.max(0, Math.sin((t - 10.6) * 5)) * ki(t, 10.6, 11) * (1 - ki(t, 12.6, 13.2));
  return (
    <g transform={syut(t, [[8.1, 1.8, 965, 600, 0.08], [10.6, 2.9, 990, 640, 0.15, 10, 0]], 13.8)}>
      <Desa t={t} joglo={1500} />
      <PagarTembok x0={-200} x1={W + 200} gapura={1500} />
      <Siluet spec={DARSONO} x={860} y={TANAH + 6} hidup={t} pose={{ kepala: 10, lenganR: [70 * beri, 30 - 20 * beri] }} />
      <Siluet spec={WARGA_K[2]} x={1070} y={TANAH + 6} arah={-1} s={0.95} hidup={t + 1} pose={{ condong: 18 * beri + 8 * angguk, kepala: 20 + 14 * angguk, lenganL: [60 * beri, 30 + 30 * beri], lenganR: [50 * beri, 40] }} />
      {beri > 0.6 ? <rect x={960} y={TANAH - 205} width={26} height={14} fill="#e8dcb8" opacity={ki(t, 9.8, 10.2) * (1 - ki(t, 12.4, 13))} /> : null}
      {gelapRect(0.06)}
    </g>
  );
};

// joglo megah, lalu kamera menyusur ke gudang dan berhenti di gembok
const Sc3 = (t: number) => (
  <g transform={syut(t, [[13.8, 1.1, 680, 620, 0.15], [18.2, 1.3, 1040, 620, 0.2, 300, 0], [22.3, 2.6, 1360, 740, 0.7]], 25)}>
    <Desa t={t} joglo={640} gudang={1340} gudangTerang={0.05} />
    {gelapRect(0.08 + 0.2 * ki(t, 19, 25))}
  </g>
);

const Sc4 = (t: number) => {
  const tawa = Math.max(0, Math.sin(t * 7)) * ki(t, 28.6, 29) * (1 - ki(t, 31.6, 32.2));
  return (
    <Ruang t={t} cam={[1, 960, 540]} gelap={0.04} syutT={syut(t, [[25, 1.6, 960, 640, 0.08], [28.5, 2.9, 985, kepalaY(TANAH + 50, 1, 0.84) + 30, 0.15]], 32.4)}>
      <MejaJati x={960} />
      <Siluet spec={DARSONO} x={760} y={TANAH + 60} hidup={t} pose={{ duduk: true, kepala: 4 - 6 * tawa, lenganR: [40 + 10 * Math.sin(t * 2), 40] }} />
      <Siluet spec={RATIH} x={1170} y={TANAH + 56} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 6 - 8 * tawa, lenganL: [40, 50] }} />
      <Siluet spec={RIZKI} x={980} y={TANAH + 50} hidup={t + 2} pose={{ duduk: true, kepala: -6 - 10 * tawa, lenganR: [50, 70] }} />
    </Ruang>
  );
};

const Sc5 = (t: number) => {
  if (t < 35.9) return CloseIbu(t, 0, ki(t, 32.4, 35.9));
  if (t >= 44.3) return CloseIbu(t, ki(t, 47.4, 47.8) * Math.max(0, Math.sin(t * 9)) * (1 - ki(t, 49.6, 50)), ki(t, 44.3, 50.3));
  const dokter = ki(t, 41.6, 42.2);
  const goyangIbu = ki(t, 37, 38) * (1 - ki(t, 41, 41.6));
  const kepalaIbu: [number, number] = [1108, TANAH - 112];
  return (
    <Ruang t={t} cam={[1, 960, 540]} nyala={0.45} petromaks={760} gelap={0.2}
      syutT={syut(t, [[32.4, 3.1, kepalaIbu[0] + 20, kepalaIbu[1] - 10, 0.2], [35.9, 1.75, 1100, 690, 0.08], [41.6, 2.0, 860, 600, 0.1], [44.3, 3.2, kepalaIbu[0] + 10, kepalaIbu[1] - 10, 0.5]], 50.3)}>
      <Ranjang x={1230} />
      <g transform={`rotate(${Math.sin(t * 9) * 0.25 * ki(t, 46, 47)} ${kepalaIbu[0]} ${kepalaIbu[1]})`}><Tidur spec={RATIH} x={1400} t={t} /></g>
      <Siluet spec={RIZKI} x={940 + 30 * goyangIbu} y={TANAH + 50} hidup={t + 1} pose={{ duduk: true, condong: 22 * goyangIbu, kepala: 22 - 10 * goyangIbu, lenganR: [40 + 40 * goyangIbu + Math.sin(t * 14) * 10 * goyangIbu, 60 - 40 * goyangIbu] }} />
      <g opacity={dokter * (1 - ki(t, 44, 44.6))}>
        <Siluet spec={DOKTER} x={760} y={TANAH + 6} hidup={t} pose={{ kepala: 10 + Math.sin(t * 6) * 9 * ki(t, 42.4, 43.4), lenganL: [10, 20], lenganR: [24, 40] }} />
      </g>
    </Ruang>
  );
};

// malam: ayah membawa petromaks dari rumah ke gudang; pintu ditutup
const Sc6 = (t: number) => {
  const x = piece(t, [[50.3, 640], [59.6, 1290], [63.3, 1290]]);
  const masuk = ki(t, 59.6, 60.6);
  return (
    <g transform={syut(t, [[50.3, 1.2, 800, 620, 0.06, 120, 0], [54.6, 2.1, x, 600, 0.05], [59.4, 2.4, 1300, 700, 0.2]], 63.3)}>
      <Desa t={t} malam joglo={480} gudang={1300} gudangTerang={0.35 * ki(t, 60.6, 61.4)} pintu={1 - ki(t, 60.9, 61.3)} />
      <g opacity={1 - masuk}>
        <Siluet spec={DARSONO} x={x} y={TANAH + 6} hidup={t} pose={{ langkah: t < 59.6 ? t * 3.8 : undefined, lenganR: [55, 30], kepala: 4 }} />
        <ApiTangan x={x + 62} y={TANAH - 168} r={100} t={t} />
      </g>
      {gelapRect(0.14)}
    </g>
  );
};

// gudang: celah merah berdenyut tiap "tek"; lalu gudang sendirian di malam
const Sc7 = (t: number) => {
  const denyut = TEK_VO.reduce((a, k) => a + (t > k ? Math.exp(-(t - k) * 6) : 0), 0);
  return (
    <g transform={syut(t, [[63.3, 1.5, 1300, 680, 0.8], [69.9, 1.15, 1250, 600, 0.06]], 74.3)}>
      <Desa t={t} malam joglo={420} gudang={1300} gudangTerang={0.35 + 0.5 * Math.min(1, denyut)} />
      {gelapRect(0.16)}
    </g>
  );
};

// kamar Rizki: terjaga, lalu menoleh ke jendela berjeruji yang memerah
const Sc8 = (t: number) => {
  const toleh = ki(t, 78.6, 79.6);
  const ky = kepalaY(TANAH - 14, 1, 0.84);
  return (
    <Ruang t={t} nada="nila" nyala={0.15} petromaks={600} cam={[1, 960, 540]} gelap={0.22} jendela={{ x: 1340, warna: "#ff6a3a", o: 0.35 + 0.15 * Math.sin(t * 7) }}
      syutT={syut(t, [[74.3, 1.8, 1100, 640, 0.1], [78.4, 3.2, 1020, ky + 10, 0.3]], 82.2)}>
      <Ranjang x={1060} lebar={360} />
      <Siluet spec={RIZKI} x={1000} y={TANAH - 14} arah={1} hidup={t} pose={{ duduk: true, kepala: -6 - 16 * toleh, condong: -4 * toleh, lenganL: [30, 60] }} />
    </Ruang>
  );
};

// bayangan ayah menenun di dinding gudang merah; close-up tangan bayangan, lalu kepala yang bergoyang
const Sc9 = (t: number) => {
  const goyang = Math.sin(t * 1.6) * 7;
  const tenun = Math.sin(t * 3.4);
  return (
    <g transform={syut(t, [[82.2, 1.25, 960, 560, 0.2], [90.3, 2.3, 1040, 560, 0.15], [94.5, 3.0, 960, 480, 0.4]], 98.8)}>
      <KelirKidung nada="gudang" cx={0.5} cy={0.55} kedip={0.5 + 0.3 * Math.sin(t * 9)} />
      {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => <rect key={px} x={px} y={-300} width={4} height={TANAH + 300} fill="#0e0506" opacity={0.6} />)}
      <BayanganDinding x={960} y={TANAH} skala={1.6} kabur={4} kuat={0.8}>
        <g transform={`rotate(${goyang} 960 ${TANAH - 200})`}>
          <Siluet spec={DARSONO} x={960} y={TANAH + 50} hidup={t} pose={{ duduk: true, kepala: 12 + goyang, lenganL: [70 + 12 * tenun, 20 - 10 * tenun], lenganR: [70 - 12 * tenun, 20 + 10 * tenun] }} />
        </g>
      </BayanganDinding>
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={420 + i * 130} y1={-300} x2={440 + i * 128} y2={TANAH} stroke={BENANG} strokeWidth={2.5} opacity={0.45 * ki(t, 90.3, 94)} />)}
      <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#070305" />
      {gelapRect(0.12)}
    </g>
  );
};

// mengendap: close-up kaki telanjang, medium, lebar menuju gudang, close-up wajah menutup hidung
const Sc10 = (t: number) => {
  const x = piece(t, [[98.8, 520], [112.6, 1080], [118.4, 1180]]);
  const tutup = ki(t, 112.8, 113.6);
  const ky = kepalaY(TANAH + 6, 1, 0.84);
  return (
    <g transform={syut(t, [[98.8, 3.0, x + 10, TANAH - 40, 0.05], [102.1, 1.9, x, 640, 0.06], [107.9, 1.25, 1150, 620, 0.1], [112.7, 3.2, x + 20, ky + 20, 0.3]], 118.4)}>
      <Desa t={t} malam gudang={1450} gudangTerang={0.4 + 0.15 * Math.sin(t * 5)} />
      <Siluet spec={RIZKI} x={x} y={TANAH + 6} hidup={t} pose={{ langkah: t < 118 ? t * 2.2 : undefined, condong: 14, kepala: 8 + 6 * tutup, lenganR: tutup > 0 ? [70 * tutup + 20, 140 * tutup] : [10, 10] }} />
      {gelapRect(0.18)}
    </g>
  );
};

// mengintip: close-up celah merah, lalu profil Rizki mendekatkan mata
const Sc11 = (t: number) => {
  const dekat = ki(t, 121.4, 123.2);
  const rx = lerp(860, 1000, dekat);
  return (
    <g transform={syut(t, [[118.4, 2.5, 1120, 520, 0.3], [121.4, 3.2, 1060, kepalaY(TANAH + 6, 1.25, 0.84) + 20, 0.3]], 123.8)}>
      <DindingPapan terang={0.8} t={t} />
      <Siluet spec={RIZKI} x={rx} y={TANAH + 6} s={1.25} hidup={t} pose={{ condong: lerp(6, 22, dekat), kepala: 6, lenganR: [40, 60], lenganL: [30, 50] }} />
      {gelapRect(0.14)}
    </g>
  );
};

// dalam gudang: lebar, close-up torak meluncur, medium alat tenun, close-up kain merah menetes, menyapu gudang kosong
const Sc12 = (t: number) => {
  const tor = 0.5 + 0.5 * Math.sin(t * 3.4);
  const basah = ki(t, 135.9, 140.9);
  const torX = 980 + (-150 + 300 * tor) * 1.25;
  return (
    <g transform={syut(t, [[123.8, 1.2, 960, 600, 0.1], [128.2, 2.8, torX, TANAH - 236, 0.05], [133.4, 1.7, 980, 600, 0.1], [135.9, 2.7, 980, TANAH - 150, 0.5], [143.3, 1.25, 700, 600, 0.05, 500, 0]], 147.5)}>
      <KelirKidung nada="gudang" cx={0.3} cy={0.35} kedip={0.5 + 0.3 * Math.sin(t * 7)} />
      {Array.from({ length: 16 }, (_, i) => -320 + i * 160).map((px) => <rect key={px} x={px} y={-300} width={4} height={TANAH + 300} fill="#0a0406" opacity={0.6} />)}
      {[380, 640, 1300, 1560].map((x) => <AlatTenunLatar key={x} x={x} s={0.55} />)}
      <RakBenang x={1720} s={0.9} />
      <line x1={560} y1={-300} x2={560} y2={290} stroke={SIL} strokeWidth={4} />
      <Petromaks x={560} y={330} nyala={0.7} t={t} />
      <rect x={-400} y={TANAH} width={W + 800} height={H - TANAH + 300} fill="#0a0305" />
      <AlatTenun x={980} s={1.25} t={t} torak={tor} gerak={1} basah={basah} />
      {gelapRect(0.12)}
    </g>
  );
};

// hening: close-up profil Rizki membeku, lalu medium dengan ruang kosong di belakangnya (tempat ayah akan muncul)
const Sc13 = (t: number) => {
  const redup = ki(t, 149.6, 150.8);
  return (
    <g transform={syut(t, [[147.5, 3.1, 1050, kepalaY(TANAH + 6, 1.25, 0.84) + 20, 0.2], [151.5, 1.9, 900, 560, 0.35]], T_HANTAM1, 0.6)}>
      <DindingPapan terang={0.8 * (1 - 0.7 * redup)} t={t} />
      <Siluet spec={RIZKI} x={1000} y={TANAH + 6} s={1.25} pose={{ condong: 22, kepala: 6, lenganR: [40, 60], lenganL: [30, 50] }} />
      {gelapRect(0.2 + 0.2 * redup)}
    </g>
  );
};

// HANTAMAN: petromaks ayah terangkat tiba-tiba, sosoknya menjulang tepat di belakang Rizki, tangan mencengkeram bahu
const SceHit = (t: number) => {
  const u = t - T_HANTAM1;
  const amp = 28 * Math.exp(-u * 5) + 1;
  const gx = Math.sin(u * 120) * amp;
  const gy = Math.cos(u * 100) * amp * 0.7;
  const terang = Math.exp(-u * 2.2);
  return (
    <g transform={kam(1.9 + 0.25 * Math.exp(-u * 4), 900 + gx, 560 + gy)}>
      <DindingPapan terang={0.25} t={t} />
      <Siluet spec={RIZKI} x={1000} y={TANAH + 6} s={1.25} pose={{ condong: 22 - 30 * ki(u, 0, 0.3), kepala: -10, lenganR: [60, 30], lenganL: [50, 30] }} />
      <Siluet spec={DARSONO} x={800} y={TANAH + 6} s={1.45} hidup={t} pose={{ kepala: 18, lenganR: [82, 18], lenganL: [62, 20], condong: 6 }} />
      <ApiTangan x={690} y={TANAH - 470} r={260} t={t} kuat={0.6 + 0.4 * terang} />
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#fff0c8" opacity={0.55 * Math.exp(-u * 9)} />
      {gelapRect(0.05 + 0.25 * (1 - terang))}
    </g>
  );
};

// "Kamu belum waktunya ke sini, Le.": close-up wajah ayah tersenyum, two-shot, close-up cengkeraman di bahu
const Sc14 = (t: number) => {
  const remas = ki(t, 164.2, 167);
  const gx = remas > 0 && t < 170 ? Math.sin(t * 50) * 2.5 * remas : 0;
  const kyA = kepalaY(TANAH + 6, 1.45);
  return (
    <g transform={syut(t, [[158.1, 3.0, 840, kyA + 30, 0.25], [161.4, 1.75, 920, 560, 0.1], [164.2, 3.1, 1000 + gx, TANAH - 250, 0.3]], 170.5)}>
      <DindingPapan terang={0.2} t={t} />
      <Siluet spec={DARSONO} x={820} y={TANAH + 6} s={1.45} hidup={t} pose={{ kepala: 18 - 8 * ki(t, 160, 161), lenganR: [82 + 6 * remas, 18], lenganL: [62, 20], condong: 6 + 6 * remas }} />
      <Siluet spec={RIZKI} x={1040} y={TANAH + 6} s={1.25} arah={-1} hidup={t} pose={{ condong: 10 + 18 * remas, kepala: 14 + 10 * remas, lenganR: [20 + 30 * remas, 40], lenganL: [20, 40] }} />
      <ApiTangan x={700} y={TANAH - 470} r={240} t={t} kuat={0.7} />
      {gelapRect(0.14)}
    </g>
  );
};

const Sc15 = (t: number) => {
  const x = piece(t, [[170.5, 1240], [174.3, 760]]);
  return (
    <g transform={syut(t, [[170.5, 1.7, x - 40, 600, 0.06]], 174.3)}>
      <Desa t={t} malam joglo={380} />
      <Siluet spec={DARSONO} x={x - 120} y={TANAH + 6} s={1.15} arah={-1} hidup={t} pose={{ langkah: t * 3.6, lenganL: [70, 10] }} />
      <Siluet spec={RIZKI} x={x + 30} y={TANAH + 6} arah={-1} hidup={t} pose={{ langkah: t * 4.4, condong: -14, lenganR: [80, 0], kepala: -10 }} />
      <ApiTangan x={x - 60} y={TANAH - 190} r={110} t={t} />
      {gelapRect(0.2)}
    </g>
  );
};

// pagi: close-up tangan memegang bahu yang lebam, lalu medium di depan jendela
const Sc16 = (t: number) => {
  const pegang = ki(t, 174.6, 175.4);
  return (
    <Ruang t={t} nada="pagi" cam={[1, 960, 540]} petromaks={1380} gelap={0.04} jendela={{ x: 1300, warna: "#fff6e0", o: 0.8 }}
      syutT={syut(t, [[174.3, 3.0, 1110, TANAH - 210, 0.25], [176.4, 1.7, 1180, 620, 0.08]], 178.6)}>
      <Siluet spec={RIZKI} x={1120} y={TANAH + 6} arah={-1} hidup={t} pose={{ kepala: 20 + 8 * pegang, lenganL: [150 * pegang, 160 * pegang] }} />
    </Ruang>
  );
};

// meja makan pagi: close-up ayah tersenyum makan, close-up Rizki menunduk
const Sc17 = (t: number) => (
  <Ruang t={t} nada="pagi" cam={[1, 960, 540]} petromaks={960} gelap={0.03}
    syutT={syut(t, [[178.6, 3.0, 790, kepalaY(TANAH + 60) + 30, 0.15], [181.0, 3.0, 1110, kepalaY(TANAH + 50, 1, 0.84) + 30, 0.2]], 183)}>
    <MejaJati x={960} />
    <Siluet spec={DARSONO} x={760} y={TANAH + 60} hidup={t} pose={{ duduk: true, kepala: -4 + 4 * Math.max(0, Math.sin(t * 2.4)), lenganR: [50 + Math.sin(t * 2.4) * 14, 60 + Math.sin(t * 2.4) * 20] }} />
    <Siluet spec={RIZKI} x={1120} y={TANAH + 50} arah={-1} hidup={t + 1} pose={{ duduk: true, kepala: 28, lenganL: [30, 50] }} />
  </Ruang>
);

// menyuapi ibu: medium, close-up wajah ibu, sangat dekat saat berbisik
const Sc18 = (t: number) => {
  if (t >= 188.4) return CloseIbu(t, ki(t, 194.9, 195.2) * Math.max(0, Math.sin(t * 8)) * (1 - ki(t, 200.4, 200.8)), ki(t, 188.4, 201.4) * 1.6);
  const suap = Math.max(0, Math.sin((t - 183) * 1.3));
  const kepalaIbu: [number, number] = [1108, TANAH - 112];
  return (
    <Ruang t={t} cam={[1, 960, 540]} nyala={0.4} petromaks={760} gelap={0.2}
      syutT={syut(t, [[183, 1.6, 1060, 680, 0.08], [188.4, 3.1, kepalaIbu[0] + 10, kepalaIbu[1] - 10, 0.2], [194.6, 3.9, kepalaIbu[0], kepalaIbu[1] - 6, 0.5]], 201.4, 0.7)}>
      <Ranjang x={1230} />
      <g transform={`rotate(${Math.sin(t * 7) * 0.4 * ki(t, 194.6, 195)} ${kepalaIbu[0]} ${kepalaIbu[1]})`}><Tidur spec={RATIH} x={1400} t={t} /></g>
      <Siluet spec={RIZKI} x={940} y={TANAH + 50} hidup={t + 1} pose={{ duduk: true, kepala: 16 - 10 * ki(t, 194.6, 195.4), condong: 10 * ki(t, 194.6, 195.4), lenganR: [50 + 30 * suap * (1 - ki(t, 188, 189)), 30] }} />
    </Ruang>
  );
};

// kamar malam: Rizki masuk (medium mengikuti), berhenti dan menatap (close-up), dorong ke kemeja bersulam nama
const Sc19 = (t: number) => {
  const x = piece(t, [[201.4, 560], [205.8, 900], [219.4, 900]]);
  const nyala = ki(t, 205.6, 206.4);
  return (
    <Ruang t={t} nada="nila" nyala={0.15 + 0.4 * nyala} petromaks={760} cam={[1, 960, 540]} gelap={0.2 + 0.8 * ki(t, 218.2, 219.4)}
      syutT={syut(t, [[201.4, 1.7, x + 40, 620, 0.05], [205.8, 3.0, 920, kepalaY(TANAH + 6, 1, 0.84) + 50, 0.2], [210.6, 2.4, 1220, TANAH - 150, 1.2]], 219.4, 0.6)}>
      <Ranjang x={1220} lebar={360} />
      <Kemeja x={1220} y={TANAH - 104} s={1.0} sulam={ki(t, 210.6, 212)} />
      <Siluet spec={RIZKI} x={x} y={TANAH + 6} hidup={t} pose={{ langkah: t < 205.8 ? t * 3.6 : undefined, kepala: 18 + 10 * ki(t, 206, 207) }} />
    </Ruang>
  );
};

// ---------- musik dan bunyi (T) ----------
export const MUSIK_K1: PotonganMusik[] = [
  [32.0, 75.0, "gua", 0.47],
  [98.4, T_BERHENTI1, "lorong", 0.52],
  [158.4, 201.8, "hantu", 0.5],
];

// Gamelan (public/kidung/gamelan.mp3 dari user, dipotong): bagian ramai berpulsa ±0,29 dtk untuk desa juragan yang makmur
// (berhenti tepat saat "Sampai suatu pagi..."), bagian lambat berpukulan gong ±2,8 dtk untuk kidung ayah dan penutup.
// Tidak dipakai di adegan tegang (mengendap, gudang, hening jumpscare) karena berirama.
export const GAMELAN_K1: [number, number, string, number][] = [
  [0.0, 33.0, "kidung/gamelan-ramai.wav", 0.108],
  [74.0, 99.4, "kidung/gamelan-gong.wav", 0.16],
  [201.0, AKHIR_KIDUNG1, "kidung/gamelan-gong.wav", 0.14],
];

// tek alat tenun: satu ketukan kayu (rekaman nyata, katalog SFX) diulang mengikuti torak
const TEK_ALAT = Array.from({ length: 44 }, (_, i) => 124.1 + i * 0.55).filter((t) => t < 150.0);
export const BUNYI_K1: [number, string, number, number?][] = [
  ...TEK_VO.map((t) => [t, "horor/tali/ketok-asli", 0.22] as [number, string, number]),
  ...[60.95].map((t) => [t, "horor/tali/pintu-tutup", 0.32] as [number, string, number]),
  ...TEK_ALAT.map((t, i) => [t, "horor/tali/ketok-asli", 0.045 + (i % 2) * 0.02] as [number, string, number]),
  [T_HANTAM1, "horor/tali/atap-hantam", 0.7],
  [T_HANTAM1, "horor/tali/lompat-tanah", 0.45],
  [T_HANTAM1 + 0.3, "horor/tali/telinga", 0.14],
  [168.8, "horor/tali/lantai-derit", 0.6],
  [174.4, "yang-mengetuk/dragon-studio-rooster-crowing-364473.mp3", 0.06, 2.1],
  [101.0, "horor/tali/serigala", 0.3],
];

export const CeritaKidung1: React.FC<{ T: number }> = ({ T }) => {
  let isi: React.ReactNode;
  if (T < 8.1) isi = Sc1(T);
  else if (T < 13.8) isi = Sc2(T);
  else if (T < 25.0) isi = Sc3(T);
  else if (T < 32.4) isi = Sc4(T);
  else if (T < 50.3) isi = Sc5(T);
  else if (T < 63.3) isi = Sc6(T);
  else if (T < 74.3) isi = Sc7(T);
  else if (T < 82.2) isi = Sc8(T);
  else if (T < 98.8) isi = Sc9(T);
  else if (T < 118.4) isi = Sc10(T);
  else if (T < 123.8) isi = Sc11(T);
  else if (T < 147.5) isi = Sc12(T);
  else if (T < T_HANTAM1) isi = Sc13(T);
  else if (T < 158.1) isi = SceHit(T);
  else if (T < 170.5) isi = Sc14(T);
  else if (T < 174.3) isi = Sc15(T);
  else if (T < 178.6) isi = Sc16(T);
  else if (T < 183.0) isi = Sc17(T);
  else if (T < 201.4) isi = Sc18(T);
  else isi = Sc19(T);
  const kedip = T >= T_HANTAM1 - 0.1 && T < T_HANTAM1; // kedipan gelap 3 frame tepat sebelum hantaman
  const potong = Math.max(0, 1 - Math.abs(T - 147.5) * 6); // satu-satunya fade hitam: masuk hening menjelang jumpscare
  return (
    <>
      {isi}
      {potong > 0 ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" opacity={potong} /> : null}
      {kedip ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" /> : null}
    </>
  );
};

