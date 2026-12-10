import React from "react";
import { BatuTelapak, Cacah } from "./benda";
import { Ctx, KAKI, O, S, Shot, kam, ke, lerp, titik } from "./dasar";
import { Pose, TOKOH, Titik, mulutDi, tanganDi } from "./tokoh";
import { SEGMEN } from "./segmen";
import { BARIS, Barisan, Fajar } from "./adegan912";

// Adegan 0: pos tiga, fajar (potongan awal). T di kiri menghadap kanan; R, N, S, B, D berbaris menghadapnya,
// telapak terulur. B hanya siluet gelap (kupluk hitam). MC samar membungkuk di belakang barisan.
const TX = 660;
const SODOR: Pose = { tangan: [70, -48], telapak: 1 };
const T_DADA: Pose = { tangan: [64, -34], telapak: 1, kepala: 18 };
const CACAH_X = 1640;
const SKT = S * TOKOH.tarno.tinggi;
const tgnT = (): Titik => tanganDi("tarno", T_DADA, TX, KAKI, S, 1);

const Latar: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; layar?: React.ReactNode; pose?: Partial<Record<string, Pose>>; no?: Partial<Record<string, number>>; arah?: Partial<Record<string, 1 | -1>>; tarno?: Pose; noT?: number; cacah?: number; children?: React.ReactNode }> = ({ c, k, layar, pose, no, arah, tarno = T_DADA, noT, cacah = 0.5, children }) => (
  <Fajar c={c} k={k} layar={layar}>
    <Cacah x={CACAH_X} y={862} t={c.T} tinggi={0.96} tunduk={0.55} o={cacah} />
    <Barisan c={c} uap gelapB pose={pose} no={no} arah={arah} />
    <O c={c} s_="fajar" nama="tarno" x={TX} uap pose={tarno} no={noT} />
    {children}
  </Fajar>
);

// nomor kecil di atas kepala (muncul membesar)
const Nomor: React.FC<{ x: number; y: number; n: number; u: number }> = ({ x, y, n, u }) =>
  u > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${1.5 + 0.5 * u})`} opacity={u}>
      <circle r={20} fill="#0b0d17" stroke="#ffc266" strokeWidth={3} />
      <text y={9} textAnchor="middle" fontSize={26} fontWeight={700} fill="#ffe2ae" fontFamily="Georgia, serif">{n}</text>
    </g>
  ) : null;
const kepalaDi = (n: string): Titik => {
  const [mx, my] = mulutDi(n as "raka", SODOR, BARIS[n], KAKI, S, -1);
  return [mx, my - 78];
};
const LEBAR = kam(1180, 640, 1.45);

// 0.1 wide: semua muncul; T menghitung, nomor 1-4 muncul di atas kepala R, N, S, D (Bimo tidak diberi nomor)
const S01: Shot = ({ c }) => {
  const b = c.w.baris[1];
  const awal = [0, 1, 2, 3].map((i) => b.a + (SEGMEN[1]?.length >= 4 ? SEGMEN[1][i][0] : (i / 4) * (b.b - b.a)));
  const urut = ["raka", "nadia", "sari", "bimo"];
  return (
    <Latar c={c} k={LEBAR} noT={1}>
      {urut.map((n, i) => {
        const [x, y] = kepalaDi(n);
        return <Nomor key={n} x={x} y={y} n={i + 1} u={ke(c.T, awal[i], awal[i] + 0.25)} />;
      })}
    </Latar>
  );
};

// 0.2 "Lima": wide, nomor 5 di atas kepala Bimo; lalu cut ke tangan Tarno, jari menemukan tempat kelima yang kosong
const S02: Shot = ({ c }) => {
  const wide = true;
  const d = tgnT();
  const [bx, by] = kepalaDi("dimas");
  const kosong: Titik = [d[0] + 2.5 * 6.6 * SKT, d[1] - 9.6 * SKT];
  return (
    <Latar c={c} k={wide ? LEBAR : kam(d[0] - 50, d[1] - 40, lerp(3.0, 3.3, c.u))} noT={2}>
      {wide ? (
        <>
          {["raka", "nadia", "sari", "bimo"].map((n, i) => {
            const [x, y] = kepalaDi(n);
            return <Nomor key={n} x={x} y={y} n={i + 1} u={1} />;
          })}
          <Nomor x={bx} y={by} n={5} u={ke(c.k, 0.1, 0.4)} />
        </>
      ) : (
        <>
          <BatuTelapak di={d} sk={SKT} />
          <circle cx={kosong[0]} cy={kosong[1]} r={3.4 * SKT} fill="none" stroke="#ffd592" strokeWidth={1.2 * SKT} strokeDasharray="3 3" opacity={ke(c.k, 1.3, 1.9)} />
        </>
      )}
    </Latar>
  );
};

// 0.3 wajah T: matanya turun ke telapaknya sendiri, lalu naik ke barisan
const S03: Shot = ({ c }) => {
  const [mx, my] = mulutDi("tarno", T_DADA, TX, KAKI, S, 1);
  const turun = ke(c.k, 0.3, 1.1) * (1 - ke(c.k, 2.8, 3.6));
  const d = tgnT();
  return (
    <Latar c={c} k={kam(mx + 60, my + 40, lerp(2.9, 3.2, c.u))} tarno={{ ...T_DADA, kepala: lerp(-4, 20, turun) }} cacah={0.35}>
      <BatuTelapak di={d} sk={SKT} o={turun} />
    </Latar>
  );
};

// 0.4 Raka menurunkan telapaknya, kesal, menoleh ke yang lain
const S04: Shot = ({ c }) => {
  const turun = ke(c.k, 0.2, 0.9);
  const toleh = c.k > 1.3 ? 1 : -1;
  const p: Pose = { tangan: titik(SODOR.tangan as Titik, [6, 22], turun), kepala: -8 * turun };
  return <Latar c={c} k={kam(1010, 650, 1.9)} pose={{ raka: p }} arah={{ raka: toleh as 1 | -1 }} no={{ raka: 6 }} tarno={{ tangan: [10, 14], kepala: 8 }} cacah={0.3} />;
};

// 0.5 jauh: enam siluet kecil di lingkaran; judul muncul di kabut
const S05: Shot = ({ c }) => {
  const judul = ke(c.u, 0.45, 0.7);
  return (
    <Latar
      c={c}
      k={kam(lerp(1150, 1120, c.u), 560, lerp(1.22, 1.0, c.u))}
      tarno={{ tangan: titik([10, 14], [30, -20], ke(c.k, 0.3, 1.2)), kepala: 14 }}
      cacah={0.6}
      layar={
        <g opacity={judul} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif">
          <text x={960} y={230} fontSize={112} fill="#ece6d8" letterSpacing={14} style={{ filter: "drop-shadow(0 6px 24px rgba(0,0,0,0.9))" }}>
            HITUNGAN KELIMA
          </text>
          <rect x={760} y={262} width={400} height={3} fill="#f0b35a" />
        </g>
      }
    />
  );
};

export const SHOT0: Record<string, Shot> = { "0.1": S01, "0.2": S02, "0.3": S03, "0.4": S04, "0.5": S05 };
