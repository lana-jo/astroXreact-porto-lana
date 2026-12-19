import iMini from '../assets/porto/iMini.png';
import inv from '../assets/porto/invApp.png';
import woxiangxuezhongwen from '../assets/porto/woxiangxuezhongwen.png';
import contactApi from '../assets/porto/beCA.png';
import BookShelf from '../assets/porto/beBS.png';
import dataDiri from '../assets/porto/mockup-web-data-diri.jpg';
import perpus from '../assets/porto/mockup-perpusPHP.jpg';
import pw from '../assets/porto/la-pos-web.png';
import fNoteApp from '../assets/porto/mockup-flutter-NoteApp.jpg';
import saasPos from '../assets/porto/saas-pos.png';
import smartWaste from '../assets/porto/smartwaste.png';
import lpk from '../assets/porto/lpkjos.png';
import TaskKu from '../assets/porto/taskku.png';
import type { Project } from './types';

export const projects: Project[] = [
	{
		title: 'Mandarin Learning App (我想学会中文)',
		titleId: 'Aplikasi Belajar Mandarin (我想学会中文)',
		detail: 'Offline Mandarin Learning mobile application following HSK 1-9 vocabulary (HSK 1 to 9), featuring flashcards, character writing practice, reading sentences, speaking practice, progress tracking, and 15 Material Design 3 screens.',
		detailId: 'Aplikasi mobile belajar bahasa Mandarin offline berdasarkan kosakata HSK 1-9, dilengkapi kartu kata, latihan menulis karakter, latihan membaca kalimat, latihan berbicara, pelacakan progres, dan 15 layar Material Design 3.',
		stack: 'Kotlin, Jetpack Compose, Material Design 3, Room Database, Supabase, MVVM',
		github: 'https://github.com/lana-jo/woxiangxuezhongwen',
		apk: 'https://rsvsqxjzakbfaqajtiid.supabase.co/storage/v1/object/public/releases/woxiangxuezhongwen.apk',
		img: woxiangxuezhongwen
	},
	{
		title: 'Smart Waste Management',
		titleId: 'Smart Waste Management',
		detail: 'AI-powered waste reporting and classification system: users upload waste photos from mobile or web, a Keras model classifies them (organic, plastic, paper), and admins follow up via a dashboard.',
		detailId: 'Sistem pelaporan dan klasifikasi sampah berbasis AI: user kirim foto sampah dari mobile atau web, model Keras mengelompokkannya (organik, plastik, kertas), admin menindaklanjuti lewat dashboard.',
		stack: 'Next.js 16, React 19, FastAPI, TensorFlow/Keras, PostgreSQL, React Native (Expo)',
		github: 'https://github.com/lana-jo/smart-waste-management',
		live: 'https://smart-waste.latech.web.id',
		img: smartWaste
	},
	{
		title: 'LPK Portal',
		titleId: 'Portal LPK',
		detail: 'Multi-tenant portal for a vocational training center (LPK): tenant subdomains, member management, payments, attendance monitoring, and MFA-protected auth.',
		detailId: 'Portal multi-tenant untuk Lembaga Pelatihan Kerja: sub-domain per tenant, manajemen member, pembayaran, monitoring absensi, dan autentikasi ber-MFA.',
		stack: 'Go, pgx, PostgreSQL, Flutter',
		github: 'https://github.com/lana-jo/lpk',
		live: 'https://lpkjos.my.id',
		img: lpk
	},
	{
		title: 'TaskKu',
		titleId: 'TaskKu',
		detail: 'Cross-platform task management app (Android, iOS, desktop) with a clean Compose UI, built with Kotlin Multiplatform.',
		detailId: 'Aplikasi manajemen tugas lintas platform (Android, iOS, desktop) dengan UI Compose yang bersih, dibangun dengan Kotlin Multiplatform.',
		stack: 'Kotlin Multiplatform, Jetpack Compose',
		github: 'https://github.com/lana-jo/TaskKu',
		img: TaskKu
	},
	{
		title: 'NuxtJS SAAS POS',
		titleId: 'SAAS POS NuxtJS',
		detail: 'Full-stack SAAS Point of Sale platform with multi-tenant architecture, real-time analytics, inventory management, and role-based access control.',
		detailId: 'Platform SAAS Point of Sale full-stack dengan arsitektur multi-tenant, analitik real-time, manajemen inventaris, dan kontrol akses berbasis peran.',
		stack: 'Nuxt 3, Vue 3, TypeScript, Tailwind CSS, Pinia, PostgreSQL',
		github: 'https://github.com/lana-jo',
		live: 'https://demo-sejahtera-pos.latech.web.id/',
		img: saasPos
	},
	{
		title: 'PHP Library System',
		titleId: 'Sistem Perpustakaan PHP',
		detail: 'Developed a web-based library management system with CRUD and authentication.',
		detailId: 'Mengembangkan sistem manajemen perpustakaan berbasis web dengan CRUD dan autentikasi.',
		stack: 'PHP, MySQL, CRUD',
		github: 'https://github.com/lana-jo/PerpusPHP',
		img: perpus
	},
	{
		title: 'NEXTJS POS',
		titleId: 'POS NEXTJS',
		detail: 'Modern Point of Sale application featuring real-time transaction tracking and inventory management.',
		detailId:
			'Aplikasi Point of Sale modern dengan pelacakan transaksi real-time dan manajemen inventaris.',
		stack: 'Next.js, Tailwind CSS, PostgreSQL, TypeScript, Cloudflare Tunnel',
		img: pw
	},
	{
		title: 'Mini Inventory App',
		titleId: 'Aplikasi Inventaris Mini',
		detail:
			'A lightweight inventory management application featuring real-time data synchronization and secure CRUD operations.',
		detailId:
			'Aplikasi manajemen inventaris ringan dengan sinkronisasi data real-time dan operasi CRUD yang aman.',
		stack: 'Kotlin, Jetpack Compose, Supabase, MVVM Architecture, Coroutines, Flow',
		github: 'https://github.com/lana-jo/jetpack-compose-InventoryMini-supabase',
		img: iMini
	},
	{
		title: 'Inventory App',
		titleId: 'Aplikasi Inventaris',
		detail:
			'Comprehensive inventory system featuring advanced search, secure user authentication, and offline data persistence using local database.',
		detailId:
			'Sistem inventaris komprehensif dengan pencarian lanjutan, autentikasi pengguna yang aman, dan penyimpanan data offline menggunakan database lokal.',
		stack: 'Kotlin, Jetpack Compose, Supabase, Room Database, DataStore, MVVM, WorkManager',
		github: 'https://github.com/lana-jo/jetpackCompose-CRUDSearch-Supabase',
		img: inv
	},
	{
		title: 'Book API Backend',
		titleId: 'Backend API Buku',
		detail:
			'A scalable RESTful API designed for seamless book cataloging, featuring modular architecture and robust data validation.',
		detailId:
			'REST API yang scalable untuk katalog buku, dengan arsitektur modular dan validasi data yang kuat.',
		stack: 'Node.js, Express.js, REST API, JSON, Postman',
		github: 'https://github.com/lana-jo/expressJSAPI',
		img: BookShelf
	},
	{
		title: 'Contact API Backend',
		titleId: 'Backend API Kontak',
		detail:
			'Enterprise-ready REST API for contact management, built with a focus on high performance and clean architectural principles.',
		detailId:
			'REST API siap produksi untuk manajemen kontak, dibangun dengan fokus pada performa tinggi dan prinsip arsitektur yang bersih.',
		stack: 'Java, Spring Boot, MySQL, JPA/Hibernate, Maven',
		github: 'https://github.com/lana-jo/JavaSpringBoot-Contact-API-mysql',
		img: contactApi
	},
	{
		title: 'Flutter NoteApp',
		titleId: 'Aplikasi Catatan Flutter',
		detail:
			'Cross-platform mobile note-taking app offering smooth UI and local data storage, ensuring high user accessibility.',
		detailId:
			'Aplikasi pencatatan lintas platform dengan UI yang halus dan penyimpanan data lokal untuk aksesibilitas pengguna yang tinggi.',
		stack: 'Dart, Flutter, SQLite, Provider State Management',
		github: 'https://github.com/lana-jo/Flutter-crud-dasar',
		img: fNoteApp
	},
	{
		title: 'PHP Data Diri',
		titleId: 'PHP Data Diri',
		detail:
			'A personalized web-based digital portfolio and management system featuring dynamic content rendering and database integration.',
		detailId:
			'Portofolio digital berbasis web dan sistem manajemen dengan rendering konten dinamis dan integrasi database.',
		stack: 'PHP Native, MySQL, HTML5, CSS3, JavaScript',
		github: 'https://github.com/lana-jo/contohCRUDDasarPHPNative',
		img: dataDiri
	}
];
