# Mengubah gambar Flow "siluet hitam di atas putih polos" jadi PNG transparan (lapis depan: pohon, pagar, kusen).
# Cara di Flow: minta objek yang sama dengan latar "isolated on a pure white background" (contoh: pohon depan Kebun Cemara).
# pakai: python -I pisah_putih.py <masuk.png/jpg> <keluar.png> [lebar tinggi]   (bawaan: ukuran asli)
import sys
from PIL import Image
import numpy as np
masuk, keluar = sys.argv[1], sys.argv[2]
g = Image.open(masuk).convert("L")
if len(sys.argv) > 4:
    g = g.resize((int(sys.argv[3]), int(sys.argv[4])), Image.LANCZOS)
a = np.asarray(g).astype(float)
alpha = np.clip((235 - a) / (235 - 30), 0, 1) * 255  # putih -> bening, hitam -> pekat, tepi lembut
rgba = np.zeros((a.shape[0], a.shape[1], 4), np.uint8)
rgba[..., :3] = 8
rgba[..., 3] = alpha.astype(np.uint8)
Image.fromarray(rgba).save(keluar)
print("ok", keluar, g.size)
