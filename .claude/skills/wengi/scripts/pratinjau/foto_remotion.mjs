// Banyak still sekaligus dengan Remotion ASLI (satu bundle, satu browser). Jalankan dari akar proyek yang sudah npm install.
// pakai: node foto_remotion.mjs 5,23.8,34 out/qc   (detik, dipisah koma; hasil JPEG setengah ukuran). Uji 10 Des: 33 still ±23 dtk.
// Ganti "Wengi-KebunCemara-Film" dengan id composition film.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "path";
const detik = process.argv[2].split(",").map(Number);
const keluar = process.argv[3];
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const browser = await openBrowser("chrome", { browserExecutable: "/usr/bin/google-chrome" });
const comp = await selectComposition({ serveUrl, id: "Wengi-KebunCemara-Film", puppeteerInstance: browser });
for (const d of detik) {
  const frame = Math.round(d * 30);
  await renderStill({ composition: comp, serveUrl, frame, output: `${keluar}/f${String(frame).padStart(5, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 80, puppeteerInstance: browser, scale: 0.5 });
  console.log("ok", d);
}
await browser.close({ silent: true });
