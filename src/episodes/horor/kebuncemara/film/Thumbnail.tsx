import React from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, staticFile } from "remotion";
import { POPPINS } from "../../../../shared/theme";
import { MerekWengi } from "../../logo-wengi-story";
import { Bibit, GambarDunia, KabutTanah, Sinar, svgKam } from "../benda";
import { BAYU, HARJO, MBAH, Orang, SOSOK, Spek } from "../tokoh";
import { Gundukan } from "./benda2";
import { LATAR, LEBAR, skala, WARNA_WAKTU } from "./dasar";
import { BIRU_ARWAH } from "./layar";
import { Semak } from "./semak";

// THUMBNAIL Kebun Cemara (gaya thumbnail horor yang ramai ditonton: kicker kecil, judul serif besar 2 baris, garis merah,
// satu baris kail berisi aturan/angka; gambar di kanan: satu cahaya hangat melawan dunia gelap).
// Isi gambar: kebun malam, sembilan arwah tertunduk di belakang barisan cemara muda, Mbah membawa lentera,
// Bayu (hoodie hijau) mengintip dari semak di pojok kanan bawah.
const SERIF = "LoraJudul";
let fontSiap = false;
const pakaiSerif = () => {
  if (fontSiap || typeof FontFace === "undefined") return;
  fontSiap = true;
  const h = delayRender("font judul thumbnail");
  new FontFace(SERIF, `url(${staticFile("fonts/Lora-Variable.ttf")}) format("truetype")`, { weight: "400 700" })
    .load()
    .then((f) => {
      document.fonts.add(f);
      continueRender(h);
    })
    .catch(() => continueRender(h));
};

const BARISAN: [number, number, number][] = [
  [2210, 872, 46], [2130, 882, 50], [2045, 892, 54], [1960, 903, 58], [1875, 915, 62], [1790, 926, 66], [1705, 938, 70], [1620, 950, 74],
];
const LUBANG: [number, number] = [1530, 962];
const T = 3;
const W = WARNA_WAKTU.malam;
const KAM = { cx: 1800, cy: 790, z: 1.6 };

const Arwah: React.FC<{ spek: Spek; x: number; y: number }> = ({ spek, x, y }) => (
  <>
    <Sinar x={x} y={y - 120 * skala("L4m", y)} r={170 * skala("L4m", y)} o={0.7} id={`ab${x}`} warna={BIRU_ARWAH} />
    <Orang spek={spek} pose={{ kepala: 24, bahu: 1, tangan: [4, 26], tangan2: [-2, 24] }} x={x} y={y} s={skala("L4m", y, spek.tinggi)} arah={-1} t={T} isiTokoh={W.siluet} rim={BIRU_ARWAH} rimDari={-1} redup={1} />
  </>
);

export type TeksThumb = { kicker: string; judul: string[]; kail: string[]; ukuran?: number };
// pilihan aktif (ganti di sini atau lewat inputProps)
export const TEKS_THUMB: TeksThumb = { kicker: "BANJARNEGARA", judul: ["Dukun", "Pengganda", "Uang"], kail: ["9 tamu datang.", "Tak satu pun pulang."], ukuran: 168 };

const Thumbnail: React.FC<Partial<TeksThumb>> = (p) => {
  const tx = { ...TEKS_THUMB, ...p };
  pakaiSerif();
  const L = LATAR.L4m;
  const smb = skala("L4m", 1030, MBAH.tinggi);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <GambarDunia berkas={L.berkas} kam={KAM} lebar={LEBAR} filter="brightness(1.6) contrast(1.1)" />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={svgKam(KAM)}>
          <KabutTanah t={T} id="thk" kuat={0.95} y={L.kabutY} lebar={LEBAR} warna={[W.kabut, W.kabut, W.siluet]} />
          {/* cahaya belakang pucat di kabut: membuat barisan arwah terbaca sebagai siluet */}
          <Sinar x={1950} y={830} r={900} o={0.55} id="thb" warna="#7f97d6" />
          {/* sembilan arwah, Harjo (berkopiah, bertas) di cemara termuda paling depan */}
          {BARISAN.map(([x, y], i) => <Arwah key={i} spek={SOSOK[i % SOSOK.length]} x={x + 34} y={y} />)}
          <Arwah spek={HARJO} x={LUBANG[0] + 46} y={LUBANG[1]} />
          {BARISAN.map(([x, y, h]) => (
            <g key={x}>
              <Gundukan x={x} y={y + 3} s={skala("L4m", y) * 0.75} />
              <Bibit x={x} y={y} h={h} />
            </g>
          ))}
          <Gundukan x={LUBANG[0]} y={LUBANG[1] + 3} s={skala("L4m", LUBANG[1]) * 0.8} />
          <Bibit x={LUBANG[0]} y={LUBANG[1] + 2} h={64} />
          {/* Mbah dengan lentera: satu-satunya cahaya hangat */}
          <Sinar x={2045 - 75 * smb} y={1030 - 205 * smb} r={520} o={1} id="thl" />
          <Orang spek={MBAH} pose={{ tangan: [78, -70], tangan2: [30, -44], pegang: "lentera", kepala: 6 }} x={2110} y={1030} s={smb} arah={-1} t={T} isiTokoh={W.siluet} rim="#ffbf5a" rimDari={-1} rimTebal={5} redup={0.3} lentera={1} />
          {/* Bayu mengintip dari semak di pojok kanan bawah */}
          <Orang spek={BAYU} pose={{ jongkok: 0.35, condong: 10, tangan: [58, -110], tangan2: [44, -54], kepala: -4 }} x={2370} y={1140} s={skala("L4m", 1140)} arah={-1} t={T} isiTokoh={W.siluet} rim={W.rim} rimDari={-1} redup={0.25} />
          <Semak x={2390} y={1160} w={560} h={330} t={T} isi={W.siluet} rim={W.rim} rimDari={-1} seed={7} />
        </g>
      </svg>
      {/* gelap ke kiri untuk teks */}
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(2,3,10,0.94) 0%, rgba(2,3,10,0.78) 30%, rgba(2,3,10,0.2) 52%, rgba(2,3,10,0) 62%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 55%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)" }} />
      <div style={{ position: "absolute", left: 96, top: 150, width: 980 }}>
        <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: "#ffbf5a" }}>{tx.kicker}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: tx.ukuran ?? 190, lineHeight: 0.98, color: "#f4ecd8", marginTop: 18, textShadow: "0 6px 30px rgba(0,0,0,0.95)" }}>
          {tx.judul.map((j, i) => (
            <div key={i}>{j}</div>
          ))}
        </div>
        <div style={{ width: 150, height: 8, background: "#c0392b", marginTop: 34, borderRadius: 2 }} />
        <div style={{ fontFamily: POPPINS, fontWeight: 600, fontSize: 52, lineHeight: 1.25, color: "#f4ecd8", marginTop: 30, textShadow: "0 3px 16px rgba(0,0,0,0.95)" }}>
          {tx.kail.map((k, i) => (
            <div key={i}>{k}</div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", right: 48, top: 40 }}>
        <MerekWengi tinggi={124} />
      </div>
    </AbsoluteFill>
  );
};

export const KebunCemaraThumbnailComposition = () => <Composition id="Wengi-KebunCemara-Thumbnail" component={Thumbnail} defaultProps={TEKS_THUMB} durationInFrames={1} fps={30} width={1920} height={1080} />;
