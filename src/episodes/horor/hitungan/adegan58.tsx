import React from "react";
import { Bara, Cacah, Kabut, Pondok, Senter, Sorot, Tenda, BatuTelapak } from "./benda";
import { Ctx, Dunia, KAKI, O, S, Shot, bicara, opasitasDimas, gerak, kam, ke, lerp, mulai, titik } from "./dasar";
import { Nama, Orang, Pose, tanganDi } from "./tokoh";
import { Tenda2 } from "./adegan04";

// ---------- adegan 5: depan tenda ----------
const T5 = 905;
const S5 = 1180;
const BARA_X = 1042;

// siluet Dimas duduk di balik kain tenda yang diterangi lampu
const DimasDalam: React.FC<{ c: Ctx; tunjuk?: number; mundur?: number }> = ({ c, tunjuk = 0, mundur = 0 }) => (
  <g opacity={0.88 * opasitasDimas(c)}>
    <Orang nama="dimas" x={600 - 40 * mundur} y={884} s={0.86} t={c.T} isi="#3a2012" pose={{ duduk: 1, tangan: titik([56, -34], [104, -104], tunjuk), tangan2: [46, -26], kepala: 8 - 14 * tunjuk }} />
  </g>
);

// kepala Dimas menyembul dari mulut tenda
const dimasIntip = (keluar: number): { x: number; pose: Pose } => ({ x: lerp(630, 702, keluar), pose: { jongkok: 1, condong: 30, tangan: [70, -30], kepala: -22 } });

const Malam5: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; dalam?: React.ReactNode; buka?: number; intip?: number; children: React.ReactNode }> = ({ c, k, dalam, buka = 0, intip = 0, children }) => {
  const d = dimasIntip(intip);
  return (
    <Dunia c={c} suasana="tengah" k={k}>
      <Pondok x={250} tidur={2} />
      <Tenda2 dalam={0.85} buka={buka} isiA={dalam} />
      {intip > 0.02 ? <O c={c} s_="tengah" nama="dimas" x={d.x} y={880} s={1} pose={d.pose} no={c.T < c.w.baris[57].b ? 56 : 58} rim="#f0b45e" /> : null}
      {children}
      <Bara x={BARA_X} y={KAKI + 14} t={c.T} />
    </Dunia>
  );
};

const PELUK: Pose = { duduk: 1, tangan: [66, -30], tangan2: [56, -26], condong: 10, kepala: 12 };
const DUDUKT: Pose = { duduk: 1, tangan: [54, -36], tangan2: [42, -28], condong: 6 };
const Berdua: React.FC<{ c: Ctx; t?: Pose; s?: Pose; noT?: number; noS?: number; tanpaSari?: boolean }> = ({ c, t = DUDUKT, s = PELUK, noT, noS, tanpaSari }) => (
  <>
    <O c={c} s_="tengah" nama="tarno" x={T5} pose={t} no={noT} api rim="#e8823a" />
    {tanpaSari ? null : <O c={c} s_="tengah" nama="sari" x={S5} arah={-1} pose={s} no={noS} api rim="#e8823a" />}
  </>
);

const S51: Shot = ({ c }) => (
  <>
    <Malam5 c={c} k={kam(960, 735, lerp(1.72, 1.82, c.u))} dalam={<DimasDalam c={c} />}>
      <Berdua c={c} noS={c.T < c.w.baris[54].a - 0.2 ? 53 : 55} noT={54} />
    </Malam5>
    <div style={{ position: "absolute", inset: 0, background: "#000", opacity: 1 - ke(c.k, 0, 1.2) }} />
  </>
);

const S52: Shot = ({ c }) => {
  const buka = ke(c.k, 0, 0.8);
  const maaf = bicara(c, 57);
  return (
    <Malam5 c={c} k={kam(900, 745, 1.7)} buka={buka} intip={ke(c.k, 0.3, 1)}>
      <Berdua c={c} noS={57} s={{ ...PELUK, kepala: 12 + 16 * maaf }} />
    </Malam5>
  );
};

