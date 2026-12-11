"""Transkrip kata-per-kata semua rekaman/PK_*.wav -> rekaman/PK_*.json (faster-whisper small)."""
import json, pathlib, sys
from faster_whisper import WhisperModel
R = pathlib.Path(__file__).resolve().parent / "rekaman"
m = WhisperModel("small", device="cpu", compute_type="int8")
for f in sorted(R.glob("PK_*.wav")):
    out = f.with_suffix(".json")
    if out.exists() and "--ulang" not in sys.argv:
        continue
    segs, _ = m.transcribe(str(f), language="id", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    kata = [{"w": w.word.strip(), "s": round(w.start, 3), "e": round(w.end, 3)} for s in segs for w in (s.words or [])]
    out.write_text(json.dumps(kata, ensure_ascii=False), encoding="utf-8")
    print("\n==", f.stem, len(kata), "kata")
    baris, last = [], 0
    for k in kata:
        if baris and k["s"] - last > 0.7:
            print(f"  [{baris[0]['s']:6.2f}-{last:6.2f}]", " ".join(x["w"] for x in baris)); baris = []
        baris.append(k); last = k["e"]
    if baris:
        print(f"  [{baris[0]['s']:6.2f}-{last:6.2f}]", " ".join(x["w"] for x in baris))
