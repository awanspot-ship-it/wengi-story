# Memotong benda di latar hijau #00FF00 (hasil Flow) jadi PNG transparan, dipangkas rapat, tumpahan hijau dibuang.
# pakai: python -I potong_hijau.py masuk.jpg keluar.png
# Catatan: pakai int32 (int16 meluap -> latar hijau jadi hitam pekat, bug 10 Des).
import cv2, numpy as np, sys
im = cv2.imread(sys.argv[1]).astype(np.int32); b, g, r = im[..., 0], im[..., 1], im[..., 2]
d = g - np.maximum(r, b)                                     # dominasi hijau
a = np.clip(255 - (d - 25) * 255 // 60, 0, 255).astype(np.uint8)   # d<=25 opak, d>=85 transparan
a = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
g2 = np.minimum(g, np.maximum(r, b))
out = np.dstack([b, g2, r]).clip(0, 255).astype(np.uint8)
ys, xs = np.where(a > 8)
rgba = np.dstack([out, a])[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
cv2.imwrite(sys.argv[2], rgba); print('ok', sys.argv[2], rgba.shape[1], 'x', rgba.shape[0])
