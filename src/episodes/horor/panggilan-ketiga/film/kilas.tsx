import React from "react";
import { DARMO, LARAS_HIDUP, LARAS_KECIL, NINGSIH, Orang, Pose, SUMIRAH, WARSI } from "../tokoh";
import { P } from "../gestur";
import { Pintu, Teplok } from "./benda";
import { campur, fase, Jadwal, ke, L, Waktu } from "./dasar";
import { Bidik, Cahaya, Panggung } from "./panggung";

// Kilas balik: warna dipudarkan + kilat lembut saat masuk. Hanya gelang merah Laras yang tetap menyala.
export const Dulu: React.FC<{ latar: string; waktu: Waktu; t: number; mulai: number; jadwal: Jadwal; bidik: Bidik[]; terang?: number; children: React.ReactNode }> = ({ mulai, t, children, terang = 1.35, ...p }) => (
  <Panggung {...p} t={t} terang={terang} saring="saturate(0.3) sepia(0.4)" masuk={0} keluar={0}
    atas={<rect width={1920} height={1080} fill="#efe6d4" opacity={0.07 + 0.6 * (1 - ke(t, mulai, mulai + 0.45))} />}>
    {children}
  </Panggung>
);

export const dulu = (t: number) => ({ t, rim: "#e4d8c0", redup: 0.18, pudar: true });
export const mulutDi = (t: number) => Math.abs(Math.sin(t * 9) * Math.sin(t * 4.1));

// adegan 3: Laras kecil digandeng ibunya, memanggil Sumirah "Mirah"
export const KilasKecil: React.FC<{ t: number; mulai: number; jadwal: Jadwal }> = ({ t, mulai, jadwal }) => {
  const u = dulu(t);
  const maju = ke(t, mulai, mulai + 2.4);
  const x = L(780, 990, maju);
  const jalan = maju < 1;
  const lambai: Pose = { tangan: [34 + Math.sin(t * 8) * 12, -128], tangan2: [-6, 18], kepala: -12 };
  return (
    <Dulu latar="L2_pagi" waktu="pagi" t={t} mulai={mulai} jadwal={jadwal} bidik={[{ t: mulai, cx: 1100, cy: 720, z: 2.0, dorong: 0.03 }]}>
      <Orang spek={NINGSIH} pose={jalan ? { tangan: [34, -6], langkah: fase(x - 780, 380) } : { tangan: [34, -6], kepala: 6 }} x={x - 90} y={905} s={1.15} arah={1} {...u} />
      <Orang spek={LARAS_KECIL} pose={jalan ? { ...lambai, langkah: fase(x - 780, 220) } : lambai} x={x + 40} y={915} s={1.15} arah={1} mulut={t > mulai + 1.6 ? mulutDi(t) : 0} {...u} />
      <Orang spek={SUMIRAH} pose={{ jongkok: 0.45, tangan: [48, -30], tangan2: [38, -40], condong: 12, kepala: 6 }} x={1290} y={915} s={1.15} arah={-1} {...u} />
    </Dulu>
  );
};

// adegan 9, "dia berdarah": Laras hidup merangkak di kamarnya, memegang perut
export const KilasKamar: React.FC<{ t: number; mulai: number; jadwal: Jadwal }> = ({ t, mulai, jadwal }) => {
  const x = L(1400, 1580, ke(t, mulai, mulai + 5.5));
  const sakit = Math.sin(t * 2.6);
  const pose: Pose = { lutut: 1, condong: 34 + sakit * 7, tangan: [96, -26 + sakit * 12], tangan2: [30, -30], kepala: -16 - sakit * 6, bahu: 0.5 };
  return (
    <Dulu latar="L4_malam" waktu="malam" t={t} mulai={mulai} jadwal={jadwal} bidik={[{ t: mulai, cx: 1560, cy: 800, z: 1.9, dorong: 0.03 }]}>
      <Cahaya x={1500} y={760} r={420} t={t} a={0.8} />
      <Orang spek={LARAS_HIDUP} pose={pose} x={x} y={965} s={1.55} arah={1} mulut={mulutDi(t * 0.6)} {...dulu(t)} />
    </Dulu>
  );
};

