# CHANGELOG Olyuno

## Situs web olyuno.my.id: /status refresh tiap 5 detik (2026-12-11, r8)
- Ubah: `public/main.js` memuat ulang status tiap 5 detik (sebelumnya 30). `functions/api/status.js` cache dipendekkan ke 5 detik (sebelumnya 30 dan 15) supaya data benar-benar segar. `status/index.html` memakai `main.js?v=r8`. Halaman lain masih `?v=r7` (tidak masalah, hanya `initStatus` yang berubah).
- Catatan: ini sekitar 12 permintaan per menit per pengunjung ke Supabase lewat fungsi Cloudflare; pantau kuota gratis kalau pengunjung banyak.
- Belum diuji di browser.

## Situs web olyuno.my.id: bagian "Kejadian 7 hari terakhir" dihapus dari /status (2026-12-11, r7)
- Hapus: judul, catatan, dan kartu grafik (Aplikasi berhenti, Gagal putar, Gagal muat) di `public/status/index.html`; kode `renderCards` di `public/main.js`; gaya `.st-h`, `.st-grid`, `.st-card`, `.st-bars`, `.st-days` di `public/styles.css`. Deskripsi meta halaman disesuaikan.
- Tetap: kartu status utama, Aplikasi/Server/Terakhir dicek, `functions/api/status.js` tidak diubah (masih mengirim `days`, tidak dipakai lagi).
- Tambah: `?v=r7` pada `styles.css` dan `main.js` di semua halaman, supaya browser tidak memakai `main.js` lama (yang masih mencari kartu grafik dan membuat /status tampil "Status belum bisa dimuat"). Naikkan nomor ini tiap ubah CSS/JS.
- Diuji: sintaks `main.js` OK. Belum diuji di browser.

## Situs web olyuno.my.id: Privacy Policy, poin MusicBrainz dan Wikipedia dihapus (2026-12-08, r6)
- Hapus: satu poin "MusicBrainz dan Wikipedia" di bagian "Data yang keluar dari perangkatmu" (`public/privacy-policy.html`). Hanya itu yang berubah; tanggal "Terakhir diperbarui" dan `sitemap.xml` tetap 8 Desember 2026.
- Peringatan: kode aplikasi r122 (`ai/AiTools.kt`) masih memanggil MusicBrainz dan Wikipedia untuk Olyuno AI, jadi kebijakan ini kini tidak menyebutnya. Hapus fiturnya dari aplikasi, atau kembalikan poinnya.

## Situs web olyuno.my.id: Privacy Policy ditulis ulang sesuai Olyuno V1.2.0 r118 (2026-12-08)
- Ubah: `public/privacy-policy.html` disusun ulang dari kode aplikasi (AndroidManifest, build.gradle.kts, semua host jaringan, `data/*`, `ai/*`, `recognize/*`, `player/*`), file `supabase/*.sql`, serta tabel dan Edge Function `ai-proxy` yang aktif di Supabase. Tanggal jadi 8 Desember 2026; `sitemap.xml` lastmod ikut.
- Tambah: bagian Akun Olyuno (masuk dengan Google: data akun di Supabase Auth, isi `user_backups`, yang tidak ikut sinkron, RLS, akses pengelola, simpanan akun lama di perangkat, keluar tidak menghapus data server).
- Tambah: Kenali musik (Shazam, sidik jari di detik 4/8/12, rekaman hanya di memori), dikte suara di Cari dan Tanya Olyuno, Romanisasi dan terjemahan Gemini lewat server, Wikipedia di Olyuno AI, BiniLyrics, kode negara ke YouTube Music, cek rilis baru tiap ~1 jam, foto/poster/video bagikan, pemotong latar (model di aplikasi, cadangan ML Kit), laporan error anonim (30 hari), status layanan, halaman /status, unduhan APK lewat server situs.
- Ubah: "tidak punya akun sendiri" dan "tidak mengunggah pustaka lagumu" dihapus (tidak benar lagi sejak akun Olyuno). Pembatas laju AI kini ditulis lengkap: hitungan per ID acak dan per alamat IP (tabel `rate_limits`, dibersihkan sekitar 2 hari). Bagian akun YouTube kini menyebut nama, email, dan foto ikut tersimpan di perangkat, bukan hanya cookie.
- Catatan: Edge Function `video-token` aktif di Supabase tetapi tidak dipakai kode r118 (video dibuat di perangkat), jadi tidak ditulis. Belum ada tombol hapus akun di aplikasi; penghapusan akun diarahkan ke halaman isu GitHub.

