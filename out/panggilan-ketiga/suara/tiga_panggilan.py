"""Panggilan "Mirah" (baris 1, 6, 8) dan "Bayu" (52, 54, 56) tiga kali, dari rekaman khusus user (11 Des, AI Studio)
di rekaman_panggilan/. Dipanggil otomatis oleh potong_vo.py; aman dijalankan ulang."""
import pathlib, re, subprocess, wave
import numpy as np

D = pathlib.Path(__file__).resolve().parent
AKAR = D.parents[2]
VO = AKAR / "public/wengi/panggilan-ketiga/vo"
KATA = AKAR / "src/episodes/horor/panggilan-ketiga/film/kata.ts"
SR, JEDA = 44100, 1.2  # detik hening antar panggilan
KERAS = [-20, -24, -28]  # dB rata-rata tiap panggilan: makin pelan
# detik di rekaman: tiga panggilan per baris (ruas ketiga baris 8 termasuk "tolong")
RUAS = {
    "01": ("MIRAH", [(0, 1.05), (3.17, 4.3), (6.49, 7.78)]),
    "06": ("MIRAH", [(10.92, 11.68), (14.07, 14.94), (17.18, 17.97)]),
    "08": ("MIRAH", [(20.87, 21.52), (23.74, 24.33), (26.97, 28.88)]),
    "52": ("BAYU", [(0, 0.54), (2.32, 2.9), (4.5, 5.11)]),
    "54": ("BAYU", [(8.42, 8.97), (10.84, 11.45), (13.07, 13.73)]),
    "56": ("BAYU", [(16.54, 17.19), (18.46, 19.11), (20.45, 21.22)]),
}

def baca(nama):
    mentah = subprocess.check_output(["ffmpeg", "-v", "error", "-i", str(D / "rekaman_panggilan" / f"{nama}.wav"), "-ac", "1", "-ar", str(SR), "-f", "f64le", "-"])
    return np.frombuffer(mentah, "<f8")

def atur(x, db):
    n = SR // 100
    r = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x), n)])
    rata = np.sqrt(np.mean(r[r > r.max() * 0.1] ** 2))
    y = x * min(10 ** (db / 20) / rata, 0.89 / np.abs(x).max())
    f = SR // 50
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y

rekaman = {n: baca(n) for n in ["MIRAH", "BAYU"]}
isi = KATA.read_text(encoding="utf-8")
for n, (nama, ruas) in RUAS.items():
    bagian = []
    for (a, z), db in zip(ruas, KERAS):
        bagian += [atur(rekaman[nama][int(a * SR):int(z * SR)], db), np.zeros(int(JEDA * SR))]
    y = np.concatenate(bagian[:-1])
    with wave.open(str(VO / f"{n}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
    lama = round(len(y) / SR, 2)
    isi, k = re.subn(rf'("{int(n)}":)[\d.]+([,}}])', rf"\g<1>{lama}\g<2>", isi, count=1)
    assert k == 1, n
    print("tiga", n, lama)
KATA.write_text(isi, encoding="utf-8")