// jendela rumah Laras (di L5: x 585-678, y 542-650)
export const Jendela: React.FC<{ t: number; nyala: number; children?: React.ReactNode }> = ({ t, nyala, children }) => (
  <g>
    <clipPath id="jendelaLaras"><rect x={585} y={542} width={94} height={108} /></clipPath>
    <rect x={585} y={542} width={94} height={108} fill="#ffcf85" opacity={0.85 * nyala} />
    <g clipPath="url(#jendelaLaras)">{children}</g>
    <path d="M 632 542 V 650 M 585 596 H 679" stroke="#150d0a" strokeWidth={2.4} opacity={0.7} />
    <Cahaya x={632} y={600} r={150} t={t} a={nyala} />
  </g>
);

// adegan 9, "saya ndak berani" + "dia teriak dari jendela": Warsi disuruh pergi, warga disuruh diam
export const KilasHalaman: React.FC<{ t: number; mulai: number; jadwal: Jadwal; teriak: number; keluar: number }> = ({ t, mulai, jadwal, teriak, keluar }) => {
  const u = dulu(t);
  const mundur = ke(t, mulai + 3, keluar - 0.2);
  const wx = L(965, 1140, mundur);
  const warsi: Pose = t >= keluar ? { condong: 10, tangan: [20, 6], kepala: 18, bahu: 0.7 } : mundur > 0 && mundur < 1 ? { condong: 8, tangan: [30, -50], kepala: 16, langkah: fase(wx - 965, 320) } : { condong: 6, tangan: [56, -80], tangan2: [40, -70], kepala: -4 };
  const darmo: Pose = t >= keluar ? campur(P.dSedekap, { tangan: [88, -92], tangan2: [4, 12], condong: 6, kepala: -4 }, ke(t, keluar, keluar + 0.5)) : { tangan: [62, -104], tangan2: [4, 12], condong: 4 };
  const dx = t >= keluar ? 840 : 790;
  const warga = ke(t, keluar + 2.6, keluar + 5);
  const panggil = t >= teriak && t < keluar;
  return (
    <Dulu latar="L5_malam" waktu="malam" t={t} mulai={mulai} jadwal={jadwal} bidik={[
      { t: mulai, cx: 900, cy: 700, z: 2.1 },
      { t: teriak - 0.15, cx: 640, cy: 610, z: 3.3, dorong: 0.035 },
      { t: keluar - 0.15, cx: 1000, cy: 700, z: 1.7, dorong: 0.016 },
    ]}>
      <Jendela t={t} nyala={t >= keluar + 4 ? 0.45 : 1}>
        <Orang spek={LARAS_HIDUP} pose={{ tangan: [58, -112], tangan2: [30, -36], kepala: -12, condong: 8 + Math.sin(t * 5) * (panggil ? 5 : 1) }} x={622} y={742} s={0.64} arah={1} mulut={panggil ? mulutDi(t * 0.7) : 0.2} {...u} rim="#fff0cf" />
      </Jendela>
      <Orang spek={DARMO} pose={darmo} x={dx} y={865} s={1.0} arah={1} mulut={t >= keluar + 1 ? mulutDi(t) : 0} {...u} />
      <Orang spek={WARSI} pose={warsi} x={wx} y={855} s={1.0} arah={mundur > 0 ? 1 : -1} {...u} />
      {t >= keluar ? (
        <g>
          {[[1230, 850, 0.96], [1360, 880, 1.04]].map(([x, y, s], i) => (
            <Orang key={i} spek={i ? SUMIRAH : NINGSIH} pose={warga > 0 && warga < 1 ? { langkah: fase(warga * 150, 360), kepala: 14 } : { kepala: warga >= 1 ? 16 : -4 }} x={x + warga * 150} y={y} s={s} arah={warga > 0 ? 1 : -1} {...u} redup={1} />
          ))}
        </g>
      ) : null}
    </Dulu>
  );
};