const S53: Shot = ({ c }) => (
  <Malam5 c={c} k={kam(762, 742, lerp(3.3, 3.4, c.u))} buka={1} intip={1}>
    <Berdua c={c} s={{ ...PELUK, kepala: 26 }} />
  </Malam5>
);

const S54: Shot = ({ c }) => {
  const mundur = ke(c.k, 1.0, 2.2);
  const pergi = ke(c.k, 1.4, c.d);
  return (
    <Malam5 c={c} k={kam(1120, 720, 1.45)} buka={1 - ke(c.k, 2.2, 2.8)} intip={1 - mundur} dalam={mundur > 0.9 ? <DimasDalam c={c} /> : null}>
      <O c={c} s_="tengah" nama="tarno" x={T5} pose={{ ...DUDUKT, kepala: 10 }} api rim="#e8823a" />
      <g opacity={1 - ke(pergi, 0.85, 1)}>
        <O c={c} s_="tengah" nama="sari" x={lerp(S5, 1720, pergi)} arah={pergi > 0 ? 1 : -1} pose={pergi > 0 ? { langkah: c.T * 5, kepala: 14 } : PELUK} api rim="#e8823a" />
      </g>
    </Malam5>
  );
};

// 5.5 bayangan bungkuk tumbuh di kain tenda; hilang tepat saat Tarno menoleh
const S55: Shot = ({ c }) => {
  const tumbuh = ke(c.k, 0.2, 2.2);
  const toleh = mulai(c, 61, 0.35, 0.18);
  const bangun = mulai(c, 61, 0.5, 0.8);
  const hitung = Math.floor(c.k / 1.1) % 3;
  const bayang = (
    <>
      <DimasDalam c={c} tunjuk={bicara(c, 60) + mulai(c, 62)} />
      <g opacity={0.8 * tumbuh * (1 - toleh)}>
        <Cacah x={752} y={878} t={c.T} tinggi={0.18 + 0.18 * tumbuh} tunduk={0.9} mata={0} rim="#2a1408" isi="#2a1408" ke={[-330 + hitung * 70, -330 + hitung * 24]} />
      </g>
    </>
  );
  return (
    <Malam5 c={c} k={kam(850, 720, 1.85)} dalam={bayang}>
      <Berdua c={c} noT={61} t={bangun > 0 ? { duduk: 1 - bangun, balik: toleh, tangan: [20, 0] } : { ...DUDUKT, balik: toleh }} tanpaSari />
    </Malam5>
  );
};

const S56: Shot = ({ c }) => (
  <Malam5 c={c} k={gerak(kam(880, 640, 2.7), kam(905, 620, 3.15), c.u)} dalam={null}>
    <O c={c} s_="tengah" nama="tarno" x={T5} arah={-1} pose={{ kepala: 4 }} rim="#e8823a" />
  </Malam5>
);

// ---------- adegan 6: tengah malam ----------
const P6: Record<Nama, number> = { tarno: 560, sari: 700, bimo: 865, nadia: 1010, raka: 1150, dimas: 1470 };
const Tengah: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; children: React.ReactNode }> = ({ c, k, children }) => (
  <Dunia c={c} suasana="tengah" k={k}>
    <Pondok x={250} />
    <Tenda2 />
    {children}
  </Dunia>
);

const Rombongan6: React.FC<{ c: Ctx; x?: Partial<Record<Nama, number>>; pose?: Partial<Record<Nama, Pose>>; no?: Partial<Record<Nama, number>>; senter?: boolean; tanpa?: Nama[] }> = ({ c, x = {}, pose = {}, no = {}, senter = true, tanpa = [] }) => {
  const px = (n: Nama) => x[n] ?? P6[n];
  const poseR: Pose = pose.raka ?? { tangan: [76, -66] };
  const h = tanganDi("raka", poseR, px("raka"), KAKI, S, 1);
  return (
    <>
      {senter && !tanpa.includes("raka") && !tanpa.includes("dimas") ? <Sorot id="sorotR" x={h[0] + 18} y={h[1]} tx={px("dimas") - 10} ty={640} lebar={110} o={0.9} /> : null}
      {(["tarno", "sari", "bimo", "nadia", "raka", "dimas"] as Nama[])
        .filter((n) => !tanpa.includes(n))
        .map((n) => (
          <O key={n} c={c} s_="tengah" nama={n} x={px(n)} arah={n === "dimas" ? -1 : 1} pose={n === "raka" ? poseR : pose[n]} no={no[n]} rim={n === "dimas" && senter ? "#fdf0c8" : undefined} />
        ))}
      {senter && !tanpa.includes("raka") ? <Senter x={h[0] + 4} y={h[1]} /> : null}
    </>
  );
};

