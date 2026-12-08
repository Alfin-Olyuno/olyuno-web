# Catatan build situs Olyuno

Catatan untuk Claude dan untuk diri sendiri saat mengubah atau men-deploy situs olyuno.my.id. Setiap perubahan situs dicatat di `CHANGELOG.md`. Baca `CHANGELOG.md` dan file ini sebelum mengirim zip atau deploy.

## Repo GitHub

- Akun GitHub: `Alfin-Olyuno`
- Repo situs ini: `olyuno-web` (`https://github.com/Alfin-Olyuno/olyuno-web.git`)
- Repo aplikasi Android (APK): `olyuno`. Bukan repo ini.
- Repo admin: `olyuno-admin`. Bukan repo ini.
- Push ke branch `main`, Cloudflare Pages otomatis deploy.

## Deploy

- Tanpa build step. Framework preset None, build command kosong, output directory `public`.
- Functions di folder `functions/` ikut di-deploy Cloudflare Pages.
- Variabel di Cloudflare Pages: `SUPABASE_ANON_KEY` (wajib untuk `/status`), `GITHUB_TOKEN` (opsional). Jangan tulis nilainya di file mana pun.
- Aturan CSP di `public/_headers`: tanpa script atau style inline. CSS di `styles.css`, JS di `main.js`.
- Detail lain ada di `README.md`.

## Cek sebelum kirim zip atau deploy

1. Baca `CHANGELOG.md` dan file ini.
2. Baca kode di sekitar bagian yang diubah. Jangan menebak nama fungsi atau path.
3. Ubah teks atau tampilan: cek di desktop dan mobile, tanpa geser samping.
4. Sistem baru mengirim atau menyimpan data (fitur aplikasi, fungsi situs): cek apakah `public/privacy-policy.html` perlu diubah, lalu ubah tanggal "Terakhir diperbarui" dan `lastmod` di `public/sitemap.xml`.
5. Halaman baru: tambahkan ke `public/sitemap.xml` dan footer.
6. Tulis entri baru di paling atas `CHANGELOG.md`: apa yang berubah, dan langkah manual kalau ada.
7. Laporkan apa adanya: yang sudah diuji dan yang belum.
