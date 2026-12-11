// Milik Suara. Pakai: <SuaraFilm /> sekali di Film.tsx (di luar <Series>). Waktu diambil dari jadwal ADEGAN,
// jadi ikut bergeser sendiri kalau jadwal adegan berubah.
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { ADEGAN } from "./Film";
import { FPS } from "./dasar";
import { kataDi, LAMA_VO } from "./kata";

const VOL_VO = 0.65;
const VO = "wengi/panggilan-ketiga/vo/";
const GAIB = ["1", "6", "8", "13", "16", "18", "37", "39", "52", "54", "56", "58", "59", "86"];
const berkas = (no: string) => `${no.padStart(2, "0")}.wav`;

// [berkas, volume]
const A = {
  desa: ["ambien/desa/sore.mp3", 0.4],
  jangkrik: ["ambien/malam/jangkrik-malam.mp3", 0.45],
  angin: ["ambien/angin/angin-dalam.mp3", 0.28],
  pagi: ["ambien/pagi/burung-pagi.mp3", 0.38],
  didih: ["ambien/api/air-mendidih.mp3", 0.3],
} as const;
const S = {
  gerendel: ["sfx/pintu/gerendel.wav", 0.45],
  derit: ["sfx/pintu/pintu-derit.wav", 0.9],
  hantam: ["sfx/pintu/pintu-banting.wav", 0.85],
  ketuk: ["sfx/pintu/ketuk-kayu.wav", 0.9],
  koper: ["sfx/pintu/kunci-peti.wav", 0.4],
  papan: ["sfx/langkah/langkah-papan.wav", 0.6],
  lumpur: ["sfx/langkah/langkah-lumpur.wav", 0.8],
  kerikil: ["sfx/langkah/langkah-kerikil.wav", 1],
  selimut: ["sfx/kain/selimut.wav", 0.9],
  kain: ["sfx/kain/kain-tandu.wav", 0.8],
  kasur: ["sfx/kain/kasur-derit.wav", 0.7],
  kayu: ["sfx/benda/kursi-bambu-derit.wav", 0.6],
  ayam: ["sfx/hewan/ayam-kokok.wav", 0.17],
  napas: ["sfx/napas/napas-sengal.wav", 0.5],
  gali: ["sfx/tanah/sekop-gali.wav", 0.9],
  seret: ["sfx/tanah/tikar-diseret.wav", 1],
  hunus: ["sfx/benda/golok-hunus.wav", 0.8],
  jatuh: ["sfx/benda/golok-jatuh.wav", 0.8],
  ciprat: ["sfx/air/cipratan.wav", 0.8],
  denging: ["sfx/efek/denging.wav", 0.6],
} as const;

type Bunyi = { src: string; a: number; z?: number; vol: number; ulang?: boolean; redup?: Redup[] };
type Redup = [number, number, number]; // [mulai, selesai, sisa volume]

const redupDi = (r: Redup[] | undefined, t: number) =>
  (r ?? []).reduce((v, [a, z, k]) => v * (1 - (1 - k) * Math.max(0, Math.min(1, (t - a) / 0.3 + 1, (z - t) / 0.3 + 1))), 1);

