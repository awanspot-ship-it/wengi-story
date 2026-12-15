# Kisi koordinat DUNIA (2546 x 1080) di atas latar, untuk mengukur horizon, lantai, pintu, kasur, posisi benda.
# pakai: python -I grid_dunia.py latar.jpg keluar.jpg      (lihat gambarnya, baca angka kuning = koordinat dunia)
import cv2, sys
im = cv2.resize(cv2.imread(sys.argv[1]), (2546, 1080), interpolation=cv2.INTER_AREA)
for x in range(0, 2546, 100):
    cv2.line(im, (x, 0), (x, 1080), (0, 0, 255) if x % 500 == 0 else (0, 180, 255), 1)
    if x % 200 == 0: cv2.putText(im, str(x), (x + 3, 20), 0, 0.55, (0, 255, 255), 1)
for y in range(0, 1080, 50):
    cv2.line(im, (0, y), (2546, y), (0, 0, 255) if y % 250 == 0 else (0, 180, 255), 1)
    cv2.putText(im, str(y), (3, y - 3), 0, 0.55, (0, 255, 255), 1)
cv2.imwrite(sys.argv[2], cv2.resize(im, (1910, 810)), [cv2.IMWRITE_JPEG_QUALITY, 80]); print('ok')
