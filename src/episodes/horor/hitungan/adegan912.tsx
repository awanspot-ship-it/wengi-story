import React from "react";
import { BekasApi, BatuTelapak, Buku, Cacah, FotoJadi, Kabut, Kerikil, Meja, Pondok } from "./benda";
import { Ctx, Dunia, KAKI, O, S, Shot, Uap, bicara, gerak, kam, ke, lerp, mulai, titik } from "./dasar";
import { MERAH, Nama, NadiaBelakang, Orang, Pose, Ruas, Titik, mulutDi, tanganDi } from "./tokoh";
import { Tenda2 } from "./adegan04";

// ---------- adegan 9-10: pos tiga, fajar ----------
// barisan menghadap kiri, berjarak selebar satu orang; Tarno berjalan di depan barisan
export const BARIS: Record<string, number> = { raka: 900, nadia: 1100, sari: 1300, bimo: 1500, dimas: 1700 };
const BARISAN = ["raka", "nadia", "sari", "bimo", "dimas"] as Nama[];
const DEPAN_Y = KAKI + 46;
const DEPAN_S = S + 0.07;
const ABU_X = 1320;
const SODOR: Pose = { tangan: [70, -48], telapak: 1 };

export const Fajar: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children: React.ReactNode; layar?: React.ReactNode; gelap?: number }> = ({ c, k, children, layar, gelap = 0 }) => (
  <Dunia c={c} suasana="fajar" k={k} layar={layar}>
    <Pondok x={250} />
    <Tenda2 />
    {gelap > 0 ? <rect x={0} y={0} width={2520} height={1080} fill="#03040a" opacity={gelap} /> : null}
    {children}
  </Dunia>
);

export const Barisan: React.FC<{ gelapB?: boolean; c: Ctx; x?: Partial<Record<string, number>>; pose?: Partial<Record<string, Pose>>; no?: Partial<Record<string, number>>; arah?: Partial<Record<string, 1 | -1>>; batu?: string[]; tanpa?: string[]; uap?: boolean; jauh?: boolean }> = ({ gelapB, c, x = {}, pose = {}, no = {}, arah = {}, batu = [], tanpa = [], uap, jauh }) => (
  <>
    {BARISAN.filter((n) => !tanpa.includes(n)).map((n) => {
      const p = pose[n] ?? SODOR;
      const px = x[n] ?? BARIS[n];
      const a = arah[n] ?? -1;
      const h = tanganDi(n, p, px, KAKI, S, a);
      return (
        <g key={n}>
          <O c={c} s_="fajar" nama={n} x={px} arah={a} pose={p} uap={uap} isi={jauh ? "#2c3349" : undefined} merah={gelapB && n === "bimo" ? 0 : undefined} />
          {batu.includes(n) ? <Kerikil x={h[0] + a * 8} y={h[1] - 7} r={7} /> : null}
        </g>
      );
    })}
  </>
);

const S91: Shot = ({ c }) => {
  const datang = ke(c.k, 0, 3.4);
  const dx = lerp(2150, BARIS.dimas, datang);
  const tx = lerp(2000, 660, datang);
  const sodor = ke(c.k, 3.4, 4.4);
  const p: Pose = { tangan: titik([6, 22], [70, -48], sodor) };
  const sampai = datang >= 1;
  return (
    <Fajar c={c} k={kam(1260, 560, lerp(1.28, 1.08, c.u))} layar={<rect width={1920} height={1080} fill="#000" opacity={1 - ke(c.k, 0, 1.1)} />}>
      <Cacah x={1640} y={862} t={c.T} tinggi={0.96} tunduk={0.2 + 0.6 * ke(c.u, 0.3, 1)} />
      <BekasApi x={ABU_X} y={KAKI + 40} />
      <Barisan c={c} tanpa={["dimas"]} pose={{ raka: p, nadia: p, sari: p, bimo: p }} />
      <O c={c} s_="fajar" nama="dimas" x={dx} arah={-1} pose={sampai ? p : { langkah: c.T * 5 }} />
      <O c={c} s_="fajar" nama="tarno" x={tx} y={sampai ? KAKI : DEPAN_Y} s={sampai ? S : DEPAN_S} arah={sampai ? 1 : -1} no={91} pose={sampai ? { tangan: [30, -20] } : { langkah: c.T * 6 }} />
    </Fajar>
  );
};

