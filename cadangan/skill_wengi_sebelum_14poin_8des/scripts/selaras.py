"""Selaraskan naskah bersih ke transkrip ASR kata-per-kata -> kalimat.ts [mulai, selesai, teks].

Pakai: python selaras.py transkrip.json naskah-ai-studio-bersih.txt keluar/kalimat.ts
- transkrip.json: [{w, s, e}] dari transkrip.py (waktu sudah mengikuti audio yang dipercepat).
- Naskah: bagian setelah "=== TEKS ===". Kalimat dipecah di . ? ! (kutip penutup ikut).
Kata naskah dipasangkan ke kata ASR dengan difflib (jangkar), sisanya diinterpolasi, sehingga subtitle
memakai ejaan naskah walau ASR salah dengar. Waktu yang dihasilkan = waktu ASLI (sebelum hening sisipan).
"""
import bisect, difflib, json, re, sys

transkrip, naskah, keluar = sys.argv[1:4]
w = json.load(open(transkrip, encoding="utf8"))
s = open(naskah, encoding="utf8").read()
teks = s.split("=== TEKS ===", 1)[1].strip().replace("\n", " ")
kal = [b.strip() for b in re.findall(r'[^.?!]+[.?!]+["”]?', teks) if b.strip()]


def norm(x):
    return re.sub(r"[^a-z0-9]", "", x.lower())


sw = [(norm(t), i) for i, k in enumerate(kal) for t in k.split() if norm(t)]
aw = [(norm(x["w"]), x) for x in w if norm(x["w"])]
A = [a for a, _ in sw]
B = [b for b, _ in aw]
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
jangkar = [(blk.a + k, blk.b + k) for blk in sm.get_matching_blocks() for k in range(blk.size)]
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


awal, akhir = {}, {}
for idx, (_, ki) in enumerate(sw):
    awal.setdefault(ki, idx)
    akhir[ki] = idx
hasil = []
for i, k in enumerate(kal):
    a = max(0, min(len(B) - 1, peta(awal[i])))
    b = max(0, min(len(B) - 1, peta(akhir[i])))
    hasil.append([round(aw[a][1]["s"], 2), round(aw[b][1]["e"], 2), k.replace('"', "").replace("”", "").strip()])
for i in range(1, len(hasil)):
    if hasil[i][0] < hasil[i - 1][1]:
        hasil[i][0] = hasil[i - 1][1] + 0.02
    if hasil[i][1] <= hasil[i][0]:
        hasil[i][1] = hasil[i][0] + 0.4
baris = [f"  [{a}, {b}, {json.dumps(t, ensure_ascii=False)}]," for a, b, t in hasil]
open(keluar, "w", encoding="utf8").write(
    "// Dibuat oleh selaras.py: [mulai, selesai, teks] per kalimat, waktu ASLI VO (sebelum hening sisipan).\n"
    "export const KALIMAT: [number, number, string][] = [\n" + "\n".join(baris) + "\n];\n"
)
print(len(hasil), "kalimat ->", keluar)
