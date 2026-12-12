// Milik tim Suara: VO, gema, ambien, SFX, musik. Visual hanya memanggil komponen ini.
// Semua waktu dihitung dari SHOTS (ikut bergeser sendiri bila durasi berubah).
import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { BELAH, FPS, ShotJadi } from "./dasar";
import { SHOTS } from "./Film";
import { LAMA_VO } from "./vo";

const VOL_VO = 0.65;
/** baris yang volumenya disetel sendiri: 75 = Hartono "Ra... ni." */
const VOL_BARIS: Record<number, number> = { 75: 0.28 };
/** pilih rekaman "Ra... ni." (baris 75): 1 atau 2 */
const HARTONO_VERSI = 1 as 1 | 2;
const GEMA = [22, 79, 83, 93];

// ---------- ambien: [berkas, volume] ----------
type Lapisan = [string, number];
const JANGKRIK: Lapisan = ["audio/ambien/malam/jangkrik-malam.mp3", 0.35];
const PASAR: Lapisan = ["audio/ambien/pasar/pasar.mp3", 0.4];
const PASAR_REDUP: Lapisan = ["audio/ambien/pasar/pasar.mp3", 0.18];
const BURUNG: Lapisan = ["audio/ambien/pagi/burung-pagi.mp3", 0.16];
const SORE: Lapisan = ["audio/ambien/desa/sore.mp3", 0.3];
const DALAM: Lapisan = ["audio/ambien/angin/angin-dalam.mp3", 0.35];
const ANGIN: Lapisan = ["horor/angin-lembut.wav", 0.18];
const API: Lapisan = ["audio/ambien/api/api-unggun.mp3", 0.35];
const HUJAN: Lapisan = ["audio/ambien/hujan/hujan-teras.mp3", 0.4];

const PER_ADEGAN: Record<string, Lapisan[]> = {
  "1": [JANGKRIK], "2": [PASAR, BURUNG], "3": [DALAM], "3B": [JANGKRIK, ANGIN], "4": [PASAR, BURUNG], "5": [SORE],
  "6": [DALAM], "7": [PASAR, BURUNG], "8": [JANGKRIK], "9": [PASAR], "9B": [DALAM, PASAR_REDUP], "10": [DALAM],
  "11": [API, ANGIN], "12": [SORE, PASAR_REDUP], "13": [JANGKRIK], "13B": [ANGIN], "14": [SORE], "15": [JANGKRIK, API],
  "16": [API], "17": [DALAM], "18": [PASAR, BURUNG],
};
const PER_SHOT: Record<string, Lapisan[]> = {
  "13.6": [DALAM], "13.7": [DALAM], "13B.6": [], "14.10": [], "17.1": [PASAR_REDUP], "17.4a": [ANGIN],
  "17.7": [HUJAN, DALAM], "17.8": [HUJAN, DALAM], "18.4": [], "18.5": [],
};

// ---------- SFX ----------
// puncak berkas (dB) supaya tiap bunyi terdengar rata; target bawaan -16 dB
const P: Record<string, number> = {
  "audio/sfx/pintu/kunci-peti.wav": -6, "audio/sfx/pintu/gerendel.wav": -14, "audio/sfx/pintu/pintu-derit.wav": -13, "audio/sfx/pintu/ketuk-kayu.wav": -4,
  "audio/sfx/kertas/halaman-buku.wav": -17, "audio/sfx/kertas/kertas-tarik.wav": -16, "audio/sfx/kertas/kertas-kusut.wav": -8,
  "audio/sfx/benda/tasbih-geser.wav": -14, "audio/sfx/benda/tasbih-klik.wav": -12, "audio/sfx/benda/gelas-seng-letak.wav": -14,
  "audio/sfx/benda/tali-derit-1.wav": -13, "audio/sfx/benda/tali-derit-2.wav": -13, "audio/sfx/benda/kentongan.wav": -10,
  "audio/sfx/benda/biji-tuang.wav": -15, "audio/sfx/benda/biji-gemerisik.wav": -18, "audio/sfx/benda/biji-tik.wav": -20, "audio/sfx/benda/sendok.wav": -20,
  "audio/sfx/kain/selimut.wav": -22, "audio/sfx/kain/baju-lipat.wav": -22, "horor/tali/lantai-derit.wav": -13, "horor/tali/gedebuk.wav": -1,
  "audio/sfx/langkah/langkah.wav": -10, "audio/sfx/langkah/langkah-kerikil.wav": -16, "audio/sfx/langkah/langkah-papan.wav": -9, "audio/sfx/langkah/langkah-lumpur.wav": -7,
  "audio/sfx/napas/batuk-1.wav": -12, "audio/sfx/napas/batuk-2.wav": -12,
  "audio/sfx/hewan/ayam-kokok.wav": -9,
  "audio/sfx/benda/kelereng-lantai.wav": -10, "audio/sfx/benda/kelereng-tanah.wav": -11, "audio/sfx/benda/kelereng-telapak.wav": -12, "audio/sfx/langkah/telapak-basah.wav": -12,
};
const vol = (f: string, target = -16) => Math.min(1, Math.pow(10, (target - (P[f] ?? -12)) / 20));

