# Misi Teknisi (HTML + CSS + JavaScript)

Situs statis tanpa server, cocok untuk GitHub Pages.

## Cara jalankan lokal
Buka `index.html` di browser (klik dua kali).

## Cara hosting di GitHub Pages
1. Buat repository baru di GitHub, lalu upload `index.html`, `style.css`, `app.js`, dan folder `img`.
2. Settings > Pages > Source: Deploy from a branch > branch `main`, folder `/ (root)` > Save.
3. Tunggu 1-2 menit, situs tersedia di `https://USERNAME.github.io/NAMA-REPO/`.

## Gambar komponen (opsional)
Simpan di folder `img/`: motherboard.png, cpu.png, ram.png, storage.png, psu.png.
Tanpa gambar, tampil emoji sebagai pengganti.

## Catatan
XP, badge, refleksi, dan papan skor disimpan di localStorage browser masing-masing siswa,
jadi papan skor hanya memuat pemain di perangkat yang sama. Papan skor bersama untuk satu kelas
butuh database online (misalnya Firebase atau Supabase).
