import React from "react";
import { Siluet, SiluetSpec } from "../../../characters/siluet/Siluet";
import { BayanganDinding, Bukit, Bulan, EfekFilm, H, Kabut, Kelir, Lilin, RumahSiluet, TANAH, Tanah, W } from "../../../characters/siluet/latar";
import type { PotonganMusik } from "../musik";
import { Anjing, Anyaman, Ayam, Hujan, IS, JamDinding, Jejak, Kafan, KafanTegak, Kamboja, Kelapa, LampuMinyak, Dipan, Nisan, Obor, Pocong, WajahPocong } from "./aset";
export { NASKAH, UCAPAN } from "./data";

// Cerita "Tali Terlupa" Bagian 1 "Hujan di Pemakaman" (FIKSI). Satu linimasa T (detik video) = detik berkas VO
// (public/taliyangterlupa/vobagian1-hening.wav) + OFS. Adegan dirancang pada waktu rekaman ASLI "u" (sebelum hening
// disisipkan); keU() memetakan T ke u dan keT() sebaliknya.
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const halus = (x: number) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};
export const ki = (t: number, a: number, b: number) => halus((t - a) / (b - a));
export const piece = (u: number, kf: [number, number][]) => {
  if (u <= kf[0][0]) return kf[0][1];
  for (let i = 1; i < kf.length; i++) if (u <= kf[i][0]) return lerp(kf[i - 1][1], kf[i][1], ki(u, kf[i - 1][0], kf[i][0]));
  return kf[kf.length - 1][1];
};

export const JUDUL = "TALI TERLUPA";
export const OFS = 1.2;
export const SISIP: [number, number][] = [[166.95, 2.8], [177.7, 3.3], [184.4, 2.4]];
export const keT = (u: number) => u + OFS + SISIP.reduce((a, [t, d]) => a + (u >= t ? d : 0), 0);
export const keU = (T: number) => {
  const v = T - OFS;
  let cum = 0;
  for (const [t, d] of SISIP) {
    const awal = t + cum;
    if (v >= awal + d) cum += d;
    else if (v >= awal) return t;
    else break;
  }
  return v - cum;
};
export const T_LONJAK = 182.6; // hantaman: 1,4 dtk hening murni setelah "...celah itu", SEBELUM narasi "sebuah wajah"
export const AKHIR_CERITA = 241.8;
export const BAGIAN: [number, string, number, number][] = [[1, "HUJAN DI PEMAKAMAN", 0, AKHIR_CERITA]];

// Di rasio landscape seluruh dunia 1920x1080 terlihat, jadi pusat kamera dijepit supaya jendela pandang tidak keluar dari dunia (tidak ada tepi kosong).
let lanskapAktif = false;
export const aturLanskap = (b: boolean) => {
  lanskapAktif = b;
};
export const kam = (s: number, cx: number, cy: number) => {
  if (lanskapAktif && s >= 1) {
    const hx = W / 2 / s;
    const hy = H / 2 / s;
    cx = Math.max(hx, Math.min(W - hx, cx));
    cy = Math.max(hy, Math.min(H - hy, cy));
  }
  return `translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`;
};
export const gelapRect = (o: number) => (o > 0.005 ? <rect x={-1200} y={-800} width={W + 2400} height={H + 1600} fill="#000" opacity={Math.min(1, o)} /> : null);

// ---- tokoh ----
export const SLAMET: SiluetSpec = { rambut: "pendek", warna: IS };
export const MODIN: SiluetSpec = { rambut: "peci", sarung: true, bungkuk: 10, badan: 1.05, warna: IS };
export const WATI: SiluetSpec = { rambut: "kerudung", rok: true, warna: IS };
export const ANAK: SiluetSpec = { rambut: "pendek", tinggi: 0.55, warna: IS };
export const PRIA_PECI: SiluetSpec = { rambut: "peci", sarung: true, warna: IS };
export const PRIA_BIASA: SiluetSpec = { rambut: "pendek", sarung: true, badan: 1.1, warna: IS };
export const IBU_KERUDUNG: SiluetSpec = { rambut: "kerudung", rok: true, warna: IS };
export const IBU_SANGGUL: SiluetSpec = { rambut: "sanggul", rok: true, badan: 1.08, warna: IS };
export const WARGA = [PRIA_PECI, IBU_KERUDUNG, PRIA_BIASA, IBU_SANGGUL, PRIA_PECI];

const Cangkul: React.FC = () => (
  <g transform="rotate(14)">
    <rect x={-3} y={-110} width={6} height={150} fill={IS} />
    <path d="M -20 36 L 20 36 L 13 62 L -13 62 Z" fill={IS} />
  </g>
);
const Bakul: React.FC = () => (
  <g transform="translate(0 -4)">
    <ellipse cx={0} cy={0} rx={24} ry={11} fill={IS} />
    <path d="M -24 0 L -18 -26 L 18 -26 L 24 0 Z" fill={IS} />
  </g>
);

// ---- Adegan ----
// A. Dusun di sore hari
const AdegA = (u: number, T: number) => (
  <g transform={kam(lerp(1.0, 1.22, ki(u, 0, 7)), 960, 590)}>
    <Kelir nada="subuh" cx={0.7} cy={0.62} />
    <circle cx={1280} cy={660} r={92} fill="#ffe3b0" opacity={0.85} />
    <Bukit geser={0} warna="#7a4a30" dasar={720} tinggi={400} benih={3} kabur={6} />
    <Bukit geser={60} warna="#4a2a1a" dasar={810} tinggi={230} benih={8} kabur={3} />
    {[0, 1, 2, 3].map((i) => {
      const x = ((300 + i * 330 + T * 26) % 1800) + 60;
      const f = Math.sin(T * 5 + i * 2);
      return <path key={i} d={`M ${x - 14} ${360 + i * 28 - f * 5} Q ${x} ${348 + i * 28 + f * 6} ${x + 14} ${360 + i * 28 - f * 5}`} stroke={IS} strokeWidth={3} fill="none" />;
    })}
    <Kelapa x={430} s={1.1} t={T} />
    <Kelapa x={1590} s={0.95} t={T} />
    <RumahSiluet x={760} s={0.9} warna="#140a05" jendela={null} />
    <RumahSiluet x={1110} s={1.0} warna="#140a05" jendela="#ffb347" />
    <RumahSiluet x={1420} s={0.85} warna="#140a05" jendela={null} />
    <Tanah warna="#0a0604" />
    <Siluet spec={PRIA_PECI} x={lerp(1450, 760, ki(u, 0.4, 6.4))} y={TANAH + 6} arah={-1} s={0.82} pose={{ langkah: u * 4.6 }} />
    <Siluet spec={IBU_KERUDUNG} x={lerp(1750, 1000, ki(u, 1.5, 6.4))} y={TANAH + 12} arah={-1} s={0.88} pose={{ langkah: u * 4.2 + 1, lenganR: [-10, 20] }} bawaR={<Bakul />} />
    <Kabut t={T} kuat={0.1} warna="#f2c27a" />
  </g>
);

