# Aturan audio inti (milik tim Suara)
**Pembagian:** semua urusan suara dipegang Suara. Visual hanya memberi waktu shot/kata (`waktu.ts`, `kata.ts`, `kataDi`) dan meminta bunyi untuk gerak tertentu. Jadwal suara ditaruh di berkas milik Suara (`film/suara.tsx`), `Film.tsx` hanya memanggilnya. Angka dan cara dari Flannan: `references/suara-flannan.md`.
Claude tidak bisa mendengar: ukur dan batasi, lalu koreksi setelah user menonton.
1. Semua suara orang `loudnorm -19 LUFS`, diputar `volume 0.65`; tidak ada tokoh lebih keras dari narator.
2. Ukur LUFS tiap berkas (`scripts/ukur_lufs.py`). Ambien ±15 dB di bawah VO, SFX ±10 dB; hanya hantaman jumpscare yang menonjol.
3. Hujan = satu berkas panjang tanpa loop (`scripts/hujan_panjang.py`), nol di titik hening.
4. Tanpa SFX sintetis. Berkas asli atau sunyi.
5. Musik maksimal dua momen, hanya CC0, hindari Pixabay.
6. Jumpscare opsional (bawaan: tidak ada). Bila diminta: `references/jumpscare.md`.
7. Halaman rekam: SATU blok per tokoh untuk seluruh film (narator juga), suara antar tokoh dibuat sangat beda.
8. Rekaman direkam kering. Gema (teriakan di tebing, suara gaib) dibuat dari rekaman itu sendiri (contoh `out/flannan/suara/buat_gema.py`).