// 9.2 kerikil abu jatuh ke Raka, Nadia, Sari; di telapak Tarno tinggal satu, hitam
const S92: Shot = ({ c }) => {
  const nama = ["raka", "nadia", "sari"];
  // kerikil jatuh tepat saat tiap nama diucapkan (rekaman 93: nama di +0.0, +1.8, +3.5 dtk dari awal baris)
  const b0 = c.w.baris[93].a - (c.T - c.k);
  const t0 = [b0, b0 + 1.8, b0 + 3.5];
  const akhir = ke(c.k, b0 + 4.3, b0 + 5.0);
  let tx = BARIS.raka - 118;
  let jalan = false;
  [1, 2].forEach((i) => {
    const u = ke(c.k, t0[i] - 0.55, t0[i]);
    tx = lerp(tx, BARIS[nama[i]] - 118, u);
    if (u > 0 && u < 1) jalan = true;
  });
  const pose: Pose = { tangan: [66, -48], telapak: 1, langkah: jalan ? c.T * 6 : undefined, kepala: 12 };
  const h = tanganDi("tarno", pose, tx, DEPAN_Y, DEPAN_S, 1);
  const batu: string[] = [];
  const jatuh: React.ReactNode[] = [];
  nama.forEach((n, i) => {
    const u = ke(c.k, t0[i] + 0.15, t0[i] + 0.5);
    const tuju = tanganDi(n as Nama, SODOR, BARIS[n], KAKI, S, -1);
    if (u >= 1) batu.push(n);
    else if (u > 0) {
      const asal: Titik = [h[0], h[1] - 22];
      const p = titik(asal, [tuju[0] - 8, tuju[1] - 22], u);
      jatuh.push(<Kerikil key={n} x={p[0]} y={p[1]} r={7} />);
    }
  });
  const sisaAbu = 3 - nama.filter((_, i) => c.k > t0[i] + 0.15).length;
  const pan = gerak(kam(BARIS.raka - 70, 735, 2.7), kam(BARIS.sari - 90, 735, 2.7), ke(c.k, 0.8, 3.2));
  return (
    <Fajar c={c} k={gerak(pan, kam(h[0] + 10, h[1] - 50, 3.3), akhir)}>
      <Cacah x={1640} y={862} t={c.T} tinggi={0.96} tunduk={0.8} />
      <Barisan c={c} batu={batu} jauh />
      <O c={c} s_="fajar" nama="tarno" x={tx} y={DEPAN_Y} s={DEPAN_S} no={93} pose={pose} />
      {jatuh}
      <BatuTelapak di={h} sk={DEPAN_S * 0.93} tampil={[...Array(sisaAbu).keys(), 3]} />
    </Fajar>
  );
};

const S93: Shot = ({ c }) => {
  const maju = mulai(c, 94, -0.2);
  const r = bicara(c, 95);
  const n = bicara(c, 96);
  return (
    <Fajar c={c} k={kam(1250, 685, 1.85)}>
      <Cacah x={1640} y={862} t={c.T} tinggi={0.96} tunduk={0.85} />
      <Barisan
        c={c}
        jauh
        batu={["raka", "nadia", "sari"]}
        x={{ bimo: BARIS.bimo - 34 * maju }}
        no={{ bimo: 94, raka: 95, nadia: 96 }}
        pose={{ bimo: { tangan: [70 + 30 * maju, -48 - 8 * maju], condong: 10 * maju }, raka: { ...SODOR, kepala: -26 * r, condong: 6 * r }, nadia: { ...SODOR, kepala: -26 * n, condong: 6 * n } }}
      />
      <O c={c} s_="fajar" nama="tarno" x={1395} y={DEPAN_Y} s={DEPAN_S} pose={{ tangan: [40, -40], kepala: 10 }} />
    </Fajar>
  );
};

const S94: Shot = ({ c }) => {
  const turun = ke(c.k, 0.4, 2);
  return (
    <Fajar c={c} k={kam(1665, 660, lerp(2.9, 3.25, c.u))}>
      <Cacah x={1780} y={862} t={c.T} tinggi={0.96} tunduk={0.9} o={0.8} />
      <Barisan c={c} no={{ dimas: 97 }} pose={{ dimas: { tangan: [70, -48 + 14 * turun], condong: 9 * turun, kepala: 4 + 14 * turun } }} />
    </Fajar>
  );
};