// B. Rumah duka: jenazah di dipan, pelayat menunduk
const AdegB = (u: number, T: number) => (
  <g transform={kam(lerp(1.12, 1.3, ki(u, 6.4, 13)), 960, 650)}>
    <Kelir nada="lilin" cx={0.5} cy={0.42} kedip={0.5 + 0.5 * Math.sin(T * 9)} />
    <g opacity={0.5}><Anyaman id="anyB" x={0} y={0} w={W} h={TANAH} /></g>
    <Tanah warna="#0a0604" />
    <Dipan x={960} />
    <Kafan x={960} y={TANAH - 96} s={1.25} tali={[0, 0, 0]} />
    <Lilin x={1330} y={TANAH} t={T} />
    <Lilin x={590} y={TANAH} t={T + 1.3} />
    <Siluet spec={IBU_KERUDUNG} x={640} y={TANAH} s={1.0} hidup={T} pose={{ kepala: 26, lenganL: [20, 60], lenganR: [24, 60] }} />
    <Siluet spec={MODIN} x={1300} y={TANAH} arah={-1} hidup={T + 2} pose={{ kepala: 20, lenganL: [16, 50], lenganR: [20, 50] }} />
    <Siluet spec={PRIA_BIASA} x={430} y={TANAH} s={0.96} hidup={T + 4} pose={{ kepala: 22, lenganL: [16, 50], lenganR: [18, 50] }} />
    <Siluet spec={IBU_SANGGUL} x={1500} y={TANAH} arah={-1} s={0.98} hidup={T + 5} pose={{ kepala: 18, lenganL: [20, 60], lenganR: [22, 60] }} />
  </g>
);

// C. Warga berdatangan membawa beras dan kain; gagak di pohon saat "pesan itu belum tentu baik"
const AdegC = (u: number, T: number) => {
  const m = ki(u, 17.5, 24.5);
  const t0 = 23.4;
  const terbang = Math.max(0, u - t0);
  return (
    <g transform={kam(1.2, lerp(960, 1250, ki(u, 18, 24.8)), 650)}>
      <g opacity={1 - m}><Kelir nada="subuh" cx={0.6} cy={0.6} /></g>
      <g opacity={m}><Kelir nada="bulan" cx={0.75} cy={0.2} /></g>
      <Bukit geser={0} warna={m > 0.5 ? "#2a3240" : "#6a3a24"} dasar={760} tinggi={300} benih={5} kabur={6} />
      <Kelapa x={300} s={1.1} t={T} />
      <RumahSiluet x={640} s={0.9} warna="#120905" jendela="#ffb347" />
      <Kamboja x={1640} s={1.35} warna="#0a0604" />
      <Tanah warna="#0a0604" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Siluet key={i} spec={WARGA[i]} x={1520 + i * 140 - (u - 13) * 108} y={TANAH + 4} arah={-1} s={0.92 + (i % 2) * 0.05} pose={{ langkah: u * 4.8 + i * 1.7, lenganR: i % 2 === 0 ? [-10, 30] : undefined }} bawaR={i % 2 === 0 ? <Bakul /> : undefined} />
      ))}
      {/* gagak */}
      <g transform={`translate(${1600 + terbang * 280} ${TANAH - 260 * 1.35 - terbang * 160})`}>
        <ellipse cx={0} cy={0} rx={22} ry={11} fill="#000" />
        <circle cx={-18} cy={-6} r={8} fill="#000" />
        <path d="M -26 -6 L -38 -2 L -26 -2 Z" fill="#000" />
        {terbang > 0 ? <path d={`M 0 -4 L -20 ${-30 + Math.sin(T * 40) * 14} L 18 -6 Z M 0 -4 L 22 ${-30 - Math.sin(T * 40) * 14} L 18 -2 Z`} fill="#000" /> : null}
      </g>
    </g>
  );
};

// D. Pengafanan: Modin mengikat tiga tali dan berpesan; bayangan pucat samar di dinding saat "arwahnya tertahan"
const AdegD = (u: number, T: number) => {
  const tali: [number, number, number] = [u > 29.5 ? 1 : 0, u > 30.4 ? 1 : 0, u > 31.3 ? 1 : 0];
  const bayang = 0.3 * ki(u, 39.9, 42) * (1 - ki(u, 43.4, 44.26));
  const kedip = u > 38.6 && u < 41.5 ? 0.5 + 0.5 * Math.sin(T * 31) : 0.4 + 0.4 * Math.sin(T * 9);
  const mengikat = u > 27.1 && u < 31.8;
  return (
    <g transform={kam(lerp(1.1, 1.32, ki(u, 24.8, 44)), 940, 640)}>
      <Kelir nada="lilin" cx={0.5} cy={0.4} kedip={kedip} />
      <g opacity={0.5}><Anyaman id="anyD" x={0} y={0} w={W} h={TANAH} /></g>
      <BayanganDinding x={1020} y={TANAH + 60} skala={2.3} kabur={10} kuat={bayang}>
        <Pocong x={1020} y={TANAH + 60} warna="#e8dfc4" kepala={10} />
      </BayanganDinding>
      <Tanah warna="#0a0604" />
      <Dipan x={900} />
      <Kafan x={900} y={TANAH - 96} s={1.35} tali={tali} />
      <Lilin x={1500} y={TANAH} t={T} />
      <Lilin x={330} y={TANAH} t={T + 0.7} />
      <Siluet spec={MODIN} x={1330} y={TANAH} arah={-1} hidup={mengikat ? undefined : T} pose={mengikat ? { condong: 24 + Math.sin(u * 6) * 3, lenganR: [58 + Math.sin(u * 7) * 12, 44], lenganL: [38, 60], kepala: 24 } : { lenganR: [50 + Math.sin(u * 2.4) * 12, 40], lenganL: [14, 30], kepala: 6 }} />
      <Siluet spec={SLAMET} x={470} y={TANAH} hidup={T} pose={{ kepala: 12, lenganL: [14, 50], lenganR: [14, 50] }} />
      <Siluet spec={IBU_KERUDUNG} x={640} y={TANAH} s={0.96} hidup={T + 1} pose={{ kepala: 20, lenganL: [20, 60], lenganR: [24, 60] }} />
      <Siluet spec={PRIA_PECI} x={1560} y={TANAH} arah={-1} s={0.98} hidup={T + 2} pose={{ kepala: 14, lenganL: [14, 50], lenganR: [14, 50] }} />
    </g>
  );
};

