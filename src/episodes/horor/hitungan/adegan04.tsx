import React from "react";
import { Api, BatuTelapak, BatangRebah, Bulan, Cacah, Gelas, Kepul, Kerikil, Pondok, Tenda } from "./benda";
import { API_X, Ctx, Dunia, KAKI, O, S, Shot, Suasana, bicara, gerak, kam, ke, lerp, mulai, titik } from "./dasar";
import { Nama, Pose, Ruas, tanganDi } from "./tokoh";

// ---------- pos tiga ----------
export const LINGKAR: Record<Nama, number> = { tarno: 760, raka: 900, nadia: 1030, sari: 1340, bimo: 1465, dimas: 1625 };
export const arahApi = (x: number): 1 | -1 => (x < API_X ? 1 : -1);

export const Tenda2: React.FC<{ dalam?: number; buka?: number; isiA?: React.ReactNode }> = ({ dalam, buka, isiA }) => (
  <>
    <Tenda id="tendaA" x={640} dalam={dalam} buka={buka}>
      {isiA}
    </Tenda>
    <Tenda id="tendaB" x={1800} />
  </>
);
const Kemah: React.FC = () => (
  <>
    <Pondok x={250} />
    <Tenda2 />
  </>
);

const DUDUK: Pose = { duduk: 1, tangan: [58, -34], tangan2: [46, -26] };

// kedalaman perspektif di latar pos tiga: cakrawala ±562, kaki tokoh baris tengah di 915.
// makin dekat kamera (y besar) makin besar; makin jauh makin kecil.
const CAKRAWALA = 562;
export const skalaDi = (y: number) => (S * (y - CAKRAWALA)) / (KAKI - CAKRAWALA);
export const DALAM: Record<Nama, number> = { tarno: 915, raka: 930, nadia: 898, sari: 972, bimo: 893, dimas: 868 };
export const letak = (n: Nama, yy: Partial<Record<Nama, number>> = {}) => {
  const y = yy[n] ?? DALAM[n];
  return { y, s: skalaDi(y) };
};
const POSE_DUDUK: Partial<Record<Nama, Pose>> = {
  raka: { duduk: 1, tangan: [66, -18], tangan2: [52, -22], condong: 10 },
  nadia: { duduk: 1, tangan: [58, -40], tangan2: [46, -30], condong: -3 },
};

// enam orang melingkari api (denah adegan 0 dan 4), tersebar di tiga kedalaman
export const Lingkaran: React.FC<{ c: Ctx; s_?: Suasana; pose?: Partial<Record<Nama, Pose>>; x?: Partial<Record<Nama, number>>; no?: Partial<Record<Nama, number>>; uap?: boolean; terang?: Nama; arah?: Partial<Record<Nama, 1 | -1>>; y?: Partial<Record<Nama, number>> }> = ({ c, s_ = "malam", pose = {}, x = {}, no = {}, uap, terang, arah = {}, y = {} }) => (
  <>
    {(["tarno", "raka", "nadia", "sari", "bimo", "dimas"] as Nama[])
      .sort((a, b) => letak(a, y).y - letak(b, y).y)
      .map((n) => {
      const px = x[n] ?? LINGKAR[n];
      const { y: py, s: ps } = letak(n, y);
      return <O key={n} c={c} s_={s_} nama={n} x={px} y={py} s={ps} arah={arah[n] ?? arahApi(px)} pose={pose[n] ?? (n === "tarno" ? { tangan: [10, 14] } : POSE_DUDUK[n] ?? DUDUK)} no={no[n]} api rim={terang === n ? "#ffd592" : undefined} uap={uap} />;
    })}
  </>
);

// ---------- adegan 2: hutan pinus (ingatan) ----------
const JALAN: Record<Nama, number> = { tarno: 790, raka: 935, nadia: 1065, sari: 1175, bimo: 1315, dimas: 1475 };
const NAMA2 = ["tarno", "raka", "nadia", "sari", "bimo", "dimas"] as Nama[];

