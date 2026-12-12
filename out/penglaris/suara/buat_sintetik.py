"""Bunyi SINTETIK (diminta user 12 Des): kelereng lantai, tanah, telapak; telapak kaki basah."""
import pathlib, wave
import numpy as np

AKAR = pathlib.Path(__file__).resolve().parents[3]
RAK = AKAR / "public/audio/sfx"
SR = 44100
rng = np.random.default_rng(1998)

def saring(x, lo, hi):
    """bandpass halus lewat FFT"""
    n = len(x) * 2
    f = np.fft.rfftfreq(n, 1 / SR)
    h = 1 / (1 + (np.maximum(lo, 1) / np.maximum(f, 1)) ** 6) / (1 + (f / hi) ** 6)
    return np.fft.irfft(np.fft.rfft(x, n) * h, n)[: len(x)]

def ketuk(ragam, lama=0.05):
    """satu benturan: jumlah nada yang cepat mati. ragam = [(Hz, kuat, peluruhan dtk)]"""
    t = np.arange(int(SR * lama)) / SR
    y = sum(a * np.sin(2 * np.pi * f * (1 + rng.normal(0, 0.012)) * t + rng.uniform(0, 6.3)) * np.exp(-t / d) for f, a, d in ragam)
    y[:20] *= np.linspace(0, 1, 20)
    return y

def tempel(y, x, detik, kuat=1.0):
    i = int(detik * SR)
    j = min(len(y), i + len(x))
    if j > i:
        y[i:j] += x[: j - i] * kuat

KACA = [(2650, 0.5, 0.012), (4380, 0.35, 0.007), (6900, 0.18, 0.004)]
KAYU = [(310, 0.9, 0.022), (720, 0.5, 0.014), (1350, 0.25, 0.008)]

def gulir(lama, tanah=False):
    """kelereng menggelinding, melambat, lalu dua pantulan kecil dan berhenti"""
    n = int(SR * (lama + 0.6))
    t = np.arange(n) / SR
    laju = np.clip(1 - t / lama, 0, 1) ** 0.7  # makin pelan
    # gemuruh gesekan: derau yang berdenyut mengikuti putaran
    putar = 2 * np.pi * np.cumsum(5 + 16 * laju) / SR
    dasar = saring(rng.standard_normal(n), 120 if tanah else 220, 900 if tanah else 2600)
    y = dasar / np.abs(dasar).max() * laju ** 0.8 * (0.65 + 0.35 * np.sin(putar)) * (0.55 if tanah else 0.32)
    # butiran permukaan: ketukan acak, jarang saat pelan
    d = 0.02
    while d < lama:
        v = max(0.06, 1 - d / lama)
        kuat = v * rng.uniform(0.25, 1.0)
        if tanah:
            b = saring(rng.standard_normal(int(SR * 0.012)), 500, 3500) * np.exp(-np.arange(int(SR * 0.012)) / (SR * 0.003))
            tempel(y, b, d, kuat * 0.35)
            tempel(y, ketuk([(190, 0.8, 0.012), (2400, 0.12, 0.004)]), d, kuat * 0.3)
        else:
            tempel(y, ketuk(KAYU), d, kuat * 0.32)
            tempel(y, ketuk(KACA), d, kuat * 0.14)
        d += rng.uniform(0.6, 1.4) * (0.022 + 0.13 * (1 - v) ** 2)
    for jeda, kuat in ((0.06, 0.45), (0.2, 0.2)):  # membentur dan diam
        tempel(y, ketuk(KACA, 0.09), lama + jeda, kuat * (0.4 if tanah else 1))
        tempel(y, ketuk(KAYU, 0.09), lama + jeda, kuat * 0.6)
    y[: int(SR * 0.04)] *= np.linspace(0, 1, int(SR * 0.04))
    return y

def telapak():
    """beberapa kelereng dikocok pelan di telapak: gugus klik kaca yang teredam daging"""
    y = np.zeros(int(SR * 2.2))
    for awal in (0.05, 0.42, 0.8, 1.22):
        for _ in range(int(rng.integers(3, 6))):
            d = awal + rng.uniform(0, 0.13)
            tempel(y, ketuk([(3150, 0.6, 0.009), (5230, 0.35, 0.005), (1850, 0.25, 0.007)]), d, rng.uniform(0.3, 1.0))
    tempel(y, ketuk(KACA, 0.08), 1.75, 0.7)
    return saring(y, 300, 7500)

def basah():
    """empat langkah kaki kecil basah: tepukan lunak lalu lengket"""
    y = np.zeros(int(SR * 2.6))
    for i, awal in enumerate((0.05, 0.68, 1.3, 1.95)):
        awal += rng.uniform(-0.03, 0.03)
        n = int(SR * 0.09)
        t = np.arange(n) / SR
        tepuk = saring(rng.standard_normal(n), 250, 2800) * np.exp(-t / 0.014) * np.minimum(1, t / 0.002)
        tempel(y, tepuk, awal, 0.9 if i % 2 == 0 else 0.7)
        tempel(y, ketuk([(150, 0.7, 0.018)], 0.08), awal, 0.35)
        for _ in range(9):  # gelembung air kecil saat telapak terangkat
            m = int(SR * rng.uniform(0.008, 0.022))
            u = np.arange(m) / SR
            f = rng.uniform(600, 1900)
            gel = np.sin(2 * np.pi * (f * u + f * 14 * u ** 2)) * np.hanning(m)
            tempel(y, gel, awal + rng.uniform(0.05, 0.17), rng.uniform(0.03, 0.12))
    return saring(y, 120, 5000)

def simpan(nama, y, puncak_db):
    y = y - np.mean(y)
    y[-int(SR * 0.05):] *= np.linspace(1, 0, int(SR * 0.05))
    y = y / np.abs(y).max() * 10 ** (puncak_db / 20)
    p = RAK / nama
    with wave.open(str(p), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((y * 32767).astype("<i2").tobytes())
    print(nama, f"{len(y) / SR:.2f} dtk")

simpan("benda/kelereng-lantai.wav", gulir(2.4), -10)
simpan("benda/kelereng-tanah.wav", gulir(2.0, tanah=True), -11)
simpan("benda/kelereng-telapak.wav", telapak(), -12)
simpan("langkah/telapak-basah.wav", basah(), -12)
