import React from "react";
import { BatuTelapak, Buku, Kerikil, Meja } from "./benda";
import { Ctx, Dunia, KAKI, O as Tokoh, S, Shot, kam, ke, lerp, titik } from "./dasar";
import { Nama, NadiaBelakang, Pose, Titik, tanganDi } from "./tokoh";

// Adegan 1: gerbang pendakian (ingatan), shot 1.1-1.6. Gaya disetujui user lewat uji 9 Des.
const INGATAN = { isi: "#1b1f2d", rim: "#dfe4f2" };
export const DEPAN = "#0a0c15";
export const JAUH = "#444c63";

type PropO = Omit<React.ComponentProps<typeof Tokoh>, "s_">;
const O: React.FC<PropO> = (p) => <Tokoh s_="gerbangIngat" {...p} />;
const G: React.FC<{ k: ReturnType<typeof kam>; frame: number; layar?: React.ReactNode; children: React.ReactNode }> = ({ k, frame, layar, children }) => (
  <Dunia c={{ frame } as Ctx} k={k} suasana="gerbangIngat" layar={layar}>
    {children}
  </Dunia>
);

// pena menulis sendiri di buku (tanpa tangan)
const TanganTulis: React.FC<{ di: Titik }> = ({ di }) => (
  <g>
    <path d={`M ${di[0]} ${di[1]} L ${di[0] + 46} ${di[1] - 34}`} stroke="#1a1d29" strokeWidth={5} strokeLinecap="round" />
    <path d={`M ${di[0] + 6} ${di[1] - 4} L ${di[0] + 44} ${di[1] - 32}`} stroke="#c9ccd6" strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />
  </g>
);

const URUT: Nama[] = ["raka", "nadia", "sari", "dimas"];
const TEMPAT: Record<string, number> = { tarno: 870, raka: 1050, nadia: 1195, sari: 1340, dimas: 1520 };

// bayangan Dimas "kebesaran": lebih lebar dan ada tonjolan kedua (Bimo menumpang di dalamnya)
const Kembar: React.FC<{ x: number; y?: number; s?: number; a: number; lebar?: number }> = ({ x, y = KAKI, s = S, a, lebar = 1 }) =>
  a > 0.01 ? (
    <g opacity={a}>
      <ellipse cx={x - 50 * s * lebar} cy={y + 12} rx={104 * s * lebar} ry={12 * s} fill="#010208" opacity={0.85} />
      <ellipse cx={x - 150 * s} cy={y + 6} rx={46 * s} ry={14 * s} fill="#010208" opacity={0.9} />
      <ellipse cx={x - 150 * s} cy={y - 6 * s} rx={20 * s} ry={22 * s} fill="#010208" opacity={0.9} />
    </g>
  ) : null;

// ---------- shot ----------
// 1.1 rombongan datang dari kiri, lewat gapura, berhenti di tengah
const S11: React.FC<{ c: Ctx }> = ({ c }) => {
  const tiba = 6.2;
  const jalan = Math.min(c.k, tiba);
  const sisa = (1 - jalan / tiba) * 880;
  const bergerak = c.k < tiba;
  const betul = ke(c.k, tiba + 0.6, tiba + 1.2) * (1 - ke(c.k, tiba + 2.2, tiba + 2.8));
  return (
    <G k={kam(lerp(900, 1180, ke(c.k, 0, c.d)), 600, 1.12)} frame={c.frame} layar={<rect width={1920} height={1080} fill="#f4f2ee" opacity={1 - ke(c.k, 0, 1.6)} />}>
      <Meja />
      <Buku tulis={0} />
      <Kembar x={TEMPAT.dimas - sisa} a={ke(c.k, 2.6, 3.4) * (1 - ke(c.k, 4.8, 5.8)) * 0.9 + 0.1 * ke(c.k, tiba, tiba + 0.6)} lebar={1 + 0.7 * Math.sin(Math.PI * ke(c.k, 2.6, 5.4))} />
      {(["tarno", ...URUT] as Nama[]).map((n, i) => {
        const x = TEMPAT[n] - sisa;
        const pose: Pose = bergerak ? { langkah: c.k * 5.4 + i * 1.9 } : n === "tarno" ? { tangan: titik([6, 22], [26, -66 + Math.sin(c.k * 9) * 5], betul), kepala: 16 * betul } : {};
        return <O key={n} c={c} nama={n} x={x} pose={pose} arah={!bergerak && n !== "tarno" && c.k > tiba + 0.4 ? -1 : 1} />;
      })}
    </G>
  );
};