// batang pinus gelap di lapis depan, lewat lebih cepat daripada latar
const BatangDepan: React.FC<{ geser: number }> = ({ geser }) => (
  <>
    {[300, 1180, 2120, 3000].map((x, i) => {
      const px = x - geser;
      return <path key={i} d={`M ${px - 34} 1100 L ${px - 20} -20 L ${px + 20} -20 L ${px + 36} 1100 Z`} fill="#161a28" opacity={0.86} />;
    })}
  </>
);

// 2.0 tenang: Bimo berjalan keluar dari balik Dimas; R, N, S tidak bereaksi, seolah ia selalu di situ
const S20: Shot = ({ c }) => {
  const k = c.k;
  const keluar = ke(k, 1.6, 4.6);
  const jalan = k * 5.2;
  const zoom = ke(k, 2.4, 5.6);
  const bx = lerp(1469, 1315, keluar);
  return (
    <Dunia c={c} suasana="ingatan" k={kam(lerp(1440, 1190, zoom), lerp(700, 690, zoom), lerp(2.45, 1.45, zoom))} geser={k * 22}>
      {(["tarno", "raka", "nadia", "sari"] as Nama[]).map((n, i) => (
        <O key={n} c={c} s_="ingatan" nama={n} x={JALAN[n]} pose={{ langkah: jalan + i * 1.8, kepala: n === "tarno" ? 10 : 0 }} />
      ))}
      <O c={c} s_="ingatan" nama="bimo" x={bx} pose={{ langkah: jalan + 3.6 }} />
      <O c={c} s_="ingatan" nama="dimas" x={JALAN.dimas} pose={{ langkah: jalan + 5.4 }} />
      <BatangDepan geser={k * 190 - 700} />
    </Dunia>
  );
};

const S21: Shot = ({ c }) => {
  const tepuk = bicara(c, 18);
  const masuk = (1 - ke(c.k, 0, 1.4)) * 260;
  return (
    <Dunia c={c} suasana="ingatan" k={kam(1130, 660, 2.5)} geser={c.k * 22}>
      {NAMA2.map((n, i) => {
        const jalan = c.T * 5.2 + i * 1.8;
        const pose: Pose = n === "bimo" ? { langkah: -jalan, condong: -2, kepala: -6 } : n === "raka" ? { langkah: jalan, tangan: titik([6, 22], [26, -150], tepuk), kepala: 10 * tepuk } : { langkah: jalan };
        return <O key={n} c={c} s_="ingatan" nama={n} x={JALAN[n] - masuk} arah={n === "bimo" ? -1 : 1} pose={pose} no={n === "bimo" ? 17 : n === "raka" ? 18 : undefined} />;
      })}
      <BatangDepan geser={c.k * 190 - 900 + ke(c.k, 0, 1) * 700} />
    </Dunia>
  );
};

const S22: Shot = ({ c }) => (
  <Dunia c={c} suasana="ingatan" k={kam(lerp(1290, 1330, c.u), 660, 2.5)} geser={150 + c.k * 22}>
    {NAMA2.map((n, i) => {
      const jalan = c.T * 4.6 + i * 1.8;
      const toleh = n === "dimas" ? bicara(c, 19) : 0;
      return <O key={n} c={c} s_="ingatan" nama={n} x={JALAN[n]} pose={{ langkah: jalan, balik: toleh, kepala: n === "nadia" ? -10 + Math.sin(c.T * 7) * 4 : 0 }} no={n === "dimas" ? 19 : n === "sari" ? 20 : undefined} />;
    })}
    <BatangDepan geser={c.k * 200 - 500} />
  </Dunia>
);

