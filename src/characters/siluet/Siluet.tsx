import React from "react";

// Rig siluet 2D gaya layar wayang ("kelir") untuk channel horor: tokoh hitam pekat tanpa garis sambungan, bentuk organik
// dengan wajah tampak samping (dahi, hidung, bibir, dagu), lengan dan kaki meruncing, pakaian sebagai ciri (peci, sarung,
// kerudung, helm). Semua bagian sewarna dan saling menumpuk sehingga menyatu jadi satu bayangan utuh.
// Titik asal = di antara kaki, menghadap +x (arah 1). Satuan: piksel kanvas dunia 1920x1080, tinggi berdiri ±320 (s = 1).

export type Rambut = "pendek" | "panjang" | "sanggul" | "helm" | "peci" | "kerudung" | "botak" | "kuncir";
// Detail kecil berwarna sebagai identitas tokoh; badan tetap siluet hitam.
export type SiluetDetail = {
  jam?: string; // jam tangan di lengan dekat
  gelang?: string; // gelang di lengan satunya
  kancing?: string; // tiga kancing dada
  kalung?: string; // rantai + liontin
  tali?: string; // tali kartu ID + kartu
  anting?: string;
  jepit?: string; // jepit/ornamen rambut (sanggul)
  lis?: string; // pita reflektif di pinggang jaket
  sabuk?: string;
  sol?: string; // sol sepatu
};

export type SiluetSpec = {
  detail?: SiluetDetail;
  rambut: Rambut;
  badan?: number; // lebar badan (1 = normal)
  tinggi?: number; // pengali tinggi
  warna?: string; // isi siluet
  mata?: string | null; // mata menyala (hantu), null = tanpa mata seperti manusia biasa
  rok?: boolean; // daster/rok panjang sampai mata kaki
  sarung?: boolean; // sarung sampai lutut
  tas?: boolean; // tas selempang
  jaket?: boolean; // ujung jaket melebar di pinggang
  bungkuk?: number; // derajat punggung membungkuk (orang tua)
  lenganPanjang?: number; // pengali panjang lengan (hantu)
};

export type SiluetPose = {
  langkah?: number; // fase jalan (radian); undefined = diam
  duduk?: boolean; // duduk di motor/kursi
  lenganL?: [number, number]; // [bahu, siku] derajat (+ = ke depan / menekuk ke depan)
  lenganR?: [number, number];
  kepala?: number; // anggukan kepala derajat (+ = menunduk)
  condong?: number; // badan condong derajat (+ = ke depan)
  wajahPutih?: number; // 0..1 wajah pucat menyeramkan muncul (hantu)
  toleh?: number; // 0..1 kepala menoleh ke arah penonton (tampak depan)
};

const tulang = (x: number, y: number, rot: number, child: React.ReactNode) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>{child}</g>
);

// Ruas anggota badan meruncing dengan sendi bulat agar menyatu.
const Ruas: React.FC<{ panjang: number; atas: number; bawah: number; isi: string }> = ({ panjang, atas, bawah, isi }) => (
  <>
    <circle cx={0} cy={0} r={atas / 2} fill={isi} />
    <path d={`M ${-atas / 2} 0 C ${-atas / 2} ${panjang * 0.5} ${-bawah / 2 - 2} ${panjang * 0.7} ${-bawah / 2} ${panjang} L ${bawah / 2} ${panjang} C ${bawah / 2 + 2} ${panjang * 0.7} ${atas / 2} ${panjang * 0.5} ${atas / 2} 0 Z`} fill={isi} />
    <circle cx={0} cy={panjang} r={bawah / 2} fill={isi} />
  </>
);

const KY = -292; // pusat kepala

// Kepala tampak samping menghadap +x: belakang kepala bulat, dahi, hidung, bibir, dagu.
const KEPALA_SAMPING = `M -24 ${KY - 4} C -26 ${KY - 30} -4 ${KY - 34} 10 ${KY - 31} C 22 ${KY - 28} 27 ${KY - 18} 26 ${KY - 8} L 32 ${KY + 2} L 27 ${KY + 5} L 28 ${KY + 10} L 26 ${KY + 13} L 27 ${KY + 17} C 24 ${KY + 26} 14 ${KY + 30} 6 ${KY + 30} C -6 ${KY + 30} -16 ${KY + 24} -20 ${KY + 16} C -26 ${KY + 8} -25 ${KY + 2} -24 ${KY - 4} Z`;

