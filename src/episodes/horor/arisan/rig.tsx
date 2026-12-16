import React from "react";

// Rig siluet ramping film Arisan Malam Jumat (dibuat untuk film ini, 16 Des; gaya terkunci user: siluet hampir hitam yang ramping).
// Tampak samping, menghadap +x (arah 1). Titik asal = lantai di bawah pinggul. Tinggi berdiri H = 330 * tinggi (pada s = 1).
// Semua bagian satu warna (siluet); ciri tokoh dari bentuk: rambut/penutup kepala, kacamata, bawahan, benda.
// Pose memakai IK dua ruas: cukup tulis titik tangan/kaki, siku dan lutut dihitung.

export type V = [number, number];
export type Rambut = "pendek" | "sanggul" | "gelung" | "kuncir" | "jilbab" | "kain" | "terurai" | "peci";
export type Bawah = "jarik" | "rok" | "celana" | "sarung";
export type Ciri = {
  nama: string; tinggi: number; lebar: number; // lebar badan relatif (1 = ramping standar)
  rambut: Rambut; bawah: Bawah; perempuan?: boolean; lengan?: number; // panjang lengan relatif (hantu > 1)
  kacamata?: boolean; tusukKonde?: boolean; tua?: number; // tua = bungkuk 0..1
};
export type Pegang = "nampan" | "gelas" | "kipas" | "buku" | "ponsel" | "foto" | "gulungan" | "kertas" | "tas" | "teko" | "kunci";
export type Pose = {
  condong?: number; // derajat badan ke depan (+)
  kepala?: number; // derajat kepala menunduk (+) / menengadah (-)
  hadapKepala?: number; // 1 = searah badan, 0 = menghadap kamera, -1 = menoleh ke belakang (hantu)
  tangan?: V; tangan2?: V; // titik tangan dekat/jauh, satuan rig (H = 330), relatif bahu
  kaki?: V; kaki2?: V; // titik kaki dekat/jauh relatif titik asal (lantai)
  duduk?: number; // tinggi dudukan (0..1 dari 0.27H); 1 = kursi, 0.75 = dingklik
  berlutut?: boolean; baring?: boolean; // baring: telentang, kepala ke belakang
  langkah?: number; // fase jalan (radian); kaki diayun otomatis
  pegang?: Pegang; pegang2?: Pegang;
  angkat?: number; // naik dari lantai (melayang / anak tangga), satuan rig
};

const rad = (d: number) => (d * Math.PI) / 180;
const rot = ([x, y]: V, d: number): V => [x * Math.cos(rad(d)) - y * Math.sin(rad(d)), x * Math.sin(rad(d)) + y * Math.cos(rad(d))];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const len = (a: V, b: V) => Math.hypot(b[0] - a[0], b[1] - a[1]);

// IK dua ruas: sendi tengah dari pangkal a ke ujung b, panjang l1, l2; tekuk +1/-1 memilih sisi
export const ik = (a: V, b: V, l1: number, l2: number, tekuk: number): V => {
  const d = Math.min(len(a, b), l1 + l2 - 0.01);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const c = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const t = ang + tekuk * c;
  return [a[0] + Math.cos(t) * l1, a[1] + Math.sin(t) * l1];
};

// ruas meruncing (anggota badan): segi empat + lingkaran utuh di kedua ujung (tidak pernah berlubang di sendi)
const ruas = (a: V, b: V, r1: number, r2: number) => {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
  const n: V = [Math.cos(ang), Math.sin(ang)];
  const pts = [[a[0] + n[0] * r1, a[1] + n[1] * r1], [b[0] + n[0] * r2, b[1] + n[1] * r2], [b[0] - n[0] * r2, b[1] - n[1] * r2], [a[0] - n[0] * r1, a[1] - n[1] * r1]];
  return (
    <g>
      <polygon points={pts.map((q) => q.join(",")).join(" ")} />
      <circle cx={a[0]} cy={a[1]} r={r1} />
      <circle cx={b[0]} cy={b[1]} r={r2} />
    </g>
  );
};

export type Rangka = {
  P: V; B: V; N: V; K: V; r: number; sudutKepala: number;
  tD: V; sD: V; tJ: V; sJ: V; kD: V; lD: V; kJ: V; lJ: V;
};

