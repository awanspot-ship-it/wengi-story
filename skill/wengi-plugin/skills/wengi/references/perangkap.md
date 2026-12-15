# Perangkap nyata (jangan diulang)

- **`Panggung` memasukkan anak ke dalam `<svg>`**: adegan harus `<g>`/elemen SVG, bukan `<div>` (adegan jadi hitam seluruhnya).
- **Filter SVG** (`feDropShadow`) pada grup berskala besar membuat tokoh hilang di Studio browser pengguna; pakai hanya bila skala ≤ 1.8 (render mungkin tampak benar sementara Studio tidak).
- **`Siluet`** menghadap +x; `arah=-1` memutar. `pose.duduk` menaruh pinggul di y-150 (tempel ke kasur: y=TANAH-15). Berbaring = putar -90° (kepala ke kiri). Kaki bisa disembunyikan di balik gundukan agar tampak berlutut. Tokoh memakai `gelang` pada lengan jauh untuk tanda (mis. tali).
- **Subtitle dan gradasi bawah** menutup y > ±900: letakkan tali/benda lantai di TANAH+10..30 atau naikkan kamera (`kam.y`).
- **Kusen/pilar depan** besar menutup tokoh: pakai kusen tipis (≤ 60 px) bila tokoh di tepi.
- **Jarak jumpscare**: hitung dari waktu kata; adegan baru yang menambah jarak lebih baik daripada memindah kejadian.
- **Naskah rekam vs AI Studio**: kata "BRAAK" dan tanda SFX jangan dibaca; hapus koma berlebih dari teks AI Studio (terlalu dramatis).
- **Transkrip**: jalankan alat user dengan jalur Windows di latar belakang; `~` atau `/tmp` Git Bash tidak terbaca oleh Python Windows. Jangan whisper CLI.
- **Heredoc/regex di Git Bash** mengubah backslash; tulis skrip Python ke berkas lalu jalankan.
- **Bundel Remotion** sekali per sesi uji (`remotion bundle`), lalu `still` banyak kali; sunting kode lalu bundel ulang.
- **Jangan render MP4 uji** berulang; cukup tsc + still, lalu Studio untuk user.
- **Pustaka lama**: `public/wengi/sinden/sfx/*` dan sebagian `kidung/*` sintetis (user menolak); jangan dipakai untuk film baru.
- **Pantangan di cerita** harus konsisten dengan tindakan tokoh; user menangkap celah logika (lihat tahap-detail bagian 1).
