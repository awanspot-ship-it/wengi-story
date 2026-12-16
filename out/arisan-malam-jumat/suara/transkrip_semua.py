"""Transkrip kata-per-kata semua rekaman/AM_*.wav -> rekaman/AM_*.json lewat Groq whisper-large-v3
(cara yang sama dengan skill kliper). Key dibaca dari GROQ_API_KEY (environment atau registri Windows)."""
import json, os, pathlib, subprocess, sys, tempfile, time
import requests

R = pathlib.Path(__file__).resolve().parent / "rekaman"


def kunci():
    k = os.environ.get("GROQ_API_KEY")
    if not k and sys.platform == "win32":
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as r:
                k = winreg.QueryValueEx(r, "GROQ_API_KEY")[0]
        except OSError:
            pass
    if not k:
        sys.exit("GROQ_API_KEY belum diset")
    return k


key = kunci()
tmp = pathlib.Path(tempfile.mkdtemp(prefix="groq_"))
for f in sorted(R.glob("AM_*.wav")):
    out = f.with_suffix(".json")
    if out.exists() and "--ulang" not in sys.argv:
        continue
    mp3 = tmp / f"{f.stem}.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-ac", "1", "-ar", "16000", "-b:a", "32k", str(mp3)], check=True)
    data = {"model": "whisper-large-v3", "response_format": "verbose_json", "language": "id",
            "timestamp_granularities[]": ["word", "segment"], "temperature": "0"}
    for coba in range(6):
        with open(mp3, "rb") as fh:
            r = requests.post("https://api.groq.com/openai/v1/audio/transcriptions",
                              headers={"Authorization": f"Bearer {key}"},
                              files={"file": (mp3.name, fh, "audio/mpeg")}, data=data, timeout=600)
        if r.status_code != 429:
            break
        tunggu = float(r.headers.get("retry-after", 30))
        print(f"batas Groq, tunggu {tunggu:.0f}s", flush=True)
        time.sleep(tunggu)
    r.raise_for_status()
    kata = [{"w": w["word"].strip(), "s": round(w["start"], 3), "e": round(w["end"], 3)} for w in r.json().get("words", [])]
    out.write_text(json.dumps(kata, ensure_ascii=False), encoding="utf-8")
    print("\n==", f.stem, len(kata), "kata")
    baris, last = [], 0
    for k in kata:
        if baris and k["s"] - last > 0.7:
            print(f"  [{baris[0]['s']:6.2f}-{last:6.2f}]", " ".join(x["w"] for x in baris)); baris = []
        baris.append(k); last = k["e"]
    if baris:
        print(f"  [{baris[0]['s']:6.2f}-{last:6.2f}]", " ".join(x["w"] for x in baris))