const susunBunyi = () => {
  const vo: { no: string; t: number }[] = [];
  const amb: Bunyi[] = [];
  const sfx: Bunyi[] = [];
  let awal = 0;
  ADEGAN.forEach(([, j], i) => {
    const o = awal;
    awal += Math.ceil(j.lama * FPS) / FPS;
    const b = j.baris;
    const T = j.titik;
    for (const [no, [a]] of Object.entries(b)) if (LAMA_VO[no]) vo.push({ no, t: o + a });
    const am = (k: keyof typeof A, a = 0, z = j.lama, redup: Redup[] = [], kali = 1) =>
      amb.push({ src: A[k][0], vol: A[k][1] * kali, a: o + a, z: o + z, redup: redup.map(([p, q, r]) => [o + p, o + q, r]) });
    const fx = (k: keyof typeof S, a: number, lama?: number, kali = 1) =>
      sfx.push({ src: S[k][0], vol: S[k][1] * kali, a: o + Math.max(0, a), z: lama ? o + a + lama : undefined });
    const panggil = (...no: number[]): Redup[] => no.map((n) => [b[n][0] - 0.3, b[n][1] + 0.2, 0.1]);

    if (i === 0) {
      const redup: Redup[] = [...panggil(1, 6, 8), [b["4a"][0] - 0.3, b["4a"][1] + 0.3, 0.3]];
      am("desa", 0, j.lama, redup, 0.7);
      am("jangkrik", 0, j.lama, redup, 0.7);
      fx("papan", b[5][0], 1.2);
      fx("gerendel", b[5][0] + 1.4);
      fx("selimut", b[9][0] + 0.5);
      fx("papan", b[9][1] - 0.3, b[10][1] + 0.9 - b[9][1]);
      fx("derit", b[10][0] - 0.5);
    } else if (i === 1) {
      const hening: Redup[] = [[b[15][0] + 1.2, T.sunyi + 1.8, 0]];
      am("jangkrik", 0, j.lama, hening);
      am("angin", T.dalam, j.lama, hening);
      fx("lumpur", 0, T.dalam);
      fx("kain", T.dalam + 0.1);
      fx("napas", T.dalam, Math.min(13.5, b[15][0] - T.dalam));
    } else if (i === 2) {
      am("pagi", 0, T.teras);
      am("didih", T.warsi, T.teras);
      am("desa", T.teras, T.kosong, [], 0.8);
      am("jangkrik", T.teras, T.kosong, [], 0.5);
      fx("kerikil", T.teras, b["27a"][1] - T.teras);
      fx("derit", b["27l"][0] + 0.9);
      fx("gerendel", b["27l"][1] + 0.2);
      am("angin", T.kosong, j.lama);
      am("pagi", T.kosong, j.lama, [], 0.35);
      fx("derit", T.kosong);
      fx("papan", T.kosong + 0.6, b["27m"][1] - T.kosong - 1);
      fx("selimut", b["27o"][0] + kataDi("27o", "baju", 1.2) - 0.2);
      fx("ayam", 0.2);
      fx("kasur", 0.6);
    } else if (i === 3) {
      const senter: [number, number] = [b["35c"][0] - 0.2, b["35d"][1] + 0.3];
      am("desa", 0, j.lama, [[senter[0], senter[1], 0.1]]);
      am("jangkrik", senter[0], senter[1]);
      fx("kerikil", 0, 2.8);
      fx("lumpur", T.pergi, 2);
      fx("kerikil", b["35a"][0] - 0.4, 1.2);
      fx("kerikil", b["35d"][0], 3.2);
      fx("derit", b["35d"][0] + kataDi("35d", "siapa", 3.4) + 0.8);
    } else if (i === 4) {
      am("jangkrik", 0, T.pagi + 1, panggil(37, 39));
      am("angin", 0, T.pagi + 1, panggil(37, 39));
      am("pagi", T.pagi, j.lama);
      fx("kayu", b[37][0] - 0.2);
      fx("selimut", b[38][0] - 0.5);
      fx("kain", T.tunggu + 0.3);
      fx("ayam", b[43][0]);
    } else if (i === 5) {
      am("desa");
      fx("koper", b[47][0] - 1.8, 1.6);
      fx("selimut", b[51][0] - 0.3);
    } else if (i === 6) {
      const diam: Redup[] = [...panggil(52, 54, 56), [T.hening, T.hening + 2.2, 0.15]];
      am("jangkrik", 0, j.lama, diam);
      am("angin", 0, j.lama, diam);
      fx("kain", b[53][0] - 0.6);
      fx("papan", b[57][1] - 0.2, T.hening + 1.6 - b[57][1]);
      fx("papan", b[57][1] + 0.5, T.hening + 1.1 - b[57][1]);
      fx("gerendel", T.hening);
      fx("derit", T.hening + 0.6);
    } else if (i === 7) {
      const B = b[65][0] - 2.8; // awal bagian koreografi terkunci
      const diam: Redup[] = [[B + 33, B + 35.8, 0]];
      am("jangkrik", 0, j.lama, diam, 0.8);
      am("angin", 0, j.lama, diam);
      fx("lumpur", 0.4, b[61][0] + 0.2);
      fx("gali", 0, b[62][0] - 0.4);
      fx("gali", T.gali, 1.6);
      fx("kain", T.gali + 1.8);
      fx("gali", B, 2.5);
      fx("hunus", B + 2.3);
      fx("jatuh", B + 31.65);
      fx("ciprat", B + 31.75);
      fx("hantam", B + 34);
      fx("denging", B + 34.1);
      fx("seret", B + 34.6, 0.8);
    } else if (i === 8) {
      const kilas: Redup[] = [
        [b[71][0] + kataDi("71", "dia", 1.46) - 0.2, b["72h"][0] - 0.3, 0.35],
        [b["72h"][1], b["72i"][0], 0.1], // hening sesudah pengakuan
        [b["72a"][0] - 0.2, b["72g"][1] + 0.4, 0.25],
        [b[73][0], b[73][1], 0.25],
        [b[75][0] - 0.15, b[77][1] + 0.6, 0.25],
      ];
      fx("kain", b["72b"][0] - 0.2);
      fx("lumpur", b["72d"][0] - 0.2, b["72e"][0] - b["72d"][0]);
      fx("gerendel", b[75][0] + kataDi("75", "memanggil", 3.06) - 0.3);
      am("jangkrik", 0, j.lama, kilas, 0.8);
      am("angin", 0, j.lama, kilas);
      fx("ayam", b[79][0]);
      fx("lumpur", b[79][0] + 0.7, b[79][1] + 1.4 - b[79][0]);
    } else if (i === 9) {
      am("pagi", 0, T.malam);
      const dibawa = b[81][0] + kataDi("81", "pak", 3.6) - 0.2;
      fx("kerikil", dibawa, b["81b"][0] - dibawa);
      fx("ayam", 0.3);
      am("jangkrik", T.malam, T.tutup + 1, [[b[86][0] - 1.2, b[86][1] + 0.3, 0.15]]);
      am("angin", T.malam, T.tutup + 1);
      fx("ketuk", b[86][0] - 1.1, 1.1);
      fx("kasur", b[87][0] - 0.8);
      fx("derit", b[88][1] - 0.4);
      fx("lumpur", b[88][1] + 0.3, b[89][0] + 0.9 - b[88][1]);
    }
  });
  return { vo, amb, sfx };
};

