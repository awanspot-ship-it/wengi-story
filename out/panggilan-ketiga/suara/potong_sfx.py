"""Potong dan setel level bunyi BigSoundBank ke rak public/audio/. Jalankan dari akar proyek."""
import pathlib, re, subprocess
AKAR = pathlib.Path(__file__).resolve().parents[3]
ASAL = AKAR / "out/panggilan-ketiga/suara/unduhan-bsb"
RAK = AKAR / "public/audio"

def ff(*a):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *a], capture_output=True, text=True, check=True).stderr

def ukur(f, pra, kunci):
    af = pra + "," if pra else ""
    s = ff("-i", str(f[0]), *f[1], "-af", af + "ebur128=peak=true", "-f", "null", "-")
    return float(re.findall(rf"^\s+{kunci}:\s+(-?[\d.]+)", s, re.M)[-1])

def buat(no, tujuan, jenis, target, mulai=None, lama=None, tapis="", masuk=0.02, keluar=0.1):
    src = ASAL / f"{no}.wav"
    pot = (["-ss", str(mulai)] if mulai is not None else []) + (["-t", str(lama)] if lama else [])
    gain = target - ukur((src, pot), tapis, "Peak" if jenis == "puncak" else "I")
    dur = lama or float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)])) - (mulai or 0)
    rantai = [x for x in [tapis, f"volume={gain:.2f}dB", f"afade=t=in:d={masuk}", f"afade=t=out:st={max(0, dur - keluar):.3f}:d={keluar}"] if x]
    out = RAK / tujuan
    out.parent.mkdir(parents=True, exist_ok=True)
    codec = ["-b:a", "128k"] if out.suffix == ".mp3" else ["-c:a", "pcm_s16le"]
    ff("-y", *pot, "-i", str(src), "-af", ",".join(rantai), "-ar", "44100", *codec, str(out))
    print(f"{tujuan:34s} {dur:6.2f}s  I {ukur((out, []), '', 'I'):6.1f}  puncak {ukur((out, []), '', 'Peak'):6.1f}")

# ambien: sekitar -30 LUFS
buat("0898", "ambien/desa/sore.mp3", "lufs", -30, masuk=0.5, keluar=1.5)
buat("0149", "ambien/api/air-mendidih.mp3", "lufs", -30, masuk=0.3, keluar=0.8)
# SFX: level puncak (dB)
buat("2579", "sfx/benda/golok-hunus.wav", "puncak", -14)
buat("0234", "sfx/benda/golok-jatuh.wav", "puncak", -9, tapis="lowpass=f=6000")
buat("1532", "sfx/air/cipratan.wav", "puncak", -12, keluar=0.4)
buat("0015", "sfx/pintu/ketuk-kayu.wav", "puncak", -14)
buat("1345", "sfx/napas/napas-sengal.wav", "puncak", -16, mulai=5, lama=14, masuk=0.3, keluar=0.6)
buat("1388", "sfx/efek/denging.wav", "puncak", -22, lama=4, masuk=0.05, keluar=2.5)