// 9.5 tangan Nadia masuk kantong jaket; sudut foto putih menyembul
const S95: Shot = ({ c }) => {
  const masuk = ke(c.k, 0, 0.9);
  const sembul = ke(c.k, 0.7, 1.4);
  const p: Pose = { tangan: titik([70, -48], [14, -6], masuk), kepala: 6 };
  const h = tanganDi("nadia", p, BARIS.nadia, KAKI, S, -1);
  const k = gerak(kam(1040, 690, 2.1), kam(BARIS.nadia - 20, 700, 2.7), ke(c.k, 0.4, 2.2));
  return (
    <Fajar c={c} k={k}>
      <Barisan c={c} batu={["raka", "sari"]} pose={{ nadia: p }} />
      <g transform={`translate(${h[0] - 6} ${h[1] - 4 - 12 * sembul}) rotate(-14)`} opacity={sembul}>
        <path d="M -11 6 L -8 -13 L 12 -10 L 11 6 Z" fill="#fbfaf4" stroke="#b9b4a6" strokeWidth={0.8} />
      </g>
      <O c={c} s_="fajar" nama="tarno" x={900} y={DEPAN_Y} s={DEPAN_S} no={98} pose={{ kepala: 14 * ke(c.k, 0.8, 1.6), tangan: [24, -14] }} />
    </Fajar>
  );
};

// isi foto: susunan shot 1.4, Dimas di tempat yang dulu diisi Bimo
const IsiFoto: React.FC<{ w: number; t: number }> = ({ w, t }) => {
  const s = w / 560;
  const p = { y: w * 0.37, s: s * 1.02, t, isi: "#2c231c", rim: "#efe2c4" };
  return (
    <>
      <path d={`M ${-w / 2} ${-w * 0.02} L ${-w * 0.18} ${-w * 0.2} L ${w * 0.1} ${-w * 0.05} L ${w / 2} ${-w * 0.18} L ${w / 2} ${w * 0.42} L ${-w / 2} ${w * 0.42} Z`} fill="#9d8d72" />
      <ellipse cx={w * 0.03 - w * 0.08} cy={p.y + w * 0.012} rx={w * 0.2} ry={w * 0.02} fill="#120d0a" opacity={0.75} />
      <ellipse cx={w * 0.03 - w * 0.2} cy={p.y + w * 0.004} rx={w * 0.06} ry={w * 0.02} fill="#120d0a" opacity={0.85} />
      <ellipse cx={w * 0.03 - w * 0.2} cy={p.y - w * 0.018} rx={w * 0.03} ry={w * 0.03} fill="#120d0a" opacity={0.85} />
      <Orang nama="dimas" x={w * 0.03} {...p} pose={{ kepala: -4 }} />
      <Orang nama="raka" x={-w * 0.2} {...p} pose={{ tangan: [100, -86], condong: 5 }} />
      <Orang nama="sari" x={w * 0.25} {...p} pose={{ tangan: [64, -116], kepala: -8 }} />
    </>
  );
};

const S101: Shot = ({ c }) => {
  const condong = ke(c.k, 0, 0.9);
  const besar = ke(c.k, 1.0, 2.0);
  const pegang: Pose = { tangan: [70, -66], kepala: 16 };
  const w = lerp(260, 470, ke(c.k, 1.0, c.d));
  return (
    <Fajar
      c={c}
      k={kam(1100, 700, 2.3)}
      layar={
        besar > 0 ? (
          <g opacity={besar}>
            <FotoJadi x={880} y={720} w={w} putar={-3}>
              <IsiFoto w={w} t={0} />
            </FotoJadi>
          </g>
        ) : null
      }
    >
      <Barisan c={c} batu={["raka", "sari"]} x={{ raka: BARIS.raka + 34 * condong, sari: BARIS.sari - 34 * condong }} no={{ nadia: 99, sari: 100 }} arah={{ raka: 1 }} pose={{ raka: { condong: 14 * condong, kepala: 10 }, nadia: pegang, sari: { condong: 14 * condong, kepala: 10 } }} />
    </Fajar>
  );
};

// posisi setelah Raka, Nadia, Sari mundur dari Bimo
const MUNDUR: Record<string, number> = { raka: 800, nadia: 985, sari: 1170, bimo: 1500, dimas: 1790 };

