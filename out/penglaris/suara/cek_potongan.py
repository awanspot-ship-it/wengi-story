"""Cek balik potongan: gabung vo/NNN.wav (sela 1,5 dtk) per 25 baris, transkrip Groq, bandingkan dengan naskah."""
import difflib, json, pathlib, re, subprocess, sys, tempfile
import requests

D = pathlib.Path(__file__).resolve().parent
kode = (D / "transkrip_semua.py").read_text(encoding="utf-8")
ns = {"__file__": str(D / "transkrip_semua.py")}
exec(kode.split("key = kunci()")[0], ns)
key = ns["kunci"]()
exec((D / "potong_vo.py").read_text(encoding="utf-8").split("def polos")[0], ns2 := {"__file__": str(D / "potong_vo.py")})
naskah = ns2["naskah"]
polos = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
tmp = pathlib.Path(tempfile.mkdtemp(prefix="cek_"))
files = sorted(f for f in (D / "vo").glob("*.wav") if f.stem.isdigit())
sela = tmp / "sela.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", "1.5", str(sela)], check=True)
ragu = []
for g in range(0, len(files), 25):
    grup, t, batas = files[g:g + 25], 0.0, []
    daftar = tmp / "d.txt"
    isi = []
    for f in grup:
        d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)]))
        batas.append((int(f.stem), t, t + d)); t += d + 1.5
        isi += [f"file '{f.as_posix()}'", f"file '{sela.as_posix()}'"]
    daftar.write_text("\n".join(isi), encoding="utf-8")
    mp3 = tmp / "g.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(daftar), "-ar", "16000", "-b:a", "48k", str(mp3)], check=True)
    with open(mp3, "rb") as fh:
        r = requests.post("https://api.groq.com/openai/v1/audio/transcriptions", headers={"Authorization": f"Bearer {key}"},
                          files={"file": (mp3.name, fh, "audio/mpeg")}, timeout=600,
                          data={"model": "whisper-large-v3", "response_format": "verbose_json", "language": "id",
                                "timestamp_granularities[]": "word", "temperature": "0"})
    r.raise_for_status()
    kata = r.json().get("words", [])
    for n, a, b in batas:
        dengar = " ".join(w["word"].strip() for w in kata if a - 0.7 <= (w["start"] + w["end"]) / 2 <= b + 0.7)
        mirip = difflib.SequenceMatcher(None, polos(naskah[n][1]), polos(dengar), autojunk=False).ratio()
        if mirip < 0.9:
            ragu.append((n, round(mirip, 2), naskah[n][1], dengar))
print("diperiksa", len(files), "baris; perlu dilihat:", len(ragu))
for x in ragu:
    print(f"  {x[0]} {x[1]}\n     naskah: {x[2]}\n     dengar: {x[3]}")
