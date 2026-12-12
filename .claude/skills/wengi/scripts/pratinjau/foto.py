# Pratinjau TANPA Remotion Studio: memotret frame komponen adegan di Chrome tanpa layar (ringan, tanpa suara).
# Untuk cek cepat dan lembar kontak QC; render final dan cek suara tetap di Remotion asli.
# Syarat: python + playwright, Chrome/Chromium, esbuild (node_modules proyek atau global).
# Komponen yang diuji harus mengekspor `Pratinjau` (atau sebut namanya) dan hanya memakai API Remotion yang ada di remotion-tiruan.tsx.
# pakai: python -I foto.py <akar_proyek> <berkas.tsx> <Komponen> <awalan_keluar> f1 f2 ...
#   gambar dari staticFile() dibaca dari <akar_proyek>/public/
# variabel lingkungan opsional: ESBUILD (jalur esbuild), CHROME (jalur chrome), NODE_PATH (folder node_modules berisi react & react-dom)
import sys, subprocess, os, http.server, threading, functools, shutil
from playwright.sync_api import sync_playwright

def esbuild(proyek):
    for c in [os.environ.get("ESBUILD"), os.path.join(proyek, "node_modules", ".bin", "esbuild.cmd" if os.name == "nt" else "esbuild"), shutil.which("esbuild"), "/opt/npm-tools/node_modules/.bin/esbuild"]:
        if c and os.path.exists(c): return c
    sys.exit("esbuild tidak ditemukan: set ESBUILD")

def chrome():
    for c in [os.environ.get("CHROME"), "/usr/bin/google-chrome", r"C:\Program Files\Google\Chrome\Application\chrome.exe"]:
        if c and os.path.exists(c): return c
    return None  # pakai chromium bawaan playwright

def bundel(proyek, modul, komp, keluar_js, main_src):
    alat = os.path.dirname(os.path.abspath(__file__))
    tmp = os.path.join(proyek, "_pratinjau_main.tsx")
    open(tmp, "w").write(main_src.replace("MODUL", os.path.abspath(modul).replace("\\", "/")).replace("KOMPONEN", komp))
    env = {**os.environ, "NODE_PATH": os.environ.get("NODE_PATH", os.path.join(proyek, "node_modules") + os.pathsep + "/opt/npm-tools/node_modules")}
    r = subprocess.run([esbuild(proyek), tmp, "--bundle", "--outfile=" + keluar_js, "--alias:remotion=" + os.path.join(alat, "remotion-tiruan.tsx"),
                        "--jsx=automatic", "--loader:.tsx=tsx", '--define:process.env.NODE_ENV="production"', "--log-level=warning"], capture_output=True, text=True, env=env)
    os.remove(tmp)
    if r.returncode: sys.exit(r.stdout + r.stderr)

MAIN = '''import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
// @ts-ignore
import * as M from "MODUL";
declare const window: any;
const K = (M as any)["KOMPONEN"];
const root = createRoot(document.getElementById("r")!);
window.gambar = (f: number) => { window.__FRAME = f; flushSync(() => root.render(<div style={{ position: "relative", width: 1920, height: 1080, background: "#000" }}><K key={f} /></div>)); };
window.gambar(0);
'''

def server(proyek, port):
    class Diam(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    H = functools.partial(Diam, directory=proyek)
    s = http.server.ThreadingHTTPServer(("127.0.0.1", port), H); threading.Thread(target=s.serve_forever, daemon=True).start(); return s

def halaman(pw, proyek, port):
    open(os.path.join(proyek, "_pratinjau.html"), "w").write('<html><body style="margin:0;background:#000"><div id="r"></div><script src="/_pratinjau.js"></script></body></html>')
    b = pw.chromium.launch(executable_path=chrome(), args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    err = []; pg.on("pageerror", lambda e: err.append(str(e)))
    pg.goto(f"http://127.0.0.1:{port}/_pratinjau.html"); pg.wait_for_load_state("networkidle"); pg.wait_for_timeout(300)
    return b, pg, err

def tunggu_gambar(pg):
    # tiruan delayRender: tunggu semua <img> selesai dimuat sebelum memotret
    pg.wait_for_function("Array.from(document.images).every(i => i.complete)", timeout=15000)

if __name__ == "__main__":
    proyek, modul, komp, keluar = sys.argv[1:5]; frames = [int(f) for f in sys.argv[5:]]
    bundel(proyek, modul, komp, os.path.join(proyek, "_pratinjau.js"), MAIN)
    srv = server(proyek, 8765)
    with sync_playwright() as pw:
        b, pg, err = halaman(pw, proyek, 8765)
        for f in frames:
            pg.evaluate(f"window.gambar({f})"); tunggu_gambar(pg)
            pg.screenshot(path=f"{keluar}{f}.png")
        b.close()
    srv.shutdown()
    for n in ["_pratinjau.js", "_pratinjau.html"]:
        os.remove(os.path.join(proyek, n))
    print("galat halaman:", err[:3] if err else "tidak ada")