// adegan 9, "saya lihat dia hamil, saya diam": berpapasan, Sumirah memalingkan muka
export const KilasPapasan: React.FC<{ t: number; mulai: number; jadwal: Jadwal }> = ({ t, mulai, jadwal }) => {
  const u = dulu(t);
  const x = L(1520, 1370, ke(t, mulai, mulai + 2.2));
  const paling = t > mulai + 1.4;
  return (
    <Dulu latar="L2_sore" waktu="sore" t={t} mulai={mulai} jadwal={jadwal} terang={1.15} bidik={[{ t: mulai, cx: 1260, cy: 720, z: 2.3, dorong: 0.03 }]}>
      <Orang spek={SUMIRAH} pose={{ ...P.sTas, kepala: paling ? 16 : -2 }} x={1100} y={925} s={1.2} arah={paling ? -1 : 1} {...u} />
      <Orang spek={LARAS_HIDUP} pose={{ tangan: [30, -34], tangan2: [-4, 18], kepala: paling ? 6 : -4, langkah: fase(1520 - x, 380) }} x={x} y={930} s={1.2} arah={-1} {...u} />
    </Dulu>
  );
};

// adegan 9, "dia memanggil, saya diam": tangan Sumirah di palang pintu, tidak dibuka
export const KilasPalang: React.FC<{ t: number; mulai: number; jadwal: Jadwal }> = ({ t, mulai, jadwal }) => {
  const lepas = ke(t, mulai + 1.0, mulai + 1.8);
  const pose = campur({ tangan: [72, -52], tangan2: [64, -46], condong: 8 }, { tangan: [14, 8], tangan2: [8, 10], kepala: 24, bahu: 0.7 }, lepas);
  return (
    <Dulu latar="L1_malam" waktu="malam" t={t} mulai={mulai} jadwal={jadwal} bidik={[{ t: mulai, cx: 1790, cy: 580, z: 2.2, dorong: 0.04 }]}>
      <Pintu warna="#171420" />
      <Teplok x={1190} y={615} t={t} nyala={0.5} r={240} />
      <Orang spek={SUMIRAH} pose={pose} x={1765} y={935} s={1.62} arah={1} {...dulu(t)} />
    </Dulu>
  );
};

// adegan 9, "kalau saya jawab waktu itu...": tangan bergelang merah merosot dari jendela, lampunya padam
export const KilasJendela: React.FC<{ t: number; mulai: number; jadwal: Jadwal; padam: number }> = ({ t, mulai, jadwal, padam }) => {
  const turun = ke(t, mulai + 1.2, padam + 0.4);
  const mati = ke(t, padam, padam + 1.4);
  return (
    <Dulu latar="L5_malam" waktu="malam" t={t} mulai={mulai} jadwal={jadwal} bidik={[{ t: mulai, cx: 632, cy: 600, z: 3.6, dorong: 0.02 }]}>
      <Jendela t={t} nyala={1 - mati}>
        <g transform={`translate(0 ${turun * 80})`} opacity={1 - mati * 0.5}>
          <path d="M 612 672 C 616 640 622 616 628 600" stroke="#8d8078" strokeWidth={9} strokeLinecap="round" fill="none" />
          <path d="M 622 600 C 618 590 618 584 621 581 L 624 592 L 625 575 C 627 571 630 572 630 576 L 630 590 L 634 574 C 636 571 639 573 638 577 L 635 592 L 642 582 C 645 580 646 583 645 586 L 636 604 Z" fill="#8a5c42" />
          <path d="M 619 611 L 631 614" stroke="#e0262b" strokeWidth={4} strokeLinecap="round" />
        </g>
      </Jendela>
    </Dulu>
  );
};