const S23: Shot = ({ c }) => {
  const condong = ke(c.k, 0.2, 1.4);
  return (
    <Dunia c={c} suasana="ingatan" k={kam(lerp(1120, 1180, c.u), 700, 1.9)} geser={60 + c.k * 22}>
      {NAMA2.map((n, i) => {
        const jalan = c.T * 4.8 + i * 1.8;
        const pose: Pose = { langkah: jalan, condong: n === "dimas" || n === "bimo" ? 4 : 4 + 9 * condong, kepala: n === "tarno" ? -4 * condong : n === "bimo" ? -8 : 0, balik: n === "dimas" ? condong : 0 };
        return <O key={n} c={c} s_="ingatan" nama={n} x={JALAN[n] + (n === "tarno" ? 55 * condong : 0)} pose={pose} />;
      })}
      <BatangDepan geser={c.k * 190 - 300} />
    </Dunia>
  );
};

// duduk istirahat di batang rebah
const ISTIRAHAT_X: Record<Nama, number> = { tarno: 800, bimo: 985, raka: 1150, nadia: 1260, sari: 1355, dimas: 1470 };
const Istirahat: React.FC<{ c: Ctx; poseT?: Pose; poseB?: Pose; xB?: number; no?: Partial<Record<Nama, number>> }> = ({ c, poseT, poseB, xB, no = {} }) => {
  const t: Pose = poseT ?? { duduk: 1, tangan: [58, -52], tangan2: [40, -30], kepala: 16 };
  const h = tanganDi("tarno", t, ISTIRAHAT_X.tarno, KAKI, S, 1);
  const bx = xB ?? ISTIRAHAT_X.bimo;
  const jalanB = Math.abs(bx - ISTIRAHAT_X.bimo) > 6;
  return (
    <>
      <BatangRebah x={890} y={888} />
      {(["raka", "nadia", "sari", "dimas"] as Nama[]).map((n) => (
        <O key={n} c={c} s_="ingatanSore" nama={n} x={ISTIRAHAT_X[n]} arah={-1} no={no[n]} pose={n === "nadia" && no.nadia ? { condong: 8 * bicara(c, no.nadia) } : {}} />
      ))}
      <O c={c} s_="ingatanSore" nama="tarno" x={ISTIRAHAT_X.tarno} pose={t} tanpaAlas />
      <O c={c} s_="ingatanSore" nama="bimo" x={bx} arah={-1} tanpaAlas pose={jalanB ? { langkah: c.T * 6 } : (poseB ?? { duduk: 1, tangan: [52, -30], tangan2: [40, -24] })} no={no.bimo} />
      {poseT ? null : [-8, 6].map((d, i) => <Kerikil key={d} x={h[0] + d} y={h[1] - 8} r={5} hitam={i === 1} />)}
    </>
  );
};

const S24: Shot = ({ c }) => {
  const bx = lerp(JALAN.bimo, ISTIRAHAT_X.bimo, ke(c.k, 0, 1.3));
  const sore = ke(c.u, 0.2, 0.8);
  return (
    <>
      <Dunia c={c} suasana="ingatan" k={kam(1000, 720, 2.0)} geser={220}>
        <Istirahat c={c} xB={bx} no={{ bimo: c.T < c.w.baris[24].a ? 22 : undefined, tarno: c.T < c.w.baris[25].a - 0.2 ? 23 : c.T < c.w.baris[27].a - 0.2 ? 25 : 27, nadia: 24, raka: 26 }} />
      </Dunia>
      <div style={{ position: "absolute", inset: 0, background: "#d0762c", mixBlendMode: "multiply", opacity: 0.5 * sore }} />
    </>
  );
};