// [shot, bagian durasi 0..1, berkas, opsi]
type Opsi = { lama?: number; dari?: number; db?: number };
type Cue = [string, number, string, Opsi?];
const kunci = "audio/sfx/pintu/kunci-peti.wav", gerendel = "audio/sfx/pintu/gerendel.wav", derit = "audio/sfx/pintu/pintu-derit.wav";
const buku = "audio/sfx/kertas/halaman-buku.wav", tarik = "audio/sfx/kertas/kertas-tarik.wav", kusut = "audio/sfx/kertas/kertas-kusut.wav";
const tasbih = "audio/sfx/benda/tasbih-geser.wav", klik = "audio/sfx/benda/tasbih-klik.wav", ketuk = "audio/sfx/pintu/ketuk-kayu.wav";
const kain = "audio/sfx/kain/baju-lipat.wav", selimut = "audio/sfx/kain/selimut.wav", dipan = "horor/tali/lantai-derit.wav", karung = "horor/tali/gedebuk.wav";
const tali1 = "audio/sfx/benda/tali-derit-1.wav", tali2 = "audio/sfx/benda/tali-derit-2.wav", tong = "audio/sfx/benda/kentongan.wav";
const tuang = "audio/sfx/benda/biji-tuang.wav", gemerisik = "audio/sfx/benda/biji-gemerisik.wav", tik = "audio/sfx/benda/biji-tik.wav";
const gelas = "audio/sfx/benda/gelas-seng-letak.wav", sendok = "audio/sfx/benda/sendok.wav", ayam = "audio/sfx/hewan/ayam-kokok.wav";
const tanah = "audio/sfx/langkah/langkah-kerikil.wav", papan = "audio/sfx/langkah/langkah-papan.wav";
const batuk1 = "audio/sfx/napas/batuk-1.wav", batuk2 = "audio/sfx/napas/batuk-2.wav";

// Kelereng dan telapak basah SINTETIK (diminta user; dibuat out/penglaris/suara/buat_sintetik.py).
// Rekaman asli menyusul? Timpa berkasnya saja.
const KELERENG_LANTAI = "audio/sfx/benda/kelereng-lantai.wav";
const KELERENG_TANAH = "audio/sfx/benda/kelereng-tanah.wav";
const KELERENG_TELAPAK = "audio/sfx/benda/kelereng-telapak.wav";
const TELAPAK = "audio/sfx/langkah/telapak-basah.wav";
const isi = (f: string, daftar: [string, number][], db?: number): Cue[] => daftar.map(([id, p]) => [id, p, f, { lama: 3, db }]);

