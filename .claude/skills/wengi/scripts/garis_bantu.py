"""Garis bantu perspektif + sketsa tata letak untuk latar dunia WENGI (siluet).

Menghasilkan:
  garis-bantu-perspektif.png  -> untuk kamu & produksi (ada label, zona, bingkai zoom, skala tokoh)
  sketsa-tata-letak-flow.png  -> dilampirkan ke Flow (tanpa teks, hanya bentuk & nilai gelap-terang)

Ubah angka di bagian PENGATURAN lalu jalankan: python garis_bantu.py
"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont

# ===== PENGATURAN =====
W, H = 3360, 1440            # 21:9 (cukup untuk zoom 2x ke bingkai 16:9)
HORIZON = 0.44               # posisi garis horizon (proporsi tinggi)
VP_X = 0.50                  # titik hilang (proporsi lebar) -> rumah juragan di tengah
ZONA = [                     # (nama, pusat x dalam proporsi lebar)
    ("Hutan bambu + jalan setapak", 0.10),
    ("Sawah + gubuk", 0.30),
    ("Rumah juragan (joglo)", 0.50),
    ("Rumah warga + pos ronda", 0.70),
    ("Makam desa", 0.90),
]
ZOOM = 2.0                   # pembesaran tiap adegan
TINGGI_KAMERA = 1.6          # meter (setinggi mata), tokoh dewasa ~1.65 m
# ======================

hy = int(H * HORIZON)
vx = int(W * VP_X)


def font(size):
    for p in ["C:/Windows/Fonts/arialbd.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
              "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"]:
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            pass
    return ImageFont.load_default()


def garis_putus(d, a, b, warna, lebar=3, seg=24):
    (x1, y1), (x2, y2) = a, b
    panjang = max(abs(x2 - x1), abs(y2 - y1))
    n = max(1, panjang // seg)
    for i in range(0, n, 2):
        t1, t2 = i / n, min(1, (i + 1) / n)
        d.line([(x1 + (x2 - x1) * t1, y1 + (y2 - y1) * t1),
                (x1 + (x2 - x1) * t2, y1 + (y2 - y1) * t2)], fill=warna, width=lebar)


def siluet_orang(d, x, kaki_y, tinggi, warna):
    """Siluet manusia sederhana, kaki di kaki_y."""
    k = tinggi / 10
    d.ellipse([x - 0.8 * k, kaki_y - tinggi, x + 0.8 * k, kaki_y - tinggi + 1.7 * k], fill=warna)
    d.polygon([(x - 1.4 * k, kaki_y - tinggi + 1.9 * k), (x + 1.4 * k, kaki_y - tinggi + 1.9 * k),
               (x + 1.1 * k, kaki_y - 4.5 * k), (x + 0.9 * k, kaki_y), (x - 0.9 * k, kaki_y),
               (x - 1.1 * k, kaki_y - 4.5 * k)], fill=warna)


# ---------- 1. GARIS BANTU (untuk produksi) ----------
img = Image.new("RGB", (W, H), (24, 28, 48))
d = ImageDraw.Draw(img)
d.rectangle([0, hy, W, H], fill=(16, 18, 30))

# sinar perspektif dari titik hilang ke tepi bawah & samping
for i in range(-20, 21):
    d.line([(vx, hy), (vx + i * W / 12, H)], fill=(70, 80, 120), width=2)
for yy in [hy + 40, hy + 120, hy + 240]:
    d.line([(vx, hy), (0, yy)], fill=(70, 80, 120), width=2)
    d.line([(vx, hy), (W, yy)], fill=(70, 80, 120), width=2)

# garis kedalaman tanah (rapat di jauh, renggang di dekat)
jarak = 1.0
while True:
    y = hy + (H - hy) * (1 / jarak) * 0.12
    if y > H:
        break
    d.line([(0, y), (W, y)], fill=(55, 62, 95), width=2)
    jarak *= 0.62
    if jarak < 0.05:
        break

# horizon & titik hilang
d.line([(0, hy), (W, hy)], fill=(255, 190, 80), width=5)
d.ellipse([vx - 14, hy - 14, vx + 14, hy + 14], outline=(255, 190, 80), width=5)
f_kecil, f_sedang, f_besar = font(30), font(38), font(48)
d.text((30, hy - 50), "HORIZON = setinggi mata kamera", font=f_sedang, fill=(255, 190, 80))
d.text((vx + 24, hy - 52), "titik hilang", font=f_kecil, fill=(255, 190, 80))

# zona + bingkai zoom 16:9
bh = int(H / ZOOM)
bw = int(bh * 16 / 9)
warna_zona = [(120, 200, 140), (120, 180, 230), (255, 120, 120), (200, 150, 255), (230, 230, 120)]
for idx, ((nama, px), wz) in enumerate(zip(ZONA, warna_zona)):
    cx = int(W * px)
    x1 = max(0, min(W - bw, cx - bw // 2))
    y1 = max(0, min(H - bh, hy - int(bh * 0.45)))
    for a, b in [((x1, y1), (x1 + bw, y1)), ((x1 + bw, y1), (x1 + bw, y1 + bh)),
                 ((x1 + bw, y1 + bh), (x1, y1 + bh)), ((x1, y1 + bh), (x1, y1))]:
        garis_putus(d, a, b, wz, 4)
    lw = d.textlength(nama, font=f_kecil)
    d.text((cx - lw / 2, y1 - 50 - (idx % 2) * 44), nama, font=f_kecil, fill=wz)
    d.line([(cx, hy - 30), (cx, hy + 30)], fill=wz, width=6)

# skala tokoh: kepala tokoh dewasa selalu menyentuh horizon (kamera setinggi mata)
for i, kaki in enumerate([hy + 60, hy + 160, hy + 330, hy + 560, H - 130]):
    tinggi = (kaki - hy) * (1.65 / TINGGI_KAMERA)
    x = int(W * 0.18) + i * int(W * 0.16)
    siluet_orang(d, x, kaki, tinggi, (235, 235, 245))
    d.text((x + tinggi * 0.18 + 10, kaki - 40), f"{int(tinggi)} px", font=f_kecil, fill=(235, 235, 245))

d.rectangle([0, H - 120, W, H], fill=(0, 0, 0))
d.text((30, H - 105), f"Bingkai putus-putus = layar 16:9 saat zoom {ZOOM:g}x.  "
       "Siluet putih: kepala orang dewasa selalu di garis horizon, makin dekat makin besar.",
       font=f_sedang, fill=(230, 230, 230))
d.text((30, 20), "GARIS BANTU PERSPEKTIF - dunia WENGI (21:9)", font=f_besar, fill=(255, 255, 255))
img.save("garis-bantu-perspektif.png")

# ---------- 2. SKETSA TATA LETAK (lampiran Flow, tanpa teks) ----------
s = Image.new("RGB", (W, H))
sd = ImageDraw.Draw(s)
for y in range(hy):  # langit gradasi indigo
    t = y / hy
    sd.line([(0, y), (W, y)], fill=(int(20 + 25 * t), int(24 + 30 * t), int(60 + 40 * t)))
sd.ellipse([int(W * 0.76), 110, int(W * 0.76) + 120, 230], fill=(200, 205, 220))          # bulan
sd.polygon([(int(W * 0.25), hy), (int(W * 0.42), hy - 330), (int(W * 0.47), hy - 300),
            (int(W * 0.62), hy)], fill=(38, 44, 78))                                    # gunung
sd.rectangle([0, hy, W, H], fill=(22, 25, 40))                                          # tanah

# hutan bambu kiri
for i in range(40):
    x = i * W * 0.2 / 40
    sd.rectangle([x, hy - 420 + (i % 5) * 30, x + 14, H], fill=(14, 16, 26))
# sawah: garis teras
for k in range(6):
    y = hy + 20 + k * 45
    sd.arc([int(W * 0.2), y - 40, int(W * 0.42), y + 40], 0, 180, fill=(40, 48, 70), width=6)
sd.polygon([(int(W * 0.29), hy - 30), (int(W * 0.31), hy - 70), (int(W * 0.33), hy - 30)], fill=(12, 14, 22))
sd.rectangle([int(W * 0.295), hy - 30, int(W * 0.325), hy + 5], fill=(12, 14, 22))
# beringin di belakang rumah
sd.ellipse([vx - 360, hy - 520, vx + 360, hy - 80], fill=(12, 14, 24))
# joglo di tengah
sd.polygon([(vx - 300, hy - 60), (vx - 90, hy - 250), (vx + 90, hy - 250), (vx + 300, hy - 60)], fill=(8, 9, 16))
sd.rectangle([vx - 240, hy - 60, vx + 240, hy + 70], fill=(8, 9, 16))
sd.ellipse([vx - 18, hy - 40, vx + 18, hy - 4], fill=(255, 170, 70))                    # lampu minyak
# rumah warga + pos ronda
for j in range(4):
    x = int(W * 0.63) + j * 120
    sd.polygon([(x, hy - 10), (x + 50, hy - 80), (x + 100, hy - 10)], fill=(10, 11, 20))
    sd.rectangle([x + 10, hy - 10, x + 90, hy + 40], fill=(10, 11, 20))
    if j % 2 == 0:
        sd.rectangle([x + 38, hy + 2, x + 60, hy + 22], fill=(230, 150, 60))
# makam: pohon kamboja + nisan
for j in range(3):
    x = int(W * 0.86) + j * 110
    sd.ellipse([x - 70, hy - 230, x + 70, hy - 90], fill=(12, 13, 22))
    sd.rectangle([x - 8, hy - 100, x + 8, hy + 20], fill=(12, 13, 22))
for j in range(8):
    x = int(W * 0.83) + j * 70
    sd.rectangle([x, hy + 30 + (j % 3) * 20, x + 22, hy + 70 + (j % 3) * 20], fill=(50, 54, 70))
# jalan perspektif menuju titik hilang
sd.polygon([(vx - 30, hy + 70), (vx + 30, hy + 70), (vx + 420, H), (vx - 420, H)], fill=(34, 36, 52))
# kabut tipis di horizon
kabut = Image.new("L", (W, H), 0)
ImageDraw.Draw(kabut).rectangle([0, hy - 20, W, hy + 90], fill=110)
s = Image.composite(Image.new("RGB", (W, H), (110, 115, 140)), s, kabut.filter(ImageFilter.GaussianBlur(40)))
# tepi depan gelap
tepi = Image.new("L", (W, H), 0)
td = ImageDraw.Draw(tepi)
td.rectangle([0, H - 120, W, H], fill=255)
td.rectangle([0, 0, 90, H], fill=255)
td.rectangle([W - 90, 0, W, H], fill=255)
s = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), s, tepi.filter(ImageFilter.GaussianBlur(60)))
s.save("sketsa-tata-letak-flow.png")
print("selesai")
