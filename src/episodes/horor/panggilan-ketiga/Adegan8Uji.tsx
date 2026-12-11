import React from "react";
import { AbsoluteFill, Composition, Img, staticFile, useCurrentFrame } from "remotion";
import { JANGKAU, Laras } from "./Hantu";
import { P } from "./gestur";
import { TanganLaras } from "./TanganLaras";
import { WajahKejut } from "./WajahKejut";
import { BAYU, DARMO, Orang, Pose, SUMIRAH, Titik, WARSI } from "./tokoh";

// Adegan UJI (potongan adegan 8, baris 65-70). Belum ada rekaman: waktu perkiraan, dialog sebagai teks.
// Posisi BERLAPIS, diukur di L5 (cek_skala.py, horizon 0.48): s = (kaki - horizon) * 1.03 / 330.
const POS = {
  warsi: { x: 709, y: 799, s: 0.88 },
  laras: { x: 1118, y: 837, s: 0.99 },
  darmo: { x: 863, y: 864, s: 1.08 },
  sumirah: { x: 1328, y: 923, s: 1.26 },
  bayu: { x: 1505, y: 977, s: 1.43 },
};
const KEJUT = 34.0; // detik hantaman jumpscare
const halus = (u: number) => { const k = Math.max(0, Math.min(1, u)); return k * k * (3 - 2 * k); };
const ke = (t: number, a: number, b: number) => halus((t - a) / (b - a));
const L = (a: number, b: number, k: number) => a + (b - a) * k;
const campur = (a: Pose, b: Pose, k: number): Pose => {
  if (k <= 0) return a;
  if (k >= 1) return b;
  const t2 = (x: Titik = [6, 22], y: Titik = [6, 22]): Titik => [L(x[0], y[0], k), L(x[1], y[1], k)];
  const h: Pose = { pegang: k < 0.5 ? a.pegang : b.pegang, tangan: t2(a.tangan, b.tangan), tangan2: t2(a.tangan2, b.tangan2) };
  (["kepala", "condong", "bahu", "jongkok", "lutut"] as const).forEach((n) => { h[n] = L(a[n] ?? 0, b[n] ?? 0, k); });
  return h;
};

// [mulai, selesai, teks]
const BARIS: [number, number, string][] = [
  [2.8, 4.6, "Taruh cangkulnya."],
  [5.3, 8.6, "Maaf, Nduk. Saya sudah bilang ke Pak Lurah."],
  [9.3, 13.1, "Dia masih anak-anak, Pak Lurah. Bayi itu anak siapa?"],
  [13.9, 18.0, "Tutup lagi. Atau saya yang menutupnya, sama Ibu dan Bayu."],
  [19.0, 22.0, "Laras! Aku di sini! Aku dengar!"],
  [31.2, 33.0, "Lepas! Siapa itu?!"],
];
const bicara = (t: number, i: number) => (t > BARIS[i][0] && t < BARIS[i][1] ? Math.abs(Math.sin(t * 13) * Math.sin(t * 5.3)) : 0);

// [mulai, cx, cy, zoom, dorong per detik]
const KAMERA: [number, number, number, number, number][] = [
  [0, 1080, 650, 1.18, 0.018],
  [2.5, 905, 600, 2.4, 0.018],
  [5.0, 735, 700, 3.0, 0.018],
  [9.0, 1300, 625, 2.3, 0.018],
  [13.5, 890, 590, 2.6, 0.018],
  [18.5, 1210, 690, 1.65, 0.03],
  [22.0, 1100, 660, 1.45, 0.012],
  [24.4, 868, 590, 3.2, 0.022],
  [30.4, 915, 625, 2.8, 0.02],
  [31.2, 870, 655, 2.2, 0.015],
  [33.0, 825, 580, 3.1, 0.03],
];