// E. Iring-iringan ke makam malam hari: keranda, obor, kentongan
const AdegE = (u: number, T: number) => {
  const px = lerp(260, 1180, ki(u, 44.3, 53.5));
  const pit = ki(u, 48.5, 51);
  return (
    <g transform={kam(1.15, px + 220, 640)}>
      <Kelir nada="bulan" cx={0.8} cy={0.18} />
      <Bulan x={px + 520} y={170} r={58} warna="#eef0ee" />
      <Bukit geser={0} warna="#2a3240" dasar={780} tinggi={190} benih={9} kabur={7} />
      {[-300, 20, 420, 900, 1420, 1900, 2300].map((nx, i) => <Nisan key={nx} x={nx} s={0.9 + (i % 3) * 0.15} miring={(i % 2) * 5 - 2} />)}
      <Kamboja x={160} s={1.2} />
      <Kamboja x={1720} s={1.35} />
      <Tanah warna="#050403" />
      {/* liang kubur di depan */}
      <ellipse cx={1350} cy={TANAH + 14} rx={140} ry={26} fill="#010101" opacity={pit} />
      {/* keranda: dua batang pikulan dan kafan dipikul empat orang */}
      <line x1={px - 30} y1={TANAH - 276} x2={px + 400} y2={TANAH - 276} stroke={IS} strokeWidth={9} strokeLinecap="round" />
      <line x1={px - 30} y1={TANAH - 262} x2={px + 400} y2={TANAH - 262} stroke={IS} strokeWidth={7} strokeLinecap="round" />
      <Kafan x={px + 185} y={TANAH - 262} s={0.9} tali={[1, 1, 1]} />
      {[0, 80, 330, 410].map((dx, i) => (
        <Siluet key={dx} spec={WARGA[i % 5]} x={px + dx} y={TANAH + 4} s={0.96} pose={{ langkah: u * 4.2 + i, lenganL: [104, 6], lenganR: [104, 6], condong: -2 }} />
      ))}
      {[[640, 0], [-170, 1]].map(([dx, i]) => (
        <g key={dx}>
          <Siluet spec={WARGA[(i + 2) % 5]} x={px + dx} y={TANAH + 4} s={0.94} pose={{ langkah: u * 4.2 + i * 2, lenganR: [100, 24] }} />
          <Obor x={px + dx + 34} y={TANAH - 120} t={T + (i as number)} />
        </g>
      ))}
      <Siluet spec={SLAMET} x={px - 330} y={TANAH + 4} s={0.98} pose={{ langkah: u * 4.2 + 2, lenganR: [40, 20], condong: 6 + 10 * ki(u, 50, 54) }} bawaR={<Cangkul />} />
      <Kabut t={T} kuat={0.2} warna="#c8d0d8" />
    </g>
  );
};

// F. Liang kubur: hujan, obor padam, Slamet melepas tali kepala dan pinggang, tali kaki tersangkut, tanah longsor
const AdegF = (u: number, T: number) => {
  const yG = 640;
  const sx = piece(u, [[55, 830], [59.8, 830], [61.8, 960], [63.5, 960], [64.1, 1082], [67.2, 1082], [68.6, 880]]);
  const sy = u < 69 ? yG + 262 : lerp(yG + 262, yG - 6, ki(u, 69, 71.4));
  const naik = u >= 69;
  const baring = piece(u, [[54.6, yG - 120], [57.0, yG + 252]]);
  const m = ki(u, 67.4, 69);
  const gelap = 0.55 * ki(u, 57.4, 59.8);
  const OB: [number, number][] = [[640, 57.6], [722, 58.2], [1300, 58.8], [1382, 59.4]];
  const guncang = u > 67.4 && u < 68.6 ? Math.sin(T * 80) * 5 * (1 - (u - 67.4) / 1.2) : 0;
  return (
    <g transform={kam(1.0, 1000 + guncang, 800)}>
      <Kelir nada="bulan" cx={0.5} cy={0.2} />
      <defs><linearGradient id="liangGelap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></linearGradient></defs>
      <Tanah y={yG} warna="#14100a" />
      <rect x={780} y={yG} width={440} height={320} fill="#3a2c1a" />
      <rect x={780} y={yG} width={440} height={320} fill="url(#liangGelap)" />
      <circle cx={1000} cy={yG + 60} r={300} fill="#ff9a3a" opacity={0.1 * (1 - ki(u, 57.4, 59.8))} />
      <polygon points={`1220,${yG} 1220,${yG + 320} ${1220 - 150 * m},${yG + 320} ${1220 - 70 * m},${yG + 130} ${1220 - 24 * m},${yG}`} fill="#14100a" />
      {u < 57.2 ? [868, 1130].map((rx) => <line key={rx} x1={rx} y1={baring - 70} x2={rx} y2={yG - 400} stroke="#3a2e1c" strokeWidth={4} />) : null}
      <Kafan x={1000} y={baring} s={0.9} tali={[u < 61.4 ? 1 : 0, u < 62.8 ? 1 : 0, 1]} />
      {/* Slamet di dalam liang */}
      <Siluet
        spec={SLAMET}
        x={sx}
        y={sy}
        s={0.95}
        hidup={naik ? undefined : T}
        pose={naik ? { lenganL: [160, 10], lenganR: [160, 10], kepala: -8 } : { condong: 28 + Math.sin(u * 5) * 2, lenganR: [34 + Math.sin(u * 3) * 4, 8], lenganL: [20, 10], kepala: 16 }}
      />
      {/* warga di tepi liang */}
      {[[640, 0], [722, 1], [1300, 2], [1382, 3]].map(([wx, i]) => (
        <g key={wx}>
          <Siluet spec={WARGA[i + 1]} x={wx} y={yG} s={0.96} arah={wx < 1000 ? 1 : -1} hidup={T + i} pose={{ lenganR: [100, 26], kepala: 14 + i }} />
          <Obor x={wx + (wx < 1000 ? 34 : -34)} y={yG - 120} t={T + i} nyala={1 - ki(u, OB[i][1], OB[i][1] + 0.4)} />
        </g>
      ))}
      {naik || u > 69 ? [840, 1180].map((hx) => <rect key={hx} x={hx - 6} y={yG - 120} width={12} height={90} fill={IS} />) : null}
      {m > 0 && u < 70.6 ? Array.from({ length: 22 }, (_, i) => <circle key={i} cx={1210 - ((i * 37) % 130) * m} cy={yG + (u - 67.4) * 240 + ((i * 53) % 150)} r={4 + (i % 3) * 2} fill="#14100a" />) : null}
      <Hujan t={T} kuat={ki(u, 55.06, 57.4)} />
      {gelapRect(gelap)}
    </g>
  );
};