const CUE: Cue[] = [
  ...isi(KELERENG_LANTAI, [["1.1", 0.55], ["1.5", 0.05], ["3.1", 0.1], ["3.6", 0.5], ["6.1", 0.3], ["10.3", 0.05], ["10.6", 0.15], ["11.2", 0.4], ["11.5", 0.3], ["17.5a", 0.05], ["18.4", 0.1]]),
  ...isi(KELERENG_TANAH, [["15.9", 0.02], ["16.4", 0.2]]),
  ...isi(KELERENG_TELAPAK, [["13.6", 0.15], ["13.7", 0.1]]),
  ...isi(TELAPAK, [["1.6", 0.05], ["3.4", 0.05], ["6.2", 0.3], ["8.2", 0.3], ["13B.1", 0.1], ["13B.2", 0.05], ["16.3", 0.2], ["17.2", 0.05]], -20),

  ["1.1", 0.15, tanah, { lama: 5 }], ["1.2", 0.1, papan, { lama: 2 }],
  ["1.3", 0.15, kunci, { lama: 2.6 }], ["1.3", 0.5, gerendel],
  ["2.2", 0.1, karung], ["2.4", 0.35, tanah, { lama: 3 }], ["2.4", 0.6, tasbih],
  ["3.3", 0.3, kusut, { lama: 1.5 }], ["3.5", 0.15, kain],
  ["3B.2", 0.15, kain], 
  ["4.1", 0.2, tarik], ["4.2", 0.2, buku, { lama: 1.5 }], ["4.4", 0.2, gemerisik], ["4.5", 0.05, tanah, { lama: 6, dari: 3 }],
  ["5.1", 0.45, papan, { lama: 4 }], ["5.2", 0.55, tarik], ["5.3", 0.15, kusut, { lama: 1 }], ["5.3", 0.6, klik], ["5.4", 0.1, tasbih],
  ["5.5", 0.3, klik], ["5.6", 0.43, ketuk, { lama: 0.9 }],
  ["6.3", 0.05, selimut], ["6.4", 0.2, papan, { lama: 1.5, dari: 4 }], 
  ["7.2", 0.05, tanah, { lama: 3, dari: 6 }],
  ["8.1", 0.2, tong, { db: -24 }], ["8.4", 0.3, tarik], ["8.5", 0.1, tong], ["8.5", 0.2, tong], ["8.5", 0.3, tong], ["8.5", 0.35, tanah, { lama: 4 }],
  ["9.1", 0.1, tali1], ["9.2", 0.05, kusut, { lama: 1.5 }], ["9.3", 0.15, tali2], ["9.6", 0.2, tasbih],
  ["9B.1", 0.1, tanah, { lama: 4 }], ["9B.1", 0.8, gerendel], ["9B.2", 0.1, tali1, { lama: 3 }], ["9B.3", 0.6, karung, { db: -26 }],
  ["9B.6", 0.05, papan, { lama: 2 }],
  ["10.2", 0.15, selimut], ["10.4", 0.05, dipan], ["10.4", 0.45, selimut],

  ["12.2", 0.1, tasbih], ["12.3", 0.1, buku, { lama: 1.5, dari: 3 }], ["12.4", 0.2, klik], ["12.5", 0.02, karung],
  ["13.1", 0.45, tuang], ["13.1", 0.75, gemerisik], 
  ["13.3", 0.2, tik], ["13.3", 0.45, tik], ["13.3", 0.7, tik], ["13.5", 0.3, tik], ["13.5", 0.6, tik],
  ["13B.1", 0.45, ayam, { db: -28 }], ["13B.4", 0.05, derit], ["13B.6", 0.6, ayam, { db: -32 }],
  ["14.1", 0.1, tasbih, { db: -22 }], ["14.2", 0.05, buku, { lama: 2, dari: 6 }], ["14.3", 0.1, kain], ["14.3", 0.5, kusut, { lama: 1 }],
  ["14.4", 0.1, gelas], ["14.4", 0.6, papan, { lama: 3 }], ["14.4", 0.9, derit], ["14.5", 0.1, derit, { db: -22 }], ["14.6", 0.02, derit], ["14.6", 0.15, papan, { lama: 2, dari: 2 }],
  ["14.7", 0.05, klik], ["14.9", 0.1, tasbih],
  ["15.1", 0.02, tanah, { lama: 8, dari: 8 }], ["15.3", 0.1, klik], ["15.4a", 0.05, tanah, { lama: 3, dari: 2 }], ["15.6", 0.1, tali2],
  ["15.7", 0.05, buku, { lama: 1.5, dari: 8 }], ["15.8", 0.45, buku, { lama: 1, dari: 4 }], ["15.8", 0.55, klik],
  ["16.6", 0.2, tanah, { lama: 4, dari: 12 }], ["16.7", 0.1, tanah, { lama: 3, dari: 5 }], ["16.7", 0.6, buku, { lama: 0.8 }], ["16.8", 0.05, tanah, { lama: 6, dari: 14, db: -22 }],
  ["17.2", 0.35, batuk1], ["17.4a", 0.1, tanah, { lama: 3 }],
  ["17.4", 0.1, sendok], ["17.6", 0.1, batuk2], ["17.6", 0.45, batuk1, { db: -20 }], ["17.8", 0.15, sendok],
  ["18.2", 0.1, kusut, { lama: 2 }], ["18.3", 0.02, tanah, { lama: 1.5 }],
];

// ---------- jadwal ----------
const awalShot: Record<string, { dari: number; s: ShotJadi }> = {};
const bangun = () => {
  let f = 0;
  return SHOTS.map((s) => {
    const x = { dari: f, s };
    awalShot[s.id] = x;
    f += s.frame;
    return x;
  });
};

const dua = (n: number) => String(n).padStart(3, "0");
const berkasVo = (n: number, sufiks: string) => (n === 75 && HARTONO_VERSI === 2 ? "075_v2" : dua(n) + sufiks);

