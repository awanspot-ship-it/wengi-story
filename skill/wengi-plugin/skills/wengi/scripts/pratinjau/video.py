# Video pratinjau TANPA Remotion Studio (tanpa suara): semua frame dipotret lalu dirakit ffmpeg.
# pakai: python -I video.py <akar_proyek> <berkas.tsx> <Komponen> <jumlah_frame> <keluar.mp4> [fps=30] [lebar=1280]
import sys, os, subprocess
from playwright.sync_api import sync_playwright
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from foto import bundel, server, halaman, tunggu_gambar, MAIN
proyek, modul, komp, n, keluar = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5]
fps = sys.argv[6] if len(sys.argv) > 6 else "30"
lebar = int(sys.argv[7]) if len(sys.argv) > 7 else 1280
bundel(proyek, modul, komp, os.path.join(proyek, "_pratinjau.js"), MAIN)
srv = server(proyek, 8766)
ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", fps, "-c:v", "mjpeg", "-i", "-",
                       "-vf", f"scale={lebar}:-2", "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p", "-movflags", "+faststart", keluar], stdin=subprocess.PIPE)
with sync_playwright() as pw:
    b, pg, err = halaman(pw, proyek, 8766)
    for f in range(n):
        pg.evaluate(f"window.gambar({f})"); tunggu_gambar(pg)
        ff.stdin.write(pg.screenshot(type="jpeg", quality=88))
    b.close()
ff.stdin.close(); ff.wait(); srv.shutdown()
for x in ["_pratinjau.js", "_pratinjau.html"]:
    os.remove(os.path.join(proyek, x))
print("galat halaman:", err[:3] if err else "tidak ada", "| frame:", n)