const S61: Shot = ({ c }) => {
  const kePintu = ke(c.k, 0, 1.3);
  const masuk = c.k > 1.3 && c.k < 1.8;
  const keluar = ke(c.k, 1.8, 3.0);
  const rx = c.k < 1.8 ? lerp(300, 720, kePintu) : lerp(720, P6.raka, keluar);
  const dimasKeluar = ke(c.k, 2.2, 2.6);
  const mundur = ke(c.k, 2.5, 4.2);
  const dx = lerp(760, P6.dimas, mundur);
  const datang = ke(c.k, 1.5, 4.0);
  const silau = ke(c.k, 3.0, 3.5);
  return (
    <Tengah c={c} k={kam(lerp(700, 1150, ke(c.k, 0, 4)), 700, 1.7)}>
      {([["nadia", 1770, P6.nadia], ["sari", 1850, P6.sari]] as [Nama, number, number][]).map(([n, a, b]) => (c.k > 1.5 ? <O key={n} c={c} s_="tengah" nama={n} x={lerp(a, b, datang)} arah={datang < 1 ? -1 : 1} pose={datang < 1 ? { langkah: c.T * 6 } : {}} /> : null))}
      <O c={c} s_="tengah" nama="tarno" x={P6.tarno} pose={{}} />
      {c.k > 2.4 ? <O c={c} s_="tengah" nama="bimo" x={lerp(300, P6.bimo, ke(c.k, 2.4, 4.4))} pose={c.k < 4.4 ? { langkah: c.T * 5 } : {}} /> : null}
      {dimasKeluar > 0 ? (
        <g opacity={dimasKeluar}>
          <O c={c} s_="tengah" nama="dimas" x={dx} arah={-1} no={65} pose={{ langkah: mundur < 1 ? -c.T * 5 : undefined, tangan: titik([6, 22], [40, -150], silau), kepala: 10 * silau }} rim={silau > 0 ? "#fdf0c8" : undefined} />
        </g>
      ) : null}
      {masuk ? null : <Rombongan6 c={c} senter={c.k > 2.9} tanpa={["tarno", "sari", "bimo", "nadia", "dimas"]} x={{ raka: rx }} pose={{ raka: rx !== P6.raka ? { langkah: c.T * 7, tangan: [76, -66] } : { tangan: [76, -66], condong: 6 } }} no={{ raka: c.T < c.w.baris[65].a - 0.2 ? 64 : 66 }} />}
      {c.k > 3.0 ? <Sorot id="sorot61" x={rx + 100} y={738} tx={dx - 10} ty={640} lebar={110} o={0.9 * ke(c.k, 3.0, 3.3)} /> : null}
    </Tengah>
  );
};

const S62: Shot = ({ c }) => {
  const dekat = ke(c.k, 0.2, 1.4);
  const sembunyi = mulai(c, 69, -1.4, 1.2);
  return (
    <Tengah c={c} k={kam(1200, 690, 2.3)}>
      <Rombongan6
        c={c}
        x={{ dimas: lerp(P6.dimas, 1370, dekat) - 0, nadia: lerp(P6.nadia, 760, sembunyi) }}
        pose={{ dimas: { tangan: [52, -52], condong: 8, langkah: dekat > 0 && dekat < 1 ? c.T * 5 : undefined }, nadia: sembunyi > 0 && sembunyi < 1 ? { langkah: -c.T * 6 } : { condong: -6 * sembunyi, tangan: [40, -76] } }}
        no={{ nadia: c.T < c.w.baris[68].a - 0.2 ? 67 : 69, dimas: 68 }}
      />
    </Tengah>
  );
};