const S102: Shot = ({ c }) => {
  const mundur = mulai(c, 103, 0.2, 1.4);
  const bahu = bicara(c, 102);
  const geleng = Math.sin(c.T * 4) * 8 * bicara(c, 103);
  const x = (n: string) => lerp(BARIS[n], MUNDUR[n], n === "dimas" ? 1 : mundur);
  const langkah = mundur > 0 && mundur < 1 ? -c.T * 5 : undefined;
  return (
    <Fajar c={c} k={kam(1180, 690, 1.95)}>
      <Cacah x={1700} y={862} t={c.T} tinggi={0.96} tunduk={0.75} o={0.75} />
      <Barisan
        c={c}
        x={{ raka: x("raka"), nadia: x("nadia"), sari: x("sari"), dimas: x("dimas") }}
        arah={{ raka: 1, nadia: 1, sari: 1 }}
        no={{ raka: 101, bimo: 102, nadia: 103 }}
        pose={{ raka: { langkah, tangan: [20, 4] }, nadia: { langkah, tangan: [34, -52], tangan2: [24, -50], kepala: geleng }, sari: { langkah, tangan: [20, -20] }, bimo: { tangan: titik([6, 22], [46, -40], bahu), tangan2: titik([-4, 20], [-44, -38], bahu), kepala: 10 * bahu }, dimas: { kepala: 14 } }}
      />
      <rect x={x("nadia") + 24} y={720} width={26} height={17} rx={3} fill="#1a1d28" stroke="#d6def0" strokeWidth={1.4} />
    </Fajar>
  );
};

// 10.3 potong per mulut: empat beruap, Bimo tidak (ditahan lama)
const S103: Shot = ({ c }) => {
  const urut: Nama[] = ["raka", "nadia", "sari", "dimas", "bimo"];
  const i = Math.min(4, Math.floor(c.k / 1.2));
  const n = urut[i];
  const arah: 1 | -1 = n === "dimas" || n === "bimo" ? -1 : 1;
  const x = MUNDUR[n];
  const [mx, my] = mulutDi(n, {}, x, KAKI, S, arah);
  return (
    <Fajar c={c} k={kam(mx + arah * 14, my - 8, i === 4 ? lerp(4.2, 4.6, ke(c.k, 4.8, c.d)) : 4.2)} gelap={0.68}>
      <O c={c} s_="fajar" nama={n} x={x} arah={arah} rim="#e8eefc" />
      {n === "bimo" ? null : <Uap di={[mx, my]} arah={arah} t={c.k - i * 1.2 + 0.35} kuat={1.25} />}
    </Fajar>
  );
};

const T_DIMAS = 1640;
const S104: Shot = ({ c }) => {
  const jalan = ke(c.k, 0, 2.4);
  const tx = lerp(1330, T_DIMAS, jalan);
  return (
    <Fajar c={c} k={kam(lerp(1420, 1650, jalan), 700, 1.8)}>
      <Cacah x={1900} y={862} t={c.T} tinggi={0.96} tunduk={0.75} o={0.75} />
      <Barisan c={c} x={MUNDUR} arah={{ raka: 1, nadia: 1, sari: 1 }} pose={{ raka: {}, nadia: {}, sari: {}, bimo: { balik: ke(jalan, 0.5, 0.7) }, dimas: { kepala: 12 } }} uap />
      <O c={c} s_="fajar" nama="tarno" x={tx} y={DEPAN_Y} s={DEPAN_S} no={104} pose={jalan < 1 ? { langkah: c.T * 5.4, tangan: [30, -20] } : { tangan: [56, -50] }} uap />
    </Fajar>
  );
};

// 10.5 kerikil hitam jatuh ke telapak Dimas; Cacah menegakkan punggung
const S105: Shot = ({ c }) => {
  const jatuh = ke(c.k, 0.5, 0.9);
  const tegak = ke(c.k, 1.4, 3);
  const pd: Pose = { tangan: [70, -46], telapak: 1, kepala: 14 };
  const h = tanganDi("dimas", pd, MUNDUR.dimas, KAKI, S, -1);
  const p = titik([h[0], h[1] - 130], [h[0], h[1] - 20], jatuh * jatuh);
  return (
    <Fajar c={c} k={gerak(kam(MUNDUR.dimas - 30, 740, 3.3), kam(1720, 560, 1.4), ke(c.k, 1.2, 2.4))}>
      <Cacah x={1900} y={862} t={c.T} tinggi={0.96} tunduk={0.8 * (1 - tegak)} o={0.9} />
      <O c={c} s_="fajar" nama="dimas" x={MUNDUR.dimas} arah={-1} pose={pd} />
      <O c={c} s_="fajar" nama="tarno" x={T_DIMAS} y={DEPAN_Y} s={DEPAN_S} pose={{ tangan: titik([62, -66], [40, -40], ke(c.k, 1, 1.6)), kepala: 10 }} />
      <Kerikil x={p[0]} y={p[1]} r={7.5} hitam />
    </Fajar>
  );
};

