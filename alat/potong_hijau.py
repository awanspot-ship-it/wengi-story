"""Potong latar hijau (atau magenta) jadi PNG transparan, terpangkas ke isi.
Pakai: python -I alat/potong_hijau.py masuk.jpg keluar.png [--magenta] [--pisah]
--pisah: satu lembar berisi banyak benda -> keluar_01.png, keluar_02.png, ..."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi

def kunci(rgb, magenta):
    r,g,b = rgb[...,0],rgb[...,1],rgb[...,2]
    return (np.minimum(r,b)-g) if magenta else (g-np.maximum(r,b))

def potong(im, magenta=False):
    a = np.asarray(im.convert("RGB"), dtype=np.float32)
    s = kunci(a, magenta)
    tep = np.concatenate([s[:6].ravel(), s[-6:].ravel(), s[:,:6].ravel(), s[:,-6:].ravel()])
    bg = float(np.median(tep))
    lo, hi = bg*0.30, bg*0.70            # di bawah lo = benda, di atas hi = latar
    al = 1 - np.clip((s-lo)/(hi-lo), 0, 1)
    # buang pulau kecil
    m = al > 0.5
    lab, n = ndi.label(m)
    if n:
        ukur = ndi.sum(m, lab, range(1, n+1))
        ok = np.isin(lab, [i+1 for i,u in enumerate(ukur) if u > m.size*0.0008])
        al = np.where(ndi.binary_dilation(ok, iterations=3), al, 0)
    # despill: tekan hijau (atau magenta) yang tersisa di tepi
    if magenta:
        lim = a[...,1]; a[...,0] = np.minimum(a[...,0], lim+8); a[...,2] = np.minimum(a[...,2], lim+8)
    else:
        a[...,1] = np.minimum(a[...,1], np.maximum(a[...,0], a[...,2])+6)
    out = np.dstack([np.clip(a,0,255), al*255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")

def pangkas(im):
    bb = im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()
    return im.crop(bb) if bb else im

if __name__ == "__main__":
    ar = [x for x in sys.argv[1:] if not x.startswith("--")]
    mg, pisah = "--magenta" in sys.argv, "--pisah" in sys.argv
    im = potong(Image.open(ar[0]), mg)
    if not pisah:
        r = pangkas(im); r.save(ar[1]); print(ar[1], r.size)
    else:
        al = np.asarray(im.getchannel("A")) > 40
        lab, n = ndi.label(ndi.binary_dilation(al, iterations=10))
        kot = []
        for i, sl in enumerate(ndi.find_objects(lab), 1):
            h = sl[0].stop-sl[0].start; w = sl[1].stop-sl[1].start
            if w*h > 1500: kot.append((sl[0].start, sl[1].start, sl, i))
        kot.sort(key=lambda k: (round(k[0]/150), k[1]))   # baris demi baris, kiri ke kanan
        for j,(_,_,sl,i) in enumerate(kot,1):
            c = im.copy(); mk = Image.fromarray(((lab==i)*255).astype(np.uint8))
            c.putalpha(Image.fromarray(np.minimum(np.asarray(im.getchannel("A")), np.asarray(mk)).astype(np.uint8)))
            r = pangkas(c.crop((sl[1].start, sl[0].start, sl[1].stop, sl[0].stop)))
            p = ar[1].replace(".png", f"_{j:02d}.png"); r.save(p); print(p, r.size)
