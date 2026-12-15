"""Perbesar latar dengan Real-ESRGAN (lokal, tidak mengirim apa pun ke luar).

Pakai: python -I upscale.py <gambar atau folder> [--tinggi 2160] [--keluar FOLDER] [--foto]
Hasil <nama>_4k.jpg. Folder: semua jpg/png/webp di dalamnya (tanpa subfolder), satu per satu.
Lokasi Real-ESRGAN bisa diganti lewat variabel lingkungan REALESRGAN.
Diadaptasi dari alat/upscale.py proyek animasi.
"""
import argparse
import os
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
APP = Path(os.environ.get("REALESRGAN", r"D:\projek\realesrgan\app"))
EKSTENSI = (".jpg", ".jpeg", ".png", ".webp")


def satu(masuk, a):
    folder = Path(a.keluar) if a.keluar else masuk.parent
    folder.mkdir(parents=True, exist_ok=True)
    keluar = folder / f"{masuk.stem}_4k.jpg"
    if keluar.exists():
        print("lewati (sudah ada)", keluar)
        return
    with Image.open(masuk) as im:
        asli = im.size
    if asli[1] >= a.tinggi:
        print(f"lewati {masuk.name}: sudah {asli[0]}x{asli[1]}")
        return
    model = "realesrgan-x4plus" if a.foto else "realesrgan-x4plus-anime"
    with tempfile.TemporaryDirectory() as t:
        x4 = Path(t) / "x4.png"
        subprocess.run([str(APP / "realesrgan-ncnn-vulkan.exe"), "-i", str(masuk.resolve()), "-o", str(x4),
                        "-n", model, "-s", "4", "-m", str(APP / "models")], check=True, capture_output=True)
        with Image.open(x4) as im:
            lebar = round(im.width * a.tinggi / im.height)
            im.convert("RGB").resize((lebar, a.tinggi), Image.LANCZOS).save(keluar, quality=95)
    print(f"{masuk.name} {asli[0]}x{asli[1]} -> {keluar} {lebar}x{a.tinggi}", flush=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("masuk")
    ap.add_argument("--tinggi", type=int, default=2160)
    ap.add_argument("--keluar")
    ap.add_argument("--foto", action="store_true", help="model untuk gambar realistis")
    a = ap.parse_args()
    if not (APP / "realesrgan-ncnn-vulkan.exe").exists():
        raise SystemExit(f"Real-ESRGAN tidak ada di {APP}; set variabel REALESRGAN")
    p = Path(a.masuk)
    if p.is_dir():
        for f in sorted(p.iterdir()):
            if f.suffix.lower() in EKSTENSI and not f.stem.endswith("_4k"):
                satu(f, a)
    else:
        satu(p, a)


if __name__ == "__main__":
    main()
