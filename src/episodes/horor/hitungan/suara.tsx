import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { SUSUNAN, Waktu } from "./waktu";

// Milik tim Suara: SFX, ambien, musik, gema, dan volume diatur di sini.
// Semua waktu menempel ke nomor shot / baris, jadi ikut bergeser saat rekaman masuk.
// Volume baru ditata dari angka ukur, BELUM dinilai telinga.
const FPS = 30;
const VOL_VO = 0.65;
const f = (d: number) => Math.round(d * FPS);
const URUT = SUSUNAN.map(([id]) => id);

// panjang berkas panjang (detik), untuk menyambung tanpa loop
const PANJANG: Record<string, number> = {
  "ambien/api/api-unggun.mp3": 60,
  "ambien/angin/angin-semak.mp3": 180,
  "ambien/angin/siulan.mp3": 105,
  "ambien/malam/jangkrik-malam.mp3": 299,
  "ambien/pagi/burung-pagi.mp3": 245,
  "ambien/hutan/hutan-siang.mp3": 225,
  "sfx/langkah/langkah-kerikil.wav": 23,
};

type Titik = [number, number]; // [detik film, volume]

// garis volume antar titik
const di = (garis: Titik[], t: number) => {
  if (t <= garis[0][0]) return garis[0][1];
  for (let i = 1; i < garis.length; i++) {
    const [b, vb] = garis[i];
    if (t <= b) {
      const [a, va] = garis[i - 1];
      return b === a ? vb : va + ((vb - va) * (t - a)) / (b - a);
    }
  }
  return garis[garis.length - 1][1];
};

// putar satu berkas mengikuti garis volume; berkas disambung (crossfade 2 dtk) bila rentangnya lebih panjang
const Panjang: React.FC<{ berkas: string; garis: Titik[]; mulaiDi?: number }> = ({ berkas, garis, mulaiDi = 0 }) => {
  const dur = PANJANG[berkas];
  const X = 2;
  const awal = garis[0][0];
  const akhir = garis[garis.length - 1][0];
  const potongan: { a: number; b: number; dari: number }[] = [];
  let a = awal;
  let dari = mulaiDi % dur;
  while (a < akhir - 0.05) {
    if (dur - dari < 8) dari = 0;
    const b = Math.min(akhir, a + dur - dari - 0.3);
    potongan.push({ a, b, dari });
    if (b >= akhir) break;
    dari = 0;
    a = b - X;
  }
  return (
    <>
      {potongan.map((p, i) => (
        <Sequence key={i} from={f(p.a)} durationInFrames={Math.max(1, f(p.b - p.a))} layout="none">
          <Audio
            src={staticFile(`audio/${berkas}`)}
            trimBefore={f(p.dari)}
            volume={(fr) => {
              const t = p.a + fr / FPS;
              const masuk = i === 0 ? 1 : Math.min(1, (t - p.a) / X);
              const keluar = i === potongan.length - 1 ? 1 : Math.min(1, (p.b - t) / X);
              return di(garis, t) * Math.max(0, Math.min(masuk, keluar));
            }}
          />
        </Sequence>
      ))}
    </>
  );
};

// ambien: volume per shot; peralihan landai 1,5 dtk. "putus" = berhenti mendadak di detik itu.
const Ambien: React.FC<{ waktu: Waktu; berkas: string; per: Record<string, number>; putus?: number[]; mulaiDi?: number }> = ({ waktu, berkas, per, putus = [], mulaiDi = 0 }) => {
  const L = 0.75;
  const kelompok: string[][] = [];
  URUT.forEach((id, i) => {
    if (!per[id]) return;
    if (i > 0 && per[URUT[i - 1]]) kelompok[kelompok.length - 1].push(id);
    else kelompok.push([id]);
  });
  let terpakai = mulaiDi;
  return (
    <>
      {kelompok.map((ids) => {
        const garis: Titik[] = [];
        const a0 = waktu.shot[ids[0]].a;
        garis.push([Math.max(0, a0 - L), 0], [a0 + L, per[ids[0]]]);
        for (let i = 1; i < ids.length; i++) {
          const batas = waktu.shot[ids[i]].a;
          garis.push([batas - L, per[ids[i - 1]]], [batas + L, per[ids[i]]]);
        }
        const z = waktu.shot[ids[ids.length - 1]].b;
        const v = per[ids[ids.length - 1]];
        garis.push([z - L, v], [Math.min(waktu.total, z + L), 0]);
        let jadi = garis;
        putus.forEach((p) => {
          if (p > garis[0][0] && p < garis[garis.length - 1][0] + 0.8) {
            jadi = [...garis.filter(([t]) => t < p - 0.12), [p - 0.12, di(garis, p - 0.12)], [p, 0]];
          }
        });
        const dari = terpakai;
        terpakai += jadi[jadi.length - 1][0] - jadi[0][0] + 3;
        return <Panjang key={ids[0]} berkas={berkas} garis={jadi} mulaiDi={dari} />;
      })}
    </>
  );
};

