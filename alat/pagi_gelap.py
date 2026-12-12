"""pagi-gelap (subuh) = hasil palet 'pagi' digelapkan dan sedikit didinginkan. python -I pagi_gelap.py pagi.jpg keluar.jpg"""
import sys, numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert("RGB"), dtype=np.float32) / 255
a = a ** 1.35 * 0.62                      # gelap, bayangan makin pekat
a[..., 2] *= 1.08; a[..., 0] *= 0.94      # sedikit dingin
Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(sys.argv[1].replace("pagi.jpg", "pagi-gelap.jpg") if len(sys.argv) < 3 else sys.argv[2], quality=92)