// bayangan ingatan: ibu berdiri di ambang pintu
export const PintuIbu: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g opacity={o}>
    <rect x={x - 62} y={y - 190} width={124} height={196} fill="#ffcf86" opacity={0.75} />
    <path d={`M ${x - 70} ${y - 198} H ${x + 70} V ${y + 8} H ${x + 58} V ${y - 184} H ${x - 58} V ${y + 8} H ${x - 70} Z`} fill="#4a3426" />
    <g fill="#5c4030">
      <circle cx={x + 4} cy={y - 128} r={17} />
      <circle cx={x + 17} cy={y - 140} r={9} />
      <path d={`M ${x - 14} ${y - 110} C ${x - 28} ${y - 60} ${x - 30} ${y - 20} ${x - 34} ${y + 4} L ${x + 32} ${y + 4} C ${x + 28} ${y - 30} ${x + 26} ${y - 70} ${x + 18} ${y - 110} Z`} />
    </g>
  </g>
);

const S25: Shot = ({ c }) => {
  const b = c.w.baris[28];
  const kupluk = b.a + (b.b - b.a) * 0.62;
  const raih = ke(c.T, kupluk - 0.5, kupluk) * (1 - ke(c.T, kupluk + 1.4, kupluk + 2));
  return (
    <Dunia c={c} suasana="ingatanSore" k={gerak(kam(830, 705, 2.9), kam(965, 700, 2.9), ke(c.u, 0.15, 0.7))} geser={220}>
      <PintuIbu x={900} y={755} o={0.55 * ke(c.k, 0.6, 2.4)} />
      <Istirahat c={c} poseB={{ duduk: 1, tangan: titik([52, -30], [26, -176], raih), tangan2: [40, -24], kepala: 8 * raih }} />
    </Dunia>
  );
};

const S26: Shot = ({ c }) => {
  const bangun = ke(c.k, 0, 0.7);
  const pergi = Math.max(0, c.T - c.w.baris[29].b - 0.1) * 120;
  const gosok = Math.sin(c.T * 9) * 8;
  const bx = ISTIRAHAT_X.bimo;
  return (
    <Dunia c={c} suasana="ingatanSore" k={kam(1100, 715, 1.85)} geser={220}>
      <BatangRebah x={890} y={888} />
      {(["tarno", "raka", "nadia", "sari", "dimas"] as Nama[]).map((n, i) => (
        <O key={n} c={c} s_="ingatanSore" tanpaAlas nama={n} x={ISTIRAHAT_X[n] + Math.max(0, pergi - i * 22)} arah={pergi > i * 22 ? 1 : n === "tarno" ? 1 : -1} pose={pergi > i * 22 ? { langkah: c.T * 5 + i } : n === "tarno" ? { duduk: 1 - ke(c.T, c.w.baris[29].b - 0.4, c.w.baris[29].b + 0.3) } : {}} />
      ))}
      <O c={c} s_="ingatanSore" tanpaAlas nama="bimo" x={bx + pergi} arah={1} no={29} pose={pergi > 0 ? { langkah: c.T * 5 } : { duduk: 1 - bangun, tangan: [30 + gosok, -66], tangan2: [24 - gosok, -60] }} />
    </Dunia>
  );
};

// ---------- adegan 3: pos tiga, magrib ----------
const S31: Shot = ({ c }) => {
  const tiba = 5;
  const sisa = (1 - Math.min(1, c.k / tiba)) * 760;
  const diam: Record<string, number> = { tarno: 790, raka: 930, nadia: 1055, sari: 1165, dimas: 1300 };
  return (
    <Dunia c={c} suasana="magrib" k={kam(lerp(1060, 1130, c.u), 545, 1.0)} layar={<rect width={1920} height={1080} fill="#c9a998" opacity={0.85 * (1 - ke(c.k, 0, 1.2))} />}>
      <Pondok x={250} />
      <Cacah x={1890} y={868} t={c.T} mata={0} o={0.85} />
      <O c={c} s_="magrib" nama="bimo" x={420} y={878} s={1.02} arah={1} pose={{ duduk: 1, tangan: [52, -32], tangan2: [40, -26] }} />
      {Object.entries(diam).map(([n, x], i) => (
        <O key={n} c={c} s_="magrib" nama={n as Nama} x={x - sisa} no={n === "tarno" ? 30 : undefined} pose={c.k < tiba ? { langkah: c.k * 5.2 + i * 1.9 } : n === "tarno" ? { tangan: titik([6, 22], [60, -50], bicara(c, 30)) } : {}} />
      ))}
    </Dunia>
  );
};

