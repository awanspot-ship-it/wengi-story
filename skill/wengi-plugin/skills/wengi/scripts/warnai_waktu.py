# Mewarnai latar/benda gaya Flannan per waktu: abu-abu gambar dipetakan ke palet waktu (bukan warna natural).
# Disetujui user 10 Des 2026 (Kebun Cemara). Satu gambar Flow per lokasi -> semua waktu dari sini. TIDAK ADA siang.
# pakai:
#   python -I warnai_waktu.py latar.jpg keluar.jpg <waktu>            # latar (ratakan histogram sebagian)
#   python -I warnai_waktu.py benda.png keluar.png <waktu> --benda     # PNG transparan hasil potong_hijau.py (alpha dipertahankan)
# waktu: pagi | sore | magrib | malam | malam-gelap  (malam-gelap = puncak/titik kejut, mis. kebun adegan 5 & 8)
# Latar < 2546 px lebar diperbesar ke 2546x1080 (dunia 21:9); 4K dibiarkan resolusi aslinya (kode yang mengatur ukuran tampil).
import sys, cv2, numpy as np
PAL = {
    'pagi':        [(0, '#0b1a1c'), (0.35, '#2f5552'), (0.65, '#86ad9c'), (1, '#eef3d6')],  # hijau-toska pucat, dingin
    'sore':        [(0, '#1c0b06'), (0.35, '#6e2c12'), (0.65, '#c9702e'), (1, '#ffe0a8')],  # jingga tembaga
    'magrib':      [(0, '#14040e'), (0.35, '#4f1029'), (0.65, '#a8324c'), (1, '#f6b2a4')],  # merah darah-magenta
    'malam':       [(0, '#020309'), (0.40, '#121838'), (0.70, '#34407a'), (1, '#a7b2df')],  # indigo (versi "A")
    'malam-gelap': [(0, '#010206'), (0.45, '#0b0f26'), (0.75, '#243060'), (1, '#7f8dc4')],  # versi "B"
}
def peta(stops):
    xs = [p for p, _ in stops]; cs = [tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) for _, h in stops]
    lut = np.zeros((256, 3), np.uint8)
    for v in range(256):
        u = v / 255
        for k in range(len(xs) - 1):
            if xs[k] <= u <= xs[k + 1]:
                f = (u - xs[k]) / (xs[k + 1] - xs[k]); c = [cs[k][j] * (1 - f) + cs[k + 1][j] * f for j in range(3)]; break
        lut[v] = [c[2], c[1], c[0]]
    return lut
def warnai(bgr, waktu, ratakan=True):
    g0 = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    g = cv2.addWeighted(cv2.equalizeHist(g0), 0.5, g0, 0.5, 0) if ratakan else g0
    lut = peta(PAL[waktu]); return np.dstack([cv2.LUT(g, lut[:, i].copy()) for i in range(3)])
if __name__ == '__main__':
    masuk, keluar, waktu = sys.argv[1:4]; benda = '--benda' in sys.argv
    im = cv2.imread(masuk, cv2.IMREAD_UNCHANGED)
    if benda:
        cv2.imwrite(keluar, np.dstack([warnai(im[..., :3], waktu, False), im[..., 3]]))
    else:
        im = im[..., :3]
        if im.shape[1] < 2546: im = cv2.resize(im, (2546, 1080), interpolation=cv2.INTER_LANCZOS4)
        cv2.imwrite(keluar, warnai(im, waktu), [cv2.IMWRITE_JPEG_QUALITY, 92])
    print('ok', keluar)
