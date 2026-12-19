# Product Requirements Document (PRD): Portofolio Lana Jauahar & Penambahan 我想学会中文

## 1. Masalah (Problem)
Pengunjung portofolio dan klien memerlukan platform yang jelas dan komprehensif untuk melihat karya pengembangan web (Astro, React, Nuxt, PHP) serta aplikasi mobile (Kotlin Jetpack Compose, Flutter) seperti aplikasi belajar Mandarin **我想学会中文** lengkap dengan demonstrasi tangkapan layar, tautan repositori, dan unduhan APK langsung.

## 2. Tujuan (Goals)
- Menyajikan daftar proyek portofolio yang terstruktur secara profesional dengan dukungan dwibahasa (Bahasa Inggris & Bahasa Indonesia).
- Menambahkan proyek mobile **我想学会中文** dengan detail fitur HSK 1-6 dan tautan APK resmi.
- Memenuhi standar production-ready dokumentasi (R92, R97).

## 3. Scope
- Antarmuka web portfolio berbasis Astro + React + TypeScript + Tailwind CSS.
- Komponen proyek portofolio (`Projects.astro`) yang mendukung tautan GitHub, Live Demo, dan Download APK.
- Dokumentasi lengkap di direktori `docs/`.

## 4. Acceptance Criteria
- [x] Proyek `Mandarin Learning App (我想学会中文)` berhasil ditambahkan ke `src/data/projects.ts`.
- [x] Tombol unduh APK (`Download APK`) dirender dengan benar ketika properti `apk` tersedia pada item proyek.
- [x] Entri changelog tercatat di `CHANGELOG.md` sesuai R87.
- [x] Rangkaian 16 dokumen lengkap tersedia di `docs/`.
