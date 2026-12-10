import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Teks } from "./Teks";
import { loadPoppins } from "../../../../shared/fontLokal";
import { Adegan5 } from "../adegan5";
import { bacaMulut } from "../mulut";
import { potongan } from "./subtitle";
import { ADEGAN12, Peta } from "./adegan12";
import { ADEGAN34 } from "./adegan34";
import { ADEGAN67 } from "./adegan67";
import { ADEGAN89 } from "./adegan89";
import { MerekWengi } from "../../logo-wengi-story";
import { Ambien } from "./ambien";
import { kataDi } from "./kata";
import { PEMBUKA } from "./pembuka";
import { KabutLayar } from "./benda";
import { Ctx } from "./dasar";
import { NASKAH } from "./naskah";
import { Daftar, SUARA_SEMENTARA, susunFilm, ukurSuara } from "./waktu";

loadPoppins();

// Film utuh "Flannan" (mode hibrida siluet, UJI COBA). Shot: out/flannan/shot.md, naskah: out/flannan/naskah.md.
const FPS = 30;
const VOL_VO = 0.65;
// pantulan suara (dibuat out/flannan/suara/buat_gema.py dari rekaman baris itu sendiri)
const GEMA = [1, 20, 61, 63, 66, 68, 75, 82];
// folder tiap SFX di rak bersama public/audio/sfx/
const RAK: Record<string, string> = {
  "pintu-derit": "pintu", "pintu-banting": "pintu", gerendel: "pintu", langkah: "langkah", jam: "jam",
  tetes: "air", klakson: "kapal", "roket-tembak": "api", "roket-pecah": "api",
};
const SHOT: Peta = { ...PEMBUKA, ...ADEGAN12, ...ADEGAN34, ...ADEGAN67, ...ADEGAN89 };

// mulut: rahang tokoh mengikuti keras-pelan rekamannya (narator dan suara dari luar bingkai tidak bermulut)
type Props = { subtitle: "polos" | "nama" | "tanpa"; suara: Daftar; mulut: boolean; rahang?: Record<number, number[]> };