// 1.2 memungut kerikil; D memilih yang hitam; Tarno menerima satu per satu
const S12: React.FC<{ c: Ctx }> = ({ c }) => {
  const b = c.w.baris;
  const kumpul = b[12].b + 0.4; // Tarno mulai berjalan menerima
  const urutan: Nama[] = ["raka", "nadia", "sari", "dimas"];
  const singgah = urutan.map((n, i) => kumpul + i * 1.05 + (n === "dimas" ? 0.35 : 0));
  // posisi Tarno: berjalan di depan barisan, berhenti di tiap orang
  let tx = TEMPAT.tarno;
  let jalanT = false;
  urutan.forEach((n, i) => {
    const tujuan = TEMPAT[n] - 105;
    const mulai = singgah[i];
    const u = ke(c.T, mulai, mulai + 0.55);
    if (c.T > mulai) tx = lerp(tx, tujuan, u);
    if (c.T > mulai && c.T < mulai + 0.55) jalanT = true;
  });
  const bicaraT = (c.T > b[9].a && c.T < b[9].b) || (c.T > b[11].a && c.T < b[11].b);
  return (
    <G k={kam(tx + 190, 740, 2.0)} frame={c.frame}>
      <Meja />
      <Buku tulis={0} />
      {urutan.map((n, i) => {
        const hitam = n === "dimas";
        const turun = ke(c.T, b[9].a + 1.2 + i * 0.25, b[9].a + 2 + i * 0.25);
        const naik = ke(c.T, hitam ? b[12].a - 0.2 : b[11].a - 0.3 + i * 0.3, hitam ? b[12].a + 0.7 : b[11].a + 0.6 + i * 0.3);
        const j = turun * (1 - naik);
        const beri = ke(c.T, singgah[i] + 0.3, singgah[i] + 0.65);
        const sudah = c.T > singgah[i] + 0.9;
        const angkat = hitam ? ke(c.T, b[12].a, b[12].a + 0.8) * (1 - beri) : 0;
        const ambil = ke(c.T, b[9].a + 2 + i * 0.2, b[9].a + 2.5 + i * 0.2);
        const pilih = hitam ? Math.sin(c.T * 3.2) * 12 * j : 0;
        const tangan: Titik = titik(titik(titik([6, 22], [62 + pilih, 52], j), [44, -34], naik * (1 - angkat)), [56, -112], angkat);
        const tanya = n === "raka" && c.T > b[10].a - 0.2 && c.T < b[10].b + 0.4;
        const pose: Pose = { jongkok: j, condong: 24 * j, kepala: tanya ? -18 : hitam ? 12 * j + 8 * angkat : 8 * j, tangan: sudah ? [6, 22] : titik(tangan, [82, -52], beri) };
        const h = tanganDi(n, pose, TEMPAT[n], KAKI, S, -1);
        return (
          <g key={n}>
            <O c={c} nama={n} x={TEMPAT[n]} arah={-1} pose={pose} no={n === "raka" ? 10 : n === "dimas" ? 12 : undefined} />
            {ambil > 0.5 && !sudah ? <Kerikil x={h[0] - 6} y={h[1] - 6} r={hitam ? 9 : 7.5} hitam={hitam} /> : null}
          </g>
        );
      })}
      <O
        c={c}
        nama="tarno"
        x={tx}
        y={KAKI + 44 * ke(c.T, kumpul, kumpul + 0.5)}
        s={S + 0.08 * ke(c.T, kumpul, kumpul + 0.5)}
        isi={c.T > kumpul ? DEPAN : undefined}
        no={c.T < b[11].a - 0.2 ? 9 : 11}
        pose={jalanT ? { langkah: c.T * 7, tangan: [52, -46] } : { tangan: c.T > kumpul ? [56, -48] : bicaraT ? [60, -58 + Math.sin(c.T * 2.6) * 8] : [6, 22], kepala: c.T > kumpul ? 12 : 0 }}
      />
    </G>
  );
};

// 1.3 zoom ke buku tamu: Sari menulis empat nama
const S13: React.FC<{ c: Ctx }> = ({ c }) => {
  const tulis = Math.max(0, Math.min(4, (c.k - 0.4) / 0.72));
  const i = Math.min(3, Math.floor(tulis));
  const u = Math.min(1, tulis - i);
  const ujung: Titik = tulis >= 4 ? [712, 800] : [645 + 44 * u + Math.sin(c.k * 26) * 1.2, 756 + i * 9 + Math.sin(c.k * 31) * 1.4];
  return (
    <G k={kam(lerp(716, 708, c.u), 768, lerp(3.7, 3.95, c.u))} frame={c.frame}>
      <Meja />
      <Buku tulis={tulis} reveal={ke(c.k, 3.3, 3.8)} />
      <TanganTulis di={ujung} />
    </G>
  );
};