// 10.6 dua orang: Bimo berbalik menghadap Tarno; dekat ke kupluk, lalu mata
const S106: Shot = ({ c }) => {
  const balik = ke(c.k, 0.2, 0.5);
  const b105 = c.w.baris[105].b;
  const ambil = ke(c.T, b105 + 0.5, b105 + 1.8);
  const pakai = ke(c.T, b105 + 1.8, b105 + 3.2);
  const kupluk = mulai(c, 106, -0.3, 1);
  const mata = mulai(c, 107, -0.2, 1);
  const bx = MUNDUR.bimo;
  const arahB = balik > 0.5 ? 1 : -1;
  const poseB: Pose = { tangan: titik(titik([6, 22], [36, -64], ambil), [14, -178], pakai), kepala: 6 * pakai };
  const [mx, my] = mulutDi("bimo", poseB, bx, KAKI, S, 1);
  const hB = tanganDi("bimo", poseB, bx, KAKI, S, arahB);
  const dua = kam(1570, 665, 2.5);
  const k = gerak(gerak(dua, kam(mx - 14, my - 52, 4.4), kupluk), kam(mx - 8, my - 20, 5), mata);
  return (
    <Fajar c={c} k={k}>
      <O c={c} s_="fajar" nama="bimo" x={bx} arah={arahB} pose={poseB} no={c.T < c.w.baris[106].a - 0.2 ? 105 : 107} />
      {ambil > 0 && pakai < 0.55 ? <ellipse cx={hB[0]} cy={hB[1] - 4} rx={13} ry={9} fill={MERAH} /> : null}
      <O c={c} s_="fajar" nama="tarno" x={T_DIMAS + 20} arah={-1} no={106} />
      {mata > 0.4 ? <circle cx={mx - 10} cy={my - 21} r={1.6} fill="#fff" opacity={mata} /> : null}
    </Fajar>
  );
};

const S107: Shot = ({ c }) => {
  const pegang = mulai(c, 108, 0.6, 1.1);
  const telan = Math.sin(Math.PI * ke(c.k, 0.2, 0.9)) * 12;
  return (
    <Fajar c={c} k={kam(1570, 675, 2.5)}>
      <O c={c} s_="fajar" nama="bimo" x={MUNDUR.bimo} />
      <O c={c} s_="fajar" nama="tarno" x={T_DIMAS + 20 - 24 * pegang} arah={-1} no={109} pose={{ tangan: titik([6, 22], [92, -76], pegang), tangan2: titik([-4, 20], [70, -62], pegang), kepala: telan + 4, condong: 6 * pegang }} />
    </Fajar>
  );
};

// 10.8 Bimo mengangguk, berjalan ke bekas api, duduk memeluk lutut
export const BIMO_DUDUK: Pose = { duduk: 1, tangan: [66, -30], tangan2: [56, -26], condong: 8, kepala: -6 };
const S108: Shot = ({ c }) => {
  const angguk = Math.sin(Math.PI * ke(c.k, 0, 0.7)) * 16;
  const jalan = ke(c.k, 0.8, 2.8);
  const duduk = ke(c.k, 2.8, 3.4);
  const bx = lerp(MUNDUR.bimo, ABU_X, jalan);
  return (
    <Fajar c={c} k={gerak(kam(1480, 690, 2), kam(1380, 640, 1.35), ke(c.u, 0.3, 1))}>
      <Cacah x={1900} y={862} t={c.T} tinggi={0.96} tunduk={0.1} o={0.7} />
      <BekasApi x={ABU_X} y={KAKI + 44} />
      <Barisan c={c} x={MUNDUR} tanpa={["bimo"]} arah={{ raka: 1, nadia: 1, sari: 1 }} pose={{ raka: {}, nadia: {}, sari: {}, dimas: {} }} />
      <O c={c} s_="fajar" nama="tarno" x={T_DIMAS - 4} arah={-1} />
      <O c={c} s_="fajar" nama="bimo" x={bx} y={lerp(KAKI, KAKI + 40, jalan)} arah={jalan >= 1 ? 1 : -1} no={110} pose={jalan > 0 && jalan < 1 ? { langkah: c.T * 5 } : duduk > 0 ? { ...BIMO_DUDUK, duduk } : { kepala: angguk }} />
    </Fajar>
  );
};

