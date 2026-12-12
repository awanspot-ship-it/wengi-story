"""Gambar garis horizon dan kotak tinggi tokoh di atas latar panorama setinggi mata.

Contoh: python cek_skala.py latar.jpg --horizon 0.46 --kaki 0.25,0.80 0.60,0.92
Nilai < 1 dibaca sebagai pecahan ukuran gambar, selain itu piksel.
"""
import argparse
from pathlib import Path

from PIL import Image, ImageDraw

FAKTOR = 1.03  # tinggi tokoh dewasa = (kaki - horizon) * FAKTOR


def piksel(nilai, ukuran):
    return nilai * ukuran if nilai < 1 else nilai


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("gambar")
    ap.add_argument("--horizon", type=float, required=True)
    ap.add_argument("--kaki", nargs="+", required=True, metavar="X,Y")
    ap.add_argument("--keluar")
    a = ap.parse_args()

    img = Image.open(a.gambar).convert("RGB")
    w, h = img.size
    d = ImageDraw.Draw(img)
    tebal = max(2, w // 640)
    hz = piksel(a.horizon, h)
    d.line([(0, hz), (w, hz)], fill=(0, 255, 255), width=tebal)

    for titik in a.kaki:
        x, y = (float(v) for v in titik.split(","))
        x, y = piksel(x, w), piksel(y, h)
        if y <= hz:
            print(f"lewati {titik}: kaki harus di bawah horizon")
            continue
        tinggi = (y - hz) * FAKTOR
        lebar = tinggi * 0.28
        d.rectangle([x - lebar / 2, y - tinggi, x + lebar / 2, y], outline=(255, 60, 60), width=tebal)
        d.line([(x - lebar, y), (x + lebar, y)], fill=(255, 60, 60), width=tebal)
        print(f"kaki ({x:.0f},{y:.0f}) tinggi tokoh {tinggi:.0f} px")

    asal = Path(a.gambar)
    keluar = Path(a.keluar) if a.keluar else asal.with_name(asal.stem + "_garis.jpg")
    img.save(keluar, quality=90)
    print("tersimpan", keluar)


if __name__ == "__main__":
    main()