// 1.4 Nadia di depan membelakangi penonton: yang terlihat = isi foto
const S14: React.FC<{ c: Ctx }> = ({ c }) => {
  const b = c.w.baris;
  const angkat = ke(c.T, b[13].a - 0.3, b[13].a + 0.5);
  const rangkul = ke(c.k, 0.2, 1.1);
  const lambai = c.T > b[14].a - 0.1 && c.T < b[14].b + 0.2;
  const dekat = ke(c.T, b[14].b - 0.6, b[14].b + 0.9);
  const dx = lerp(1585, 1262, dekat);
  return (
    <G k={kam(1285, 720, lerp(1.55, 1.6, c.u))} frame={c.frame}>
      <Kembar x={dx} a={0.7} lebar={1.15} />
      <O c={c} nama="raka" x={1148} arah={1} pose={{ tangan: titik([6, 22], [104, -84], rangkul), condong: 4 * rangkul }} />
      <O c={c} nama="sari" x={1385} arah={1} no={14} pose={lambai ? { tangan: [66, -118 + Math.sin(c.T * 8) * 16], kepala: -8 } : {}} />
      <O c={c} nama="dimas" x={dx} arah={-1} pose={dekat > 0.02 && dekat < 0.98 ? { langkah: c.T * 5, kepala: 8 } : { kepala: 12 - 10 * dekat }} />
      <NadiaBelakang x={1092} y={1160} s={1.3} t={c.T} angkat={angkat} isi={DEPAN} rim={INGATAN.rim} />
    </G>
  );
};

// 1.5 kilat kamera, foto masih putih, dikipas, masuk kantong jaket
const S15: React.FC<{ c: Ctx }> = ({ c }) => {
  const kilat = c.k > 0.35 ? Math.max(0, 1 - (c.k - 0.35) / 0.45) : 0;
  const keluar = ke(c.k, 0.7, 1.5);
  const b = c.w.baris;
  const simpan = ke(c.T, b[15].b + 0.2, b[15].b + 1.1);
  const kipas = c.k > 1.5 && simpan <= 0 ? Math.sin(c.k * 12) : 0;
  const tangan: Titik = titik([58, -74 + kipas * 12], [16, -20], simpan);
  const pose: Pose = { tangan, kepala: 12 - 6 * keluar * (1 - simpan), condong: 2 };
  const x = 1030;
  const y = 1095;
  const s = 1.32;
  const h = tanganDi("nadia", pose, x, y, s, 1);
  return (
    <G k={kam(1155, 815, lerp(2.1, 2.18, c.u))} frame={c.frame} layar={<rect width={1920} height={1080} fill="#fff" opacity={kilat * 0.85} />}>
      <O c={c} nama="raka" x={1148} isi={JAUH} pose={{ tangan: [104, -84], condong: 4 }} />
      <O c={c} nama="sari" x={1385} isi={JAUH} arah={-1} />
      <Kembar x={1262} a={0.6} lebar={1.15} />
      <O c={c} nama="dimas" x={1262} isi={JAUH} arah={-1} />
      <O c={c} nama="nadia" x={x} y={y} s={s} no={15} pose={pose} isi={DEPAN} />
      {keluar > 0 && simpan < 0.92 ? (
        <g transform={`translate(${h[0] + 14} ${h[1] - 22 * keluar}) rotate(${-8 + kipas * 18}) scale(${1 - 0.35 * simpan})`} opacity={1 - ke(simpan, 0.7, 0.92)}>
          <rect x={-22} y={-26} width={44} height={52} rx={2} fill="#f6f4ee" stroke="#c9c4b6" strokeWidth={1} />
          <rect x={-17} y={-21} width={34} height={34} fill="#e3e5e6" />
        </g>
      ) : null}
    </G>
  );
};

// 1.6 tangan Tarno menimang empat kerikil; rombongan mulai berjalan ke kanan
const S16: React.FC<{ c: Ctx }> = ({ c }) => {
  const pergi = Math.max(0, c.k - 1.2) * 62;
  const susul = Math.max(0, c.T - c.w.baris[16].b - 0.2) * 90;
  const timang = Math.abs(Math.sin(c.k * 2.4)) * -5;
  const poseT: Pose = { tangan: [58, -30], telapak: 1, kepala: 18, langkah: susul > 0 ? c.T * 5 : undefined };
  const h = tanganDi("tarno", poseT, 905, 955, 1.3, 1);
  return (
    <G k={kam(lerp(965, 955, c.u), 800, lerp(2.9, 3.3, c.u))} frame={c.frame}>
      {URUT.map((n, i) => (
        <O key={n} c={c} nama={n} x={960 + i * 82 + pergi} y={852} s={0.86} isi={JAUH} pose={pergi > 0 ? { langkah: c.k * 5 + i * 2 } : {}} />
      ))}
      <g transform={`translate(${susul} 0)`}>
        <O c={c} nama="tarno" x={905} y={955} s={1.3} pose={poseT} isi={DEPAN} />
        <BatuTelapak di={[h[0], h[1] + timang]} sk={1.3 * 0.93} />
      </g>
    </G>
  );
};


export const SHOT1: Record<string, Shot> = { "1.1": S11, "1.2": S12, "1.3": S13, "1.4": S14, "1.5": S15, "1.6": S16 };
export { TanganTulis };
