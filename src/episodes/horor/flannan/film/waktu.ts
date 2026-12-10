import { getStaticFiles, staticFile } from "remotion";
import { Garis, susun as susun5, NASKAH as NASKAH5 } from "../waktu5";
import { kataDi } from "./kata";
import { Baris, NASKAH } from "./naskah";

// Garis waktu film utuh. Lama shot mengikuti rekaman; baris tanpa rekaman diperkirakan dari jumlah kata.
// Rekaman: public/wengi/flannan/vo/NN.wav. Taruh berkas, muat ulang Studio.

export type Suara = { durasi: number; berkas?: string };
export type Daftar = Record<number, Suara>;
export type Waktu = { a: number; b: number; berkas?: string };

export const cariSuara = (no: number) => {
  const ada = getStaticFiles().map((f) => f.name.replace(/\\/g, "/"));
  return [`wengi/flannan/vo/${no}.wav`].find((n) => ada.includes(n));
};

const panjang = (berkas: string) =>
  new Promise<number>((ok, gagal) => {
    const a = new Audio();
    a.preload = "metadata";
    a.onloadedmetadata = () => ok(a.duration);
    a.onerror = () => gagal(new Error(`Tidak bisa membaca ${berkas}`));
    a.src = staticFile(berkas);
  });

const perkiraan = (b: Baris) => 0.45 + b.teks.split(/\s+/).length / 2.2 + (b.jedaTengah ?? 0);

export const SUARA_SEMENTARA: Daftar = Object.fromEntries(NASKAH.map((b) => [b.no, { durasi: perkiraan(b) }]));

export const ukurSuara = async (): Promise<Daftar> =>
  Object.fromEntries(
    await Promise.all(
      NASKAH.map(async (b) => {
        const berkas = cariSuara(b.no);
        return [b.no, berkas ? { durasi: await panjang(berkas), berkas } : { durasi: perkiraan(b) }] as const;
      }),
    ),
  );

export type Masuk = "cut" | "hitam" | "kabut" | "depan";
type Rencana = { id: string; baris?: number[]; awal?: number; ekor?: number; min?: number; masuk?: Masuk };

const r = (id: string, baris: number[] = [], opsi: Omit<Rencana, "id" | "baris"> = {}): Rencana => ({ id, baris, ...opsi });

// urutan sesuai out/flannan/shot.md; "A5" = seluruh adegan 5 (hasil uji, dipakai apa adanya)
const RENCANA: Rencana[] = [
  r("1.1", [1], { awal: 0.4 }),
  r("1.2", [2], { min: 8 }),
  r("1.3", [3]),
  r("1.4", [4]),
  r("2.1", [], { min: 3.5, masuk: "kabut" }),
  r("2.2", [5, 6, 7, 8, 9, 10]),
  r("2.3", [11]),
  r("2.4", [12, 13, 14]),
  r("2.5", [15], { ekor: 1.6 }),
  r("2.6", [16], { min: 6 }),
  r("2.7", [17, 18, 19], { ekor: 1.2 }),
  r("3.1", [20], { awal: 1.2, ekor: 2.6, masuk: "depan" }),
  r("3.2", [21]),
  r("3.3", [22]),
  r("3.4", [23]),
  r("3.5", [24]),
  r("3.6", [25]),
  r("3.7", [26]),
  r("3.8", [27]),
  r("3.9", [28, 29]),
  r("3.10", [30], { awal: 1.2 }),
  r("3.11", [31], { awal: 1 }),
  r("3.12", [32]),
  r("3.13", [33]),
  r("4.1", [34], { awal: 1, masuk: "kabut" }),
  r("4.2", [35, 36]),
  r("4.3", [37]),
  r("4.4", [38]),
  r("4.5", [39, 40, 41]),
  r("4.6", [42, 43, 44]),
  r("A5"),
  r("6.1", [58], { awal: 1.5, masuk: "kabut" }),
  r("6.2", [59]),
  r("6.3", [60]),
  r("6.4", [61, 62, 63], { awal: 1.2 }),
  r("6.5", [64, 65]),
  r("6.6", [66, 67, 68]),
  r("6.7", [69]),
  r("7.1", [70], { awal: 1.5, masuk: "depan" }),
  r("7.2", [71]),
  r("7.3", [72]),
  r("7.4", [73]),
  r("7.5"),
  r("7.6", [74]),
  r("7.7", [75, 76]),
  r("7.8", [77]),
  r("7.9", [78, 79]),
  r("7.10", [80]),
  r("7.11", [81], { ekor: 1 }),
  r("7.12", [82]),
  r("7.13", [83]),
  r("7.14", [84, 85, 86, 87], { ekor: 2 }),
  r("8.1", [88], { awal: 1.5, masuk: "hitam" }),
  r("8.2", [89, 90, 91, 92]),
  r("8.3", [93]),
  r("8.4", [94, 95]),
  r("8.5", [96], { ekor: 0.8 }),
  r("9.1", [97], { awal: 1.5, masuk: "hitam" }),
  r("9.2", [98]),
  r("9.3", [99]),
  r("9.4", [], { min: 4 }),
  r("9.5", [100], { ekor: 3.5 }),
];

export type Shot = { id: string; a: number; b: number; masuk: Masuk };

export const susunFilm = (suara: Daftar) => {
  const w: Record<number, Waktu> = {};
  const shots: Shot[] = [];
  let t = 0;
  let a5: { a: number; b: number; G: Garis } | undefined;

  for (const p of RENCANA) {
    const a = t;
    if (p.id === "A5") {
      const G = susun5(NASKAH5.map((b) => suara[b.no]));
      NASKAH5.forEach((b) => (w[b.no] = { ...G.w[b.no], a: a + G.w[b.no].a, b: a + G.w[b.no].b }));
      t = a + G.total;
      a5 = { a, b: t, G };
      shots.push({ id: "A5", a, b: t, masuk: "hitam" });
      continue;
    }
    t += p.awal ?? 0.3;
    for (const no of p.baris ?? []) {
      const b = NASKAH[no - 1];
      const s = suara[no];
      t += b.jedaAwal ?? 0;
      w[no] = { a: t, b: t + s.durasi, berkas: s.berkas };
      t += s.durasi + (b.jeda ?? (s.durasi < 1.4 ? 0.8 : 0.45));
    }
    t += p.ekor ?? 0;
    t = Math.max(t, a + (p.min ?? 0));
    shots.push({ id: p.id, a, b: t, masuk: p.masuk ?? "cut" });
  }

  // baris 73 dibagi dua: shot 7.5 mulai pada "Di balik gerbang" (bagian akhir kalimat)
  const i4 = shots.findIndex((s) => s.id === "7.4");
  const potong = w[73].a + (w[73].berkas ? kataDi(73, "balik", 7.25) - 0.35 : (w[73].b - w[73].a) * 0.84);
  shots[i4 + 1].a = potong;
  shots[i4 + 1].b = Math.max(shots[i4 + 1].b, shots[i4].b);
  const geser = shots[i4 + 1].b - shots[i4].b;
  shots[i4].b = potong;
  // geser sisa shot bila 7.5 memanjang (tidak terjadi dalam keadaan normal)
  if (geser > 0.001) for (let j = i4 + 2; j < shots.length; j++) { shots[j].a += geser; shots[j].b += geser; }

  return { w, shots, total: t, a5: a5! };
};

export type Film = ReturnType<typeof susunFilm>;
