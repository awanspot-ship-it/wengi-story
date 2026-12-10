import React from "react";
import { AbsoluteFill } from "remotion";
import { EfekFilm } from "../../../characters/siluet/latar";
import { AngkatBawah, Bangku, cariLatar, jepitKam, Kam, KAKI, LampuMenara, LatarGambar, LatarSementaraL1, LatarSementaraL6, Lensa, LubangTangga, LENSA, Ombak, PagarDepanGambar, SinarRuang, TANGGA_X, TiangKaca, TitikPucat, transformKam } from "./benda";
import { campur, ke, P, rangkai } from "./gestur";
import { LAMONT, MOORE, Orang, Pose } from "./tokoh";
import { Garis, KATA } from "./waktu5";

// Adegan 5 "ruang lampu": cut to cut, kamera hanya bergerak pelan di dalam shot.
const X_LAMONT = 720;
const X_MOORE = 1390;
const S = 1.3;
const RIM = "#f0a650";

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kam = (a: Kam, b: Kam, k: number) => jepitKam({ cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k), z: lerp(a.z, b.z, k) });
const BERDUA: Kam = { cx: 1090, cy: 660, z: 1.6 };

// gerak kecil berulang selama sebuah baris (ketukan gestur pembicara)
const dalam = (T: number, a: number, b: number) => ke(T, a, a + 0.25) * (1 - ke(T, b - 0.25, b));

type Orang2 = { x: number; arah: 1 | -1; pose: Pose; turun?: number } | null;

const moore = (T: number, G: Garis, shot: number): Orang2 => {
  const { w } = G;
  if (shot === 2) return { x: 1330, arah: -1, pose: campur({ kepala: -6 }, P.mBahuTurun, ke(T, w[45].a + KATA.bahuTurun - 0.2, w[45].b + 0.6)) };
  if (shot === 3) {
    const p = rangkai(T, [
      [0, {}],
      [w[47].a - 0.15, P.mSentuhTopi],
      [w[47].b + 0.35, {}],
      [w[49].a - 0.1, P.mTanya],
      [w[49].b + 0.1, {}],
    ]);
    return { x: X_MOORE, arah: -1, pose: p };
  }
  if (shot === 5) {
    const p = rangkai(T, [
      [0, { balik: 1, kepala: -4 }],
      [w[51].a - 0.1, { balik: 0, condong: 7, kepala: 6, tangan: [50, -40] }],
      [w[51].b + 0.5, { condong: 2 }],
    ]);
    return { x: X_MOORE, arah: -1, pose: p };
  }
  if (shot === 6) {
    // mengikuti Lamont dengan kepala: menunduk saat Lamont turun tangga
    const p = rangkai(T, [
      [0, {}],
      [w[53].a - 0.1, P.mAjak],
      [w[53].b + 0.2, { kepala: -8 }],
      [w[55].a - 0.1, P.mMantap],
      [w[55].a + 0.9, { kepala: -2 }],
      [w[55].b, { kepala: 12 }],
    ]);
    const angguk = Math.sin((T - w[55].a) * 5) * 5 * dalam(T, w[55].a + 0.2, w[55].a + 1.5);
    return { x: X_MOORE, arah: -1, pose: { ...p, kepala: (p.kepala ?? 0) + angguk } };
  }
  if (shot === 7) {
    const lihat = w[56].a + KATA.mengusik;
    return { x: 1512, arah: 1, pose: campur({ balik: 1, kepala: 10 }, { balik: 0, kepala: -4, condong: 4 }, ke(T, lihat, lihat + 1.1)) };
  }
  if (shot === 8) {
    const maju = ke(T, w[57].a + 0.3, w[57].a + 2.8); // sampai di kaca saat "Siapa..."
    return { x: lerp(1517, 1540, maju), arah: 1, pose: campur({ condong: 4, kepala: -4 }, P.mKaca, maju) };
  }
  return null;
};

const lamont = (T: number, G: Garis, shot: number): Orang2 => {
  const { w } = G;
  const duduk = (pose: Pose): Orang2 => ({ x: X_LAMONT, arah: 1, pose });
  if (shot === 3) {
    const p = rangkai(T, [
      [0, P.lIsap],
      [w[46].a - 0.3, P.lTunjuk],
      [w[46].b + 0.2, P.lDuduk],
      [w[48].a - 0.2, P.lPutar],
      [w[48].b + 0.1, P.lDuduk],
    ]);
    // 46: ketuk pipa ke arah topi; 48: lingkaran di udara ("searah matahari")
    const ketuk = Math.sin((T - w[46].a) * 7) * dalam(T, w[46].a + 0.3, w[46].b);
    const putar = dalam(T, w[48].a + KATA.putarMulai, w[48].a + KATA.putarSelesai);
    const q = ((T - w[48].a - KATA.putarMulai) / (KATA.putarSelesai - KATA.putarMulai)) * Math.PI * 2; // satu lingkaran penuh
    const t0 = p.tangan ?? [40, -40];
    return duduk({ ...p, tangan: [t0[0] + ketuk * 7 + Math.sin(q) * 22 * putar, t0[1] - ketuk * 6 - Math.cos(q) * 22 * putar] });
  }
  if (shot === 4) return duduk(campur(P.lIsap, P.lTunduk, ke(T, w[50].a + 0.2, w[50].a + 1.8)));
  if (shot === 5) return duduk(campur(P.lDuduk, P.lCondong, ke(T, w[52].a - 0.15, w[52].a + 1.2)));
  if (shot === 6) {
    const a = w[54].a;
    if (T < w[55].a - 0.2) {
      return duduk(
        rangkai(
          T,
          [
            [0, P.lDuduk],
            [a - 0.4, P.lBerdiri],
            [a + 0.35, P.lKuap],
            [w[54].b + 0.35, P.lBerdiri],
          ],
          0.75,
        ),
      );
    }
    // berbalik dan berjalan ke tangga, melambai tanpa menoleh, lalu turun
    const mulai = w[55].a - 0.2;
    const sampai = w[55].b + 0.5;
    const k = Math.max(0, Math.min(1, (T - mulai) / (sampai - mulai)));
    const turun = ke(T, sampai, sampai + 1.5);
    const lambai = ke(T, w[55].b - 0.9, w[55].b - 0.4) * (1 - ke(T, sampai + 0.2, sampai + 0.7));
    const goyang = Math.sin(T * 9) * 12 * lambai;
    const langkah = k < 1 || turun < 1 ? (T - mulai) * 5.2 : undefined;
    const pose = campur({ ...P.lBerdiri, langkah }, { ...P.lLambai, langkah }, lambai);
    const t0 = pose.tangan ?? [16, 6];
    return { x: lerp(X_LAMONT, TANGGA_X, k), arah: -1, turun: turun * 360, pose: { ...pose, langkah, tangan: [t0[0] + goyang, t0[1]] } };
  }
  return null;
};