/** sambung shot berurutan yang memakai lapisan yang sama */
const sambung = (shots: { dari: number; s: ShotJadi }[]) => {
  const jalan: Record<string, { f: string; v: number; dari: number; ke: number }> = {};
  const hasil: { f: string; v: number; dari: number; ke: number }[] = [];
  for (const { dari, s } of shots) {
    for (const [f, v] of PER_SHOT[s.id] ?? PER_ADEGAN[s.id.split(".")[0]] ?? []) {
      const k = `${f}|${v}`;
      if (jalan[k] && jalan[k].ke === dari) jalan[k].ke = dari + s.frame;
      else hasil.push((jalan[k] = { f, v, dari, ke: dari + s.frame }));
    }
  }
  return hasil;
};

/** lapisan panjang dengan fade masuk dan keluar */
const Panjang: React.FC<{ f: string; v: number; dari: number; ke: number; masuk?: number; keluar?: number; nama: string }> = ({ f, v, dari, ke, masuk = 30, keluar = 30, nama }) => {
  const n = ke - dari;
  const a = Math.max(1, Math.min(masuk, n / 3)), b = Math.max(1, Math.min(keluar, n / 3));
  return (
    <Sequence from={dari} durationInFrames={n} name={nama} layout="none">
      <Audio src={staticFile(f)} loop loopVolumeCurveBehavior="extend" volume={(x) => v * interpolate(x, [0, a, n - b, n], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </Sequence>
  );
};

export const SuaraFilm: React.FC = () => {
  const shots = bangun();
  const nama = (f: string) => f.slice(f.lastIndexOf("/") + 1);
  const awal = (id: string) => awalShot[id]?.dari ?? 0;
  const akhir = (id: string) => (awalShot[id] ? awalShot[id].dari + awalShot[id].s.frame : 0);
  return (
    <>
      {shots.flatMap(({ dari, s }) =>
        Object.entries(s.jadwal).map(([k, [a]]) => {
          const n = Number(k), sufiks = BELAH[s.id]?.sufiks ?? "";
          if (!LAMA_VO[`${n}${sufiks}`]) return null; // baris belum direkam
          const berkas = berkasVo(n, sufiks);
          return (
            <Sequence key={`${s.id}-${n}`} from={dari + Math.round(a * FPS)} name={`VO ${n}${sufiks}`} layout="none">
              <Audio src={staticFile(`wengi/penglaris/vo/${berkas}.m4a`)} volume={VOL_BARIS[n] ?? VOL_VO} />
              {GEMA.includes(n) ? <Audio src={staticFile(`wengi/penglaris/vo/gema/${berkas}.m4a`)} volume={VOL_VO} /> : null}
            </Sequence>
          );
        }),
      )}

      {/* hitungan Si Kecil di dada Karti (17.2): pakai ulang baris 93, pelan */}
      <Sequence from={awal("17.2") + 45} name="hitungan 17.2" layout="none">
        <Audio src={staticFile("wengi/penglaris/vo/093.m4a")} volume={0.22} />
      </Sequence>

      {sambung(shots).map((x, i) => (
        <Panjang key={i} f={x.f} v={x.v} dari={Math.max(0, x.dari - 12)} ke={x.ke + 12} nama={`ambien ${nama(x.f)}`} />
      ))}

      {CUE.map(([id, p, f, o], i) => {
        const x = awalShot[id];
        if (!x) return null;
        const frame = Math.max(1, Math.round((o?.lama ?? 6) * FPS));
        const v = vol(f, o?.db);
        return (
          <Sequence key={i} from={x.dari + Math.round(p * x.s.frame)} durationInFrames={frame} name={`sfx ${id} ${nama(f)}`} layout="none">
            <Audio src={staticFile(f)} startFrom={Math.round((o?.dari ?? 0) * FPS)} volume={(t) => v * interpolate(t, [0, 3, Math.max(4, frame - 10), frame + 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          </Sequence>
        );
      })}

      {/* dengung rendah: satu kali di film, 16.1-16.2 */}
      <Panjang f="horor/dengung.wav" v={0.12} dari={awal("16.1")} ke={akhir("16.2")} masuk={20} keluar={45} nama="dengung 16" />
      {/* M1 menuju puncak, mati total saat kelereng digulirkan */}
      <Panjang f="horor/musik/hantu-nada-rendah.ogg" v={0.2} dari={awal("15.1")} ke={awal("15.9")} masuk={90} keluar={4} nama="musik M1" />
      {/* M2 montase sakit */}
      <Panjang f="horor/musik/kebenaran-tersembunyi.ogg" v={0.12} dari={awal("17.1")} ke={akhir("17.8")} masuk={90} keluar={90} nama="musik M2" />
    </>
  );
};
