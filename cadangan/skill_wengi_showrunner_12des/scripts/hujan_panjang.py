"""Rakit satu berkas hujan panjang TANPA sambungan terdengar dari loop pendek.

Pakai: python hujan_panjang.py sumber.wav keluar.wav [detik=545]
Potongan acak 12 dtk dari sumber disambung dengan crossfade daya-sama 3 dtk, desis tinggi diredam (lowpass 5 kHz),
lalu dinormalkan ke -24 LUFS (atur tingkat per bagian di Film.tsx dengan fungsi volume; angka kecil, mis. 0.1-0.2).
Perlu: numpy, ffmpeg di PATH.
"""
import subprocess, sys, tempfile, wave

import numpy as np

sumber, keluar = sys.argv[1], sys.argv[2]
detik = float(sys.argv[3]) if len(sys.argv) > 3 else 545
w = wave.open(sumber)
sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float64) / 32768
if ch > 1:
    x = x.reshape(-1, ch).mean(1)
rng = np.random.default_rng(11)
total, cf, seg = int(detik * sr), int(3 * sr), int(12 * sr)
out = np.zeros(total)
pos, awal = 0, True
while pos < total:
    s0 = rng.integers(0, max(1, len(x) - seg))
    c = x[s0 : s0 + seg].copy()
    if not awal:
        t = np.linspace(0, np.pi / 2, cf)
        c[:cf] *= np.sin(t)
        out[pos : pos + cf] *= np.cos(t)
    L = min(len(c), total - pos)
    out[pos : pos + L] += c[:L]
    pos += seg - cf
    awal = False
X = np.fft.rfft(out)
f = np.fft.rfftfreq(len(out), 1 / sr)
X *= 1 / (1 + (f / 5000) ** 4)
out = np.fft.irfft(X, len(out))
out = out / np.max(np.abs(out)) * 0.9
tmp = tempfile.mktemp(suffix=".wav")
with wave.open(tmp, "wb") as o:
    o.setnchannels(1)
    o.setsampwidth(2)
    o.setframerate(sr)
    o.writeframes((out * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", tmp, "-af", "loudnorm=I=-24:TP=-6:LRA=5", "-ar", "44100", keluar], check=True)
print("selesai ->", keluar)
