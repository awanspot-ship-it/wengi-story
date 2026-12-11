# Gema = berkas pantulan saja (diputar bersama wav kering). Dijalankan otomatis oleh potong_vo.py.
import pathlib, wave
import numpy as np

VO = pathlib.Path(__file__).resolve().parents[3] / "public/wengi/panggilan-ketiga/vo"
GAIB = [1, 6, 8, 13, 16, 18, 37, 39, 52, 54, 56, 58, 59, 86]  # sama dengan GAIB di film/suara.tsx
SR = 44100
db = lambda d: 10 ** (d / 20)
rms = lambda x: float(np.sqrt(np.mean(x ** 2)))

def lowpass(x, hz=2800):
    f = np.fft.rfft(x)
    f *= 1 / np.sqrt(1 + (np.fft.rfftfreq(len(x), 1 / SR) / hz) ** 4)
    return np.fft.irfft(f, len(x))

(VO / "gema").mkdir(exist_ok=True)
for n in GAIB:
    src = VO / f"{n:02d}.wav"
    if not src.exists():
        continue
    with wave.open(str(src)) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    t = np.arange(int(1.5 * SR)) / SR
    ir = np.random.default_rng(n).standard_normal(len(t)) * np.exp(-6.9 * t / 1.5)
    ir[: int(0.025 * SR)] = 0
    N = len(x) + len(ir)
    ruang = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)
    ruang = lowpass(ruang)
    ruang *= rms(x) / rms(ruang[: len(x)]) * db(-9)
    d = int(0.24 * SR)
    ruang[d : d + len(x)] += lowpass(x) * db(-15)
    with wave.open(str(VO / "gema" / f"{n:02d}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(ruang, -1, 1) * 32767).astype(np.int16).tobytes())
    print("gema", n)