## Situs web olyuno.my.id: halaman /status (2026-12-08, r3)
- Tambah: halaman `/status` (`public/status/index.html`) dan Function `/api/status` (`functions/api/status.js`). Menampilkan mode layanan (Normal / Gangguan / Perbaikan beserta pesannya), status server, dan jumlah Aplikasi berhenti, Gagal putar, Gagal muat 7 hari terakhir. Datanya sama dengan Monitor di admin app (tabel `app_status` dan `app_errors`), tapi tanpa nama error, lokasi kode, versi, dan kunci AI. Diperbarui otomatis tiap 30 detik.
- Tambah: tautan "Status" di footer, URL masuk `sitemap.xml`, gaya `.st-*` di `styles.css`, fungsi `initStatus()` di `main.js` (tanpa style/script inline, sesuai CSP).
- Tambah: `functions/_lib/supabase.js` (alamat project Supabase, publik).
- Langkah manual (wajib): (1) jalankan `supabase/public_status.sql` dari repo Olyuno di Supabase (membuat RPC `public_status`, hanya jumlah per hari); (2) di Cloudflare Pages isi variabel `SUPABASE_ANON_KEY` dengan kunci anon yang sama dengan di aplikasi, lalu deploy ulang. Tanpa keduanya `/status` menampilkan "Status belum bisa dimuat".
- Catatan: tidak ada data baru yang dikumpulkan (hanya membaca jumlah laporan yang sudah ada), jadi Privacy Policy tidak diubah. Belum diuji di Cloudflare Pages dan belum diuji dengan Supabase asli.

## Situs web olyuno.my.id: Privacy Policy untuk impor playlist (2026-12-06)
- Tambah: poin "Impor playlist" di bagian "Data yang keluar dari perangkatmu" (`public/privacy-policy.html`): link Spotify/Deezer dibuka lewat open.spotify.com / api.deezer.com, judul dan artis dikirim ke YouTube Music untuk pencocokan, daftar tempelan dan file tidak dikirim ke server Olyuno.
- Ubah: tanggal "Terakhir diperbarui" jadi 6 Desember 2026; `sitemap.xml` lastmod privacy-policy ikut 2026-12-06.
- Catatan: belum diuji di Cloudflare Pages; deploy ulang supaya tampil.

## Situs web olyuno.my.id: versi di hasil Google dan identitas pembuat (2026-12-06)
- Penyebab Ringkasan AI Google menyebut v1.0.3: teks cadangan versi di `public/index.html` masih v1.0.3, sedangkan versi asli diisi lewat `/api/latest`, dan `robots.txt` memblokir `/api/` sehingga Googlebot tidak pernah melihat versi terbaru.
- Ubah: teks cadangan versi di beranda jadi v1.1.1 (rilis terbaru saat ini).
- Ubah: `robots.txt` mengizinkan `/api/latest` (sisanya di `/api/` dan `/download` tetap diblokir). Fungsi `json()` di `functions/_lib/github.js` kini menambah header `X-Robots-Tag: noindex` supaya JSON tidak masuk indeks.
- Ubah: JSON-LD beranda jadi tiga bagian yang saling terhubung: `WebSite` (nama Olyuno, nama lain "Olyuno APK"), `Person` pembuat (PINZZ, tautan GitHub), dan `SoftwareApplication` (kini memuat `downloadUrl`, `isAccessibleForFree`, `author`). Sengaja tidak memasang `softwareVersion` supaya tidak basi lagi.
- Tambah: `meta robots` dengan `max-image-preview:large`, serta `og:image:width`, `og:image:height`, `og:image:alt` di beranda; tag `og:*` dan `twitter:card` yang kurang di `/changelog`; `twitter:card` di `/privacy-policy`.
- Ubah: `sitemap.xml` lastmod beranda jadi 2026-12-06.
- Langkah manual (di luar kode): deploy ulang, lalu di Search Console buka Pemeriksaan URL untuk beranda dan tekan "Minta pengindeksan". Ringkasan AI baru menyesuaikan setelah beberapa hari sampai minggu.
- Catatan: tidak ada data baru yang dikumpulkan, jadi Privacy Policy tidak diubah. Belum diuji di Cloudflare Pages.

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
