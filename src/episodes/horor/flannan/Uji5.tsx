import React from "react";
import { AbsoluteFill, Audio, Composition, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Subjudul } from "../panggung";
import { loadPoppins } from "../../../shared/fontLokal";
import { Adegan5 } from "./adegan5";
import { bacaMulut } from "./mulut";
import { potongan } from "./film/subtitle";
import { NASKAH, Suara, SUARA_SEMENTARA, susun, ukurSuara } from "./waktu5";

loadPoppins();

// Uji adegan 5 film "Flannan" (mode hibrida siluet, UJI COBA).
// Latar: public/wengi/flannan/latar/{L1_drone,L6_ruang_lampu}.png|jpg bila ada, selain itu bentuk sementara dari kode.
// Suara: public/wengi/flannan/vo/NN.wav; bila belum ada, waktu diperkirakan dari jumlah kata.
// subtitle: "polos" (tanpa nama, supaya uji "siapa yang bicara" jujur), "nama", atau "tanpa".
const FPS = 30;
const VOL_VO = 0.65;

// SFX hanya dari rekaman nyata yang ada di proyek (derit papan, -32 LUFS; VO efektif ±-23).
// Angin, ombak, dengung lampu, dan langkah di tangga belum ada berkas aslinya: sengaja sunyi.
const SFX = (w: ReturnType<typeof susun>["w"]): { t: number; berkas: string; v: number }[] => [
  { t: w[54].a - 0.35, berkas: "horor/tali/lantai-derit.wav", v: 1 }, // Lamont bangkit dari bangku
  { t: w[55].b + 0.7, berkas: "horor/tali/lantai-derit.wav", v: 0.6 }, // turun tangga
];

// mulut: true = rahang bergerak mengikuti rekaman (uji, dibandingkan dengan adegan 5 di Wengi-Flannan-Film)
type Props = { subtitle: "polos" | "nama" | "tanpa"; suara: Suara[]; mulut: boolean; rahang?: Record<number, number[]> };

const Uji5: React.FC<Props> = ({ subtitle, suara, mulut, rahang }) => {
  const frame = useCurrentFrame();
  const T = frame / FPS;
  const G = susun(suara);
  const baris = NASKAH.find((b) => T >= G.w[b.no].a - 0.05 && T < G.w[b.no].b + 0.3);
  const gelap = Math.max(interpolate(T, [0, 1.4], [1, 0], { extrapolateRight: "clamp" }), interpolate(T, [G.total - 1.4, G.total], [0, 1], { extrapolateLeft: "clamp" }));
  const o = baris ? Math.min(1, (T - G.w[baris.no].a + 0.05) / 0.2, (G.w[baris.no].b + 0.3 - T) / 0.2) : 0;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Adegan5
        T={T}
        frame={frame}
        G={G}
        mulut={(nama) => {
          if (!mulut || !baris || baris.siapa !== nama) return 0;
          return rahang?.[baris.no]?.[Math.round((T - G.w[baris.no].a) * FPS)] ?? 0;
        }}
      />
      {gelap > 0 ? <AbsoluteFill style={{ background: "#000", opacity: gelap }} /> : null}
      {baris && subtitle !== "tanpa" ? <Subjudul teks={potongan(baris.no, baris.teks, T - G.w[baris.no].a, G.w[baris.no].b - G.w[baris.no].a)} penutur={subtitle === "nama" && baris.siapa !== "NARATOR" ? baris.siapa : "narasi"} o={Math.max(0, o)} /> : null}
      {SFX(G.w).map((x, i) => (
        <Sequence key={`s${i}`} from={Math.round(x.t * FPS)}>
          <Audio src={staticFile(x.berkas)} volume={x.v} />
        </Sequence>
      ))}
      {NASKAH.map((b) => {
        const w = G.w[b.no];
        return w.berkas ? (
          <Sequence key={b.no} from={Math.round(w.a * FPS)}>
            <Audio src={staticFile(w.berkas)} volume={VOL_VO} />
          </Sequence>
        ) : null;
      })}
    </AbsoluteFill>
  );
};

export const FlannanUji5Composition = () => (
  <Composition
    id="Wengi-Flannan-Uji5"
    component={Uji5}
    durationInFrames={Math.round(susun(SUARA_SEMENTARA).total * FPS)}
    fps={FPS}
    width={1920}
    height={1080}
    defaultProps={{ subtitle: "polos", suara: SUARA_SEMENTARA, mulut: true } as Props}
    calculateMetadata={async ({ props }) => {
      const suara = await ukurSuara();
      const rahang: Record<number, number[]> = {};
      await Promise.all(
        NASKAH.map(async (b, i) => {
          const berkas = suara[i].berkas;
          if (b.siapa !== "NARATOR" && berkas) rahang[b.no] = await bacaMulut(berkas, FPS);
        }),
      );
      return { durationInFrames: Math.round(susun(suara).total * FPS), props: { ...props, suara, rahang } };
    }}
  />
);