// sesudah jumpscare wajah TERTARIK MUNDUR: kamera mulai menempel di kepala Laras lalu terseret keluar sampai badannya di bawah pohon
const TARIK = KEJUT + 0.6;
const HANTU = { x: 1610, y: 770, s: 1.15 };
const KEPALA_HANTU = { x: HANTU.x - JANGKAU.p[0] * HANTU.s, y: HANTU.y + JANGKAU.p[1] * HANTU.s };
const Z0 = 18;
const Z1 = 1.15;

const Kabut: React.FC<{ t: number; y: number; a: number; v: number }> = ({ t, y, a, v }) => (
  <g opacity={a}>
    {Array.from({ length: 7 }, (_, i) => (
      <ellipse key={i} cx={((i * 340 + t * v) % 2400) - 240} cy={y + Math.sin(i * 2.3) * 26} rx={260} ry={34} fill="url(#kabut)" />
    ))}
  </g>
);

export const Adegan8Uji: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const k = [...KAMERA].reverse().find((x) => t >= x[0])!;
  let z = k[3] * (1 + (t - k[0]) * k[4]);
  let tx = k[1];
  let ty = k[2];
  if (t >= TARIK) {
    const u = Math.min(1, (t - TARIK) / 0.8);
    const e = 1 - (1 - u) ** 3;
    z = Z0 * (Z1 / Z0) ** e * (1 + Math.max(0, t - TARIK - 0.8) * 0.012);
    const f = Math.max(0, Math.min(1, (1 / z - 1 / Z0) / (1 / Z1 - 1 / Z0)));
    tx = L(KEPALA_HANTU.x, 1180, f);
    ty = L(KEPALA_HANTU.y, 540, f);
  }
  const cx = Math.max(960 / z, Math.min(1920 - 960 / z, tx));
  const cy = Math.max(540 / z, Math.min(1080 - 540 / z, ty));
  const teks = BARIS.find(([a, b]) => t >= a && t <= b)?.[2];
  const umum = { t, rim: "#8394e0", redup: 0.35 };

  // Pak Lurah: masuk dari kiri, golok teracung, membeku saat dielus, dicengkeram, mundur, menoleh
  const dx = t < 2.4 ? L(690, POS.darmo.x, t / 2.4) : L(POS.darmo.x, 800, ke(t, 31.4, 32.4));
  const golok: Pose = { ...P.dGolok };
  const beku: Pose = { pegang: "golok", tangan: [70, -96], tangan2: [30, -30], condong: -2, kepala: -3, bahu: 0.6 };
  const ditahan: Pose = { pegang: "golok", tangan: [82, -56], tangan2: [30, -30], condong: 8, kepala: 0, bahu: 0.5 };
  const kaget: Pose = { tangan: [56, -96], tangan2: [44, -80], condong: -12, kepala: 8, bahu: 0.7 };
  let darmo: Pose = campur(golok, beku, ke(t, 26.8, 29.0));
  darmo = campur(darmo, ditahan, ke(t, 30.5, 30.9));
  darmo = campur(darmo, kaget, ke(t, 31.4, 31.9));
  if (t < 2.4) darmo = { ...golok, langkah: ((dx - 690) / (0.85 * 356)) * Math.PI * 2 };
  darmo = { ...darmo, mata: ke(t, 27.0, 27.6) };
  const arahDarmo: 1 | -1 = t < 33.3 ? 1 : -1; // menoleh ke belakang
  const jatuh = ke(t, 31.1, 31.7);

  // Tangan Laras: [waktu, x, y, arah jari, lengkung]
  const JALUR: [number, number, number, number, number][] = [
    [24.8, 610, 650, -10, 0.1],
    [27.0, 818, 604, -18, 0.15],
    [28.2, 826, 602, -34, 0.35],
    [29.8, 828, 606, -24, 0.2],
    [30.5, 834, 602, -2, 0.5],
    [30.9, 922, 645, 14, 1],
    [31.5, 905, 648, 14, 1],
    [32.8, 610, 640, -5, 0.3],
  ];
  const seg = Math.max(0, Math.min(JALUR.length - 2, JALUR.findIndex((j) => j[0] > t) - 1));
  const [a, b] = [JALUR[seg], JALUR[seg + 1]];
  const u = ke(t, a[0], b[0]);
  const tangan = { p: [L(a[1], b[1], u), L(a[2], b[2], u)] as Titik, arah: L(a[3], b[3], u), lengkung: L(a[4], b[4], u) };

  // Sumirah: mencangkul, menoleh, lalu maju dan merentang tangan
  const ayun = halus((Math.sin(t * 3.6) + 1) / 2);
  const gali = campur(P.sCangkul, { ...P.sCangkul, tangan: [60, -76], tangan2: [26, -88], condong: 10 }, t < 2.5 ? ayun : 0);
  const tegak: Pose = { pegang: "cangkul", tangan: [38, -52], tangan2: [28, -92], kepala: -2 };
  let sum = campur(gali, tegak, ke(t, 2.5, 3.1));
  sum = campur(sum, P.sRentang, ke(t, 18.6, 19.3));
  const sx = L(POS.sumirah.x, 1285, ke(t, 18.5, 19.6));

  const gelap = 0.34 * ke(t, 22.4, 24.0);
  // sebelum hantaman: hening, lampu Bayu tersendat lalu padam
  const lampu = t < 33.2 ? 1 : t < 33.8 ? (Math.sin(t * 47) > 0 ? 0.9 : 0.15) : t < KEJUT ? 0.08 : 0.45;

  return (
    <AbsoluteFill style={{ background: "#010206" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="kabut"><stop offset="0%" stopColor="#8fa0d8" stopOpacity={0.5} /><stop offset="100%" stopColor="#8fa0d8" stopOpacity={0} /></radialGradient>
          <radialGradient id="lampu"><stop offset="0%" stopColor="#ffbf5a" stopOpacity={0.55} /><stop offset="100%" stopColor="#ffbf5a" stopOpacity={0} /></radialGradient>
        </defs>
        <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
          <foreignObject x={0} y={0} width={1920} height={1080}>
            <Img src={staticFile("wengi/panggilan-ketiga/latar/L5_malam-gelap.jpg")} style={{ width: 1920, height: 1080, objectFit: "cover", filter: "brightness(1.45)" }} />
          </foreignObject>
          <rect width={1920} height={1080} fill="#01020a" opacity={gelap} />
          <Kabut t={t} y={780} a={0.35} v={14} />
          {/* lubang dan tanah galian */}
          <ellipse cx={1135} cy={POS.laras.y + 14} rx={160} ry={28} fill="#010104" />
          <path d={`M 1215 ${POS.laras.y + 30} C 1245 ${POS.laras.y - 14} 1296 ${POS.laras.y - 16} 1345 ${POS.laras.y + 32} Z`} fill="#05060e" />
          <ellipse cx={1470} cy={760} rx={240} ry={220} fill="url(#lampu)" opacity={lampu * (0.75 + 0.1 * Math.sin(t * 11))} />

          {t >= TARIK ? (
            <g>
              <rect x={-200} y={-200} width={2320} height={1480} fill="#030306" opacity={1 - ke(t, TARIK, TARIK + 0.3)} />
              <g style={{ filter: `brightness(${L(0.75, 0.42, ke(t, TARIK + 0.5, TARIK + 1.4))})` }}>
                <Laras x={HANTU.x} y={HANTU.y} s={HANTU.s} arah={-1} t={t} leher={3} jangkau={1 + ke(t, 36.5, 40.0) * 0.06 + ke(t, 40.3, 40.6) * 0.12} />
              </g>
              {t < TARIK + 0.65 ? (
                <g opacity={1 - ke(t, TARIK + 0.35, TARIK + 0.65)} transform={`translate(${KEPALA_HANTU.x} ${KEPALA_HANTU.y}) rotate(-4) scale(${1.41 / Z0})`}>
                  <WajahKejut buka={1} />
                </g>
              ) : null}
              <Kabut t={t} y={790} a={0.45} v={20} />
            </g>
          ) : null}
          {/* urutan gambar = urutan kedalaman (kaki paling atas digambar dulu) */}
          <Orang spek={WARSI} pose={campur(P.wSimpuh, P.wMukaTutup, ke(t, 8.6, 9.2))} {...POS.warsi} arah={1} mulut={bicara(t, 1)} {...umum} />
          <Orang spek={DARMO} pose={jatuh > 0 ? { ...darmo, pegang: undefined } : darmo} x={dx} y={POS.darmo.y} s={POS.darmo.s} arah={arahDarmo} mulut={Math.max(bicara(t, 0), bicara(t, 3), bicara(t, 5))} {...umum} />
          {jatuh > 0 ? (
            <g transform={`translate(${L(968, 1000, jatuh)} ${L(652, POS.darmo.y + 6, jatuh * jatuh)}) rotate(${L(-30, 172, jatuh)}) scale(1.15)`} fill="#05060a" stroke="#8394e0" strokeWidth={1.4}>
              <rect x={-12} y={-4} width={22} height={8} rx={3} />
              <path d="M 8 -5 L 70 -9 C 84 -6 84 4 74 9 L 8 5 Z" />
              <path d="M 12 4 L 74 7" stroke="#dfe8f5" strokeWidth={3} />
            </g>
          ) : null}
          {t > 24.8 && t < 32.8 ? <TanganLaras pangkal={[430, 700]} pergelangan={tangan.p} arah={tangan.arah} lengkung={tangan.lengkung} t={t} /> : null}
          <Orang spek={SUMIRAH} pose={sum} x={sx} y={POS.sumirah.y} s={POS.sumirah.s} arah={-1} mulut={Math.max(bicara(t, 2), bicara(t, 4))} {...umum} />
          <Orang spek={BAYU} pose={t < 19 ? P.bLampu : { ...P.bLampu, kepala: -10, bahu: 0.4 }} x={POS.bayu.x} y={POS.bayu.y} s={POS.bayu.s} arah={-1} lampu={lampu} {...umum} rim="#c98a45" />
          <Kabut t={t} y={POS.sumirah.y + 20} a={0.4} v={26} />
        </g>
        <radialGradient id="vinyet"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.75} /></radialGradient>
        <rect width={1920} height={1080} fill="url(#vinyet)" />
        {/* JUMPSCARE: gelap 3 frame -> kilat putih -> wajah menerjang + getar -> gelap */}
        {t >= KEJUT - 0.1 && t < KEJUT ? <rect width={1920} height={1080} fill="#000" /> : null}
        {t >= KEJUT && t < TARIK ? (
          <g>
            <rect width={1920} height={1080} fill="#030306" />
            <g transform={`translate(${960 + Math.sin(t * 190) * 26} ${540 + Math.cos(t * 157) * 20}) rotate(${Math.sin(t * 83) * 2.5 - 4}) scale(${L(0.55, 1.28, ke(t, KEJUT, KEJUT + 0.2)) + (t - KEJUT) * 0.22})`}>
              <WajahKejut buka={ke(t, KEJUT, KEJUT + 0.25)} />
            </g>
          </g>
        ) : null}
        {t >= KEJUT && t < KEJUT + 0.1 ? <rect width={1920} height={1080} fill="#eef4ff" opacity={0.85 * (1 - (t - KEJUT) / 0.1)} /> : null}
        {t > 40.8 ? <rect width={1920} height={1080} fill="#000" opacity={ke(t, 40.8, 41.2)} /> : null}
        {teks ? (
          <text x={960} y={1010} fontSize={46} textAnchor="middle" fill="#ffc766" fontFamily="sans-serif" stroke="#000" strokeWidth={7} paintOrder="stroke">{teks}</text>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

export const PanggilanKetigaAdegan8UjiComposition = () => (
  <Composition id="Wengi-PanggilanKetiga-Adegan8-Uji" component={Adegan8Uji} durationInFrames={1245} fps={30} width={1920} height={1080} />
);
