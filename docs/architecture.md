# Architecture & Design Document

## 1. Arsitektur Sistem
Proyek ini dibangun menggunakan **Astro 5** dengan integrasi **React** untuk komponen interaktif dan **Tailwind CSS** untuk styling responsif. Data proyek portofolio dikelola secara terpusat dalam TypeScript (`src/data/projects.ts`).

## 2. ERD & Data Model (Project Entity)
```ts
export interface Project {
	title: string;
	titleId: string;
	detail: string;
	detailId: string;
	stack: string;
	img: ImageMetadata;
	github?: string;
	live?: string;
	apk?: string;
}
```

## 3. ADR (Architecture Decision Records)
- **ADR-001**: Pemilihan Astro untuk performa static site generation (SSG) terbaik dengan komponen React islands interaktif.
- **ADR-002**: Penambahan properti `apk` opsional pada antarmuka `Project` untuk mendukung unduhan aplikasi Android langsung dari portofolio.