// 6.3 dua potongan wajah: Dimas memohon, Sari membuang muka
const S63: Shot = ({ c }) => {
  const sari = c.T > c.w.baris[70].b + 0.2;
  const buang = mulai(c, 71, -0.3, 0.3);
  return (
    <Tengah c={c} k={sari ? kam(720, 655, 3.2) : kam(1350, 625, 3.2)}>
      <Rombongan6 c={c} senter={!sari} x={{ dimas: 1370, nadia: 760 }} pose={{ dimas: { tangan: [46, -62], condong: 8 }, sari: { kepala: 8 + 10 * buang, balik: buang }, nadia: { tangan: [40, -76] } }} no={{ dimas: 70, sari: 71 }} tanpa={sari ? ["nadia", "bimo", "tarno"] : []} />
    </Tengah>
  );
};

const S64: Shot = ({ c }) => {
  const pindah = ke(c.k, 0, 1.6);
  const bx = lerp(P6.bimo, 690, pindah);
  const geleng = Math.sin(c.T * 3.4) * 7 * pindah;
  const mangap = mulai(c, 73, 1.6, 0.5) * (1 - mulai(c, 73, 4.2, 0.6));
  return (
    <Tengah c={c} k={gerak(kam(640, 670, 2.1), kam(585, 640, 2.8), mulai(c, 73, 0, 4))}>
      <Rombongan6 c={c} tanpa={["sari", "nadia"]} senter={false} x={{ bimo: bx }} pose={{ bimo: pindah < 1 ? { langkah: -c.T * 5 } : { kepala: geleng }, tarno: { kepala: -2, tangan: [14, 6] } }} no={{ bimo: 72 }} />
      {mangap > 0.1 ? <Orang nama="tarno" x={P6.tarno} y={KAKI} s={S} t={c.T} mulut={mangap} isi="#05060c" pose={{ kepala: -2, tangan: [14, 6] }} /> : null}
    </Tengah>
  );
};

const S65: Shot = ({ c }) => {
  const tarno = c.T > c.w.baris[74].b + 0.15;
  const kerut = mulai(c, 75, 0.2);
  return (
    <Tengah c={c} k={tarno ? kam(585, 640, 3.1) : kam(1355, 625, 3.2)}>
      <Rombongan6 c={c} senter={!tarno} tanpa={["bimo", "sari", "nadia"]} x={{ dimas: 1370 }} pose={{ dimas: { kepala: -4, condong: 4 }, tarno: { kepala: 14 * kerut, tangan: titik([6, 22], [30, -128], mulai(c, 75, 1.4)) } }} no={{ dimas: 74, tarno: 75 }} />
    </Tengah>
  );
};

const S66: Shot = ({ c }) => {
  const tunjuk = ke(c.k, 0.2, 0.9);
  const lari = Math.max(0, c.T - c.w.baris[76].b - 0.2);
  const x = 1470 + lari * lari * 190 + lari * 140;
  return (
    <Tengah c={c} k={kam(lerp(1180, 1380, ke(c.k, 0, c.d)), 600, 1.14)}>
      <Cacah x={2110} y={868} t={c.T} mata={0.6 * ke(c.k, 1, 2)} tunduk={0.5} o={0.8} />
      <Rombongan6 c={c} tanpa={["dimas", "raka"]} senter={false} />
      <O c={c} s_="tengah" nama="raka" x={P6.raka} pose={{ tangan: [76, -66] }} />
      <O c={c} s_="tengah" nama="dimas" x={x} arah={lari > 0 ? 1 : -1} no={76} pose={lari > 0 ? { langkah: c.T * 12, condong: 20, tangan: [48, -40], tangan2: [-48, -50] } : { tangan: titik([6, 22], [-30, -210], tunjuk), kepala: -16 * tunjuk }} />
      <Senter x={1440} y={KAKI + 2} putar={16 - 40 * (1 - ke(lari, 0, 0.35))} />
      {lari > 0.3 ? <Sorot id="sorot66" x={1458} y={KAKI + 4} tx={1760} ty={KAKI - 14} lebar={40} o={0.7} /> : null}
      <Kabut x={2260} y={720} rx={330} ry={210} t={c.T} o={0.95} />
    </Tengah>
  );
};

