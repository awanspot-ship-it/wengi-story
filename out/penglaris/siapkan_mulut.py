# Buka mulut per baris dari kerasnya rekaman (30 angka per detik, 0-9).
# Jalankan ulang setiap rekaman dipotong ulang: python out/penglaris/siapkan_mulut.py
import glob, os, subprocess
import numpy as np

SR, FPS = 16200, 30
baris = []
for f in sorted(glob.glob('public/wengi/penglaris/vo/*.m4a')):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(pcm, np.float32)
    n = SR // FPS
    keras = np.array([np.sqrt(np.mean(a[i:i + n] ** 2)) for i in range(0, len(a) - n + 1, n)])
    # dB relatif terhadap puncak di sekitarnya (±0,5 dtk), supaya ucapan pelan tetap menggerakkan mulut
    db = 20 * np.log10(np.maximum(keras, 1e-6) / (np.percentile(keras, 92) or 1))
    lokal = np.array([db[max(0, i - 15):i + 16].max() for i in range(len(db))])
    lantai = np.maximum(-34, lokal - 18)  # di bawah ini = jeda/antar suku kata, mulut tertutup
    v = np.where(db < lantai, 0, 0.3 + 0.7 * np.clip((db - lantai) / np.maximum(lokal - lantai, 1), 0, 1) ** 1.2)
    nama = os.path.basename(f)[:-4]
    if '_v' in nama:
        continue  # versi cadangan (Hartono)
    kunci = str(int(nama.rstrip('ab'))) + nama[len(nama.rstrip('ab')):]
    baris.append(f'  "{kunci}": "{"".join(str(int(round(x * 9))) for x in v)}",')
with open('src/episodes/horor/penglaris/film/mulut.ts', 'w', encoding='utf-8', newline='\n') as h:
    h.write('// DIBUAT SKRIP out/penglaris/siapkan_mulut.py. Jangan disunting tangan.\n')
    h.write('export const MULUT: Record<string, string> = {\n' + '\n'.join(baris) + '\n};\n')
print(len(baris), 'rekaman')
