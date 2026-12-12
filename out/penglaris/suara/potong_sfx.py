"""Potong dan setel level bunyi BigSoundBank ke rak public/audio/."""
import pathlib, re, subprocess

AKAR = pathlib.Path(__file__).resolve().parents[3]
ASAL = pathlib.Path(__file__).resolve().parent / "unduhan-bsb"
RAK = AKAR / "public/audio"

def ff(*a):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *a], capture_output=True, text=True, check=True).stderr

def ukur(f, pot, pra, kunci):
    af = pra + "," if pra else ""
    s = ff(*pot, "-i", str(f), "-af", af + "ebur128=peak=true", "-f", "null", "-")
    return float(re.findall(rf"^\s+{kunci}:\s+(-?[\d.]+)", s, re.M)[-1])

def buat(no, tujuan, jenis, target, mulai=0, lama=None, tapis="", masuk=0.02, keluar=0.1):
    src = next(ASAL.glob(f"*(ID {no})*"))
    total = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)]))
    dur = lama or total - mulai
    pot = ["-ss", str(mulai), "-t", str(dur)]
    gain = target - ukur(src, pot, tapis, "Peak" if jenis == "puncak" else "I")
    rantai = [x for x in [tapis, f"volume={gain:.2f}dB", "alimiter=limit=0.89:level=false",
                          f"afade=t=in:d={masuk}", f"afade=t=out:st={max(0, dur - keluar):.3f}:d={keluar}"] if x]
    out = RAK / tujuan
    out.parent.mkdir(parents=True, exist_ok=True)
    codec = ["-b:a", "128k"] if out.suffix == ".mp3" else ["-c:a", "pcm_s16le"]
    ff("-y", *pot, "-i", str(src), "-af", ",".join(rantai), "-ar", "44100", *codec, str(out))
    print(f"{tujuan:36s} {dur:6.2f}s  I {ukur(out, [], '', 'I'):6.1f}  puncak {ukur(out, [], '', 'Peak'):6.1f}")

# ambien: sekitar -30 LUFS. Pasar diredam supaya obrolan (bahasa Prancis) tidak terdengar jelas.
buat("3378", "ambien/pasar/pasar.mp3", "lufs", -30, tapis="highpass=f=80,lowpass=f=1500", masuk=0.5, keluar=1.5)
buat("1019", "ambien/hujan/hujan-teras.mp3", "lufs", -30, mulai=10, lama=60, masuk=0.5, keluar=1.5)
# SFX: level puncak (dB)
buat("3417", "sfx/benda/tali-derit-1.wav", "puncak", -13, mulai=26, lama=4.5, masuk=0.15, keluar=0.6)
buat("3417", "sfx/benda/tali-derit-2.wav", "puncak", -13, mulai=50, lama=4.5, masuk=0.15, keluar=0.6)
# balok kayu diturunkan nadanya jadi kentongan bambu
buat("0466", "sfx/benda/kentongan.wav", "puncak", -10, mulai=0.89, lama=0.6, tapis="asetrate=44100*0.62,aresample=44100", masuk=0.002, keluar=0.15)
buat("0201", "sfx/benda/biji-tuang.wav", "puncak", -15, mulai=1.0, lama=3.8, masuk=0.05, keluar=0.4)
buat("0201", "sfx/benda/biji-gemerisik.wav", "puncak", -18, mulai=5.3, lama=1.2, masuk=0.1, keluar=0.4)
buat("0201", "sfx/benda/biji-tik.wav", "puncak", -18, mulai=10.29, lama=0.18, masuk=0.002, keluar=0.06)
buat("0654", "sfx/napas/batuk-1.wav", "puncak", -12, mulai=0.58, lama=1.1)
buat("0654", "sfx/napas/batuk-2.wav", "puncak", -12, mulai=2.56, lama=1.1)
buat("0411", "sfx/benda/sendok.wav", "puncak", -16, mulai=10.7, lama=3.2, masuk=0.05, keluar=0.4)