// G. Tanah ditimbun dalam hujan; lalu sunyi, hanya gundukan dan patok nisan
const AdegG = (u: number, T: number) => {
  const tim = ki(u, 75, 79.4);
  const pergi = ki(u, 79.6, 81.6);
  return (
    <g transform={kam(1.15, 960, 700)}>
      <Kelir nada="bulan" cx={0.5} cy={0.22} />
      <Bukit geser={0} warna="#2a3240" dasar={790} tinggi={200} benih={4} kabur={6} />
      <Kamboja x={330} s={1.2} />
      <Kamboja x={1640} s={1.3} />
      <Nisan x={560} s={0.9} />
      <Nisan x={1380} s={1.0} miring={4} />
      <Tanah warna="#050403" />
      <ellipse cx={960} cy={TANAH} rx={240} ry={20 + 56 * tim} fill="#14100a" />
      <rect x={950} y={TANAH - 40 - 56 * tim} width={10} height={60 + 56 * tim} fill="#3a2e1c" />
      <g opacity={1 - pergi}>
        {[0, 1, 2].map((i) => (
          <Siluet key={i} spec={WARGA[i * 2 % 5]} x={720 + i * 240} y={TANAH + 6} arah={i === 1 ? -1 : 1} s={0.98} pose={{ condong: 18 + Math.sin(u * 3.2 + i * 1.6) * 16, lenganR: [44 + Math.sin(u * 3.2 + i * 1.6) * 30, 18], lenganL: [40, 18] }} bawaR={<Cangkul />} />
        ))}
        {[440, 1520].map((wx, i) => <Siluet key={wx} spec={IBU_KERUDUNG} x={wx} y={TANAH + 6} arah={i ? -1 : 1} hidup={T + i} pose={{ kepala: 22, lenganL: [22, 70], lenganR: [26, 70] }} />)}
      </g>
      <Hujan t={T} kuat={0.9 * (1 - ki(u, 78.5, 81.5))} />
      {gelapRect(0.3 + 0.2 * ki(u, 80, 82))}
    </g>
  );
};

const SOROT = ["#ffcf7a", "#ffb347"];
// H. Slamet pulang sendirian, memutuskan diam
const AdegH = (u: number, T: number) => {
  const sx = piece(u, [[82.2, 520], [85.4, 1260], [89.7, 1260]]);
  const jalan = u > 82.2 && u < 85.4;
  const balik = u > 87.5 && u < 89;
  return (
    <g transform={kam(1.15, lerp(900, 1180, ki(u, 82.2, 85.4)), 650)}>
      <Kelir nada="bulan" cx={0.3} cy={0.2} />
      <Bulan x={460} y={190} r={56} warna="#eef0ee" />
      <Bukit geser={0} warna="#2a3240" dasar={790} tinggi={200} benih={6} kabur={6} />
      <Kelapa x={340} s={1.05} t={T} />
      <RumahSiluet x={820} s={0.9} warna="#0e0a06" jendela={null} />
      <RumahSiluet x={1380} s={1.0} warna="#0e0a06" jendela={SOROT[0]} />
      <Tanah warna="#050403" />
      {[600, 1000, 1500].map((px, i) => <ellipse key={px} cx={px} cy={TANAH + 26 + (i % 2) * 20} rx={90 + i * 20} ry={10} fill="#5a6a78" opacity={0.25} />)}
      <Siluet spec={SLAMET} x={sx} y={TANAH + 6} arah={balik ? -1 : 1} hidup={jalan ? undefined : T} pose={jalan ? { langkah: u * 4.4, kepala: 18, condong: 12, lenganR: [10, 20], lenganL: [10, 20] } : { kepala: balik ? -6 : 22, condong: balik ? 2 : 10 }} />
      <Hujan t={T} kuat={0.4 * (1 - ki(u, 84, 90))} />
      <Kabut t={T} kuat={0.22} warna="#c8d0d8" />
      {gelapRect(0.15)}
    </g>
  );
};

// I. Rumah Slamet dari luar: ayam berhenti bergerak, lampu minyak di jendela mengecil
const AdegI = (u: number, T: number) => {
  const lampu = u < 97.4 ? 1 : lerp(1, 0.25, ki(u, 97.4, 100.9));
  const patuk = (i: number) => (u < 94.8 ? Math.max(0, Math.sin(u * 7 + i * 2)) : 0.3);
  return (
    <g transform={kam(lerp(1.0, 1.3, ki(u, 89.7, 101.4)), 880, 640)}>
      <Kelir nada="bulan" cx={0.6} cy={0.2} />
      <Bulan x={1500} y={180} r={54} warna="#eef0ee" />
      <Bukit geser={0} warna="#2a3240" dasar={780} tinggi={190} benih={2} kabur={7} />
      <Kelapa x={260} s={1.1} t={T} />
      <polygon points="640,520 960,370 1300,520" fill="#0a0604" />
      <Anyaman id="anyI" x={680} y={520} w={580} h={TANAH - 520} warna="#1c1208" garis="#2c1c0c" />
      <rect x={780} y={610} width={140} height={120} fill="#ffcf7a" opacity={0.9 * lampu} />
      <circle cx={850} cy={670} r={260 * lampu} fill="#ffb347" opacity={0.14 * lampu} />
      <rect x={846} y={610} width={8} height={120} fill="#0a0604" />
      <rect x={1060} y={640} width={110} height={TANAH - 640} fill="#050302" />
      <Tanah warna="#050403" />
      <rect x={470} y={TANAH - 120} width={170} height={120} fill="#0a0604" />
      <polygon points="456,740 555,690 654,740" fill="#0a0604" />
      {[[512, 1], [562, -1], [606, 1]].map(([ax, ar], i) => <Ayam key={ax} x={ax} y={TANAH + 2} s={0.9} arah={ar as 1 | -1} patuk={patuk(i)} />)}
      <Hujan t={T} kuat={0.14 * (1 - ki(u, 90.8, 92.4))} />
      <Kabut t={T} kuat={0.2} warna="#c8d0d8" />
      {gelapRect(0.12 + 0.2 * ki(u, 97, 101))}
    </g>
  );
};

