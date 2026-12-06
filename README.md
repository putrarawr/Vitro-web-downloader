# Vitro Web Downloader

Halaman unduhan resmi dan riwayat versi untuk aplikasi **Vitro** (Android).

## Struktur
- `index.html`, `styles.css`, `app.js`: halaman statis monokrom (mode gelap & terang) tanpa dependency build.
- `assets/preview-dark.png`, `assets/preview-light.png`: tangkapan layar asli aplikasi Vitro.
- `releases/Vitro-v1.0.1.apk`: berkas rilis Android terbaru (`5.1 MB`, signed Release APK).

## Publikasi (GitHub Pages / Vercel / Netlify)
- **GitHub Pages:** buka *Settings → Pages → Build and deployment → Deploy from a branch* → pilih `main` / `/ (root)`.
- **Link eksternal (opsional):** jika ingin mengarahkan tombol unduh ke MediaFire atau GitHub Releases, cukup ubah field `downloadUrl` di `app.js`.
