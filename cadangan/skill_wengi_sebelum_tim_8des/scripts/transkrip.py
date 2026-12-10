"""Transkrip kata-per-kata memakai alat user (D:\projek\trankrip: faster-whisper int8 CPU, VAD, beam 1) -> JSON [{w,s,e}] sama seperti proyek ini.
Pakai: D:\projek\trankrip\.venv\Scripts\python.exe alat/transkrip.py in.wav out.json [kecepatan=1.0]
Kecepatan dipercepat dulu dengan ffmpeg (atempo) sehingga waktu kata sudah mengikuti audio versi cepat."""
import json, os, re, subprocess, sys, tempfile
sys.path.insert(0, r"D:\projek\trankrip")
src, dst = sys.argv[1], sys.argv[2]
kec = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
from faster_whisper import WhisperModel
ukuran = "small"
try:
    m = re.search(r'MODEL_SIZE\s*=\s*["\']([\w.-]+)["\']', open(r"D:\projek\trankrip\app.py", encoding="utf-8").read())
    ukuran = m.group(1) if m else ukuran
except OSError:
    pass
path = src
if abs(kec - 1.0) >= 0.01:
    path = tempfile.mktemp(suffix=".wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-filter:a", f"atempo={kec}", "-ar", "24000", "-ac", "1", path], check=True)
model = WhisperModel(ukuran, device="cpu", compute_type="int8", cpu_threads=max(1, (os.cpu_count() or 4) - 1))
segs, info = model.transcribe(path, language="id", word_timestamps=True, vad_filter=True, beam_size=1)
out = [{"w": w.word, "s": round(w.start, 3), "e": round(w.end, 3)} for s in segs for w in (s.words or [])]
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False)
print(len(out), "kata ->", dst)