// J. Anjing-anjing melolong menghadap makam
const AdegJ = (u: number, T: number) => {
  const mulai = [102.0, 105.0, 105.6, 106.3];
  const xs = [330, 690, 1060, 1420];
  return (
    <g transform={kam(1.15, lerp(760, 1450, ki(u, 101.9, 110)), 640)}>
      <Kelir nada="bulan" cx={0.3} cy={0.16} />
      <Bulan x={480} y={170} r={60} warna="#eef0ee" />
      <Bukit geser={0} warna="#2a3240" dasar={780} tinggi={210} benih={5} kabur={7} />
      <RumahSiluet x={520} s={0.8} warna="#0e0a06" jendela={null} />
      <RumahSiluet x={1220} s={0.85} warna="#0e0a06" jendela={null} />
      <Bukit geser={0} warna="#1a2028" dasar={800} tinggi={150} benih={11} kabur={3} />
      <Kamboja x={1900} s={1.4} />
      <Nisan x={1700} s={1.0} />
      <Nisan x={2060} s={0.9} miring={3} />
      <ellipse cx={1900} cy={TANAH - 40} rx={260} ry={60} fill="#d9d2bd" opacity={0.14 * ki(u, 108.6, 110.1)} />
      <Tanah warna="#050403" />
      {xs.map((x, i) => (
        <Anjing key={x} x={x} y={TANAH + 4 + (i % 2) * 8} s={2.3 + (i % 2) * 0.25} lolong={ki(u, mulai[i], mulai[i] + 0.6) * (1 - ki(u, 108.8, 109.6))} t={T + i} />
      ))}
      <Kabut t={T} kuat={0.22} warna="#c8d0d8" />
    </g>
  );
};

// Ruang dalam rumah Slamet (dipakai K, M, N): pintu kiri, lampu minyak di tengah, jam dinding, istri dan anak tertidur.
const RumahDalam: React.FC<{ u: number; T: number; nyala: number; bayang?: number; kepalaBayang?: number; jam: number; slametKepala?: number; gelap: number; sudut?: [number, number, number] }> = ({ u, T, nyala, bayang = 0, kepalaBayang = 0, jam, slametKepala = 0, gelap, sudut = [1.0, 900, 600] }) => (
  <g transform={kam(sudut[0], sudut[1], sudut[2])}>
    <Kelir nada="lilin" cx={0.5} cy={0.55} kedip={0.4 + 0.4 * Math.sin(T * 11)} />
    <g opacity={0.55}><Anyaman id="anyK" x={0} y={0} w={W} h={TANAH} /></g>
    <JamDinding x={1180} y={330} jam={jam} />
    <rect x={240} y={TANAH - 420} width={170} height={420} fill="#020101" />
    <rect x={236} y={TANAH - 424} width={6} height={424} fill="#6a7a90" opacity={0.28} />
    {bayang > 0 ? (
      <BayanganDinding x={1000} y={TANAH + 90} skala={2.1} kabur={3} kuat={bayang}>
        <Pocong x={1000} y={TANAH + 90} warna="#efe6c8" kepala={kepalaBayang} miring={kepalaBayang * 0.12} />
      </BayanganDinding>
    ) : null}
    <Tanah warna="#0a0604" />
    <rect x={440} y={TANAH - 10} width={760} height={10} fill="#2a1a0c" />
    <g transform={`translate(1090 ${TANAH - 26}) rotate(-90)`}><Siluet spec={WATI} x={0} y={0} s={0.98} hidup={T} nafas={Math.sin(T * 1.6)} /></g>
    <g transform={`translate(700 ${TANAH - 20}) rotate(-90)`}><Siluet spec={ANAK} x={0} y={0} s={1} hidup={T + 1} /></g>
    <rect x={930} y={TANAH - 150} width={110} height={12} fill={IS} />
    <rect x={976} y={TANAH - 140} width={10} height={140} fill={IS} />
    <LampuMinyak x={984} y={TANAH - 150} t={T} nyala={nyala} s={1.25} />
    <Dipan x={1330} lebar={320} />
    <Siluet spec={SLAMET} x={1350} y={TANAH + 62} arah={-1} hidup={T} pose={{ duduk: true, kepala: slametKepala, lenganL: [20, 40], lenganR: [26, 50] }} />
    {gelapRect(gelap)}
  </g>
);

const jamKe = (u: number) => 9.8 + ki(u, 120.2, 120.7) * 0.2 + ki(u, 121.4, 121.9) * 1.0 + ki(u, 122.8, 123.6) * 1.0;

// K. Menunggu di dipan, jam berdetak
const AdegK = (u: number, T: number) => <RumahDalam u={u} T={T} nyala={1} jam={jamKe(u)} gelap={0.22} sudut={[lerp(1.0, 1.2, ki(u, 110.6, 127.5)), 1060, 600]} slametKepala={u > 123.3 ? -6 : 4} />;