// ---------- adegan 11 ----------
const S111: Shot = ({ c }) => {
  const urut: [Nama, number][] = [["dimas", 820], ["sari", 970], ["nadia", 1120], ["raka", 1270]];
  // empat tamu lewat selama shot; Tarno baru menyusul di sepertiga akhir
  const susul = Math.max(0, c.u - 0.62) * 520;
  return (
    <Fajar c={c} k={kam(lerp(1010, 790, c.u), 690, 1.4)}>
      <O c={c} s_="fajar" nama="tarno" x={760 - susul} y={KAKI - 34} s={S - 0.05} arah={susul > 0 ? -1 : 1} no={111} pose={susul > 0 ? { langkah: c.T * 5 } : {}} />
      {urut.map(([n, x], i) => (
        <O key={n} c={c} s_="fajar" nama={n} x={x - c.u * 520} y={DEPAN_Y - 10} arah={-1} pose={{ langkah: c.T * 5 + i * 1.7, kepala: 8 }} />
      ))}
    </Fajar>
  );
};

const S112: Shot = ({ c }) => {
  const toleh = ke(c.k, 0.4, 1);
  const bx = 1180;
  const by = 872;
  const turun = ke(c.k, 1.4, 3.4);
  const mx = 1400;
  const tinggi = 0.7;
  const jari: Titik = [(bx + 22 - mx) / tinggi, (by - 190 - 66 * (1 - turun) - by) / tinggi];
  return (
    <Fajar c={c} k={kam(1080, 680, lerp(1.42, 1.52, c.u))}>
      <Cacah x={mx} y={by} t={c.T} tinggi={tinggi} tunduk={0.85} ke={jari} />
      <BekasApi x={bx} y={by + 6} />
      <O c={c} s_="fajar" nama="bimo" x={bx} y={by} s={0.82} arah={-1} pose={BIMO_DUDUK} />
      <O c={c} s_="fajar" nama="tarno" x={620} y={DEPAN_Y} s={DEPAN_S} arah={toleh > 0.5 ? 1 : -1} no={112} />
    </Fajar>
  );
};

const S113: Shot = ({ c }) => (
  <Dunia
    c={c}
    suasana="pagi"
    k={gerak(kam(760, 760, 2.4), kam(710, 768, 3.7), ke(c.k, 0.4, c.d))}
    layar={<rect width={1920} height={1080} fill="#eef0f2" opacity={1 - ke(c.k, 0, 1.4)} />}
  >
    <O c={c} s_="pagi" nama="sari" x={872} arah={-1} pose={{ tangan: [40, -22], kepala: 20 }} />
    <Meja />
    <Buku tulis={4} />
  </Dunia>
);

// ---------- adegan 12: beranda, puluhan tahun kemudian ----------
const TUA_X = 850;
const LANTAI = 868;
const MEJA_X = 1070;

const Bangku: React.FC = () => (
  <g fill="#1d1712" stroke="#6b5136" strokeWidth={1.6}>
    <rect x={TUA_X - 100} y={LANTAI - 90} width={160} height={14} rx={3} />
    <rect x={TUA_X - 88} y={LANTAI - 78} width={12} height={82} />
    <rect x={TUA_X + 38} y={LANTAI - 78} width={12} height={82} />
    <rect x={MEJA_X - 62} y={LANTAI - 96} width={124} height={12} rx={3} />
    <rect x={MEJA_X - 8} y={LANTAI - 86} width={16} height={90} />
  </g>
);