const S32: Shot = ({ c }) => {
  const dari = ke(c.k, 0, 2.6);
  const tunjuk = bicara(c, 31);
  const bx = lerp(420, 1010, dari);
  return (
    <Dunia c={c} suasana="magrib" k={kam(1230, 700, 1.6)}>
      <Pondok x={250} />
      <Tenda2 />
      <O c={c} s_="magrib" nama="tarno" x={760} pose={{ jongkok: 0.9, condong: 18, tangan: [60, 40] }} />
      <O c={c} s_="magrib" nama="nadia" x={1170} arah={-1} />
      <O c={c} s_="magrib" nama="sari" x={1280} arah={-1} />
      <O c={c} s_="magrib" nama="dimas" x={1560} arah={-1} no={32} pose={{ tangan: [34, -30], tangan2: [26, -34], kepala: 10 - 12 * bicara(c, 32) }} />
      <O c={c} s_="magrib" nama="bimo" x={bx} pose={dari < 1 ? { langkah: c.T * 5 } : {}} />
      <O c={c} s_="magrib" nama="raka" x={900} y={KAKI + 12} no={c.T < c.w.baris[32].a ? 31 : 33} pose={{ tangan: titik([6, 22], [88, -76 + Math.sin(c.T * 5) * 14], tunjuk), kepala: -6 * tunjuk }} />
    </Dunia>
  );
};

// 3.3 lima gelas, enam orang: tangan Dimas menunggu di atas tempat kosong
// ceret miring sendiri dari pinggir bingkai (tanpa tangan)
const Ceret: React.FC<{ x: number; y: number; miring: number }> = ({ x, y, miring }) => (
  <g transform={`translate(${x} ${y}) rotate(${-miring})`}>
    <path d="M -44 -6 C -46 -44 -20 -58 6 -58 C 30 -58 46 -42 44 -6 C 44 10 36 20 20 20 L -22 20 C -38 20 -44 12 -44 -6 Z" fill="#14110f" stroke="#b9855a" strokeWidth={2} />
    <path d="M 40 -30 C 56 -34 66 -40 74 -50 L 78 -42 C 70 -28 54 -16 40 -10 Z" fill="#14110f" stroke="#b9855a" strokeWidth={2} />
    <path d="M -44 -30 C -78 -38 -80 4 -44 6" fill="none" stroke="#14110f" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={4} cy={-60} rx={18} ry={6} fill="#14110f" stroke="#b9855a" strokeWidth={1.6} />
  </g>
);

