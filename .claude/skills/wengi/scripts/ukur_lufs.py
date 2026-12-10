"""Cetak LUFS terintegrasi dan puncak tiap berkas audio (ffmpeg ebur128).

Pakai: python ukur_lufs.py a.wav b.mp3 ...
"""
import re, subprocess, sys

for f in sys.argv[1:]:
    r = subprocess.run(["ffmpeg", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
    t = r.stderr
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", t)
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", t)
    print(f"{f}: {i[-1] if i else '?'} LUFS, puncak {p[-1] if p else '?'} dBFS")