const KAMERA = (T: number, G: Garis, shot: number): Kam => {
  const { shot: s } = G;
  const u = (a: number, b: number) => Math.max(0, Math.min(1, (T - a) / (b - a)));
  switch (shot) {
    case 2:
      return kam({ cx: 1200, cy: 610, z: 1.28 }, { cx: 1250, cy: 610, z: 1.5 }, u(s.s2, s.s3));
    case 3:
    case 5:
      return jepitKam(BERDUA);
    case 4:
      return kam({ cx: 780, cy: 660, z: 1.85 }, { cx: 780, cy: 650, z: 2 }, u(s.s4, s.s5));
    case 6:
      return jepitKam({ cx: 890, cy: 640, z: 1.28 });
    case 7:
      return kam({ cx: 1280, cy: 560, z: 1.18 }, { cx: 1640, cy: 520, z: 1.55 }, u(s.s7, s.s8));
    case 8:
      return jepitKam({ cx: 1700, cy: 560, z: 2 });
    default:
      return { cx: 960, cy: 540, z: 1 };
  }
};

export const nomorShot = (T: number, G: Garis) => {
  const s = G.shot;
  const batas = [s.s2, s.s3, s.s4, s.s5, s.s6, s.s7, s.s8];
  return 1 + batas.filter((b) => T >= b).length;
};

// mulut: bukaan rahang tiap tokoh pada detik ini (uji); tanpa ini tokoh tidak bermulut
export const Adegan5: React.FC<{ T: number; frame: number; G: Garis; mulut?: (nama: string) => number }> = ({ T, frame, G, mulut }) => {
  const shot = nomorShot(T, G);

  // shot 5.1: L1, lampu mercusuar menyala dari kode
  if (shot === 1) {
    const gambar = cariLatar("L1_drone");
    const view: Kam = { cx: 1200, cy: 540, z: 1 };
    const nyala = ke(T, 1.7, 2.9);
    return (
      <AbsoluteFill>
        {gambar ? <LatarGambar berkas={gambar} kam={view} /> : null}
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <g transform={transformKam(view)}>
            {!gambar ? <LatarSementaraL1 t={T} /> : null}
            <LampuMenara t={T} nyala={nyala} />
          </g>
          <EfekFilm frame={frame} />
        </svg>
      </AbsoluteFill>
    );
  }

  const gambar = cariLatar("L6_ruang_lampu");
  const view = KAMERA(T, G, shot);
  const m = moore(T, G, shot);
  const l = lamont(T, G, shot);
  // titik pucat muncul pada "Setitik cahaya di laut barat"
  const titik = ke(T, G.w[56].a + KATA.setitik, G.w[56].a + KATA.setitik + 1.4);

  const orang = (spek: typeof MOORE, o: Orang2) =>
    o ? <Orang spek={spek} pose={o.pose} x={o.x} y={KAKI + (o.turun ?? 0)} s={S} arah={o.arah} t={T} rim={RIM} rimDari={o.x > LENSA.x ? -1 : 1} asap={!o.turun} mulut={mulut?.(spek.nama.toUpperCase())} /> : null;

  return (
    <AbsoluteFill>
      {gambar ? <LatarGambar berkas={gambar} kam={view} /> : null}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={transformKam(view)}>
          {!gambar ? <LatarSementaraL6 /> : null}
          {gambar ? <AngkatBawah /> : null}
          <Ombak t={T} />
          <TitikPucat o={titik} />
          <SinarRuang t={T} nyala={1} />
          {!gambar ? <LubangTangga bagian="belakang" /> : null}
          <Lensa t={T} nyala={1} />
          {!gambar ? <TiangKaca /> : null}
          {shot > 2 ? <Bangku x={X_LAMONT - 12} /> : null}
          <clipPath id="fTurun">
            <rect x={-200} y={-200} width={2900} height={KAKI + 200 + 14} />
          </clipPath>
          <g clipPath={l && (l.turun ?? 0) > 0 ? "url(#fTurun)" : undefined}>{orang(LAMONT, l)}</g>
          {orang(MOORE, m)}
          {gambar ? <PagarDepanGambar /> : <LubangTangga bagian="depan" />}
        </g>
        {/* tepi gelap: lapis depan yang menyatukan latar dan siluet */}
        <defs>
          <radialGradient id="fVinyet" cx="50%" cy="46%" r="72%">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.72} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#fVinyet)" />
        <EfekFilm frame={frame} />
      </svg>
    </AbsoluteFill>
  );
};