// ---- TAMPAK DEPAN: badan simetris menghadap penonton; lengan [bahu keluar, siku menekuk ke dalam] seperti rig Orang2D.
const SiluetDepan: React.FC<{ spec: SiluetSpec; pose: SiluetPose; x: number; y: number; s: number; nafas: number; hidup?: number }> = ({ spec, pose, x, y, s, nafas, hidup }) => {
  const isi = spec.warna ?? "#0a0604";
  const lb = spec.badan ?? 1;
  const tg = spec.tinggi ?? 1;
  const lp = spec.lenganPanjang ?? 1;
  const d = spec.detail ?? {};
  const hdp = hidup !== undefined;
  const bob = nafas + (hdp ? Math.sin((hidup as number) * 1.9) * 1.6 : 0);
  const goyang = hdp ? Math.sin((hidup as number) * 0.8) * 1.0 : 0;
  const kepalaH = hdp ? Math.sin((hidup as number) * 0.6 + 1) * 2 : 0;
  const lenganH = hdp ? Math.sin((hidup as number) * 1.3) * 2 : 0;
  const L: [number, number] = [(pose.lenganL ?? [4, 6])[0] + lenganH, (pose.lenganL ?? [4, 6])[1] + lenganH * 0.5];
  const R: [number, number] = [(pose.lenganR ?? [4, 6])[0] - lenganH, (pose.lenganR ?? [4, 6])[1] + lenganH * 0.5];
  const pinggang = (spec.jaket ? 30 : 26) * lb;
  const condong = (pose.condong ?? 0) * 0.4 + goyang;

  const kaki = (dx: number, rot: number) =>
    tulang(dx, -150, rot, (
      <>
        <Ruas panjang={80} atas={28} bawah={19} isi={isi} />
        {tulang(0, 80, 0, (
          <>
            <Ruas panjang={74} atas={19} bawah={13} isi={isi} />
            <path d="M -10 70 C -14 80 -9 83 0 83 C 11 83 15 80 12 70 Z" fill={isi} />
            {d.sol ? <path d="M -10 80.5 Q 1 84.5 13 80.5" stroke={d.sol} strokeWidth={3.2} fill="none" strokeLinecap="round" /> : null}
          </>
        ))}
      </>
    ));

  const lengan = (a: [number, number], dx: number, dekat: boolean) => {
    const sg = dx < 0 ? 1 : -1;
    return tulang(dx, -250, sg * a[0], (
      <>
        <Ruas panjang={64 * lp} atas={21} bawah={15} isi={isi} />
        {tulang(0, 64 * lp, -sg * a[1], (
          <>
            <Ruas panjang={58 * lp} atas={15} bawah={11} isi={isi} />
            <path d={`M -7 ${58 * lp - 2} C -10 ${58 * lp + 12} -2 ${58 * lp + 22} 5 ${58 * lp + 17} C 10 ${58 * lp + 10} 9 ${58 * lp + 2} 6 ${58 * lp - 2} Z`} fill={isi} />
            {dekat && d.jam ? (
              <g>
                <rect x={-9} y={58 * lp - 14} width={18} height={7.5} rx={2.6} fill={d.jam} />
                <circle cx={0} cy={58 * lp - 10.2} r={3.6} fill="#F6F0E0" />
              </g>
            ) : null}
            {!dekat && d.gelang ? <rect x={-8} y={58 * lp - 13} width={16} height={5.5} rx={2.4} fill={d.gelang} /> : null}
          </>
        ))}
      </>
    ));
  };

  const rambutDepan = () => {
    switch (spec.rambut) {
      case "pendek":
        return <path d={`M -27 ${KY - 4} C -30 ${KY - 42} 30 ${KY - 42} 27 ${KY - 4} C 22 ${KY - 22} 8 ${KY - 31} -3 ${KY - 27} C -13 ${KY - 23} -22 ${KY - 14} -27 ${KY - 4} Z`} fill={isi} />;
      case "sanggul":
        return (
          <>
            <circle cx={0} cy={KY - 40} r={14} fill={isi} />
            <path d={`M -27 ${KY - 2} C -30 ${KY - 40} 30 ${KY - 40} 27 ${KY - 2} C 19 ${KY - 24} -19 ${KY - 24} -27 ${KY - 2} Z`} fill={isi} />
            {d.jepit ? <circle cx={13} cy={KY - 40} r={4.4} fill={d.jepit} /> : null}
          </>
        );
      case "botak":
        return null;
      default:
        return <path d={`M -27 ${KY - 4} C -30 ${KY - 42} 30 ${KY - 42} 27 ${KY - 4} C 18 ${KY - 24} -18 ${KY - 24} -27 ${KY - 4} Z`} fill={isi} />;
    }
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${s * tg} ${s * tg})`}>
      <g transform={`translate(0 ${bob})`}>
        {kaki(-15 * lb, 1.5)}
        {kaki(15 * lb, -1.5)}
        {spec.rok ? <path d={`M ${-30 * lb} -168 L ${30 * lb} -168 C ${48 * lb} -110 ${50 * lb} -50 ${48 * lb} -8 L ${-48 * lb} -8 C ${-50 * lb} -50 ${-48 * lb} -110 ${-30 * lb} -168 Z`} fill={isi} /> : null}
        <g transform={`rotate(${condong} 0 -150)`}>
          <path d={`M ${-40 * lb} -250 C ${-42 * lb} -268 ${-24 * lb} -274 -12 -276 L 12 -276 C ${24 * lb} -274 ${42 * lb} -268 ${40 * lb} -250 L ${pinggang + 2} -150 L ${-pinggang - 2} -150 Z`} fill={isi} />
          <ellipse cx={0} cy={-150} rx={pinggang + 2} ry={14} fill={isi} />
          {spec.tas ? (
            <g>
              <path d={`M ${-34 * lb} -262 L ${30 * lb} -176`} stroke={isi} strokeWidth={7} strokeLinecap="round" />
              <rect x={22 * lb} y={-204} width={26} height={34} rx={5} fill={isi} />
            </g>
          ) : null}
          {d.kancing ? [-232, -212, -192].map((yy) => <circle key={yy} cx={0} cy={yy} r={3.4} fill={d.kancing} />) : null}
          {d.kalung ? (
            <g>
              <path d="M -15 -272 Q 0 -240 15 -272" stroke={d.kalung} strokeWidth={2.6} fill="none" strokeLinecap="round" />
              <circle cx={0} cy={-244} r={5} fill={d.kalung} />
            </g>
          ) : null}
          {d.tali ? (
            <g>
              <path d="M -13 -274 L -2 -222 M 13 -274 L 2 -222" stroke={d.tali} strokeWidth={3.4} fill="none" strokeLinecap="round" />
              <rect x={-7} y={-222} width={14} height={18} rx={2.6} fill={d.tali} />
              <rect x={-4} y={-217} width={8} height={4} fill="#F6F0E0" opacity={0.85} />
            </g>
          ) : null}
          {d.lis ? <rect x={-pinggang * 0.97} y={-182} width={pinggang * 1.94} height={6} fill={d.lis} /> : null}
          {d.sabuk ? <rect x={-pinggang * 0.95} y={-160} width={pinggang * 1.9} height={5} fill={d.sabuk} /> : null}
          <rect x={-9} y={-288} width={18} height={26} fill={isi} />
          <g transform={`rotate(${(pose.kepala ?? 0) * 0.5 + kepalaH} 0 -268)`}>
            <circle cx={-26} cy={KY + 3} r={6} fill={isi} />
            <circle cx={26} cy={KY + 3} r={6} fill={isi} />
            {d.anting ? (
              <>
                <circle cx={-26} cy={KY + 12} r={3.4} fill={d.anting} />
                <circle cx={26} cy={KY + 12} r={3.4} fill={d.anting} />
              </>
            ) : null}
            <ellipse cx={0} cy={KY} rx={25} ry={31} fill={isi} />
            {rambutDepan()}
          </g>
          {lengan(R, 40 * lb, false)}
          {lengan(L, -40 * lb, true)}
        </g>
      </g>
    </g>
  );
};

// hidup = waktu (detik) untuk gerak hidup otomatis: napas, badan bergoyang, kepala dan lengan bergerak halus (hindari tokoh
// membeku / "dead air"; kosongkan untuk tokoh yang sengaja diam mematung). bawaR = barang di tangan kanan (ikut lengan).
export const Siluet: React.FC<{ spec: SiluetSpec; pose?: SiluetPose; x: number; y: number; s?: number; arah?: 1 | -1; nafas?: number; hidup?: number; bawaR?: React.ReactNode; depan?: boolean }> = ({ spec, pose = {}, x, y, s = 1, arah = 1, nafas = 0, hidup, bawaR, depan = false }) => {
  if (depan) return <SiluetDepan spec={spec} pose={pose} x={x} y={y} s={s} nafas={nafas} hidup={hidup} />;
  const isi = spec.warna ?? "#0a0604";
  const lb = spec.badan ?? 1;
  const tg = spec.tinggi ?? 1;
  const lp = spec.lenganPanjang ?? 1;
  const p = pose.langkah;
  const jalan = p !== undefined;
  const sin = jalan ? Math.sin(p as number) : 0;
  const h = hidup;
  const hdp = h !== undefined && !jalan;
  const napasH = hdp ? Math.sin((h as number) * 1.9) * 1.6 : 0;
  const goyang = hdp ? Math.sin((h as number) * 0.8) * 1.4 : 0;
  const kepalaH = hdp ? Math.sin((h as number) * 0.6 + 1) * 2.4 + Math.sin((h as number) * 1.7) * 0.8 : 0;
  const lenganH = hdp ? Math.sin((h as number) * 1.3) * 2.5 : 0;
  const pahaL = pose.duduk ? 86 : jalan ? 30 * sin : 0;
  const pahaR = pose.duduk ? 80 : jalan ? -30 * sin : 0;
  const lututL = pose.duduk ? 88 : jalan ? Math.max(0, 46 * Math.sin((p as number) + 1.4)) : 2;
  const lututR = pose.duduk ? 84 : jalan ? Math.max(0, -46 * Math.sin((p as number) + 1.4)) : 2;
  // lengan berayun berlawanan dengan kaki, siku selalu menekuk ke depan
  const ayunL0 = pose.lenganL ?? [jalan ? -26 * sin : 3, jalan ? 18 + 12 * Math.max(0, -sin) : 8];
  const ayunR0 = pose.lenganR ?? [jalan ? 26 * sin : -2, jalan ? 18 + 12 * Math.max(0, sin) : 8];
  const ayunL: [number, number] = [ayunL0[0] + lenganH, ayunL0[1] + lenganH * 0.6];
  const ayunR: [number, number] = [ayunR0[0] - lenganH * 0.8, ayunR0[1] + lenganH * 0.5];
  const bob = jalan ? -Math.abs(sin) * 6 : nafas + napasH;
  const condong = (pose.condong ?? (jalan ? 5 : 0)) + (spec.bungkuk ?? 0) + goyang;
  const pinggang = (spec.jaket ? 27 : 22) * lb;
  const toleh = pose.toleh ?? 0;

  const kaki = (paha: number, lutut: number, dx: number) =>
    tulang(dx, -150, -paha, (
      <>
        <Ruas panjang={80} atas={28} bawah={19} isi={isi} />
        {tulang(0, 80, lutut, (
          <>
            <Ruas panjang={74} atas={19} bawah={13} isi={isi} />
            <path d="M -9 68 C -10 78 -4 80 6 80 L 30 80 C 34 76 30 70 22 68 L 6 64 Z" fill={isi} />
            {spec.detail?.sol ? <path d="M -7 78.4 Q 12 81.6 32 77.6" stroke={spec.detail.sol} strokeWidth={3.2} fill="none" strokeLinecap="round" /> : null}
          </>
        ))}
      </>
    ));
  const lengan = (a: [number, number], dx: number, bawa?: React.ReactNode, dekat = false) =>
    tulang(dx, -244, -a[0], (
      <>
        <Ruas panjang={64 * lp} atas={20} bawah={14} isi={isi} />
        {tulang(0, 64 * lp, -a[1], (
          <>
            <Ruas panjang={58 * lp} atas={14} bawah={10} isi={isi} />
            <path d={`M -6 ${58 * lp - 2} C -9 ${58 * lp + 12} -2 ${58 * lp + 20} 5 ${58 * lp + 16} C 9 ${58 * lp + 10} 8 ${58 * lp + 2} 5 ${58 * lp - 2} Z`} fill={isi} />
            {dekat && spec.detail?.jam ? (
              <g>
                <rect x={-8.5} y={58 * lp - 14} width={17} height={7.5} rx={2.6} fill={spec.detail.jam} />
                <circle cx={0} cy={58 * lp - 10.2} r={3.6} fill="#F6F0E0" />
              </g>
            ) : null}
            {!dekat && spec.detail?.gelang ? <rect x={-7.5} y={58 * lp - 13} width={15} height={5.5} rx={2.4} fill={spec.detail.gelang} /> : null}
            {bawa ? <g transform={`translate(0 ${58 * lp + 8})`}>{bawa}</g> : null}
          </>
        ))}
      </>
    ));

  const rambut = () => {
    switch (spec.rambut) {
      case "pendek":
        return <path d={`M -26 ${KY - 2} C -30 ${KY - 34} 0 ${KY - 40} 14 ${KY - 34} C 26 ${KY - 30} 28 ${KY - 18} 24 ${KY - 14} C 12 ${KY - 22} -4 ${KY - 20} -14 ${KY - 8} Z`} fill={isi} />;
      case "kuncir":
        return (
          <>
            <path d={`M -26 ${KY - 2} C -30 ${KY - 34} 0 ${KY - 40} 14 ${KY - 34} C 26 ${KY - 30} 28 ${KY - 18} 24 ${KY - 14} C 12 ${KY - 22} -4 ${KY - 20} -14 ${KY - 8} Z`} fill={isi} />
            <path d={`M -24 ${KY - 14} C -44 ${KY - 10} -48 ${KY + 20} -40 ${KY + 40} C -34 ${KY + 20} -30 ${KY + 4} -20 ${KY - 4} Z`} fill={isi} />
          </>
        );
      case "panjang":
        return <path d={`M -26 ${KY - 4} C -30 ${KY - 38} 4 ${KY - 42} 18 ${KY - 32} C 28 ${KY - 24} 28 ${KY - 10} 22 ${KY - 6} L 18 ${KY + 110} C 0 ${KY + 120} -28 ${KY + 112} -38 ${KY + 96} C -40 ${KY + 50} -34 ${KY + 10} -26 ${KY - 4} Z`} fill={isi} />;
      case "sanggul":
        return (
          <>
            <path d={`M -26 ${KY - 2} C -30 ${KY - 34} 0 ${KY - 40} 14 ${KY - 34} C 26 ${KY - 30} 28 ${KY - 18} 22 ${KY - 16} C 10 ${KY - 22} -4 ${KY - 18} -14 ${KY - 6} Z`} fill={isi} />
            <circle cx={-30} cy={KY - 10} r={14} fill={isi} />
          </>
        );
      case "helm":
        return (
          <>
            <path d={`M -34 ${KY + 14} C -40 ${KY - 40} 0 ${KY - 50} 22 ${KY - 40} C 40 ${KY - 32} 42 ${KY - 8} 40 ${KY + 6} L 40 ${KY + 20} L -32 ${KY + 22} Z`} fill={isi} />
            <path d={`M 18 ${KY + 6} L 46 ${KY + 2}`} stroke={isi} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      case "peci":
        return <path d={`M -24 ${KY - 18} L -22 ${KY - 44} L 24 ${KY - 44} L 26 ${KY - 18} C 6 ${KY - 22} -10 ${KY - 22} -24 ${KY - 18} Z`} fill={isi} />;
      case "kerudung":
        return <path d={`M -38 ${KY + 70} C -46 ${KY - 10} -36 ${KY - 40} 2 ${KY - 42} C 30 ${KY - 42} 36 ${KY - 20} 30 ${KY + 4} C 34 ${KY + 30} 30 ${KY + 56} 26 ${KY + 74} C 0 ${KY + 84} -24 ${KY + 82} -38 ${KY + 70} Z`} fill={isi} />;
      default:
        return null;
    }
  };

  const mata = spec.mata ? (
    toleh < 0.5 ? (
      <>
        <circle cx={17} cy={KY - 6} r={12} fill={spec.mata} opacity={0.22} />
        <ellipse cx={17} cy={KY - 6} rx={5} ry={3.4} fill={spec.mata} />
      </>
    ) : (
      <>
        {[-10, 10].map((dx) => (
          <g key={dx}>
            <circle cx={dx} cy={KY - 4} r={12} fill={spec.mata as string} opacity={0.22} />
            <ellipse cx={dx} cy={KY - 4} rx={5} ry={3.4} fill={spec.mata as string} />
          </g>
        ))}
      </>
    )
  ) : null;

  return (
    <g transform={`translate(${x} ${y}) scale(${arah * s * tg} ${s * tg})`}>
      <g transform={`translate(0 ${bob})`}>
        {kaki(pahaR, lututR, 7)}
        {spec.rok ? <path d={`M ${-28 * lb} -168 L ${28 * lb} -168 C ${44 * lb} -110 ${46 * lb} -50 ${44 * lb} -8 L ${-44 * lb} -8 C ${-46 * lb} -50 ${-44 * lb} -110 ${-28 * lb} -168 Z`} fill={isi} /> : null}
        <g transform={`rotate(${condong} 0 -150)`}>
          {lengan(ayunR, 18 * lb, bawaR)}
          {/* badan: dada sedikit membusung ke depan, punggung melengkung */}
          <path d={`M ${-24 * lb} -260 C ${-34 * lb} -226 ${-30 * lb} -184 ${-pinggang} -146 L ${pinggang} -146 C ${30 * lb} -186 ${36 * lb} -232 ${24 * lb} -262 C ${10 * lb} -270 ${-10 * lb} -270 ${-24 * lb} -260 Z`} fill={isi} />
          <circle cx={0} cy={-150} r={23 * lb} fill={isi} />
          {spec.detail?.kancing ? [-240, -219, -198].map((yy) => <circle key={yy} cx={25 * lb} cy={yy} r={3.4} fill={spec.detail?.kancing} />) : null}
          {spec.detail?.kalung ? (
            <g>
              <path d={`M -8 -256 Q ${4 * lb} -230 ${19 * lb} -232`} stroke={spec.detail.kalung} strokeWidth={2.6} fill="none" strokeLinecap="round" />
              <circle cx={19 * lb} cy={-229} r={5} fill={spec.detail.kalung} />
            </g>
          ) : null}
          {spec.detail?.tali ? (
            <g>
              <path d={`M 5 -256 L ${19 * lb} -214`} stroke={spec.detail.tali} strokeWidth={3.4} fill="none" strokeLinecap="round" />
              <rect x={16 * lb} y={-213} width={12} height={16} rx={2.4} fill={spec.detail.tali} />
              <rect x={18.5 * lb} y={-209} width={7} height={4} fill="#F6F0E0" opacity={0.85} />
            </g>
          ) : null}
          {spec.detail?.lis ? <rect x={-pinggang * 0.95} y={-176} width={pinggang * 1.95} height={5.5} fill={spec.detail.lis} /> : null}
          {spec.detail?.sabuk ? <rect x={-pinggang * 0.9} y={-158} width={pinggang * 1.85} height={5} fill={spec.detail.sabuk} /> : null}
          {spec.sarung && !pose.duduk ? <path d={`M ${-26 * lb} -170 L ${26 * lb} -170 L ${34 * lb} -78 L ${-34 * lb} -78 Z`} fill={isi} /> : null}
          {spec.tas ? <path d={`M ${-36 * lb} -190 C ${-40 * lb} -170 ${-40 * lb} -158 ${-34 * lb} -150 L ${-12 * lb} -150 L ${-12 * lb} -190 Z`} fill={isi} /> : null}
          <path d="M -9 -276 L 9 -276 L 11 -252 L -11 -252 Z" fill={isi} />
          <g transform={`rotate(${(pose.kepala ?? 0) + kepalaH} 0 -268)`}>
            {spec.rambut === "panjang" || spec.rambut === "kerudung" ? rambut() : null}
            {toleh < 0.5 ? <path d={KEPALA_SAMPING} fill={isi} /> : <ellipse cx={0} cy={KY} rx={26} ry={31} fill={isi} />}
            {spec.rambut !== "panjang" && spec.rambut !== "kerudung" ? rambut() : null}
            {spec.detail?.anting && toleh < 0.5 ? <circle cx={-2} cy={KY + 11} r={3.6} fill={spec.detail.anting} /> : null}
            {spec.detail?.jepit && spec.rambut === "sanggul" ? <circle cx={-35} cy={KY - 15} r={4.4} fill={spec.detail.jepit} /> : null}
            {(pose.wajahPutih ?? 0) > 0 ? (
              <g opacity={pose.wajahPutih}>
                <ellipse cx={0} cy={KY + 3} rx={21} ry={28} fill="#d8d6c8" />
                <ellipse cx={-8} cy={KY - 1} rx={6} ry={11} fill="#050302" transform={`rotate(8 -8 ${KY - 1})`} />
                <ellipse cx={8} cy={KY - 1} rx={6} ry={11} fill="#050302" transform={`rotate(-8 8 ${KY - 1})`} />
                <circle cx={-8} cy={KY + 1} r={1.8} fill="#ff2a1a" />
                <circle cx={8} cy={KY + 1} r={1.8} fill="#ff2a1a" />
                <path d={`M -9 ${KY + 8} L -10 ${KY + 22} M 9 ${KY + 8} L 10 ${KY + 21}`} stroke="#3a3428" strokeWidth={1.6} />
                <ellipse cx={0} cy={KY + 19} rx={5} ry={9} fill="#050302" />
              </g>
            ) : (
              mata
            )}
          </g>
          {lengan(ayunL, -18 * lb, undefined, true)}
        </g>
        {kaki(pahaL, lututL, -7)}
      </g>
    </g>
  );
};

// Motor bebek siluet (menghadap +x). Titik asal = tanah di antara roda. Lampu depan opsional.
export const MotorSiluet: React.FC<{ x: number; y: number; s?: number; lampu?: number; putar?: number; isi?: string }> = ({ x, y, s = 1, lampu = 0, putar = 0, isi = "#0a0604" }) => {
  const roda = (cx: number) => (
    <g transform={`translate(${cx} -34) rotate(${putar})`}>
      <circle r={34} fill={isi} />
      <circle r={13} fill="none" stroke="#2a1e14" strokeWidth={2} />
      <line x1={-26} y1={0} x2={26} y2={0} stroke="#2a1e14" strokeWidth={2} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lampu > 0 ? <polygon points="104,-104 660,-190 660,60 104,-86" fill="url(#cahayaLampu)" opacity={lampu} /> : null}
      {roda(-78)}
      {roda(82)}
      <path d="M -112 -72 C -104 -100 -60 -102 -40 -102 L 30 -102 C 50 -102 58 -94 64 -82 L 94 -62 L 112 -36 L 60 -40 L 20 -40 L -40 -50 L -102 -50 Z" fill={isi} />
      <path d="M -72 -108 L 22 -108 C 30 -108 32 -102 32 -98 L -72 -98 Z" fill={isi} />
      <path d="M 70 -86 L 82 -142 L 96 -142" fill="none" stroke={isi} strokeWidth={8} strokeLinecap="round" />
      <circle cx={102} cy={-100} r={8} fill={lampu > 0 ? "#fff6dc" : "#1a1410"} />
    </g>
  );
};