const Flannan: React.FC<Props> = ({ subtitle, suara, mulut, rahang }) => {
  const frame = useCurrentFrame();
  const T = frame / FPS;
  const F = susunFilm(suara);
  const i = Math.max(0, F.shots.findIndex((s) => T < s.b));
  const shot = F.shots[i] ?? F.shots[F.shots.length - 1];
  const d = shot.b - shot.a;
  const bukaan = (nama: string) => {
    if (!mulut) return 0;
    const b = NASKAH.find((x) => x.siapa === nama && T >= F.w[x.no].a && T < F.w[x.no].b);
    return b ? (rahang?.[b.no]?.[Math.round((T - F.w[b.no].a) * FPS)] ?? 0) : 0;
  };
  const c: Ctx = { T, frame, k: T - shot.a, d, u: Math.max(0, Math.min(1, (T - shot.a) / d)), w: F.w, mulut: bukaan };

  // transisi masuk shot (dan keluar menuju shot berikutnya)
  const berikut = F.shots[i + 1];
  const naik = (v: number) => Math.max(0, Math.min(1, v));
  let gelap = 0;
  let kabut = 0;
  let tiang: number | null = null;
  if (shot.masuk === "hitam") gelap = naik(1 - c.k / 1);
  if (shot.masuk === "kabut") kabut = naik(1 - c.k / 1.2);
  if (shot.masuk === "depan" && c.k < 0.45) tiang = c.k / 0.45;
  if (berikut?.masuk === "hitam" && shot.id !== "1.1") gelap = Math.max(gelap, naik(1 - (shot.b - T) / 0.9));
  if (berikut?.masuk === "kabut") kabut = Math.max(kabut, naik(1 - (shot.b - T) / 0.9));
  if (berikut?.masuk === "depan" && shot.b - T < 0.45) tiang = (shot.b - T) / -0.45;
  gelap = Math.max(gelap, naik(1 - (F.total - T) / 2.5));

  const baris = NASKAH.find((b) => T >= F.w[b.no].a - 0.05 && T < F.w[b.no].b + 0.3);
  const o = baris ? Math.min(1, (T - F.w[baris.no].a + 0.05) / 0.2, (F.w[baris.no].b + 0.3 - T) / 0.2) : 0;

  // Angin dan ombak: <Ambien>. Lainnya di bawah ini (berkas di public/audio/, sumber di public/audio/SUMBER.md). Mesin kapal: belum ada.
  const roket = F.shots.find((s) => s.id === "2.6")!.a + 0.8; // sama dengan <Roket k={c.k - 0.8}>, pecah 1,5 dtk kemudian
  const G5 = F.a5.G;
  const mulai = (id: string) => F.shots.find((s) => s.id === id)!.a;
  const akhir = (id: string) => F.shots.find((s) => s.id === id)!.b;
  const kata = (no: number, awalan: string, cadangan: number) => F.w[no].a + kataDi(no, awalan, cadangan);
  const di = (berkas: string, t: number, v = 1, lama?: number, dari = 0) => ({ t, berkas: `audio/sfx/${RAK[berkas]}/${berkas}.wav`, v, lama, dari });
  const detakBerhenti = kata(60, "detak", 1.75);
  const air = kata(73, "air", 3.6) - 0.2;
  const sfx = [
    { t: F.a5.a + G5.w[54].a - 0.35, berkas: "horor/tali/lantai-derit.wav", v: 1 },
    { t: F.a5.a + G5.w[55].b + 0.7, berkas: "horor/tali/lantai-derit.wav", v: 0.6 },
    di("klakson", F.w[15].b + 0.15),
    di("roket-tembak", roket),
    di("roket-pecah", roket + 1.5),
    // jam: hidup lagi sesudah diputar (3.13), berdetak di adegan 6 sampai "detak itu hilang"
    di("jam", mulai("3.13"), 1, akhir("3.13") - mulai("3.13") + 2.5, 0.2),
    di("jam", mulai("6.1"), 0.9, detakBerhenti - mulai("6.1"), 0.2),
    // langkah sepatu
    di("langkah", mulai("3.1"), 0.8, F.w[20].a - mulai("3.1") - 0.2, 0.35),
    di("langkah", F.w[28].b + 0.2, 0.7, 1.6, 4.3),
    di("langkah", mulai("3.10"), 0.7, 1.3, 8.25),
    di("langkah", mulai("6.7") + 0.2, 0.9, akhir("6.7") - mulai("6.7") - 0.2, 12.8),
    di("langkah", mulai("7.1") + 1.2, 0.55, akhir("7.1") - mulai("7.1") - 1.8, 17),
    di("langkah", kata(81, "berputar", 6.65), 0.5, akhir("7.11") - kata(81, "berputar", 6.65), 21),
    // pintu depan
    di("pintu-derit", kata(23, "menorong", 0.25) - 0.2),
    di("pintu-banting", kata(23, "terbanting", 3.5) - 0.17),
    // tetesan: dari pintu dapur, sebelum halaman, lalu dekat sekali di balik gerbang
    di("tetes", mulai("6.6") + 0.2, 0.6, akhir("6.6") - mulai("6.6"), 0.1),
    di("tetes", mulai("7.1") - 1.2, 0.5, 4, 5.8),
    di("tetes", air, 1, 19, 0.1),
    di("tetes", air + 18.6, 0.9, 19, 0.1),
    di("tetes", air + 37.2, 0.8, akhir("7.12") + 2 - air - 37.2, 0.1),
    di("gerendel", F.w[77].a + 0.85),
  ];

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {shot.id === "A5" ? <Adegan5 T={T - F.a5.a} frame={frame} G={F.a5.G} mulut={bukaan} /> : SHOT[shot.id](c)}
      {kabut > 0 ? <KabutLayar o={kabut} t={T} /> : null}
      {tiang !== null ? <div style={{ position: "absolute", top: -40, bottom: -40, width: 2300, left: tiang > 0 ? -200 + tiang * 2200 : -2100 + (1 + tiang) * 1900, background: "linear-gradient(90deg, rgba(3,4,10,0), #03040a 8%, #03040a 92%, rgba(3,4,10,0))" }} /> : null}
      {gelap > 0 ? <AbsoluteFill style={{ background: "#000", opacity: gelap }} /> : null}
      {baris && subtitle !== "tanpa" ? <Teks teks={potongan(baris.no, baris.teks, T - F.w[baris.no].a, F.w[baris.no].b - F.w[baris.no].a)} siapa={subtitle === "polos" ? "NARATOR" : baris.siapa} o={Math.max(0, o)} /> : null}
      {/* nama channel di pojok kanan atas, sepanjang film */}
      <div style={{ position: "absolute", right: 40, top: 32, opacity: 0.8 }}>
        <MerekWengi tinggi={68} />
      </div>
      <Ambien F={F} fps={FPS} />
      {sfx.map((x, n) => {
        const lama = "lama" in x && x.lama ? Math.max(1, Math.round(x.lama * FPS)) : undefined;
        // potongan panjang dipudarkan di kedua ujungnya
        const volume = lama ? (f: number) => x.v * Math.max(0, Math.min(1, f / 4, (lama - f) / 12)) : x.v;
        return (
          <Sequence key={`s${n}`} from={Math.round(x.t * FPS)} durationInFrames={lama} name={x.berkas.split("/").pop()}>
            <Audio src={staticFile(x.berkas)} startFrom={Math.round(("dari" in x ? x.dari : 0) * FPS)} volume={volume} />
          </Sequence>
        );
      })}
      {GEMA.map((no) => (
        <Sequence key={`g${no}`} from={Math.round(F.w[no].a * FPS)} name={`Gema ${no}`}>
          <Audio src={staticFile(`wengi/flannan/vo/gema/${no}.wav`)} volume={VOL_VO} />
        </Sequence>
      ))}
      {NASKAH.map((b) => {
        const w = F.w[b.no];
        return w.berkas ? (
          <Sequence key={b.no} from={Math.round(w.a * FPS)} name={`VO ${b.no}`}>
            <Audio src={staticFile(w.berkas)} volume={VOL_VO} />
          </Sequence>
        ) : null;
      })}
    </AbsoluteFill>
  );
};

export const FlannanFilmComposition = () => (
  <Composition
    id="Wengi-Flannan-Film"
    component={Flannan}
    durationInFrames={Math.round(susunFilm(SUARA_SEMENTARA).total * FPS)}
    fps={FPS}
    width={1920}
    height={1080}
    defaultProps={{ subtitle: "nama", suara: SUARA_SEMENTARA, mulut: true } as Props}
    calculateMetadata={async ({ props }) => {
      const suara = await ukurSuara();
      const rahang: Record<number, number[]> = {};
      await Promise.all(
        NASKAH.map(async (b) => {
          const berkas = suara[b.no].berkas;
          if (b.siapa !== "NARATOR" && berkas) rahang[b.no] = await bacaMulut(berkas, FPS);
        }),
      );
      return { durationInFrames: Math.round(susunFilm(suara).total * FPS), props: { ...props, suara, rahang } };
    }}
  />
);