// 3.3 meja kecil, api kecil di belakangnya: lima gelas, kopi dituang dari ceret, gelas diambil satu per satu (tanpa tangan); tempat keenam tetap kosong
const S33: Shot = ({ c }) => {
  const posisi = [1106, 1144, 1182, 1220, 1258];
  const kosong = 1296;
  const ambil = posisi.map((_, i) => 2.5 + i * 0.5);
  const jalanCeret = ke(c.k, 0.3, 1.9);
  const masukC = ke(c.k, 0, 0.4) * (1 - ke(c.k, 2.0, 2.4));
  const cx = lerp(posisi[0] - 78, posisi[4] - 78, jalanCeret) - 360 * (1 - masukC);
  const miring = 26 * ke(c.k, 0.3, 0.6) * (1 - ke(c.k, 1.8, 2.0));
  const tuang = miring > 20 && c.k < 1.9;
  const idx = Math.min(4, Math.max(0, Math.round(((cx + 78 - posisi[0]) / (posisi[4] - posisi[0])) * 4)));
  return (
    <Dunia c={c} suasana="magrib" k={kam(lerp(1170, 1215, c.u), 880, 3.5)}>
      <Pondok x={250} />
      <Api x={API_X} y={KAKI + 6} t={c.T} kuat={0.34 * ke(c.k, 0, 0.8)} />
      <O c={c} s_="magrib" nama="dimas" x={1372} arah={-1} pose={{ tangan: [10, 14] }} />
      <rect x={1070} y={905} width={260} height={22} rx={8} fill="#2a2422" />
      {posisi.map((x, i) => {
        const naik = ke(c.k, ambil[i], ambil[i] + 0.55);
        return naik < 0.98 ? (
          <g key={x} opacity={1 - naik * naik}>
            <Gelas x={x - naik * 36} y={906 - naik * 130} t={c.T} isi={c.k > 0.4 + i * 0.2} />
          </g>
        ) : null;
      })}
      <ellipse cx={kosong} cy={906} rx={19} ry={5} fill="none" stroke="#d9c7a8" strokeWidth={1.4} opacity={0.4 * ke(c.k, 2.0, 2.6)} />
      <Ceret x={cx} y={782} miring={miring} />
      {tuang ? <path d={`M ${cx + 78} 770 Q ${cx + 84} 830 ${posisi[idx] - 2} 868`} stroke="#5a3a24" strokeWidth={3.2} fill="none" strokeLinecap="round" /> : null}
    </Dunia>
  );
};

const S34: Shot = ({ c }) => {
  const buka = ke(c.k, 0, 0.6);
  const cari = bicara(c, 36);
  const pose: Pose = { tangan: titik([6, 22], [56, -52], buka), telapak: buka, kepala: 16 * buka * (1 - bicara(c, 35) * 0.6) };
  const h = tanganDi("tarno", pose, 930, KAKI, S, 1);
  const lima = c.w.baris[35.5];
  const sapu = ke(c.T, lima.a - 0.2, lima.a + 1.6) * (1 - ke(c.T, lima.b - 0.6, lima.b + 0.7));
  return (
    <Dunia c={c} suasana="magrib" k={kam(lerp(1035, 1500, sapu), 705, lerp(2.05, 1.75, sapu))}>
      <Pondok x={250} />
      <Tenda2 />
      {([["raka", 1290], ["sari", 1395], ["bimo", 1500], ["dimas", 1615]] as [Nama, number][]).map(([n, px]) => (
        <O key={n} c={c} s_="magrib" nama={n} x={px} arah={-1} pose={{ tangan: [10, 14] }} />
      ))}
      <Api x={API_X} y={KAKI + 20} t={c.T} kuat={0.38} />
      <O c={c} s_="magrib" nama="tarno" x={930} pose={pose} no={35} />
      <O c={c} s_="magrib" nama="nadia" x={1050} arah={-1} no={36} pose={{ jongkok: 0.55 * cari, condong: 20 * cari, kepala: 18 * cari, tangan: [30, 10] }} />
      {buka > 0.7 ? <BatuTelapak di={h} sk={S * 0.93} o={ke(buka, 0.7, 1)} /> : null}
    </Dunia>
  );
};

const S35: Shot = ({ c }) => {
  const potong2 = c.T > c.w.baris[37].b + 0.1;
  const maju = ke(c.k, 0, 0.9);
  const poseT: Pose = { tangan: [56, -52], telapak: 1, kepala: 10 };
  const h = tanganDi("tarno", poseT, 880, KAKI, S, 1);
  const angkat = bicara(c, 38);
  return (
    <Dunia c={c} suasana="magrib" k={potong2 ? kam(1170, 690, 2.2) : kam(h[0] + 80, h[1] - 60, lerp(3.1, 3.2, c.u))}>
      <Pondok x={250} />
      <Api x={API_X} y={KAKI + 20} t={c.T} kuat={0.38} />
      <O c={c} s_="magrib" nama="tarno" x={880} pose={poseT} />
      <O c={c} s_="magrib" nama="bimo" x={1075} arah={-1} no={37} pose={{ tangan: titik([6, 22], [92, -58], maju), condong: 10, kepala: 6 }} />
      <O c={c} s_="magrib" nama="dimas" x={1260} arah={-1} no={38} pose={{ tangan: titik([6, 22], [40, -74], angkat), kepala: -4 }} />
      <BatuTelapak di={h} sk={S * 0.93} tampil={[3]} />
    </Dunia>
  );
};

