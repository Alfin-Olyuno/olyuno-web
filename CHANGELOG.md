# CHANGELOG Olyuno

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
