# Siapkan aset Penglaris: latar per warna waktu, benda keadaan awal (dari master - kosong),
# benda latar hijau. Jalankan dari akar proyek: python out/penglaris/siapkan_aset.py
import glob, json, os
import numpy as np
from PIL import Image, ImageChops, ImageFilter

LATAR = 'out/penglaris/latar'
FLOW = 'out/penglaris/latar-flannan'
KELUAR = 'public/wengi/penglaris'
os.makedirs(KELUAR + '/latar', exist_ok=True)
os.makedirs(KELUAR + '/benda', exist_ok=True)

# (kali R,G,B), (tambah R,G,B)
# Palet per waktu (cara warnai_v3 Kebun Cemara): abu-abu dipetakan ke gradasi warna.
PAL = {
    'pagi': [(0, '#05040f'), (0.4, '#17143c'), (0.7, '#3a3872'), (1, '#8d90c0')],  # indigo dingin, tanpa matahari
    'pagigelap': [(0, '#03030b'), (0.4, '#100e2c'), (0.7, '#2b2a58'), (1, '#6e72a4')],
    'sore': [(0, '#12051c'), (0.4, '#4a1c2c'), (0.7, '#a3561f'), (1, '#f0c07e')],  # bayangan keunguan
    'malam': [(0, '#05020f'), (0.42, '#1c1040'), (0.72, '#442d78'), (1, '#9a8cd0')],
    'malamgelap': [(0, '#04010c'), (0.47, '#150a32'), (0.77, '#33215e'), (1, '#7a6cb0')],
}
def lut(stops):
    x = [q for q, _ in stops]
    c = [[int(h[i:i + 2], 16) for i in (1, 3, 5)] for _, h in stops]
    return np.stack([np.interp(np.arange(256) / 255, x, [v[j] for v in c]) for j in range(3)], -1).astype(np.float32)

REDUP = 1.0  # diisi sesudah gamma dicari, supaya tidak diangkat lagi
def warnai(im, waktu, g=1.0):
    a = np.asarray(im.convert('RGBA')).astype(np.float32)
    l = a[..., :3] @ np.array([0.299, 0.587, 0.114], np.float32)
    if g != 1.0:
        l = 255 * (np.clip(l, 0, 255) / 255) ** g  # angkat bayangan supaya ruangan tetap terbaca
    if waktu == 'sepia':
        rgb = np.stack([l * 1.15 + 14, l * 0.92 + 6, l * 0.66], -1)
    else:
        rgb = lut(PAL[waktu])[np.clip(l, 0, 255).astype(np.uint8)]
    a[..., :3] = np.clip(rgb * REDUP, 0, 255)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')

def buka(pola):
    f = glob.glob(pola)
    assert f, pola
    return Image.open(f[0]).convert('RGB')

PAKAI = {'L1': ['pagigelap', 'pagi', 'sore', 'malam', 'malamgelap'], 'L2': ['malam', 'pagigelap'], 'L2b': ['pagigelap'], 'L3': ['sore'], 'L4': ['sore', 'sepia']}
dasar = {
    'L1': buka(f'{LATAR}/L1_kosong*'), 'L2': buka(f'{LATAR}/L2-A*'), 'L2b': buka(f'{LATAR}/L2b-A*'),
    'L3': buka(f'{LATAR}/L3_kosong*'), 'L4': buka(f'{LATAR}/L4-A*'),
}
# terang rata-rata minimum tiap warna (setara latar Panggilan Ketiga untuk malam); latar yang lebih gelap diangkat
LANTAI = {'pagi': 34, 'pagigelap': 24, 'sore': 36, 'malam': 25, 'malamgelap': 19, 'sepia': 40}
ANGKAT = {}  # (lokasi, waktu) -> gamma, dipakai juga untuk benda di lokasi itu
def cari_gamma(im, waktu):
    kecil = im.resize((640, 272))
    for g in np.arange(1.0, 0.29, -0.025):
        if np.asarray(warnai(kecil, waktu, float(g)).convert('L')).mean() >= LANTAI[waktu]:
            break
    return float(g)