const S36: Shot = ({ c }) => {
  const toleh = ke(c.u, 0.45, 0.65);
  return (
    <Dunia c={c} suasana="magrib" k={gerak(kam(1260, 560, 1.06), kam(1990, 520, 1.55), ke(c.u, 0.3, 0.95))}>
      <Pondok x={250} />
      <Tenda2 />
      <Cacah x={2110} y={868} t={c.T} tunduk={0.28 * ke(c.u, 0.55, 0.9)} mata={ke(c.u, 0.7, 0.9)} />
      <Api x={API_X} y={KAKI + 20} t={c.T} kuat={0.38} />
      <O c={c} s_="magrib" nama="tarno" x={820} pose={{ kepala: 22 * toleh, tangan: [20, -6] }} />
      <O c={c} s_="magrib" nama="raka" x={950} pose={{ jongkok: 0.8, condong: 18, tangan: [70, 20 + Math.sin(c.T * 4) * 10] }} />
      <O c={c} s_="magrib" nama="nadia" x={1100} arah={-1} />
      <O c={c} s_="magrib" nama="sari" x={1260} pose={{ jongkok: 0.9, condong: 24, tangan: [66, 46] }} />
      <O c={c} s_="magrib" nama="bimo" x={1400} arah={-1} pose={{ duduk: 1 }} />
      <O c={c} s_="magrib" nama="dimas" x={1560} arah={-1} />
    </Dunia>
  );
};

// ---------- adegan 4: api unggun malam ----------
const Malam: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children: React.ReactNode; api?: number }> = ({ c, k, children, api = 1 }) => (
  <Dunia c={c} suasana="malam" k={k}>
    <Bulan x={520} y={200} />
    <Kemah />
    {children}
    <Api x={API_X} y={KAKI + 20} t={c.T} kuat={api} />
  </Dunia>
);

const S41: Shot = ({ c }) => {
  const tanya = Math.max(bicara(c, 40), bicara(c, 42));
  const tunjuk = bicara(c, 41);
  return (
    <>
      <Malam c={c} k={kam(1190, 650, lerp(1.14, 1.28, c.u))}>
        <Lingkaran c={c} no={{ tarno: c.T < c.w.baris[41].a ? 40 : 42, sari: 41 }} pose={{ tarno: { condong: 18 * tanya, tangan: [30, -10], kepala: -4 }, sari: { ...DUDUK, tangan: titik([58, -34], [96, -92], tunjuk) } }} />
      </Malam>
      <div style={{ position: "absolute", inset: 0, background: "#000", opacity: 1 - ke(c.k, 0, 1) }} />
    </>
  );
};

const S42: Shot = ({ c }) => {
  const r = bicara(c, 43);
  const n = bicara(c, 44);
  const setir = Math.sin(c.T * 8) * 7 * n;
  return (
    <Malam c={c} k={kam(lerp(960, 1090, c.u), 700, 2.4)}>
      <Lingkaran c={c} no={{ raka: 43, nadia: 44 }} pose={{ raka: { ...DUDUK, condong: 12 * r, tangan: titik([58, -34], [14, -64 + Math.abs(Math.sin(c.T * 7)) * 10], r) }, nadia: { ...DUDUK, condong: 14 * n, tangan: titik([58, -34], [72, -84 + setir], n), tangan2: titik([46, -26], [58, -80 - setir], n) }, tarno: { tangan: [10, 14] } }} />
    </Malam>
  );
};

