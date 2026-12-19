# Changelog

Semua perubahan penting pada proyek ini dicatat di file ini.
Format per entri: tanggal, kategori (Added/Changed/Fixed/Removed/Security/Deprecated), ringkasan bahasa awam, referensi.

## 2026-12-19

### Added
- Menyalin gambar, detail, stack, dan tautan (GitHub & Live URL) untuk proyek **Smart Waste Management**, **LPK Portal**, dan **TaskKu** dari direktori sumber `lanajauhar`. Referensi: `src/data/projects.ts`, `src/assets/porto/smartwaste.png`, `src/assets/porto/lpkjos.png`, `src/assets/porto/taskku.png`.
- Memperbarui aset gambar tangkapan layar/mockup `woxiangxuezhongwen.png` untuk proyek portofolio **Mandarin Learning App (我想学会中文)** dengan mockup visual 15 layar antarmuka terbaru (Android 14, Material Design 3, Offline) sesuai [Image 1]. Referensi: `src/assets/porto/woxiangxuezhongwen.png`, `src/data/projects.ts`.

### Added
- Menambahkan aset tangkapan layar/mockup 15 layar antarmuka `woxiangxuezhongwen.png` untuk proyek aplikasi mobile `Mandarin Learning App (我想学会中文)` di portofolio. Referensi: `src/data/projects.ts`, `src/assets/porto/woxiangxuezhongwen.png`.
- Menambahkan proyek aplikasi mobile `Mandarin Learning App (我想学会中文)` ke portofolio. Aplikasi offline berbasis Android (Kotlin, Jetpack Compose, Material Design 3) dengan kosakata HSK 1-9, kartu kata, latihan menulis karakter, membaca kalimat, berbicara, dan 15 layar antarmuka. Menyediakan tautan repositori GitHub dan unduhan langsung APK (`https://rsvsqxjzakbfaqajtiid.supabase.co/storage/v1/object/public/releases/woxiangxuezhongwen.apk`). Referensi: `src/data/projects.ts`, `src/components/Projects.astro`, `src/data/types.ts`.

### Fixed
- Memperbaiki urutan render elemen DOM pada navbar desktop (1440px ke atas) sehingga tombol pemilihan bahasa (EN/ID) dan tema (terang/gelap/sistem) berpindah ke **sebelah kanan**, sementara daftar tautan navigasi (`navbar_links`) tetap berada di **tengah** dan logo di sebelah kiri sesuai ekspektasi tata letak responsif. Referensi: `src/components/Navbar.tsx`.
- Perbaikan perilaku navbar: menghilangkan jeda timer 300ms yang membuat navbar berkedip saat digulir, diganti dengan deteksi arah gulir alami (sembunyikan navbar saat menggulir ke bawah, tampilkan saat menggulir ke atas). Menambahkan kunci gulir halaman (`body overflow: hidden`) dan penutupan otomatis saat klik di luar menu mobile. Referensi: `src/components/Navbar.tsx`.
- Tata letak navbar desktop (1280px & 1440px+): memposisikan menu navigasi (Home sampai Contact) di **tengah** secara absolut (`left: 50%; transform: translateX(-50%)`), menempatkan logo di sisi kiri, serta tombol bahasa (EN) dan tema di bagian **kanan** (`margin-left: auto`), semuanya dalam satu baris horizontal (`white-space: nowrap`). Referensi: `src/styles/global.css`.

## 2026-12-18

### Changed
- Tata letak navbar desktop: daftar menu navigasi (`navbar_links`) kini diposisikan tepat di tengah layar, dengan logo di sisi kiri dan tombol bahasa/tema dikelompokkan di sisi kanan. Sebelumnya daftar menu ikut menempel di kanan atau kiri. Di bawah 1280px tata letak mobile/tablet tetap responsif. Referensi: `src/components/Navbar.tsx`, `src/styles/global.css`.

### Fixed
- Navbar kini selalu menempel di sisi kanan pada semua ukuran layar. Sebelumnya di layar sangat lebar konten navbar dibatasi 1600px dan berada di tengah, lalu pada lebar 1025-1279px menu desktop meluber keluar layar. Container navbar dibuat selebar layar, menu desktop baru tampil mulai 1280px dengan jarak lebih rapat, dan di bawah itu tombol menu (hamburger) tetap di kanan. Referensi: `src/styles/global.css`, `src/components/Navbar.tsx`.
- GitHub Pages sekarang dibangun dengan Astro lewat GitHub Actions, bukan dengan Jekyll bawaan GitHub yang gagal membaca file `.astro` sehingga deployment selalu merah. Ditambah workflow deploy Pages dan base path khusus GitHub Pages; domain utama tetap dibangun tanpa base path seperti sebelumnya. Referensi: `.github/workflows/pages.yml`, `astro.config.mjs`.
- Ikon sosial, favicon, CV, dan tautan halaman layanan kini memakai base path aplikasi. Sebelumnya path absolut seperti `/whatsapp.svg` rusak (404) saat situs dibuka dari subpath GitHub Pages; base path dinormalisasi selalu memakai garis miring di akhir agar penggabungan path tidak rusak. Di domain utama path-nya tetap sama seperti sebelumnya. Referensi: `src/data/social.ts`, `src/components/Hero.astro`, `src/components/Footer.astro`, `src/components/Navbar.tsx`, `src/layouts/Layout.astro`, `src/pages/`, `astro.config.mjs`.