// ---------- adegan 7-8: punggungan ----------
const TX = 1100;
const DX = 1730;
const Punggung: React.FC<{ c: Ctx; k: ReturnType<typeof kam>; geser?: number; subuh?: boolean; children: React.ReactNode; layar?: React.ReactNode }> = ({ c, k, geser, subuh, children, layar }) => (
  <Dunia c={c} suasana={subuh ? "subuh" : "dini"} k={k} geser={geser} layar={layar}>
    {children}
  </Dunia>
);
const SenterT: React.FC<{ pose: Pose; x: number; arah?: 1 | -1; o?: number }> = ({ pose, x, arah = 1, o = 1 }) => {
  const h = tanganDi("tarno", pose, x, KAKI, S, arah);
  return (
    <>
      <Sorot id="sorotT" x={h[0] + arah * 18} y={h[1]} tx={h[0] + arah * 210} ty={KAKI + 6} lebar={56} o={o} />
      <Senter x={h[0] + arah * 4} y={h[1]} putar={arah === 1 ? 22 : 158} />
    </>
  );
};
const BAWA: Pose = { tangan: [62, -48] };

const S71: Shot = ({ c }) => {
  const datang = ke(c.k, 0, 3.4);
  const tx = lerp(560, TX, datang);
  const muncul = mulai(c, 77, 4.0, 1.6);
  const pose: Pose = { ...BAWA, langkah: c.T * 4.6 };
  return (
    <Punggung c={c} k={kam(tx + 130, 640, 1.35)} geser={c.k * 10} layar={<rect width={1920} height={1080} fill="#4a5680" opacity={0.8 * (1 - ke(c.k, 0, 1.2))} />}>
      <g opacity={muncul}>
        <O c={c} s_="dini" nama="bimo" x={tx - 175} pose={{ langkah: c.T * 4.6 + 1.7 }} />
      </g>
      <O c={c} s_="dini" nama="tarno" x={tx} pose={pose} />
      <SenterT pose={pose} x={tx} />
      <Kabut x={tx - 420} y={800} rx={260} ry={170} t={c.T} o={0.7} />
    </Punggung>
  );
};

const S72: Shot = ({ c }) => {
  const tepuk = bicara(c, 79);
  const toleh = bicara(c, 78);
  return (
    <Punggung c={c} k={kam(lerp(1010, 1040, c.u), 665, 2.15)} geser={60 + c.k * 34}>
      <O c={c} s_="dini" nama="bimo" x={TX - 165} no={79} pose={{ langkah: c.T * 4.4 + 1.7, tangan: titik([6, 22], [4, -112 + Math.abs(Math.sin(c.T * 5)) * 10], tepuk) }} />
      <O c={c} s_="dini" nama="tarno" x={TX} no={78} pose={{ ...BAWA, langkah: c.T * 4.4, balik: toleh }} />
      <SenterT pose={{ ...BAWA, langkah: c.T * 4.4 }} x={TX} />
    </Punggung>
  );
};