// hitung rangka dalam satuan rig (H = 330 * tinggi)
export const rangka = (c: Ciri, p: Pose, t = 0): Rangka => {
  const H = 330 * c.tinggi, u = H / 330;
  const naik = (p.angkat ?? 0) * u;
  const bungkuk = (c.tua ?? 0) * 14;
  const condong = (p.condong ?? 0) + bungkuk;
  let P: V;
  if (p.baring) P = [0, -0.06 * H];
  else if (p.berlutut) P = [0, -0.29 * H - naik];
  else if (p.duduk) P = [-0.05 * H, -0.27 * H * p.duduk - 0.02 * H - naik];
  else P = [0, -0.5 * H - naik + (p.langkah !== undefined ? -Math.abs(Math.cos(p.langkah)) * 0.008 * H : 0)];
  const sudutBadan = p.baring ? -90 : condong;
  const B = add(P, rot([0, -0.3 * H], sudutBadan));
  const N = add(B, rot([0, -0.05 * H], sudutBadan + (p.kepala ?? 0) * 0.4));
  const sudutKepala = sudutBadan + (p.kepala ?? 0);
  const r = 0.062 * H;
  const K = add(N, rot([0.012 * H, -0.06 * H], sudutKepala));
  // lengan
  const l1 = 0.165 * H * (c.lengan ?? 1), l2 = 0.16 * H * (c.lengan ?? 1);
  const bahuD = add(B, [0.012 * H, 0.012 * H]), bahuJ = add(B, [-0.01 * H, 0.012 * H]);
  const tanganDef: V = [0.03 * H, 0.3 * H];
  const tD = add(bahuD, ((p.tangan ?? [6, 104]) as V).map((v) => v * u) as V);
  const tJ = add(bahuJ, ((p.tangan2 ?? [-4, 104]) as V).map((v) => v * u) as V);
  void tanganDef;
  const sD = ik(bahuD, tD, l1, l2, 1), sJ = ik(bahuJ, tJ, l1, l2, 1); // siku ke belakang
  // kaki
  const k1 = 0.25 * H, k2 = 0.25 * H;
  let kD: V, kJ: V;
  if (p.baring) { kD = [-0.56 * H, -0.05 * H]; kJ = [-0.56 * H, -0.04 * H]; }
  else if (p.berlutut) { kD = [-0.2 * H, -naik]; kJ = [-0.22 * H, -naik]; }
  else if (p.duduk) { kD = [0.2 * H, -naik]; kJ = [0.17 * H, -naik]; }
  else if (p.langkah !== undefined) {
    const s = Math.sin(p.langkah);
    kD = [s * 0.13 * H, -Math.max(0, Math.cos(p.langkah)) * 0.04 * H - naik];
    kJ = [-s * 0.13 * H, -Math.max(0, -Math.cos(p.langkah)) * 0.04 * H - naik];
  } else { kD = [0.03 * H, -naik]; kJ = [-0.02 * H, -naik]; }
  if (p.kaki) kD = (p.kaki as V).map((v) => v * u) as V;
  if (p.kaki2) kJ = (p.kaki2 as V).map((v) => v * u) as V;
  const lD = p.berlutut ? add(P, [0.06 * H, 0.27 * H]) : ik(P, kD, k1, k2, -1); // lutut ke depan
  const lJ = p.berlutut ? add(P, [0.04 * H, 0.27 * H]) : ik(P, kJ, k1, k2, -1);
  return { P, B, N, K, r, sudutKepala, tD, sD, tJ, sJ, kD, lD, kJ, lJ };
};

// rambut/penutup kepala dalam koordinat kepala (pusat kepala, sumbu sudah diputar); r = jari-jari kepala
const RambutKepala: React.FC<{ jenis: Rambut; r: number; isi: string; tusuk?: boolean }> = ({ jenis, r, isi, tusuk }) => {
  switch (jenis) {
    case "sanggul":
      return <g><ellipse cx={-1.05 * r} cy={0.05 * r} rx={0.55 * r} ry={0.5 * r} fill={isi} />{tusuk ? <path d={`M ${-1.6 * r} ${-0.45 * r} L ${-0.4 * r} ${0.2 * r}`} stroke={isi} strokeWidth={0.12 * r} /> : null}</g>;
    case "gelung":
      return <circle cx={-1.0 * r} cy={-0.1 * r} r={0.38 * r} fill={isi} />;
    case "kuncir":
      return <path d={`M ${-0.9 * r} ${0.1 * r} C ${-1.3 * r} ${0.6 * r} ${-1.35 * r} ${1.3 * r} ${-1.15 * r} ${1.9 * r} C ${-1.0 * r} ${1.3 * r} ${-0.8 * r} ${0.7 * r} ${-0.55 * r} ${0.35 * r} Z`} fill={isi} />;
    case "jilbab":
      return <path d={`M ${0.85 * r} ${-0.75 * r} C ${0.2 * r} ${-1.35 * r} ${-1.35 * r} ${-1.1 * r} ${-1.25 * r} ${0.3 * r} C ${-1.2 * r} ${1.4 * r} ${-0.6 * r} ${2.1 * r} ${0.5 * r} ${2.2 * r} L ${0.9 * r} ${1.2 * r} Z`} fill={isi} />;
    case "kain":
      return <path d={`M ${0.7 * r} ${-0.85 * r} C ${0 * r} ${-1.35 * r} ${-1.3 * r} ${-1.05 * r} ${-1.15 * r} ${0.1 * r} L ${-1.55 * r} ${0.55 * r} L ${-1.0 * r} ${0.45 * r} Z`} fill={isi} />;
    case "peci":
      return <path d={`M ${-0.85 * r} ${-0.55 * r} L ${-0.75 * r} ${-1.15 * r} L ${0.7 * r} ${-1.15 * r} L ${0.8 * r} ${-0.6 * r} Z`} fill={isi} />;
    default:
      return null;
  }
};

