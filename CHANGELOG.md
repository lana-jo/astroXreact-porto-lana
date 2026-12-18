# Changelog

Semua perubahan penting pada proyek ini dicatat di file ini.
Format per entri: tanggal, kategori (Added/Changed/Fixed/Removed/Security/Deprecated), ringkasan bahasa awam, referensi.

## 2026-12-18

### Changed
- Tata letak navbar desktop: tombol bahasa dan tema dipindah ke grup kanan, tepat setelah daftar menu (menu, lalu tombol bahasa, lalu tombol tema) di tepi kanan layar pada lebar 1280px ke atas, agar daftar menu tidak terlihat menggantung di tengah. Di bawah 1280px tombol tetap di kanan bersama hamburger seperti sebelumnya. Referensi: `src/styles/global.css`.

### Fixed
- Navbar kini selalu menempel di sisi kanan pada semua ukuran layar. Sebelumnya di layar sangat lebar konten navbar dibatasi 1600px dan berada di tengah, lalu pada lebar 1025-1279px menu desktop meluber keluar layar. Container navbar dibuat selebar layar, menu desktop baru tampil mulai 1280px dengan jarak lebih rapat, dan di bawah itu tombol menu (hamburger) tetap di kanan. Referensi: `src/styles/global.css`, `src/components/Navbar.tsx`.
- GitHub Pages sekarang dibangun dengan Astro lewat GitHub Actions, bukan dengan Jekyll bawaan GitHub yang gagal membaca file `.astro` sehingga deployment selalu merah. Ditambah workflow deploy Pages dan base path khusus GitHub Pages; domain utama tetap dibangun tanpa base path seperti sebelumnya. Referensi: `.github/workflows/pages.yml`, `astro.config.mjs`.
- Ikon sosial, favicon, CV, dan tautan halaman layanan kini memakai base path aplikasi. Sebelumnya path absolut seperti `/whatsapp.svg` rusak (404) saat situs dibuka dari subpath GitHub Pages; base path dinormalisasi selalu memakai garis miring di akhir agar penggabungan path tidak rusak. Di domain utama path-nya tetap sama seperti sebelumnya. Referensi: `src/data/social.ts`, `src/components/Hero.astro`, `src/components/Footer.astro`, `src/components/Navbar.tsx`, `src/layouts/Layout.astro`, `src/pages/`, `astro.config.mjs`.