const S43: Shot = ({ c }) => {
  const lama = bicara(c, 46);
  const lirik = mulai(c, 48, -0.4);
  return (
    <Malam c={c} k={kam(1455, 760, 2.15)}>
      <Lingkaran c={c} uap no={{ bimo: 45, sari: c.T < c.w.baris[48].a - 0.2 ? 46 : 48, dimas: 47 }} pose={{ sari: { ...DUDUK, condong: 12, kepala: 16 * lama * (1 - lirik) - 10 * lirik }, bimo: { ...DUDUK, condong: 8, kepala: 2 }, dimas: { ...DUDUK, kepala: 10 - 14 * bicara(c, 47) } }} />
    </Malam>
  );
};

const S44: Shot = ({ c }) => {
  const tuding = bicara(c, 49);
  const mundur = ke(c.k, 0.6, 2.4);
  const lihatTelapak = mulai(c, 50, 1.6, 0.8);
  const poseT: Pose = { tangan: titik([10, 14], [54, -50], lihatTelapak), telapak: lihatTelapak, kepala: -2 + 20 * lihatTelapak };
  const h = tanganDi("tarno", poseT, LINGKAR.tarno, KAKI, S, 1);
  return (
    <Malam c={c} k={kam(1230, 720, 1.6)}>
      <Lingkaran c={c} no={{ raka: 49 }} x={{ dimas: LINGKAR.dimas + 90 * mundur }} y={{ dimas: DALAM.dimas - 26 * mundur }} pose={{ raka: { ...DUDUK, condong: 10 * tuding, tangan: titik([58, -34], [100, -96], tuding) }, dimas: { duduk: 1, tangan: titik([58, -34], [52, -62], mundur), tangan2: titik([46, -26], [44, -60], mundur), kepala: 16 * mundur }, tarno: poseT }} />
      {lihatTelapak > 0.8 ? <BatuTelapak di={h} sk={S * 0.93} o={ke(lihatTelapak, 0.8, 1)} /> : null}
    </Malam>
  );
};

// 4.5 Bimo berpindah ke samping Tarno (terlihat berjalan), menepuk bahu; Tarno mengangguk
const S45: Shot = ({ c }) => {
  const jalan = ke(c.k, 0, 1.4);
  const bx = lerp(LINGKAR.bimo, 880, jalan);
  const tepuk = ke(c.k, 1.4, 1.9);
  const angguk = mulai(c, 52, 1.4, 1.2);
  const ke_ = ke(c.u, 0.55, 0.75);
  const dekat = gerak(kam(865, 665, 2.9), kam(780, 650, 3.05), ke_);
  const k = gerak(kam(lerp(1380, 900, jalan), 700, 1.9), dekat, ke(c.k, 1.3, 2));
  return (
    <Malam c={c} k={k} api={1 - 0.45 * ke(c.u, 0.5, 1)}>
      <Lingkaran c={c} uap x={{ bimo: bx }} arah={{ bimo: -1 }} no={{ bimo: 51 }} pose={{ bimo: jalan < 1 ? { langkah: c.T * 6 } : { tangan: titik([6, 22], [74, -92 + Math.sin(c.T * 4) * 3], tepuk), kepala: 6 }, tarno: { tangan: [10, 14], kepala: 4 + 14 * angguk + Math.sin(c.T * 2.4) * 6 * angguk } }} />
    </Malam>
  );
};

export const SHOT04: Record<string, Shot> = {
  "2.0": S20, "2.1": S21, "2.2": S22, "2.3": S23, "2.4": S24, "2.5": S25, "2.6": S26,
  "3.1": S31, "3.2": S32, "3.3": S33, "3.4": S34, "3.5": S35, "3.6": S36,
  "4.1": S41, "4.2": S42, "4.3": S43, "4.4": S44, "4.5": S45,
};
export { Kepul, Ruas };