// ingatan palsu di kabut: dapur, teh mengepul, Bimo di kursi Bapak
const Dapur: React.FC<{ c: Ctx; x: number; y: number; o: number }> = ({ c, x, y, o }) => (
  <g opacity={o}>
    <defs>
      <radialGradient id="hangat">
        <stop offset="0.35" stopColor="#ffc47a" stopOpacity={0.9} />
        <stop offset="1" stopColor="#ffc47a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y - 90} rx={330} ry={215} fill="url(#hangat)" />
    <g fill="#4a3022">
      <path d={`M ${x - 190} ${y - 210} h 110 v 215 h -14 v -203 h -82 v 203 h -14 Z`} />
      <rect x={x - 30} y={y - 66} width={170} height={12} />
      <rect x={x - 14} y={y - 56} width={10} height={62} />
      <rect x={x + 116} y={y - 56} width={10} height={62} />
      <path d={`M ${x + 190} ${y - 130} h 12 v 136 h -12 Z M ${x + 140} ${y - 46} h 62 v 10 h -62 Z`} />
      <rect x={x + 30} y={y - 92} width={22} height={26} rx={4} />
    </g>
    <path d={`M ${x + 36} ${y - 100} q 8 -12 0 -24 t 2 -22 M ${x + 48} ${y - 100} q 8 -12 0 -22`} stroke="#fff1d8" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    <Orang nama="bimo" x={x + 168} y={y + 8} s={0.74} arah={-1} t={c.T} isi="#3d281d" pose={{ duduk: 1, tangan: [76, -52], kepala: -4 }} />
  </g>
);

const S73: Shot = ({ c }) => (
  <Punggung c={c} k={kam(1080, 600, lerp(1.45, 1.62, c.u))} geser={220}>
    <Dapur c={c} x={1060} y={590} o={0.72 * ke(c.k, 0.2, 2.4)} />
    <O c={c} s_="dini" nama="bimo" x={TX - 165} />
    <O c={c} s_="dini" nama="tarno" x={TX} pose={{ ...BAWA, kepala: -18 * ke(c.k, 0.4, 1.4) }} />
    <SenterT pose={BAWA} x={TX} />
  </Punggung>
);

const S74: Shot = ({ c }) => {
  const lunak = bicara(c, 81);
  const bujuk = mulai(c, 82, -0.2);
  const pose: Pose = { ...BAWA, kepala: 18 * mulai(c, 81, -0.3), bungkuk: 0 } as Pose;
  return (
    <Punggung c={c} k={kam(1025, 655, 2.7)} geser={220}>
      <O c={c} s_="dini" nama="tarno" x={TX} no={81} pose={pose} />
      <SenterT pose={pose} x={TX} />
      <O c={c} s_="dini" nama="bimo" x={TX - 150} no={82} pose={{ tangan: [108, -62], tangan2: titik([-4, 20], [-92, -92], bujuk), condong: 6 + 4 * lunak, balik: 0 }} />
    </Punggung>
  );
};

const S75: Shot = ({ c }) => {
  const naik = ke(c.u, 0.3, 0.82);
  const pose: Pose = { jongkok: 1, condong: 22, tangan: [40, -96], tangan2: [30, -90], kepala: -26 + 40 * (1 - ke(c.k, 0.4, 1.2)) };
  return (
    <Punggung c={c} k={gerak(kam(DX, 780, 2.6), kam(1830, 470, 1.35), naik)} geser={220}>
      <Cacah x={1930} y={900} t={c.T} tinggi={1.05} tunduk={0.55 + 0.35 * ke(c.k, 0.5, 3)} ke={[-186, -430 + 90 * ke(c.k, 1, 3)]} rim="#9db4e8" />
      <O c={c} s_="dini" nama="dimas" x={DX} arah={-1} no={83} pose={pose} />
      <Kabut x={2100} y={840} rx={300} ry={150} t={c.T} o={0.75} />
    </Punggung>
  );
};

const S76: Shot = ({ c }) => {
  const berbalik = mulai(c, 85, 0.2, 0.2);
  return (
    <Punggung c={c} k={kam(1360, 640, 1.3)} geser={220}>
      <Cacah x={1930} y={900} t={c.T} tinggi={1.05} tunduk={0.9} ke={[-190, -345]} o={0.85} />
      <O c={c} s_="dini" nama="dimas" x={DX} arah={-1} pose={{ jongkok: 1, condong: 22, tangan: [40, -96], kepala: 6 }} />
      <O c={c} s_="dini" nama="bimo" x={TX - 170} no={84} pose={{ tangan: [70, -50], kepala: -6 }} />
      <O c={c} s_="dini" nama="tarno" x={TX} arah={berbalik > 0.5 ? -1 : 1} pose={{ ...BAWA, kepala: 10 }} />
      <SenterT pose={BAWA} x={TX} arah={berbalik > 0.5 ? -1 : 1} />
    </Punggung>
  );
};

// 8.1 Bimo mendahului ke kiri ditelan kabut; lalu jari Tarno menghitung empat batu
const S81: Shot = ({ c }) => {
  const pergi = ke(c.k, 0, 1.5);
  const dekat = ke(c.k, 1.4, 2.4);
  const pose: Pose = { tangan: [52, -30], telapak: 1, kepala: 14 };
  const h = tanganDi("tarno", pose, TX, KAKI, S, -1);
  const hitung = Math.min(4, Math.floor(Math.max(0, c.k - 2.6) / 0.9));
  return (
    <Punggung c={c} k={gerak(kam(980, 690, 1.7), kam(h[0] - 10, h[1] - 50, 3.3), dekat)} geser={220}>
      <g opacity={1 - ke(pergi, 0.6, 1)}>
        <O c={c} s_="dini" nama="bimo" x={lerp(TX - 170, TX - 520, pergi)} arah={-1} pose={{ langkah: c.T * 5 }} />
      </g>
      <Kabut x={TX - 520} y={780} rx={240} ry={190} t={c.T} o={0.85} />
      <O c={c} s_="dini" nama="tarno" x={TX} arah={-1} pose={pose} />
      {dekat > 0.3 ? (
        <g opacity={dekat}>
          <BatuTelapak di={h} sk={S * 0.93} arah={-1} aktif={c.k > 2.6 && hitung < 4 ? hitung : -1} />
        </g>
      ) : null}
    </Punggung>
  );
};

// 8.2 Tarno kembali, menarik Dimas berdiri; berdua turun ke kiri
const S82: Shot = ({ c }) => {
  const kembali = ke(c.k, 0, 1.7);
  const tarik = mulai(c, 88, -0.2, 1.1);
  const jalan = Math.max(0, c.T - c.w.baris[89].a + 0.3) * 62;
  const tx = lerp(TX, DX - 150, kembali) - jalan;
  const dx = DX - jalan;
  const berjalan = jalan > 0;
  const arahT: 1 | -1 = berjalan ? -1 : 1;
  const poseT: Pose = berjalan ? { langkah: c.T * 4.4, tangan: [-30, -20] } : kembali < 1 ? { langkah: c.T * 6 } : { tangan: titik([6, 22], [84, -44], tarik), condong: 12 * (1 - tarik) };
  const poseD: Pose = berjalan ? { langkah: c.T * 4.4 + 1.5, tangan: [86, -52], kepala: 6 } : { jongkok: 1 - tarik, condong: 22 * (1 - tarik) + 4, tangan: titik([40, -96], [60, -50], tarik) };
  return (
    <Punggung c={c} k={kam(tx + 160, 650, 1.55)} geser={220} subuh>
      <Cacah x={1930} y={900} t={c.T} tinggi={1.05} tunduk={0.7} o={0.8 * (1 - mulai(c, 88, 0.5, 3))} />
      <O c={c} s_="subuh" nama="dimas" x={dx} arah={-1} no={89} pose={poseD} />
      <O c={c} s_="subuh" nama="tarno" x={tx} arah={arahT} no={c.T < c.w.baris[89].a - 0.2 ? 88 : 90} pose={poseT} />
      <Kabut x={2150} y={760} rx={300} ry={200} t={c.T} o={0.8} />
    </Punggung>
  );
};

export const SHOT58: Record<string, Shot> = {
  "5.1": S51, "5.2": S52, "5.3": S53, "5.4": S54, "5.5": S55, "5.6": S56,
  "6.1": S61, "6.2": S62, "6.3": S63, "6.4": S64, "6.5": S65, "6.6": S66,
  "7.1": S71, "7.2": S72, "7.3": S73, "7.4": S74, "7.5": S75, "7.6": S76,
  "8.1": S81, "8.2": S82,
};
export { Tenda };
