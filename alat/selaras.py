import json, re, os, difflib, bisect
d = r"D:\remotion\lumotau_video"
w = json.load(open(os.path.join(d, "public/wengi/kang/transkrip-1.15x.json"), encoding="utf8"))
s = open(os.path.join(d, "out/horor-jangan-pergi-kang/naskah-ai-studio-bersih.txt"), encoding="utf8").read()
teks = s.split("=== TEKS ===", 1)[1].strip().replace("\n", " ")
kal = [b.strip() for b in re.findall(r'[^.?!]+[.?!]+["”]?', teks) if b.strip()]
# gabung kalimat sangat pendek (<=2 kata) dengan tetangga agar subtitle tidak berkedip, kecuali tertentu
def norm(x):
    return re.sub(r"[^a-z0-9]", "", x.lower())
sw = []  # (token, indeks kalimat)
for i, k in enumerate(kal):
    for t in k.split():
        n = norm(t)
        if n:
            sw.append((n, i))
aw = [(norm(x["w"]), x) for x in w if norm(x["w"])]
A = [a for a, _ in sw]
B = [b for b, _ in aw]
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
jangkar = []  # (idx script, idx asr)
for blk in sm.get_matching_blocks():
    for k in range(blk.size):
        jangkar.append((blk.a + k, blk.b + k))
print("kata naskah", len(A), "asr", len(B), "jangkar", len(jangkar))
xs = [a for a, _ in jangkar]
def peta(i):
    j = bisect.bisect_left(xs, i)
    if j < len(xs) and xs[j] == i:
        return jangkar[j][1]
    if j == 0:
        return jangkar[0][1] - (jangkar[0][0] - i)
    if j >= len(xs):
        return jangkar[-1][1] + (i - jangkar[-1][0])
    (a0, b0), (a1, b1) = jangkar[j - 1], jangkar[j]
    return round(b0 + (b1 - b0) * (i - a0) / (a1 - a0))
awal = {}
akhir = {}
for idx, (_, ki) in enumerate(sw):
    awal.setdefault(ki, idx)
    akhir[ki] = idx
hasil = []
for i, k in enumerate(kal):
    a = max(0, min(len(B) - 1, peta(awal[i])))
    b = max(0, min(len(B) - 1, peta(akhir[i])))
    hasil.append([round(aw[a][1]["s"], 2), round(aw[b][1]["e"], 2), k.replace('"', "").replace("”", "").strip()])
# pastikan monoton
for i in range(1, len(hasil)):
    if hasil[i][0] < hasil[i - 1][1]:
        hasil[i][0] = hasil[i - 1][1] + 0.02
    if hasil[i][1] <= hasil[i][0]:
        hasil[i][1] = hasil[i][0] + 0.4
lines = [f"  [{a}, {b}, {json.dumps(t, ensure_ascii=False)}]," for a, b, t in hasil]
ts = "// Dibuat oleh selaras.py: [mulai, selesai, teks] per kalimat, waktu dari transkrip VO 1,1x (ejaan naskah asli).\nexport const KALIMAT: [number, number, string][] = [\n" + "\n".join(lines) + "\n];\n"
open(os.path.join(d, "src/episodes/horor/kang/kalimat.ts"), "w", encoding="utf8").write(ts)
for a, b, t in hasil:
    if True:
        print(a, b, t[:70])
