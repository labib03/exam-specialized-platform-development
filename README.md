# 🇮🇩 NusantaraGuide - Specialized Multiplatform Travel & Cultural Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.1.7-black?logo=next.js)](https://nextjs.org/)
[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61DAFB?logo=react)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo)](https://expo.dev/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas%20Cloud-47A248?logo=mongodb)](https://www.mongodb.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS%203.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel Deployed](https://img.shields.io/badge/Deployment-Vercel%20Live-brightgreen?logo=vercel)](https://nusantara-guide.vercel.app)

> **Platform Terintegrasi Web & Mobile** untuk eksplorasi destinasi wisata, kuliner legendaris, akomodasi, dan cagar budaya Nusantara dengan sistem rekomendasi cerdas, pemetaan geospasial interaktif, dan pemutar video terkurasi.

🌐 **Live Web Application:** [https://nusantara-guide.vercel.app](https://nusantara-guide.vercel.app)  
📱 **Mobile Expo Dashboard:** [https://expo.dev/accounts/gildorath/projects/nusantara-guide](https://expo.dev/accounts/gildorath/projects/nusantara-guide)  
🚀 **Production EAS Update (Expo Go):** [https://expo.dev/accounts/gildorath/projects/nusantara-guide/updates/b79e379d-d01a-4ffc-b8e2-eaf296343d6d](https://expo.dev/accounts/gildorath/projects/nusantara-guide/updates/b79e379d-d01a-4ffc-b8e2-eaf296343d6d)  
📦 **Direct Install Standalone APK (Android):** [https://expo.dev/accounts/gildorath/projects/nusantara-guide/builds/1e5ce864-1c60-4a49-a15f-6a2fd84fa096](https://expo.dev/accounts/gildorath/projects/nusantara-guide/builds/1e5ce864-1c60-4a49-a15f-6a2fd84fa096)

---

## 📑 Daftar Isi
- [Ringkasan Proyek](#-ringkasan-proyek)
- [4 Pilar Kurasi Nusantara](#-4-pilar-kurasi-nusantara)
- [Fitur Utama Aplikasi](#-fitur-utama-aplikasi)
- [Arsitektur & Struktur Monorepo](#-arsitektur--struktur-monorepo)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Panduan Instalasi & Menjalankan Proyek](#-panduan-instalasi--menjalankan-proyek)
- [Akun Demo Pengujian (Test Credentials)](#-akun-demo-pengujian-test-credentials)
- [Dokumentasi RESTful API v1](#-dokumentasi-restful-api-v1)
- [Panduan Deployment (Web & Mobile)](#-panduan-deployment-web--mobile)
- [Uji Otomatis & Verifikasi Integrasi](#-uji-otomatis--verifikasi-integrasi)

---

## 🌟 Ringkasan Proyek

**NusantaraGuide** dikembangkan sebagai platform khusus berstandar industri dengan arsitektur **Monorepo (pnpm workspaces)**. Platform ini menyinkronkan data secara *real-time* antara aplikasi Web modern (Next.js App Router) dan aplikasi Mobile native (React Native / Expo) melalui backend RESTful API yang aman dengan database cloud **MongoDB Atlas**.

---

## 🏛️ 4 Pilar Kurasi Nusantara

Setiap destinasi dikelompokkan ke dalam 4 kategori tematik dengan palet warna visual yang konsisten:
1. 🌲 **Wisata Alam (Emerald):** Taman Nasional, Kepulauan Karst, Danau Kawah, dan Pegunungan Vulkanik.
2. 🍲 **Kuliner Legendaris (Amber):** Makanan pusaka otentik Nusantara (Rendang Minang, Gudeg, Papeda, Soto Banjar, dll).
3. 🏨 **Penginapan & Resor (Slate):** Resor tebing, vila pegunungan, dan hotel berarsitektur tradisional.
4. 🎭 **Cagar Budaya & Adat (Rose):** Candi abad ke-8, desa adat terpencil, istana kesultanan, dan upacara leluhur.

---

## 🚀 Fitur Utama Aplikasi

### 💻 1. Aplikasi Web (Next.js 15)
- **Interactive Geospatial Map (Leaflet.js):** Peta interaktif seluruh kepulauan Indonesia dengan marker berwarna sesuai kategori, popup detail, dan filter dinamis.
- **Smart Recommendation Engine:** Algoritma pemeringkat konten yang memprioritaskan destinasi berdasarkan preferensi kategori dan wilayah pengguna terdaftar.
- **Curated Video Hub:** Pemutar video YouTube performa tinggi (*React Lite YouTube Embed*) yang memutar dokumenter budaya tanpa memberatkan waktu muat halaman.
- **Live Search & Quick Filter:** Pencarian instan multibahasa/multi-field (judul, kota, provinsi, tag) serta filter kategori dengan indikator counter dinamis.
- **Favorites & Bookmarking Sync:** Fitur simpan destinasi favorit yang tersinkronisasi instan ke database pengguna.
- **Glassmorphic UI & Responsiveness:** Desain antarmuka modern dengan Tailwind CSS, Radix UI, Lucide Icons, dan animasi micro-interactions.

### 📱 2. Aplikasi Mobile (React Native / Expo SDK 54)
- **7 Screens Lengkap:**
  1. `HomeScreen`: Hero banner, pill kategori interaktif, live search bar, dan feed rekomendasi personal.
  2. `ExploreScreen`: Pencarian filter wilayah kepulauan (Sumatera, Jawa, Bali-Nusa Tenggara, Kalimantan, Sulawesi, Maluku-Papua).
  3. `NearbyScreen`: Deteksi GPS *real-time* (`expo-location`) untuk menampilkan destinasi terdekat berdasarkan koordinat geospasial pengguna.
  4. `DetailScreen`: Layar detail lengkap dengan galeri foto, badge pilar, peta Leaflet WebView interaktif, pemutar YouTube player native, estimasi tiket, dan tombol toggle bookmark floating.
  5. `BookmarksScreen`: Koleksi destinasi yang telah disimpan secara lokal & cloud.
  6. `ProfileScreen`: Pengaturan profil, statistik eksplorasi, badge preferensi, dan kontrol sesi.
  7. `OnboardingScreen`: Kustomisasi preferensi pilar dan wilayah saat pertama kali login.
- **Safe Area Insets & Responsive Layout:** Kompatibel penuh dengan notch iPhone dan navigation bar Android menggunakan `react-native-safe-area-context`.
- **State Management & Offline Storage:** Zustand untuk global state dan `@react-native-async-storage/async-storage` untuk persistensi token JWT & data favorit.

---

## 🏗️ Arsitektur & Struktur Monorepo

```text
exam-specialized-platform-development/
├── apps/
│   ├── web/                          # Next.js 15 Web Application & Backend API
│   │   ├── app/
│   │   │   ├── api/v1/               # RESTful API Endpoints (Auth, Destinations, Favorites, Preferences)
│   │   │   ├── explore/              # Explore & Filter Page
│   │   │   ├── destinations/[slug]/  # Dynamic Destination Detail Page
│   │   │   ├── favorites/            # User Bookmarks Page (Protected)
│   │   │   ├── profile/              # User Profile & Preferences Page (Protected)
│   │   │   ├── onboarding/           # Preference Setup Page
│   │   │   ├── icon.svg              # Vector SVG Favicon
│   │   │   ├── layout.tsx            # Root Layout with Font & Toast Provider
│   │   │   └── page.tsx              # Modern Landing Page with Live Search & Map
│   │   ├── components/               # Reusable React UI Components (Navbar, Map, Cards, etc.)
│   │   ├── lib/                      # Database connection, JWT Auth, Mongoose Models
│   │   ├── scripts/
│   │   │   ├── seed.ts               # Database Seeder (32 Indonesian Destinations)
│   │   │   └── test-api.ts           # Automated E2E API Integration Test Suite
│   │   ├── middleware.ts             # Global CORS & Route Protection Middleware
│   │   └── vercel.json               # Serverless Routing & Deployment Config
│   │
│   └── mobile/                       # React Native / Expo SDK 54 Application
│       ├── assets/                   # High-res Icon Assets (icon, adaptive-icon, splash, favicon)
│       ├── src/
│       │   ├── components/           # Mobile UI Components (PillarBadge, DestinationCard, EmptyState)
│       │   ├── navigation/           # Tab Navigator & Stack Navigator
│       │   ├── screens/              # 7 Full Application Screens
│       │   ├── services/             # Axios API Client & Interceptors
│       │   ├── store/                # Zustand Auth & Bookmarks Store
│       │   └── utils/                # Constants, Theme Colors & Formatters
│       ├── app.json                  # Expo Configuration (iOS/Android permissions, Assets)
│       └── eas.json                  # Expo Application Services (EAS Build & Update Profiles)
│
├── package.json                      # Monorepo Root Script Definitions
├── pnpm-workspace.yaml               # Workspace Configuration
└── README.md                         # Project Documentation
```

---

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi |
| :--- | :--- |
| **Monorepo Engine** | [pnpm Workspaces](https://pnpm.io/workspaces) (v10) |
| **Web Frontend** | [Next.js 15 (App Router)](https://nextjs.org/), [React 19](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/) |
| **Mobile Frontend** | [React Native 0.81](https://reactnative.dev/), [Expo SDK 54](https://expo.dev/), [React Navigation 6](https://reactnavigation.org/) |
| **Database** | [MongoDB Atlas (Cloud Cluster)](https://www.mongodb.com/atlas), [Mongoose ORM](https://mongoosejs.com/) |
| **Autentikasi** | [JSON Web Tokens (JWT)](https://jwt.io/), [bcryptjs](https://github.com/dcodeIO/bcrypt.js) |
| **Peta & Geospasial**| [Leaflet.js](https://leafletjs.com/), [React-Leaflet](https://react-leaflet.js.org/), [Expo Location](https://docs.expo.dev/versions/latest/sdk/location/) |
| **Media Player** | [React Lite YouTube Embed](https://github.com/ibrahimcesar/react-lite-youtube-embed), [react-native-youtube-iframe](https://github.com/LonelyCpp/react-native-youtube-iframe) |
| **Deployment Cloud** | [Vercel](https://vercel.com/) (Web & API Serverless), [Expo EAS](https://expo.dev/eas) (Mobile) |

---

## ⚙️ Panduan Instalasi & Menjalankan Proyek

### 1. Prasyarat Sistem
- **Node.js** versi `>= 20.x`
- **pnpm** versi `>= 9.x` (`npm install -g pnpm`)

### 2. Kloning & Instalasi Dependensi
```bash
git clone https://github.com/labib03/exam-specialized-platform-development.git
cd exam-specialized-platform-development
pnpm install
```

### 3. Konfigurasi Environment Variables
Buat berkas `.env` pada direktori root atau `apps/web/.env`:
```env
MONGODB_URI=mongodb+srv://akungeminiai667_db_user:io9kZEB4enB6R1lS@cluster0.3xmiido.mongodb.net/?appName=Cluster0
JWT_SECRET=nusantara-guide-secure-secret-key-2026
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Eksekusi Database Seeder
Menyuntikkan 32 destinasi budaya dan akun demo ke MongoDB Atlas:
```bash
pnpm seed
```

### 5. Menjalankan Aplikasi

#### 🌐 Menjalankan Web App:
```bash
pnpm dev
# Buka http://localhost:3000 pada browser Anda
```

#### 📱 Menjalankan Mobile App:
```bash
pnpm mobile
# Pindai QR code menggunakan aplikasi Expo Go di smartphone Anda (Android / iOS)
```

---

## 👤 Akun Demo Pengujian (Test Credentials)

Gunakan akun berikut untuk menguji seluruh fitur yang membutuhkan autentikasi (Rekomendasi Cerdas, Simpan Favorit, Ubah Preferensi):

- **Email:** `explorer@indonesia-travel.id`
- **Password:** `Password123!`
- **Nama:** `Nusantara Explorer`

*(Atau Anda dapat mendaftarkan akun baru langsung melalui form Register di aplikasi Web maupun Mobile).*

---

## 📡 Dokumentasi RESTful API v1

Base URL Produksi: `https://nusantara-guide.vercel.app/api/v1`

| Method | Endpoint | Proteksi | Deskripsi |
| :--- | :--- | :---: | :--- |
| `POST` | `/auth/register` | Publik | Mendaftarkan akun baru (nama, email, password). |
| `POST` | `/auth/login` | Publik | Autentikasi pengguna & mengembalikan JWT Bearer Token. |
| `GET` | `/destinations` | Publik | Mengambil daftar destinasi (filter: `search`, `category`, `region`, `page`, `limit`). |
| `GET` | `/destinations/:id` | Publik | Mengambil data detail lengkap destinasi berdasarkan ID / Slug. |
| `GET` | `/destinations/nearby` | Publik | Mengambil destinasi terdekat berdasarkan koordinat `lat`, `lng`, dan `maxDistance`. |
| `GET` | `/destinations/recommendations` | JWT | Mengambil rekomendasi destinasi yang dipersonalisasi sesuai profil pengguna. |
| `GET` | `/favorites` | JWT | Mengambil seluruh destinasi yang dibookmark oleh pengguna. |
| `POST` | `/favorites/toggle` | JWT | Menambah / Menghapus destinasi dari daftar bookmark. |
| `GET` | `/user/preferences` | JWT | Mengambil preferensi kategori dan wilayah pengguna. |
| `PUT` | `/user/preferences` | JWT | Memperbarui preferensi pengguna. |

---

## 🚢 Panduan Deployment (Web & Mobile)

### 1. Web Deployment (Vercel)
Aplikasi web telah terkonfigurasi dengan `vercel.json` dan `middleware.ts`:
1. Hubungkan repository GitHub ke [Vercel Dashboard](https://vercel.com/).
2. Masukkan Environment Variables di Vercel Settings:
   - `MONGODB_URI`: URI MongoDB Atlas Anda.
   - `JWT_SECRET`: Secret key JWT aplikasi.
3. Klik **Deploy**. Hasil deployment aktif di: `https://nusantara-guide.vercel.app`

### 2. Mobile Deployment (Expo EAS Build & Update)
Pintasan praktis telah tersedia di `package.json`:

```bash
# 1. Login ke akun Expo
pnpm mobile:login

# 2. Hubungkan project lokal ke expo.dev (Hanya sekali di awal)
pnpm mobile:init

# 3. Build Standalone APK Android (Bisa langsung diinstall di HP)
pnpm mobile:build:apk

# 4. Build Multiplatform Sekaligus (Android + iOS)
pnpm mobile:build:all

# 5. Deploy Over-The-Air Update (OTA)
pnpm mobile:deploy
```

---

## 🧪 Uji Otomatis & Verifikasi Integrasi

Tersedia skrip automated E2E testing terintegrasi di `apps/web/scripts/test-api.ts` yang menguji 7 tahap alur data dari registrasi hingga sinkronisasi bookmark:

```bash
# Menjalankan pengujian otomatis terhadap server lokal / produksi:
pnpm test:api
```

**Hasil Uji Coba (Output Verifikasi):**
```text
======================================================
   NusantaraGuide API & Cross-Platform E2E Test Suite 
   Target Base URL: https://nusantara-guide.vercel.app
======================================================
[STEP 1] Ping Database & Fetch Public Destinations Feed       ✔ PASSED
[STEP 2] Register New User (qa_tester@nusantara-test.id)     ✔ PASSED
[STEP 3] Authenticate & Login User to Obtain JWT Bearer Token ✔ PASSED
[STEP 4] Fetch Personalized Recommendations Feed with Auth    ✔ PASSED
[STEP 5] Toggle Favorite: Add Destination                    ✔ PASSED
[STEP 6] Verify Bookmarked Destination in Favorites List     ✔ PASSED
[STEP 7] Toggle Favorite: Untoggle / Remove Destination       ✔ PASSED
======================================================
   ✔ ALL 7 INTEGRATION TESTS PASSED (100% HEALTHY)
======================================================
```

---

## 📝 Catatan Pengumpulan Ujian

Dokumentasi ini disusun untuk memenuhi seluruh kriteria pengumpulan project:
- ✅ **Aplikasi Web Live Hosting:** [https://nusantara-guide.vercel.app](https://nusantara-guide.vercel.app)
- ✅ **Aplikasi Mobile Terintegrasi:** React Native Expo SDK 54 dengan asset icon, splash, dan integrasi API produksi.
- ✅ **Database Terhubung:** MongoDB Atlas Cloud aktif dengan 32 destinasi dan geospatial index.
- ✅ **Source Code Siap Eksekusi:** Struktur Monorepo bersih, type-safe TypeScript, dan bebas error linting.