// L1. Reaksi saat "gedebuk" pertama; L2. Dari luar: hanya riak genangan dan debu tiap lompatan, tanpa wujud
const HOPS = [131.8, 133.6, 135.4, 137.2, 139.0, 140.8, 142.6, 144.4, 146.4];
const AdegL2 = (u: number, T: number) => {
  const guncang = HOPS.reduce((a, th) => (u > th && u < th + 0.4 ? a + Math.sin((u - th) * 90) * 3 * (1 - (u - th) / 0.4) : a), 0);
  return (
    <g transform={kam(lerp(1.05, 1.22, ki(u, 131, 148)), lerp(820, 1080, ki(u, 138, 148)) + guncang, 660)}>
      <Kelir nada="bulan" cx={0.4} cy={0.15} />
      <Bulan x={520} y={170} r={58} warna="#eef0ee" />
      <Bukit geser={0} warna="#2a3240" dasar={790} tinggi={190} benih={7} kabur={7} />
      <Kelapa x={250} s={1.05} t={T} />
      <Kelapa x={640} s={0.85} t={T + 1} />
      {[0, 1, 2].map((i) => <rect key={i} x={-100} y={TANAH - 6 + i * 30} width={W + 200} height={14 + i * 6} fill="#5a6a78" opacity={0.2 - i * 0.05} />)}
      <Tanah warna="#050403" />
      {/* rumah Slamet di kanan */}
      <polygon points="1010,520 1270,390 1540,520" fill="#0a0604" />
      <Anyaman id="anyL" x={1040} y={520} w={470} h={TANAH - 520} warna="#1c1208" garis="#2c1c0c" />
      <rect x={1090} y={610} width={110} height={96} fill="#ffcf7a" opacity={0.75} />
      <circle cx={1145} cy={660} r={230} fill="#ffb347" opacity={0.12} />
      <rect x={1330} y={620} width={100} height={TANAH - 620} fill="#050302" />
      {/* jalan setapak basah menuju pintu */}
      <path d={`M 120 ${TANAH + 18} L 1330 ${TANAH + 18}`} stroke="#3a4650" strokeWidth={26} opacity={0.35} />
      {/* riak dan debu tiap lompatan */}
      {HOPS.map((th, i) => {
        const a = u - th;
        if (a < 0 || a > 1.6) return null;
        const x = lerp(260, 960, i / 8);
        const r = (34 + a * 110) * (0.8 + i * 0.06);
        return (
          <g key={th} opacity={1 - a / 1.6}>
            <ellipse cx={x} cy={TANAH + 20} rx={r} ry={r * 0.22} fill="none" stroke="#c4d0da" strokeWidth={4} />
            <ellipse cx={x} cy={TANAH + 20} rx={r * 0.6} ry={r * 0.13} fill="none" stroke="#c4d0da" strokeWidth={3} />
            {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={x + (k - 2.5) * 20 * (1 + a)} cy={TANAH + 8 - a * 70 * (1 + (k % 2) * 0.5)} r={5 + (k % 3)} fill="#4a3c2a" />)}
          </g>
        );
      })}
      <Kabut t={T} kuat={0.2} warna="#c8d0d8" />
      {gelapRect(0.14)}
    </g>
  );
};

// M. Napas tertahan, bayangan putih tinggi terbentuk di dinding, kepalanya menunduk, lampu padam
const AdegM = (u: number, T: number) => {
  const bayang = 0.8 * ki(u, 151.7, 156.4);
  const nyala = u < 161.56 ? 1 : 1 - ki(u, 161.56, 162.9) + 0.25 * Math.sin(T * 50) * (1 - ki(u, 161.56, 163.1));
  const dingin = u >= 163.18 ? 0.93 : 0.2 + 0.7 * (1 - Math.max(0, Math.min(1, nyala)));
  return (
    <RumahDalam
      u={u}
      T={T}
      nyala={Math.max(0, Math.min(1, nyala))}
      bayang={bayang}
      kepalaBayang={u > 157.5 ? lerp(8, 34, ki(u, 157.5, 160.6)) : 6}
      jam={12.0}
      gelap={Math.min(0.97, dingin)}
      sudut={[lerp(1.2, 1.35, ki(u, 148.8, 163)), 1110, 600]}
      slametKepala={-8}
    />
  );
};

