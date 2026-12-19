# Changelog

Semua perubahan penting pada proyek ini dicatat di file ini.
Format per entri: tanggal, kategori (Added/Changed/Fixed/Removed/Security/Deprecated), ringkasan bahasa awam, referensi.

## 2026-12-19

### Fixed
- Perbaikan perilaku navbar: menghilangkan jeda timer 300ms yang membuat navbar berkedip saat digulir, diganti dengan deteksi arah gulir alami (sembunyikan navbar saat menggulir ke bawah, tampilkan saat menggulir ke atas). Menambahkan kunci gulir halaman (`body overflow: hidden`) dan penutupan otomatis saat klik di luar menu mobile. Referensi: `src/components/Navbar.tsx`.
- Tata letak satu baris (single line) pada layar desktop dan 1440px+: mengubah grid layout navbar menjadi flexbox dengan `flex-wrap: nowrap`, memastikan seluruh menu navigasi (Home sampai Contact) sejajar di baris yang sama dengan tombol bahasa (EN) dan tema di sisi kanan tanpa turun ke baris kedua. Referensi: `src/styles/global.css`.

## 2026-12-18

### Changed
- Tata letak navbar desktop: daftar menu navigasi (`navbar_links`) kini diposisikan tepat di tengah layar, dengan logo di sisi kiri dan tombol bahasa/tema dikelompokkan di sisi kanan. Sebelumnya daftar menu ikut menempel di kanan atau kiri. Di bawah 1280px tata letak mobile/tablet tetap responsif. Referensi: `src/components/Navbar.tsx`, `src/styles/global.css`.

### Fixed
- Navbar kini selalu menempel di sisi kanan pada semua ukuran layar. Sebelumnya di layar sangat lebar konten navbar dibatasi 1600px dan berada di tengah, lalu pada lebar 1025-1279px menu desktop meluber keluar layar. Container navbar dibuat selebar layar, menu desktop baru tampil mulai 1280px dengan jarak lebih rapat, dan di bawah itu tombol menu (hamburger) tetap di kanan. Referensi: `src/styles/global.css`, `src/components/Navbar.tsx`.
- GitHub Pages sekarang dibangun dengan Astro lewat GitHub Actions, bukan dengan Jekyll bawaan GitHub yang gagal membaca file `.astro` sehingga deployment selalu merah. Ditambah workflow deploy Pages dan base path khusus GitHub Pages; domain utama tetap dibangun tanpa base path seperti sebelumnya. Referensi: `.github/workflows/pages.yml`, `astro.config.mjs`.
- Ikon sosial, favicon, CV, dan tautan halaman layanan kini memakai base path aplikasi. Sebelumnya path absolut seperti `/whatsapp.svg` rusak (404) saat situs dibuka dari subpath GitHub Pages; base path dinormalisasi selalu memakai garis miring di akhir agar penggabungan path tidak rusak. Di domain utama path-nya tetap sama seperti sebelumnya. Referensi: `src/data/social.ts`, `src/components/Hero.astro`, `src/components/Footer.astro`, `src/components/Navbar.tsx`, `src/layouts/Layout.astro`, `src/pages/`, `astro.config.mjs`.
