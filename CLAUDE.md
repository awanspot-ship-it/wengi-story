# WENGI STORY (Remotion)

Film horor Nusantara landscape 1920x1080, 5-9 mnt, VO satu narator, dunia 2D SVG berlapis. Proyek ini terpisah dari `D:\remotion\lumotau_video` (hanya salinan film Kidung, Sinden, Jangan Pergi Kang).

- Studio: `npm run dev` (port 3002). Cek tipe: `npx tsc --noEmit`. Render hanya setelah user setuju preview.
- Kode: `src/episodes/horor/{kidung,sinden,kang}`, bersama: `panggung.tsx`, `musik.tsx`, `branding.tsx`, `characters/siluet`, `shared`.
- Skill: satu skill `wengi` di `.claude/skills/wengi/` (paket `skill/wengi.skill`). Tiap sesi membaca SEMUA berkas daftar perannya di bagian "WAJIB BACA PER PERAN" pada `SKILL.md`. Mulai dengan "Showrunner: ...". Skill lama: `cadangan/skill_wengi_sebelum_tim_8des`.
- Jawab dalam bahasa Indonesia santai. Saat diskusi, jangan ubah berkas sebelum user setuju. Hemat token: jangan baca berkas besar utuh, pakai grep; cek visual dengan sedikit still.
- Status film: Jangan Pergi, Kang = dibangun, menunggu preview (aturan pantangan tali perlu diluruskan: tali yang dilepas harus ikut dikubur, bukan dibawa pulang); Sinden Pukul Satu = sudah dirender (berkas hasilnya ikut terhapus bersama proyek lama `lumotau_video`, 9 Des 2026, atas perintah user; kode film masih ada).
- Sesi cloud (Linux, Chromium bawaan): `npm ci` sudah jalan lewat setup script environment `wengi-story` (kalau `node_modules` kosong, jalankan sendiri). Remotion tidak bisa mengunduh browser (host `remotion.media` diblokir), jadi SELALU tambahkan flag: `--browser-executable=/opt/pw-browsers/chromium --chrome-mode=chrome-for-testing --gl=swangle`. Contoh still: `npx remotion still src/index.ts Wengi-Penglaris-Film out.png --frame=25894 <flag di atas>`. Mesin 4 core tanpa GPU (±5 fps), jadi hanya untuk still dan sampel pendek; render penuh lewat GitHub Actions (coldframe).
- Transkrip di cloud: Groq (`api.groq.com`, `whisper-large-v3`), kunci disuntik proxy dari environment. Jalankan skrip dengan `GROQ_API_KEY=proxy-injected python3 ...`. Wav mentah tidak masuk git; user melampirkannya di chat.
