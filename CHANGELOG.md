# CHANGELOG Olyuno

## Situs web olyuno.my.id: halaman Kebijakan Privasi (2026-12-05)
- Tambah: halaman `/privacy-policy` (file `public/privacy-policy.html`, dilayani Cloudflare Pages tanpa redirect). Isinya disusun dari kode Olyuno v1.0.3 (izin di AndroidManifest, host jaringan, Firebase Cloud Messaging, ai-proxy, login YouTube Music) dan tabel Supabase (`device_tokens`, `rate_limits`; tidak ada tabel riwayat obrolan).
- Tambah: tautan "Kebijakan Privasi" di footer beranda dan changelog; URL masuk `sitemap.xml`; gaya `.legal` di `styles.css`.
- Ubah: teks Privacy Policy ditulis ulang. "Siapa kami" jadi "Pembuat Olyuno"; alurnya dibuat berurutan (perangkat, izin, data keluar, AI, akun, notifikasi, situs, hapus data). Tiap klaim dicek ke kode v1.0.3: hanya Firebase Messaging sebagai SDK pihak ketiga (build.gradle.kts), `logout()` menghapus data akun dan cookie WebView, pencatatan riwayat putar ke YouTube mengikuti `autoSync`, mikrofon hanya lewat `SpeechRecognizer`. Dihapus: bagian "Anak-anak" (tidak ada dasarnya di kode) dan kata-kata pembuka berlebihan.
- Catatan: kontak memakai halaman isu GitHub, belum ada email. Kalau fitur baru mengirim data baru (analitik, akun, dll.), halaman ini harus diperbarui.

## Situs web olyuno.my.id: SEO untuk indeks Google (2026-12-05)
- Tambah: data terstruktur JSON-LD `SoftwareApplication` di `public/index.html` (nama, kategori, Android 8.0+, gratis). Tidak diblokir CSP karena bukan script yang dijalankan.
- Tambah: `og:locale` (id_ID) dan tag `twitter:title`, `twitter:description`, `twitter:image` di beranda.
- Ubah: `public/sitemap.xml` diberi `lastmod` 2026-12-05.
- Catatan: sudah ada dari sebelumnya dan tidak diubah: canonical, meta description, `robots.txt` (Allow, Sitemap), `404.html` noindex.
- Langkah manual (di luar kode): daftar ke Google Search Console, kirim sitemap, minta pengindeksan URL beranda.

## Situs web olyuno.my.id: tampilan baru sesuai Preview v3 (2026-12-05)
- Ubah: beranda dibuat ulang persis seperti `Preview__Web_Olyuno_beranda_v3.html` (hero lirik, daftar fitur bernomor 01 sampai 04, kartu Statistik, Ekualiser, Timer tidur, "Dan masih banyak lagi", kartu Unduh dengan langkah pasang dan izin, FAQ tiga kelompok). Teks dan 14 gambar dicek sama dengan preview.
- Ubah: halaman `/changelog` dan `404` memakai header, footer, font (Gabarito dan Onest), dan warna baru.
- Ubah: semua tangkapan layar jadi file di `public/assets/shots/` (bukan data inline), karena CSP situs melarang style dan script inline.
- Tetap berfungsi: tombol Unduh di kartu Unduh ke `/download`; versi (`data-version`) dan ukuran APK (`data-size`) dari `/api/latest`; daftar rilis di `/changelog` dari `/api/releases`; FAQ buka tutup; tautan Changelog dan GitHub; meta SEO, canonical, OG, sitemap, robots, `_headers`, fungsi Cloudflare. Fungsi di `functions/` tidak diubah.
- Catatan: tombol Unduh di header dan hero menggulir ke bagian Cara pasang (sesuai preview); unduhan langsung ada di kartu Unduh.
- Tambah: pemisah " · " antara ukuran APK dan kalimat di bawah tombol Unduh.
- Diuji di browser dengan CSP asli dan API tiruan (desktop dan mobile): tanpa error CSP, tanpa gambar rusak, tanpa geser samping. Belum diuji dengan API GitHub asli.

## Preview web beranda v3 (2026-12-05)
- Ubah: bagian "Coba fiturnya langsung" (tab + mockup web interaktif) diganti susunan preview tangkapan layar ala auvalys.id.
- Tambah: daftar fitur bernomor (01 Audio dan Video, 02 Cari lewat suara, 03 Dynamic Island, 04 Tampilan), tiap fitur punya teks, poin, dan frame layar HP dengan caption.
- Tambah: bagian "Dan yang tidak kalah penting" berisi kartu Statistik, Ekualiser, Timer tidur.
- Hapus: JavaScript demo interaktif lama (tidak dipakai lagi).
- Catatan: frame layar masih ilustrasi statis berdata contoh. Ganti isi `.ph` dengan `<img>` screenshot asli Olyuno kalau sudah ada.
- Ubah: preview halaman lirik di hero diperkecil (lebar maks 340px jadi 230px).
- Ubah: preview Audio (01) memakai screenshot asli 127036.png, bukan ilustrasi CSS.
- Ubah: preview Audio, Video (01), dan halaman lirik (hero) memakai screenshot asli (127052, 127051, 127048).
- Ubah: preview Cari lewat suara (02) memakai screenshot asli 127055.
- Ubah: preview Dynamic Island (03), pulau kecil dan kartu terbuka, memakai screenshot asli 127064 dan 127063.
- Ubah: preview Tampilan (04) memakai screenshot asli Pustaka tema Putih, Hitam, dan Kustom (127065, 127067, 127066), menggantikan Kaca.
- Ubah: preview Statistik dan Recap (05) dan Ekualiser (06) memakai screenshot asli (127070, 127071).
- Ubah: preview Timer tidur (07) memakai screenshot asli 127073. Semua preview kini screenshot asli.
- File: Preview__Web_Olyuno_beranda_v3.html
