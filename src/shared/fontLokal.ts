import { continueRender, delayRender, staticFile } from "remotion";

// Font dari berkas lokal (public/fonts, lisensi OFL) agar render tidak bergantung pada Google Fonts.
// Nama keluarga sama dengan sebelumnya ("Anton", "Poppins"), jadi gaya CSS yang sudah ada tetap berlaku.
const sudah = new Set<string>();
const muat = (keluarga: string, berat: string, berkas: string) => {
  const kunci = `${keluarga}-${berat}`;
  if (sudah.has(kunci) || typeof FontFace === "undefined") return;
  sudah.add(kunci);
  const h = delayRender(`Memuat font ${kunci}`);
  const f = new FontFace(keluarga, `url(${staticFile(`fonts/${berkas}`)}) format("woff2")`, { weight: berat, style: "normal" });
  f.load()
    .then((ff) => {
      document.fonts.add(ff);
      continueRender(h);
    })
    .catch((e) => {
      console.error(e);
      continueRender(h);
    });
};

const BERAT_POPPINS = ["200", "400", "600", "700", "800"];

export const loadAnton = (_gaya?: string, _opsi?: unknown) => {
  muat("Anton", "400", "anton-400.woff2");
  return { fontFamily: "Anton" };
};

export const loadPoppins = (_gaya?: string, _opsi?: unknown) => {
  // semua berat dimuat sekaligus karena teks lain memakai fontWeight 600-800 secara langsung
  BERAT_POPPINS.forEach((b) => muat("Poppins", b, `poppins-${b}.woff2`));
  return { fontFamily: "Poppins" };
};