// SFX pendek pada detik tertentu; dari = potong awal berkas, lama = panjang yang diputar
const Bunyi: React.FC<{ berkas: string; pada: number; vol?: number; dari?: number; lama?: number }> = ({ berkas, pada, vol = 0.8, dari = 0, lama }) => (
  <Sequence from={f(pada)} durationInFrames={lama ? Math.max(1, f(lama)) : undefined} layout="none">
    <Audio
      src={staticFile(`audio/sfx/${berkas}.wav`)}
      trimBefore={f(dari)}
      volume={lama ? (fr) => vol * Math.max(0, Math.min(1, (fr + 1) / 4, (f(lama) - fr) / 12)) : vol}
    />
  </Sequence>
);

export const Suara: React.FC<{ waktu: Waktu }> = ({ waktu }) => {
  const s = (id: string) => waktu.shot[id].a; // detik awal shot
  const z = (id: string) => waktu.shot[id].b;
  const b = (no: number) => waktu.baris[no];

  // langkah: [dari detik, sampai detik, volume]
  const LANGKAH: [number, number, number][] = [
    [s("1.1"), s("1.1") + 6.2, 0.45],
    [s("1.6") + 0.8, z("1.6"), 0.4],
    [s("2.1"), z("2.3"), 0.5],
    [s("2.6") + 0.9, z("2.6"), 0.5],
    [s("3.1"), s("3.1") + 5, 0.6],
    [s("9.1"), s("9.1") + 3.4, 0.55],
    [s("10.4"), s("10.4") + 2.4, 0.7],
    [s("10.8") + 0.8, s("10.8") + 2.8, 0.6],
    [s("11.1"), z("11.1"), 0.55],
    [s("7.1"), s("7.1") + 3.4, 0.6], // punggungan
    [s("7.2"), z("7.2"), 0.55],
    [s("8.2"), z("8.2"), 0.55],
  ];

  // Sari menulis (1.3), kerikil diserahkan ke Tarno (1.2): ikut hitungan di adegan1.tsx
  const kumpul = b(12).b + 0.4;
  const serah = [0, 1, 2, 3].map((i) => kumpul + i * 1.05 + (i === 3 ? 0.35 : 0) + 0.6);

  // 5.5: satu tik tiap bayangan pindah menunjuk (periode 1,1 dtk) sampai Tarno menoleh
  const tunjuk: number[] = [];
  for (let t = s("5.5") + 1.1; t < b(61).a + 0.3; t += 1.1) tunjuk.push(t);

  return (
    <>
      {/* ---------- dialog ---------- */}
      {Object.entries(waktu.baris).map(([no, x]) =>
        x.berkas ? (
          <Sequence key={no} from={f(x.a)} layout="none">
            <Audio src={staticFile(x.berkas)} volume={VOL_VO} />
          </Sequence>
        ) : null,
      )}

      {/* ---------- ambien ---------- */}
      <Ambien waktu={waktu} berkas="ambien/api/api-unggun.mp3" per={{
        "4.1": 0.55, "4.2": 0.55, "4.3": 0.5, "4.4": 0.5, "4.5": 0.25,
        "5.1": 0.12, "5.2": 0.12, "5.3": 0.12, "5.4": 0.1, "6.1": 0.1, "10.8": 0.14,
      }} />
      <Ambien waktu={waktu} berkas="ambien/angin/angin-semak.mp3" per={{
        "0.1": 0.3, "0.2": 0.3, "0.3": 0.3, "0.4": 0.3, "0.5": 0.3,
        "2.0": 0.12, "2.5": 0.25,
        "3.1": 0.45, "3.2": 0.4, "3.3": 0.35, "3.4": 0.35, "3.5": 0.35, "3.6": 0.4,
        "4.1": 0.25, "4.2": 0.2, "4.3": 0.12, "4.4": 0.2, "4.5": 0.2,
        "5.1": 0.25, "5.2": 0.25, "5.3": 0.2, "5.4": 0.2, "5.5": 0.2, "5.6": 0.12,
        "6.1": 0.35, "6.2": 0.35, "6.3": 0.2, "6.4": 0.06, "6.5": 0.3, "6.6": 0.4,
        "9.1": 0.4, "9.2": 0.3, "9.3": 0.35, "9.4": 0.18, "9.5": 0.3,
        "10.1": 0.3, "10.2": 0.06, "10.3": 0.35, "10.4": 0.35, "10.5": 0.25, "10.6": 0.07, "10.7": 0.25, "10.8": 0.25,
        "11.1": 0.3, "11.2": 0.25,
        "12.1": 0.2, "12.2": 0.16, "12.3": 0.1, "12.4": 0.25,
      }} />
      <Ambien waktu={waktu} berkas="ambien/malam/jangkrik-malam.mp3" putus={[b(59).a + (b(59).b - b(59).a) * 0.45, s("12.3")]} per={{
        "3.4": 0.2, "3.5": 0.35, "3.6": 0.15,
        "4.1": 0.5, "4.2": 0.45, "4.3": 0.2, "4.4": 0.35, "4.5": 0.35,
        "5.1": 0.5, "5.2": 0.45, "5.3": 0.45, "5.4": 0.45,
        "12.1": 0.4, "12.2": 0.25,
      }} />
      <Ambien waktu={waktu} berkas="ambien/pagi/burung-pagi.mp3" per={{
        "0.5": 0.1, "1.1": 0.55, "1.2": 0.4, "1.3": 0.35, "1.4": 0.45, "1.5": 0.4, "1.6": 0.4, "11.3": 0.5,
      }} />
      <Ambien waktu={waktu} berkas="ambien/hutan/hutan-siang.mp3" mulaiDi={5} per={{
        "2.0": 0.4, "2.1": 0.55, "2.2": 0.55, "2.3": 0.5, "2.4": 0.3, "2.6": 0.4,
      }} />
      <Ambien waktu={waktu} berkas="ambien/angin/siulan.mp3" per={{
        "7.1": 0.45, "7.2": 0.4, "7.3": 0.05, "7.4": 0.4, "7.5": 0.45, "7.6": 0.45, "8.1": 0.35, "8.2": 0.4,
      }} />

      {/* ---------- langkah ---------- */}
      {LANGKAH.map(([a, c, v], i) => (
        <Panjang key={i} berkas="sfx/langkah/langkah-kerikil.wav" mulaiDi={(i * 5.3) % 14} garis={[[a, 0], [a + 0.2, v], [c - 0.45, v], [c, 0]]} />
      ))}

      {/* ---------- kerikil ---------- */}
      {/* adegan 0 (fajar): kerikil di telapak Tarno, lalu satu tik tanda Mbah Cacah */}
      <Bunyi berkas="batu/batu-genggam" pada={s("0.1") + 0.2} vol={0.7} />
      <Bunyi berkas="batu/batu-tik" pada={s("0.2") + 0.6} vol={0.6} />
      {[0, 1, 2].map((i) => (
        <Bunyi key={i} berkas="batu/batu-pungut" pada={b(9).a + 1.9 + i * 0.35} vol={0.6 - i * 0.08} />
      ))}
      <Bunyi berkas="batu/batu-pungut" pada={b(12).a - 0.3} vol={0.7} />
      {serah.map((t, i) => (
        <Bunyi key={i} berkas="batu/batu-jatuh" pada={t} vol={0.6} />
      ))}
      <Bunyi berkas="batu/batu-genggam" pada={s("3.4") + 0.3} vol={0.7} />
      {/* 3.6: lima kali, jarak sama, sesudah baris 39 */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Bunyi key={i} berkas="batu/batu-tik" pada={b(39).b + 0.2 + i * 0.65} vol={0.7} />
      ))}
      {tunjuk.map((t, i) => (
        <Bunyi key={i} berkas="batu/batu-tik" pada={t} vol={0.65} />
      ))}
      <Bunyi berkas="batu/batu-tik" pada={b(63).b + 0.5} vol={1} />
      <Bunyi berkas="batu/batu-tik" pada={s("6.6") + 0.1} vol={0.7} />
      <Bunyi berkas="batu/batu-tik" pada={s("7.5") + 0.8} vol={0.85} />
      <Bunyi berkas="batu/batu-genggam" pada={s("8.1") + 2.5} vol={0.7} />
      {/* 9.2: tiga kerikil mendarat ~0,4 dtk sesudah tiap nama di baris 93 (nama di +0, +1,8, +3,5) */}
      {[0.4, 2.2, 3.9].map((k) => (
        <Bunyi key={k} berkas="batu/batu-tik" pada={b(93).a + k - 0.05} vol={0.75} />
      ))}
      <Bunyi berkas="batu/batu-jatuh" pada={s("10.5") + 0.85} vol={0.95} />
      <Bunyi berkas="batu/batu-tik" pada={s("11.2") + 3.35} vol={0.35} />
      <Bunyi berkas="batu/batu-tik" pada={s("12.3")} vol={0.9} />

      {/* ---------- benda ---------- */}
      <Bunyi berkas="kertas/pensil-tulis" pada={s("1.3") + 0.4} lama={2.9} vol={0.8} />
      <Bunyi berkas="kamera/kamera-klik" pada={s("1.5") + 0.33} vol={0.8} />
      <Bunyi berkas="kamera/kamera-putar" pada={s("1.5") + 0.62} vol={0.7} />
      <Bunyi berkas="benda/gelas-seng-letak" pada={s("3.3")} vol={0.55} />
      <Bunyi berkas="air/air-tuang" pada={s("3.3") + 0.25} vol={0.75} />
      {[2.0, 2.55, 3.1].map((k) => (
        <Bunyi key={k} berkas="benda/gelas-seng-letak" pada={s("3.3") + k} vol={0.25} />
      ))}
      <Bunyi berkas="kain/ritsleting" pada={s("5.2") + 0.15} vol={0.6} />
      <Bunyi berkas="kain/ritsleting" pada={s("6.1") + 1.7} vol={0.75} />
      {/* sakelar-klik: klik pertama ada di 0,8 dtk berkas */}
      <Bunyi berkas="benda/sakelar-klik" pada={s("6.1") + 2.9} dari={0.77} lama={0.6} vol={0.9} />
      <Bunyi berkas="benda/sakelar-klik" pada={s("7.1") + 0.1} dari={0.77} lama={0.6} vol={0.7} />
      <Bunyi berkas="langkah/lari-rumput" pada={b(76).b + 0.2} dari={1} lama={2.8} vol={0.85} />
      <Bunyi berkas="benda/senter-jatuh" pada={b(76).b + 0.4} vol={0.7} />
      <Bunyi berkas="kertas/kertas-tarik" pada={s("10.1") + 0.1} vol={0.7} />
      {/* halaman-buku: balikan pertama di 1,5 dtk berkas */}
      <Bunyi berkas="kertas/halaman-buku" pada={s("11.3") + 0.5} dari={1.45} lama={1.6} vol={0.75} />
      <Bunyi berkas="benda/kursi-bambu-derit" pada={s("12.1") + 1.2} vol={0.55} />
      <Bunyi berkas="benda/kursi-bambu-derit" pada={s("12.4") + 0.8} vol={0.4} />
    </>
  );
};
