import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";

// Pustaka backsound horor (bebas pakai, lisensi tiap berkas di public/horor/musik/LISENSI.txt) yang bisa dipakai ulang di semua cerita horor.
export const MUSIK_HOROR = {
  lorong: "lorong-mencekam", // ambience gelap & sempit, latar umum yang sepi
  teror: "teror-musik", // musik horor bernada, kejar-kejaran / klimaks
  gua: "gua-erangan", // ambience dengan erangan samar, tempat angker
  thriller: "pembuka-thriller", // suasana thriller, pembuka atau epilog yang janggal
  tegang: "tegang-suspense", // ketegangan menjelang kejutan
  hantu: "hantu-nada-rendah", // nada rendah seram, saat hantu hadir
  loteng: "loteng-langkah", // FreePD CC0: sepi, langkah di loteng, latar tegang pelan
  suspense: "suspense-horor", // FreePD CC0: suspense mengalir
  misteri: "misteri-horor", // FreePD CC0: misteri gelap
  tanahMati: "tanah-mati", // FreePD CC0: berat dan suram, saat hantu hadir
  kekacauan: "kekacauan-pikiran", // FreePD CC0: kacau, untuk kejar-kejaran/kabur
  kebenaran: "kebenaran-tersembunyi", // FreePD CC0: sedih dan gelap, bagian akibat/penutup
  introTerkutuk: "intro-terkutuk", // FreePD CC0: intro dramatis
  piano: "piano-seram", // JANGAN DIPAKAI untuk YouTube: kena klaim Content ID (3 Nov 2026, Tali Terlupa Bagian 2 menit 3:16-3:55)
} as const;
export type NamaMusik = keyof typeof MUSIK_HOROR;

// Satu potongan backsound pada linimasa global cerita: [mulai, selesai, musik, volume]
export type PotonganMusik = [number, number, NamaMusik, number];

const MEMUDAR = 0.8;

// Memutar potongan-potongan backsound yang jatuh di jendela [a, b) linimasa global, dengan pudar masuk/keluar.
// Potongan yang mulai sebelum a dipotong awalnya (from negatif), jadi bagian Shorts tetap menyambung dengan filmnya.
export const Backsound: React.FC<{ daftar: PotonganMusik[]; a: number; b: number; fps: number; redam?: (T: number) => number }> = ({ daftar, a, b, fps, redam }) => (
  <>
    {daftar
      .filter(([s, e]) => e > a && s < b)
      .map(([s, e, nama, v], i) => (
        <Sequence key={i} from={Math.round((s - a) * fps)} durationInFrames={Math.max(1, Math.round((e - s) * fps))}>
          <Audio
            loop
            src={staticFile(`horor/musik/${MUSIK_HOROR[nama]}.ogg`)}
            volume={(fr) => {
              const T = s + fr / fps;
              return v * (redam ? redam(a + (s - a) + fr / fps) : 1) * interpolate(T, [s, s + MEMUDAR, e - MEMUDAR, e], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            }}
          />
        </Sequence>
      ))}
  </>
);