const Beranda: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; kepala: number; tangan: Titik; children?: React.ReactNode; layar?: React.ReactNode }> = ({ c, k, kepala, tangan, children, layar }) => (
  <Dunia c={c} suasana="beranda" k={k} layar={layar}>
    <Bangku />
    <O c={c} s_="beranda" nama="tarno" x={TUA_X} y={LANTAI} s={1.14} tua pose={{ duduk: 1, kepala, tangan, tangan2: [34, -18] }} />
    <Kerikil x={MEJA_X} y={LANTAI - 103} r={9} hitam />
    {children}
  </Dunia>
);

const S121: Shot = ({ c }) => (
  <Beranda c={c} k={gerak(kam(1260, 540, 1.01), kam(1010, 700, 1.6), c.u)} kepala={14 + Math.sin(c.T * 0.9) * 2} tangan={[44, -22]} layar={<rect width={1920} height={1080} fill="#000" opacity={1 - ke(c.k, 0.2, 2)} />}>
    <Kabut x={1900} y={850} rx={380} ry={110} t={c.T} o={0.5} />
  </Beranda>
);

const S122: Shot = ({ c }) => {
  const dekat = ke(c.k, 0.3, 2);
  const ujung = titik([MEJA_X - 74, LANTAI - 124], [MEJA_X - 20, LANTAI - 104], dekat);
  return (
    <Beranda c={c} k={kam(MEJA_X - 14, LANTAI - 106, lerp(4.2, 4.4, c.u))} kepala={20} tangan={[40, -24]}>
      <g>
        <Ruas a={[TUA_X + 22, LANTAI - 168]} b={[ujung[0] - 30, ujung[1] - 8]} r1={16} r2={10} isi="#1a1412" />
        <Ruas a={[ujung[0] - 32, ujung[1] - 8]} b={ujung} r1={6.5} r2={3.6} isi="#5d463c" />
        <path d={`M ${ujung[0] - 20} ${ujung[1] - 9} l 2 7 M ${ujung[0] - 14} ${ujung[1] - 7} l 2 6`} stroke="#3c2a22" strokeWidth={0.9} />
      </g>
    </Beranda>
  );
};

const TitikMerah: React.FC<{ o: number; t: number }> = ({ o, t }) => (
  <g opacity={o}>
    <circle cx={2000} cy={770} r={34} fill={MERAH} opacity={0.18} />
    <path d={`M 1988 774 C 1988 756 2012 756 2012 774 Z`} fill={MERAH} />
    <circle cx={2000} cy={756 + Math.sin(t) * 0.6} r={5} fill={MERAH} />
  </g>
);

const S123: Shot = ({ c }) => {
  const angkat = ke(c.k, 0.2, 1.2);
  return (
    <Beranda c={c} k={kam(1430, 685, 1.32)} kepala={20 - 28 * angkat} tangan={[44, -22]}>
      <Kabut x={2050} y={780} rx={330} ry={150} t={c.T} o={0.55} />
      <TitikMerah o={0.9 * ke(c.k, 1, 2.2)} t={c.T} />
    </Beranda>
  );
};

const S124: Shot = ({ c }) => {
  const tutup = ke(c.k, 0, c.d * 0.55);
  const teks = mulai(c, 118, -0.2, 0.8);
  return (
    <Beranda
      c={c}
      k={gerak(kam(1430, 685, 1.32), kam(1260, 540, 1.01), c.u)}
      kepala={-8}
      tangan={[44, -22]}
      layar={
        <g>
          <rect width={1920} height={1080} fill="#000" opacity={0.55 * teks + 0.45 * ke(c.k, c.d - 2.2, c.d - 0.2)} />
          <text x={960} y={560} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize={56} letterSpacing={4} fill="#ece6d8" opacity={teks}>
            Kisah ini fiksi.
          </text>
        </g>
      }
    >
      <TitikMerah o={0.9 * (1 - tutup)} t={c.T} />
      <Kabut x={1950} y={760} rx={300 + 220 * tutup} ry={150 + 150 * tutup} t={c.T} o={0.55 + 0.4 * tutup} />
    </Beranda>
  );
};

export const SHOT912: Record<string, Shot> = {
  "9.1": S91, "9.2": S92, "9.3": S93, "9.4": S94, "9.5": S95,
  "10.1": S101, "10.2": S102, "10.3": S103, "10.4": S104, "10.5": S105, "10.6": S106, "10.7": S107, "10.8": S108,
  "11.1": S111, "11.2": S112, "11.3": S113,
  "12.1": S121, "12.2": S122, "12.3": S123, "12.4": S124,
};
export { NadiaBelakang };