const f = (t: number) => Math.round(t * FPS);

export const SuaraFilm: React.FC = () => {
  const { vo, amb, sfx } = React.useMemo(susunBunyi, []);
  return (
    <>
      {vo.map(({ no, t }) => (
        <Sequence key={`vo${no}`} from={f(t)} layout="none" name={`VO ${no}`}>
          <Audio src={staticFile(`${VO}${berkas(no)}`)} volume={VOL_VO} />
          {GAIB.includes(no) ? <Audio src={staticFile(`${VO}gema/${berkas(no)}`)} volume={VOL_VO} /> : null}
        </Sequence>
      ))}
      {amb.map((x, i) => {
        const n = f((x.z as number) - x.a);
        return n > 0 ? (
          <Sequence key={`amb${i}`} from={f(x.a)} durationInFrames={n} layout="none" name={`ambien ${x.src.split("/").pop()}`}>
            <Audio loop src={staticFile(`audio/${x.src}`)} volume={(fr) => x.vol * Math.max(0, Math.min(1, fr / 30, (n - fr) / 30)) * redupDi(x.redup, x.a + fr / FPS)} loopVolumeCurveBehavior="extend" />
          </Sequence>
        ) : null;
      })}
      {sfx.map((x, i) => {
        const n = x.z === undefined ? undefined : Math.max(1, f(x.z - x.a));
        return (
          <Sequence key={`sfx${i}`} from={f(x.a)} durationInFrames={n} layout="none" name={`sfx ${x.src.split("/").pop()}`}>
            <Audio src={staticFile(`audio/${x.src}`)} volume={(fr) => x.vol * (n ? Math.max(0, Math.min(1, fr / 4, (n - fr) / Math.min(12, n / 2))) : 1)} />
          </Sequence>
        );
      })}
    </>
  );
};
