"""Panggilan "Mirah" (baris 1, 6, 8) dan "Bayu" (52, 54, 56) dibunyikan TIGA kali dari satu rekaman (keputusan user 11 Des).
Sumber tunggal disimpan di panggilan_tunggal/ supaya aman dijalankan ulang. Dipanggil otomatis oleh potong_vo.py."""
import pathlib, re, shutil, wave
import numpy as np

D = pathlib.Path(__file__).resolve().parent
AKAR = D.parents[2]
VO = AKAR / "public/wengi/panggilan-ketiga/vo"
KATA = AKAR / "src/episodes/horor/panggilan-ketiga/film/kata.ts"
TUNGGAL = D / "panggilan_tunggal"
SR, JEDA, KERAS = 44100, 0.35, [-4, -2, 0]  # detik antar panggilan; dB tiap panggilan (makin dekat)
NAMA_SAJA = {"08": 0.9}  # baris 8 = "Mirah... tolong.": dua panggilan pertama hanya "Mirah"
AWAL = {"56": 1.65}  # detik desis sebelum "Bayu" di rekaman baris 56

def baca(f):
    with wave.open(str(f)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768

def rapikan(x):  # buang hening dan desis tipis di ujung
    n = SR // 100
    r = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x), n)])
    ada = np.where(r > r.max() * 10 ** (-26 / 20))[0]
    y = x[max(0, ada[0] - 5) * n: min(len(r), ada[-1] + 10) * n].copy()
    f = SR // 50
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    return y

TUNGGAL.mkdir(exist_ok=True)
isi = KATA.read_text(encoding="utf-8")
for n in ["01", "06", "08", "52", "54", "56"]:
    asal = TUNGGAL / f"{n}.wav"
    if not asal.exists():
        shutil.copy(VO / f"{n}.wav", asal)
    x = baca(asal)[int(AWAL.get(n, 0) * SR):]
    penuh = rapikan(x)
    nama = rapikan(x[: int(NAMA_SAJA[n] * SR)]) if n in NAMA_SAJA else penuh
    hening = np.zeros(int(JEDA * SR))
    y = np.concatenate([nama * 10 ** (KERAS[0] / 20), hening, nama * 10 ** (KERAS[1] / 20), hening, penuh])
    with wave.open(str(VO / f"{n}.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
    lama = round(len(y) / SR, 2)
    isi, k = re.subn(rf'("{int(n)}":)[\d.]+([,}}])', rf"\g<1>{lama}\g<2>", isi, count=1)
    assert k == 1, n
    print("tiga", n, "satu panggilan", round(len(nama) / SR, 2), "jadi", lama)
KATA.write_text(isi, encoding="utf-8")