export const Siluet: React.FC<{
  ciri: Ciri; pose?: Pose; x: number; y: number; s?: number; arah?: 1 | -1; t?: number;
  isi?: string; rim?: string; rimDari?: 1 | -1; rimTebal?: number;
  rambutJatuh?: number; // panjang rambut terurai yang menggantung (satuan rig), untuk hantu
  tutupWajah?: boolean; // rambut jatuh menutup wajah
  kilauMata?: boolean; // satu titik mata menyala di sela rambut (hantu menghadap kamera/belakang)
}> = ({ ciri, pose = {}, x, y, s = 1, arah = 1, t = 0, isi = "#0a0405", rim = "#ff9a48", rimDari = -1, rimTebal = 1.8, rambutJatuh = 0, tutupWajah = false, kilauMata = false }) => {
  const R = rangka(ciri, pose, t);
  const H = 330 * ciri.tinggi, u = H / 330, w = ciri.lebar;
  const hadap = pose.hadapKepala ?? 1;
  // badan: penampang samping meruncing (dada, pinggang, pinggul)
  const sudutBadan = pose.baring ? -90 : (pose.condong ?? 0) + (ciri.tua ?? 0) * 14;
  const badanPts = ([[-0.05, 0], [0.045 + (ciri.perempuan ? 0.012 : 0), 0.02], [0.05, 0.11], [0.038, 0.2], [0.05, 0.3], [-0.055, 0.3], [-0.045, 0.2], [-0.05, 0.08]] as V[])
    .map(([a, b]) => add(R.B, rot([a * H * w, b * H], sudutBadan)));
  const badan = `M ${badanPts.map((p) => p.join(" ")).join(" L ")} Z`;
  // bawahan: jarik/sarung menutup kaki sampai mata kaki, rok sampai lutut
  const kain = (() => {
    if (ciri.bawah === "celana") return null;
    const sampai = ciri.bawah === "rok" ? 0.55 : 1;
    let ujD = add(R.lD, [(R.kD[0] - R.lD[0]) * sampai, (R.kD[1] - R.lD[1]) * sampai]);
    let ujJ = add(R.lJ, [(R.kJ[0] - R.lJ[0]) * sampai, (R.kJ[1] - R.lJ[1]) * sampai]);
    // jarik sempit: lebar langkah di ujung kain dibatasi
    const maks = 0.12 * H, jarak = ujD[0] - ujJ[0];
    if (Math.abs(jarak) > maks && ciri.bawah !== "rok" && !pose.duduk && !pose.baring) {
      const tengah = (ujD[0] + ujJ[0]) / 2, arahJ = Math.sign(jarak);
      ujD = [tengah + (arahJ * maks) / 2, ujD[1]]; ujJ = [tengah - (arahJ * maks) / 2, ujJ[1]];
    }
    const tebal = 0.05 * H * w;
    const pts: V[] = [add(R.P, [-0.06 * H * w, -0.02 * H]), add(R.P, [0.055 * H * w, -0.02 * H]), add(R.lD, [tebal * 0.6, 0]), add(ujD, [tebal * 0.7, 0]), add(ujJ, [-tebal * 0.9, 0]), add(R.lJ, [-tebal, 0])];
    return `M ${pts.map((p) => p.join(" ")).join(" L ")} Z`;
  })();
  const kakiTelapak = (k: V) => `M ${k[0] - 0.012 * H} ${k[1]} L ${k[0] + 0.05 * H} ${k[1]} L ${k[0] + 0.03 * H} ${k[1] - 0.025 * H} L ${k[0] - 0.012 * H} ${k[1] - 0.03 * H} Z`;
  const tangan = (a: V, b: V) => {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return <ellipse cx={b[0] + Math.cos(ang) * 0.012 * H} cy={b[1] + Math.sin(ang) * 0.012 * H} rx={0.024 * H} ry={0.014 * H} transform={`rotate(${(ang * 180) / Math.PI} ${b[0] + Math.cos(ang) * 0.012 * H} ${b[1] + Math.sin(ang) * 0.012 * H})`} />;
  };
  const r = R.r;
  // benda di tangan (ikut siluet), titik asal = genggaman
  const benda = (jenis: Pegang | undefined, at: V) => {
    if (!jenis) return null;
    const [bx, by] = at, h = H;
    switch (jenis) {
      case "nampan": return <g><rect x={bx - 0.02 * h} y={by - 0.012 * h} width={0.16 * h} height={0.008 * h} /><rect x={bx + 0.02 * h} y={by - 0.04 * h} width={0.025 * h} height={0.028 * h} /><rect x={bx + 0.08 * h} y={by - 0.04 * h} width={0.025 * h} height={0.028 * h} /></g>;
      case "gelas": return <path d={`M ${bx - 0.03 * h} ${by - 0.1 * h} L ${bx + 0.03 * h} ${by - 0.1 * h} L ${bx + 0.026 * h} ${by + 0.01 * h} L ${bx - 0.026 * h} ${by + 0.01 * h} Z M ${bx - 0.036 * h} ${by - 0.1 * h} Q ${bx} ${by - 0.13 * h} ${bx + 0.036 * h} ${by - 0.1 * h} Z`} />;
      case "kipas": return <path d={`M ${bx} ${by} L ${bx + 0.07 * h} ${by - 0.09 * h} A ${0.11 * h} ${0.11 * h} 0 0 1 ${bx + 0.11 * h} ${by - 0.0 * h} Z`} />;
      case "buku": case "foto": return <rect x={bx - 0.01 * h} y={by - 0.06 * h} width={0.065 * h} height={0.085 * h} transform={`rotate(-12 ${bx} ${by})`} />;
      case "ponsel": return <rect x={bx - 0.008 * h} y={by - 0.05 * h} width={0.025 * h} height={0.05 * h} rx={0.004 * h} />;
      case "gulungan": case "kertas": return <rect x={bx} y={by - 0.008 * h} width={0.04 * h} height={0.016 * h} rx={0.006 * h} />;
      case "tas": return <rect x={bx - 0.03 * h} y={by - 0.01 * h} width={0.07 * h} height={0.05 * h} rx={0.008 * h} />;
      case "teko": return <path d={`M ${bx} ${by} q ${0.05 * h} ${-0.01 * h} ${0.06 * h} ${0.05 * h} q ${-0.02 * h} ${0.04 * h} ${-0.06 * h} ${0.03 * h} Z M ${bx + 0.055 * h} ${by + 0.01 * h} l ${0.04 * h} ${-0.03 * h}`} />;
      case "kunci": return <circle cx={bx} cy={by} r={0.008 * h} />;
    }
  };
  // kepala: hadap 1 = profil, 0 = depan (bulat simetris), -1 = profil terbalik
  const Kepala: React.FC<{ warna: string }> = ({ warna }) => (
    <g transform={`translate(${R.K[0]} ${R.K[1]}) rotate(${R.sudutKepala}) scale(${hadap === 0 ? 1 : hadap} 1)`}>
      <ellipse cx={0} cy={0} rx={r * (hadap === 0 ? 0.9 : 1)} ry={r * 1.12} fill={warna} />
      {hadap !== 0 ? <path d={`M ${0.85 * r} ${-0.15 * r} L ${1.22 * r} ${0.22 * r} L ${0.88 * r} ${0.38 * r} Z M ${0.6 * r} ${0.85 * r} L ${0.72 * r} ${1.05 * r} L ${0.2 * r} ${1.1 * r} Z`} fill={warna} /> : null}
      {hadap !== 0 ? <RambutKepala jenis={ciri.rambut} r={r} isi={warna} tusuk={ciri.tusukKonde} /> : null}
      {ciri.kacamata && hadap !== 0 ? <path d={`M ${0.45 * r} ${-0.15 * r} L ${1.08 * r} ${-0.12 * r}`} stroke={warna} strokeWidth={0.12 * r} /> : null}
    </g>
  );
  // rambut terurai jatuh lurus ke bawah (dunia), dari lengkung kepala
  const rambutTurun = (warna: string) => {
    if (!rambutJatuh) return null;
    const L = rambutJatuh * u;
    const dari = tutupWajah ? [-150, -120, -90, -60, -30, 0, 25, 45] : [-170, -150, -130, -110, -90, -70];
    return dari.map((sd, k) => {
      const [ax, ay] = add(R.K, rot([Math.cos(rad(sd)) * r, Math.sin(rad(sd)) * r * 1.1], R.sudutKepala));
      const pj = L * (0.75 + ((k * 37) % 7) / 20);
      const l = r * 0.22;
      return <path key={k} d={`M ${ax - l} ${ay} C ${ax - l} ${ay + pj * 0.5} ${ax - l * 0.3} ${ay + pj * 0.85} ${ax} ${ay + pj} C ${ax + l * 0.3} ${ay + pj * 0.8} ${ax + l} ${ay + pj * 0.5} ${ax + l} ${ay} Z`} fill={warna} />;
    });
  };
  const Bentuk: React.FC<{ warna: string }> = ({ warna }) => (
    <g fill={warna} stroke={warna} strokeWidth={1.4 / s} strokeLinejoin="round">
      {rambutTurun(warna)}
      {ruas(R.B, R.sJ, 0.026 * H * w, 0.02 * H * w)}
      {ruas(R.sJ, R.tJ, 0.02 * H * w, 0.015 * H * w)}
      {tangan(R.sJ, R.tJ)}
      {ruas(R.P, R.lJ, 0.045 * H * w, 0.03 * H * w)}
      {ruas(R.lJ, R.kJ, 0.03 * H * w, 0.02 * H * w)}
      <path d={kakiTelapak(R.kJ)} />
      {ruas(R.P, R.lD, 0.047 * H * w, 0.032 * H * w)}
      {ruas(R.lD, R.kD, 0.032 * H * w, 0.021 * H * w)}
      <path d={kakiTelapak(R.kD)} />
      {kain ? <path d={kain} /> : null}
      <path d={badan} />
      {ruas(R.B, R.N, 0.022 * H, 0.02 * H)}
      <Kepala warna={warna} />
      {ruas(R.B, R.sD, 0.027 * H * w, 0.021 * H * w)}
      {ruas(R.sD, R.tD, 0.021 * H * w, 0.016 * H * w)}
      {tangan(R.sD, R.tD)}
      {benda(pose.pegang, R.tD)}
      {benda(pose.pegang2, R.tJ)}
    </g>
  );
  const geser = (rimDari * arah * rimTebal) / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * arah} ${s})`}>
      <g transform={`translate(${geser} ${-0.6 / s})`} opacity={0.85}><Bentuk warna={rim} /></g>
      <Bentuk warna={isi} />
      {kilauMata ? (() => {
        const sisi = hadap === 0 ? 0.15 : hadap * 0.55;
        const [mx, my] = add(R.K, rot([sisi * r, -0.05 * r], R.sudutKepala));
        return <g><circle cx={mx} cy={my} r={0.2 * r} fill="#000" /><circle cx={mx} cy={my} r={0.09 * r} fill="#f4fff8" /></g>;
      })() : null}
    </g>
  );
};

// interpolasi pose antar keyframe; patah = tanpa transisi halus (gerak hantu satu pose per langkah)
export const poseDi = (kf: { t: number; p: Pose }[], t: number, patah = false): Pose => {
  if (t <= kf[0].t) return kf[0].p;
  for (let i = 0; i < kf.length - 1; i++) {
    const a = kf[i], b = kf[i + 1];
    if (t < b.t) {
      if (patah) return a.p;
      const k = (t - a.t) / (b.t - a.t), e = k * k * (3 - 2 * k);
      const num = (x?: number, y?: number) => (x === undefined && y === undefined ? undefined : (x ?? 0) + ((y ?? 0) - (x ?? 0)) * e);
      const vec = (x?: V, y?: V): V | undefined => (x && y ? [x[0] + (y[0] - x[0]) * e, x[1] + (y[1] - x[1]) * e] : e < 0.5 ? x : y);
      return {
        ...(e < 0.5 ? a.p : b.p),
        condong: num(a.p.condong, b.p.condong), kepala: num(a.p.kepala, b.p.kepala), duduk: num(a.p.duduk, b.p.duduk), angkat: num(a.p.angkat, b.p.angkat),
        tangan: vec(a.p.tangan, b.p.tangan), tangan2: vec(a.p.tangan2, b.p.tangan2), kaki: vec(a.p.kaki, b.p.kaki), kaki2: vec(a.p.kaki2, b.p.kaki2),
      };
    }
  }
  return kf[kf.length - 1].p;
};