// N/O/P. Gelap, meraba, korek menyala, celah dinding, wajah. Memakai T langsung (ada hening yang disisipkan).
const T_KOREK = 174.38;
const AdegOP = (T: number) => {
  const dalam = ki(T, T_KOREK, T_KOREK + 0.35);
  const lompat = T >= T_LONJAK;
  const umur = T - T_LONJAK;
  const dorong = ki(T, 179.8, T_LONJAK - 0.6);
  const R0 = piece(T, [[T_KOREK + 0.3, 110], [175.3, 150], [179.3, 330]]);
  const R = lompat ? lerp(330, 900, ki(umur, 0, 0.1)) : R0;
  const sx = lerp(1000, 1308, dorong);
  // wajah langsung muncul penuh lalu menerjang ke arah kamera; kamera dan layar bergetar keras lalu mereda
  const terjang = lompat ? 1 - Math.exp(-umur * 11) : 0;
  const zoom = lerp(1.0, 1.55, dorong) + (lompat ? 0.55 * terjang + 0.02 * Math.min(umur, 6) : 0);
  const amp = lompat ? 34 * Math.exp(-umur * 4.5) + 1.5 : 0;
  const geserX = lompat ? Math.sin(umur * 130) * amp : 0;
  const geserY = lompat ? Math.cos(umur * 110) * amp * 0.7 : 0;
  const mata = ki(T, 181.6, 182.45);
  const kedip = T >= T_LONJAK - 0.1 && T < T_LONJAK; // satu kedipan gelap tepat sebelum hantaman
  const api = 0.85 + 0.15 * Math.sin(T * 23) * Math.sin(T * 9);
  const tanganY = T < T_KOREK ? 640 + Math.sin(T * 3.4) * 40 : 640;
  const hilang = ki(T, T_FADE_WAJAH, T_FADE_WAJAH + 1.0);
  const kilat = lompat ? (umur < 0.06 ? 1 : Math.max(0, 1 - (umur - 0.06) * 7)) : 0;
  return (
    <g transform={kam(zoom, sx + geserX, 540 + geserY)}>
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#04060a" />
      <Anyaman id="anyO" x={760} y={-200} w={1700} h={1500} warna="#3a2410" garis="#6a4420" />
      <rect x={1290} y={380} width={34} height={300} fill="#000" />
      <rect x={1288} y={380} width={2} height={300} fill="#6a7a90" opacity={0.25} />
      {mata > 0 && !lompat ? <g opacity={mata}><circle cx={1303} cy={500} r={3} fill="#c8241a" /><circle cx={1313} cy={500} r={3} fill="#c8241a" /></g> : null}
      {lompat ? <WajahPocong x={1307} y={540} s={0.95 + 0.25 * terjang + 0.02 * Math.sin(umur * 2.4)} napas={18 * Math.exp(-umur * 5) + Math.sin(umur * 2.2) * 5} /> : null}
      <Siluet spec={SLAMET} x={720} y={1221} s={2.4} pose={{ condong: 4, kepala: 0, lenganR: [76 + (T < T_KOREK ? Math.sin(T * 3.4) * 14 : 0), 20] }} hidup={T} />
      {T >= T_KOREK ? (
        <g transform={`translate(1070 ${tanganY})`} opacity={dalam}>
          <circle cx={0} cy={-6} r={46 * api} fill="#ffb347" opacity={0.35} />
          <path d={`M 0 ${-30 * api} C 10 -14 8 -4 0 0 C -8 -4 -10 -14 0 ${-30 * api} Z`} fill="#fff1c0" />
        </g>
      ) : null}
      <defs>
        <radialGradient id="cahayaKorek" cx="1070" cy="640" r={R} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="0.45" stopColor="#000" stopOpacity={0.25} />
          <stop offset="1" stopColor="#000" stopOpacity={1} />
        </radialGradient>
      </defs>
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="url(#cahayaKorek)" opacity={dalam} />
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#000" opacity={0.93 * (1 - dalam)} />
      {lompat ? <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#fff" opacity={kilat} /> : null}
      {lompat ? <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#7a0c08" opacity={0.2 * Math.exp(-umur * 0.5)} /> : null}
      {kedip ? <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#000" opacity={1} /> : null}
      <rect x={-600} y={-400} width={W + 1200} height={H + 800} fill="#000" opacity={hilang} />
    </g>
  );
};

// Q. Pagi: Slamet terduduk kaku, Wati menemukannya, Pak Modin dipanggil
const AdegQ = (u: number, T: number) => {
  const mx = piece(u, [[190.8, -120], [193.2, 330]]);
  return (
    <g transform={kam(1.15, 780, 650)}>
      <Kelir nada="subuh" cx={0.15} cy={0.5} />
      <g opacity={0.45}><Anyaman id="anyQ" x={0} y={0} w={W} h={TANAH} warna="#6a4a2a" garis="#8a6038" /></g>
      <rect x={140} y={TANAH - 440} width={200} height={440} fill="#e8c896" opacity={0.85} />
      <Tanah warna="#0a0604" />
      <rect x={560} y={TANAH - 10} width={560} height={10} fill="#2a1a0c" />
      <Siluet spec={SLAMET} x={900} y={TANAH + 106} hidup={u < 191 ? undefined : T} pose={{ duduk: true, kepala: 2, lenganL: [-4, 4], lenganR: [-4, 4] }} />
      <Siluet spec={WATI} x={1130} y={TANAH + 4} arah={-1} hidup={T} pose={{ condong: 34 + Math.sin(T * 2) * 3, lenganR: [34, 46], lenganL: [28, 40], kepala: 10 }} />
      {u > 190.8 ? <Siluet spec={MODIN} x={mx} y={TANAH + 4} pose={{ langkah: u < 193.2 ? u * 4.4 : undefined, kepala: 8 }} hidup={u >= 193.2 ? T : undefined} /> : null}
      {gelapRect(0.12)}
    </g>
  );
};

// R. Halaman: Pak Modin menatap tanah basah, jejak telapak kaki melompat masuk, tak ada yang keluar
const AdegR = (u: number, T: number) => (
  <g transform={kam(1.22, lerp(760, 1120, ki(u, 203, 206.8)), 690)}>
    <Kelir nada="subuh" cx={0.3} cy={0.5} />
    <Bukit geser={0} warna="#7a4a30" dasar={780} tinggi={240} benih={3} kabur={6} />
    <Kelapa x={240} s={1.1} t={T} />
    <polygon points="900,470 1250,320 1640,470" fill="#0a0604" />
    <Anyaman id="anyR" x={940} y={470} w={660} h={TANAH - 470} warna="#2a180a" garis="#4a2c14" />
    <rect x={1130} y={600} width={130} height={TANAH - 600} fill="#050302" />
    <Tanah warna="#1a110a" />
    {[400, 760, 1500].map((px, i) => <ellipse key={px} cx={px} cy={TANAH + 30 + i * 10} rx={80} ry={9} fill="#8a96a0" opacity={0.28} />)}
    <Jejak x0={300} x1={1170} y={TANAH + 34} n={8} tampil={ki(u, 196.5, 203)} />
    <Siluet spec={MODIN} x={640} y={TANAH + 6} hidup={T} pose={{ kepala: 30, condong: 8, lenganL: [16, 30], lenganR: [18, 30] }} />
    {gelapRect(0.08)}
  </g>
);

// S/T. Percakapan di ambang pintu, lalu gambar penutup empat tali
const AdegST = (u: number, T: number) => {
  const akhir = ki(u, 225.0, 225.9);
  const berbalik = u > 208.2;
  const gemetar = u > 213.6 && u < 217.7 ? Math.sin(T * 40) * 1.6 : 0;
  return (
    <>
      <g opacity={1 - akhir}>
        <g transform={kam(lerp(1.3, 1.65, ki(u, 207.6, 225)), 1000, 640)}>
          <Kelir nada="subuh" cx={0.35} cy={0.5} />
          <polygon points="740,420 1180,260 1660,420" fill="#0a0604" />
          <Anyaman id="anyS" x={780} y={420} w={820} h={TANAH - 420} warna="#2a180a" garis="#4a2c14" />
          <rect x={1100} y={560} width={150} height={TANAH - 560} fill="#050302" />
          <Tanah warna="#1a110a" />
          <ellipse cx={500} cy={TANAH + 30} rx={110} ry={10} fill="#8a96a0" opacity={0.28} />
          <Siluet spec={MODIN} x={760} y={TANAH + 6} arah={berbalik ? 1 : -1} hidup={T} pose={{ kepala: berbalik ? 4 : 28, lenganR: u > 211 && u < 213 ? [60, 40] : u > 222 ? [30, 30] : undefined }} />
          <Siluet spec={SLAMET} x={1150} y={TANAH + 106} arah={-1} hidup={T} pose={{ duduk: true, kepala: 22 + gemetar, lenganL: [30 + gemetar, 70], lenganR: [34, 70] }} />
          {gelapRect(0.1 + 0.4 * ki(u, 224.6, 225.4))}
        </g>
      </g>
      <g opacity={akhir}>
        <rect x={0} y={0} width={W} height={H} fill="#000" />
        <circle cx={960} cy={600} r={420} fill="#d9d2bd" opacity={0.05} />
        <KafanTegak x={960} y={TANAH + 70} s={1.5} tali={[ki(u, 225.7, 226.3), ki(u, 226.7, 227.3), ki(u, 227.5, 228.1)]} keempat={ki(u, 228.6, 229.4) * (0.75 + 0.25 * Math.sin(T * 6))} />
      </g>
    </>
  );
};

export const MUSIK: PotonganMusik[] = [
  [0.0, keT(45), "thriller", 0.4], // intro musik pembuka-thriller (seperti intro Bagian 3, tapi lagu lain)
  [keT(44), keT(75), "gua", 0.47],
  [keT(74), keT(110.5), "hantu", 0.5],
  [keT(109.5), keT(163.4), "lorong", 0.52], // tanpa ritme/drum: tegang-suspense berdetak bas ±1 dtk sekali sehingga terdengar seperti drum
  [keT(184.7) + 1.2, AKHIR_CERITA, "thriller", 0.55], // pengganti piano-seram (Pixabay) yang kena klaim Content ID YouTube
];

// Bunyi pendek: [T, berkas, volume]. Volume diseimbangkan terhadap VO (-19,6 LUFS): ambience ±14 dB di bawah VO, efek pendek
// berpuncak ±-12 dBFS; hanya jumpscare yang boleh lebih keras dari VO.
export const BUNYI: [number, string, number][] = [
  [keT(45.0), "horor/tali/kentongan", 0.22],
  [keT(47.7), "horor/tali/kentongan", 0.18],
  ...[57.6, 58.2, 58.8, 59.4].map((u) => [keT(u), "horor/tali/padam", 0.28] as [number, string, number]),
  [keT(67.46), "horor/tali/tanah-longsor-nyata", 0.25],
  ...[75.2, 75.9, 76.6, 77.4, 78.1, 78.9, 79.6].map((u) => [keT(u), "horor/tali/timbun", 0.18] as [number, string, number]),
  [keT(101.9), "horor/tali/serigala", 0.55], // lolongan serigala (rekaman nyata) menggantikan anjing sintetis
  [keT(106.5), "horor/tali/serigala", 0.35],
  [keT(128.36), "horor/tali/lompat-tanah", 0.24],
  [keT(129.78), "horor/tali/lompat-tanah", 0.26],
  ...HOPS.map((u, i) => [keT(u), "horor/tali/lompat-tanah", 0.11 + i * 0.012] as [number, string, number]),
  [T_KOREK, "horor/tali/korek", 0.25],
  ...Array.from({ length: 10 }, (_, i) => {
    const t = 172.0 + i * (1.0 - i * 0.045);
    return [Math.min(t, T_LONJAK - 1.0), "perang-ep1/heart", 0.16 + i * 0.012] as [number, string, number];
  }),
  [T_LONJAK, "horor/jumpscare", 0.85],
  [T_LONJAK, "horor/tali/atap-hantam", 0.45], // lapisan rekaman nyata untuk bobot hantaman
  [T_LONJAK + 0.2, "horor/tali/telinga", 0.22],
];


export const T_FADE_WAJAH = 191.3; // wajah menghilang setelah "matanya"
export const T_MERABA = 171.34; // "Slamet meraba-raba" (setelah hening yang disisipkan)
export const T_PAGI = keT(184.94);
export const CeritaTali: React.FC<{ T: number; frame: number }> = ({ T, frame }) => {
  const u = keU(T);
  const BATAS = [6.42, 13.0, 24.8, 44.26, 54.5, 74.5, 82.0, 89.7, 101.4, 110.6, 127.8, 131.0, 148.8, 184.94, 195.9, 207.5];
  const gelap = T >= 163.4 && T < T_PAGI - 0.2 ? 0 : Math.max(0, ...BATAS.map((b) => 1 - Math.abs(u - b) * 4.5));
  let isi: React.ReactNode;
  if (u >= 163.18 && T < T_MERABA) isi = <RumahDalam u={u} T={T} nyala={0} jam={12} gelap={0.93} sudut={[1.35, 1110, 600]} slametKepala={-8} />;
  else if (T >= T_MERABA && T < T_FADE_WAJAH + 1.1) isi = AdegOP(T);
  else if (T >= T_FADE_WAJAH + 1.1 && T < T_PAGI) isi = <rect x={0} y={0} width={W} height={H} fill="#000" />;
  else if (u < 6.42) isi = AdegA(u, T);
  else if (u < 13.0) isi = AdegB(u, T);
  else if (u < 24.8) isi = AdegC(u, T);
  else if (u < 44.26) isi = AdegD(u, T);
  else if (u < 54.5) isi = AdegE(u, T);
  else if (u < 74.5) isi = AdegF(u, T);
  else if (u < 82.0) isi = AdegG(u, T);
  else if (u < 89.7) isi = AdegH(u, T);
  else if (u < 101.4) isi = AdegI(u, T);
  else if (u < 110.6) isi = AdegJ(u, T);
  else if (u < 127.8) isi = AdegK(u, T);
  else if (u < 131.0) isi = <RumahDalam u={u} T={T} nyala={1} jam={12.0} gelap={0.2} sudut={[1.5, 1250, 600]} slametKepala={-10} />;
  else if (u < 148.8) isi = AdegL2(u, T);
  else if (u < 163.18) isi = AdegM(u, T);
  else if (u < 195.9) isi = AdegQ(u, T);
  else if (u < 207.5) isi = AdegR(u, T);
  else isi = AdegST(u, T);
  return (
    <>
      <defs>
        <linearGradient id="cahayaLampu" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff3c8" stopOpacity={0.55} />
          <stop offset="1" stopColor="#fff3c8" stopOpacity={0} />
        </linearGradient>
      </defs>
      {isi}
      <EfekFilm frame={frame} kedip={Math.max(gelap, T >= AKHIR_CERITA ? 1 : 0)} />
    </>
  );
};