for n, im in dasar.items():
    for w in PAKAI[n]:
        ANGKAT[n, w] = cari_gamma(im, w)

GELAP_LATAR = 0.6  # pengatur gelap latar (dan benda di latar); tokoh tidak ikut
REDUP = GELAP_LATAR
for n, im in dasar.items():
    for w in PAKAI[n]:
        g = ANGKAT[n, w]
        warnai(im, w, g).convert('RGB').save(f'{KELUAR}/latar/{n}_{w}.jpg', quality=90)
        warnai(im, w, g).convert('RGB').resize((im.width // 2, im.height // 2)).filter(ImageFilter.GaussianBlur(2.6)).save(f'{KELUAR}/latar/{n}_{w}_blur.jpg', quality=88)

manifes = {}
# benda keadaan awal: potongan master di tempat yang berbeda dari kosong (kotak dalam koordinat dunia)
TEMPEL = {
    'L1': {'brankas': (686, 472, 832, 668), 'gudang': (140, 360, 405, 800), 'petromaks': (854, 368, 910, 466), 'lapak13': (1945, 445, 2172, 668)},
    'L3': {'etalase': (586, 214, 996, 804), 'pdepan': (2206, 196, 2402, 918), 'psamping': (212, 306, 376, 896), 'tirai': (1786, 196, 2072, 748)},
}
for lok, daftar in TEMPEL.items():
    master = buka(f'{LATAR}/{lok}-A*')
    kosong = dasar[lok]
    for nama, (x0, y0, x1, y1) in daftar.items():
        kotak = (x0 * 2, y0 * 2, x1 * 2, y1 * 2)
        m, k = master.crop(kotak), kosong.crop(kotak)
        beda = ImageChops.difference(m, k).convert('L').filter(ImageFilter.GaussianBlur(2))
        topeng = beda.point(lambda v: 255 if v > 9 else 0).filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(3))
        potong = m.convert('RGBA'); potong.putalpha(topeng)
        for w in PAKAI[lok]:
            warnai(potong, w, ANGKAT[lok, w]).save(f'{KELUAR}/benda/{nama}_awal_{w}.png')
        isi = topeng.point(lambda v: 255 if v > 127 else 0).getbbox()
        manifes[nama] = {'kotak': [x0, y0, x1 - x0, y1 - y0], 'isi': [x0 + isi[0] / 2, y0 + isi[1] / 2, (isi[2] - isi[0]) / 2, (isi[3] - isi[1]) / 2]}

def kunci(im, magenta=False):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    lebih = (np.minimum(r, b) - g) if magenta else (g - np.maximum(r, b))
    alfa = np.clip((80 - lebih) / 50, 0, 1)
    if magenta:
        pass
    else:
        g = np.minimum(g, np.maximum(r, b) + 6)  # buang pantulan hijau
    keluar = np.dstack([r, g, b, alfa * 255]).astype(np.uint8)
    hasil = Image.fromarray(keluar, 'RGBA')
    halus = hasil.getchannel('A').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    hasil.putalpha(halus)
    return hasil

def rapikan(im):
    kotak = im.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox()
    return im.crop(kotak)

HIJAU = {
    # nama: (pola, warna yang dipakai)
    'brankas_tutup': ('kandidat_sesi3/Closing_steel*', PAKAI['L1']),
    'brankas_kosong': ('kandidat_sesi1/brankas_buka_kosong*', PAKAI['L1']),
    'brankas_isi': ('kandidat_sesi1/brankas_buka_isi*', PAKAI['L1']),
    'gudang_celah': ('kandidat_sesi1/gudang_pintu_celah*', PAKAI['L1']),
    'lapak13_simpul': ('kandidat_sesi1/lapak13_simpul*', PAKAI['L1']),
    'petromaks': ('kandidat_sesi1/petromaks*', PAKAI['L1']),
    'depan_tiang': ('kandidat_sesi1/depan_tiang*', PAKAI['L1']),
    'depan_karung': ('kandidat_sesi1/depan_karung*', PAKAI['L1']),
    'kerumunan': ('kandidat_sesi1/kerumunan*', PAKAI['L1']),
    'pdepan_buka': ('kandidat_sesi3/pintu_depan_buka*', ['sore']),
    'psamping_celah': ('kandidat_sesi3/pintu_samping_celah*', ['sore']),
    'tirai_sibak': ('kandidat_sesi3/tirai_sibak*', ['sore']),
    'selimut': ('kandidat_sesi3/selimut*', ['malam']),
    'rumah_tutup': ('kandidat_sesi3/pintu_rumah_tutup*', ['pagigelap']),
}
for nama, (pola, waktu) in HIJAU.items():
    im = rapikan(kunci(buka(f'{FLOW}/{pola}')))
    if nama == 'tirai_sibak':
        # batang gorden dipotong selebar tirai tertutup
        t = rapikan(kunci(buka(f'{FLOW}/kandidat_sesi3/tirai_tutup*')))
        im = im.crop((0, 0, min(im.width, t.width), im.height))
    for w in waktu:
        lok = {'pdepan_buka': 'L3', 'psamping_celah': 'L3', 'tirai_sibak': 'L3', 'selimut': 'L2', 'rumah_tutup': 'L2b'}.get(nama, 'L1')
        warnai(im, w, ANGKAT[lok, w]).save(f'{KELUAR}/benda/{nama}_{w}.png')
    manifes.setdefault(nama, {})['ukuran'] = [im.width, im.height]

# benda kecil: dua lembar kotak-kotak
LEMBAR = {
    'benda_kecil_1': (4, 4, ['amplop', 'bungkusan', 'buku_tutup', 'buku_buka', 'tasbih', 'kantong_biji', 'mangkuk_susu', 'mangkuk_sendok', 'gelas', 'nasi', 'bakul', 'kaleng', 'biji_lingkar', 'kertas_rapi', 'kertas_geser', 'buku_kas']),
    'benda_kecil_2': (3, 3, ['obor', 'lentera', 'kentongan', 'gulungan_uang', 'tongkat', 'karung', 'kain_basah', 'rantai', 'timbangan']),
}
for pola, (kol, bar, nama) in LEMBAR.items():
    im = buka(f'{FLOW}/kandidat_sesi3/{pola}*')
    w, h = im.width / kol, im.height / bar
    for i, n in enumerate(nama):
        x, y = (i % kol) * w, (i // kol) * h
        p = rapikan(kunci(im.crop((int(x) + 4, int(y) + 4, int(x + w) - 4, int(y + h) - 4))))
        if n == 'bungkusan':  # buang serpihan amplop dari kotak sebelah
            p = rapikan(p.crop((int(p.width * 0.3), 0, p.width, p.height)))
        p.save(f'{KELUAR}/benda/{n}.png')
        manifes[n] = {'ukuran': [p.width, p.height]}

k = rapikan(kunci(buka(f'{FLOW}/kandidat_sesi3/kelereng*'), magenta=True))
k.resize((256, int(256 * k.height / k.width)), Image.LANCZOS).save(f'{KELUAR}/benda/kelereng.png')
buka(f'{FLOW}/kandidat_sesi3/sisipan_buku_hitam*').save(f'{KELUAR}/benda/sisipan_buku.jpg', quality=92)
buka(f'{FLOW}/kandidat_sesi3/sisipan_tanda_tangan*').save(f'{KELUAR}/benda/sisipan_ttd.jpg', quality=92)

json.dump(manifes, open('src/episodes/horor/penglaris/film/aset.json', 'w'), indent=1)
print('beres', len(os.listdir(KELUAR + '/benda')), 'benda')
print('gamma', {f'{a}_{b}': round(v, 3) for (a, b), v in ANGKAT.items()})
