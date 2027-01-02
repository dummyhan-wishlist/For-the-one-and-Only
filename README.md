# The Letter 2027 — Modular Edition (v12.4)

Struktur proyek yang sudah dipisah antara HTML, CSS, JavaScript, dan aset media agar mudah diedit serta langsung siap di-deploy ke GitHub Pages.

## Struktur Folder
- `index.html` — Halaman utama (hanya struktur HTML & tautan ke CSS/JS)
- `css/style.css` — Seluruh gaya tampilan, 6 tema warna, responsif mobile, dan animasi
- `js/assets.js` — Daftar path relatif seluruh gambar & musik latar
- `js/app.js` — Seluruh logika Studio 7 tab, buket interaktif, pembuka kado, dan mode Preview
- `assets/`
  - `audio/` — Musik latar (`wave-to-earth-love.m4a`)
  - `falling/` — 8 kelopak bunga jatuh
  - `flowers/` — 20 ilustrasi bunga & daun transparan
  - `wrappers/` — 6 bungkus buket (lapisan belakang & depan)
  - `openers/` — 9 ilustrasi tipe pembuka (termasuk Koper LDR, Botol Pesan, Buku Harian, Kaset Mixtape)
  - `photos/` — 3 foto kenangan bawaan

## Cara Menjalankan
1. Ekstrak seluruh isi ZIP dengan mempertahankan struktur folder.
2. Untuk menguji di komputer, jalankan server lokal (mis. `npx serve .` atau `python3 -m http.server 8000`) lalu buka `http://localhost:8000`.
3. Untuk GitHub Pages, cukup unggah seluruh folder ini ke branch `main` repositori kamu.
