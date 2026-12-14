# Architecture Audit — my-webporto-rect

Dokumen ini merupakan hasil audit arsitektur menyeluruh terhadap codebase **my-webporto-rect** yang dilakukan oleh Senior Frontend Architect. Analisis ini mencakup deteksi dependensi, struktur folder, inventaris komponen, pemetaan skema data statis, sistem navigasi/routing, arsitektur styling, alur data saat ini, serta analisis hambatan dan rekomendasi strategis sebelum transformasi ke Content Management System (CMS).

---

## 1. Tech Stack

| Kategori | Tools / Library | Versi | Catatan & Peran Arsitektur |
| :--- | :--- | :--- | :--- |
| **Core Framework** | React | `^19.0.0` | React v19 terbaru dengan JSX runtime modern. |
| **DOM Renderer** | React DOM | `^19.0.0` | Entry point rendering via `createRoot`. |
| **Build Tool / Bundler** | Vite | `^6.2.0` | Build engine berkecepatan tinggi dengan ESM natif. |
| **React Vite Plugin** | `@vitejs/plugin-react` | `^4.3.4` | Fast Refresh dan transformasi JSX via Babel. |
| **Routing** | React Router DOM | `^7.3.0` | Menggunakan API `createBrowserRouter` & `RouterProvider`. |
| **Styling Engine** | Tailwind CSS | `^4.0.14` | Tailwind v4 (engine CSS modern `@import "tailwindcss"`). |
| **Vite Tailwind Plugin** | `@tailwindcss/vite` | `^4.0.14` | Integrasi Vite langsung tanpa file `postcss.config.js` terpisah. |
| **UI Component Library**| DaisyUI | `^5.0.6` | Plugin utility-class component untuk Tailwind CSS. |
| **Carousel / Slider** | Swiper | `^11.2.8` | Slider untuk section Certifications (`Blog`) & Testimonials. |
| **Marquee Animation** | React Fast Marquee | `^1.6.5` | Efek teks/logo berjalan pada section Skills & Tools. |
| **Iconography (FA)** | FontAwesome Core & Icons | `^6.7.2` | `@fortawesome/react-fontawesome`, `@fortawesome/free-brands-svg-icons`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-regular-svg-icons`. |
| **Iconography (React)**| React Icons | `^5.5.0` | Dependensi terpasang (namun komponen dominan memakai FA & SimpleIcons). |
| **Scroll Animation** | React Scroll | `^1.9.3` | Smooth in-page scrolling (`Link`, `animateScroll`). |
| **Loading Indicators** | React Spinners | `^0.17.0` | Dependensi utility spinner. |
| **Offline / Storage** | LocalForage | `^1.10.0` | Storage async wrapper (IndexedDB / WebSQL / localStorage). |
| **Data Utilities** | Match Sorter & Sort By | `^8.0.0` / `^1.2.0` | Utility sorting dan searching data. |
| **Deployment Utility** | gh-pages | `^6.3.0` | Script deploy ke GitHub Pages (`gh-pages --dotfiles -d dist`). |
| **Linting & Code Quality**| ESLint & Prettier | `^9.21.0` / `ESLint 9 Flat Config` | ESLint v9 flat config (`eslint.config.js`) + `.prettierrc`. |
| **Backend Integration (Standby)**| Supabase Config (Env) | — | `.env` memuat `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`, namun SDK `@supabase/supabase-js` belum terpasang di `package.json`. |

---

## 2. Struktur Folder

### Peta Direktori `src/`

```
src/
├── assets/                  # File statis (gambar proyek, sertifikat, foto profil, logo)
│   ├── images/
│   │   ├── certificates/    # 10 aset sertifikat PNG
│   │   ├── portfolio/       # 5 aset screenshot proyek (PNG/JPG)
│   │   └── profile/         # 2 foto profil (about & intro)
│   └── logo/                # Logo web
├── components/              # Komponen UI terisolasi per section
│   ├── blog/                # Menampilkan sertifikat (Swiper carousel)
│   ├── common/              # Komponen reusable (Navbar, Footer, Loading, ScrollToTop, SocialMedia)
│   │   ├── footer/
│   │   ├── loading/
│   │   ├── navbar/
│   │   ├── scroll-to-top/
│   │   └── social-media/
│   ├── contact/             # Form & informasi kontak (saat ini dinonaktifkan di Home)
│   ├── happy-clients/       # Skills & Tools marquee dengan fetch SVG SimpleIcons
│   ├── introduction/        # Hero section & summary info
│   ├── portfolio/           # Grid daftar proyek/portofolio
│   ├── profession/          # Services / role description (saat ini dinonaktifkan di Home)
│   ├── profile/             # About Me card dengan tautan bio & sosial
│   ├── testimonial/         # Feedback / Testimonial carousel (saat ini dinonaktifkan di Home)
│   ├── work-process/        # Section Education & Academic Experience
│   └── work-together/       # Call to Action (CTA) footer banner
├── config/                  # Konfigurasi aplikasi terpusat (navigation items)
├── layouts/                 # Master layout wrapper (MainLayout)
├── pages/                   # Komponen halaman (Home)
├── routes/                  # Definisi router aplikasi (Router.jsx)
├── styles/                  # Entry point CSS global & theme configuration
└── main.jsx                 # Bootstrap React aplikasi
```

### Tabel Tanggung Jawab Folder & Evaluasi Konvensi

| Folder | Tanggung Jawab / Fungsi | Pola Penamaan File | Catatan Kerapian & Konsistensi |
| :--- | :--- | :--- | :--- |
| `src/assets/` | Menyimpan aset visual statis (gambar, logo, sertifikat). | `kebab-case` (`certificate-01.png`, `about-photo.jpeg`) | Terorganisir baik ke subfolder domain (`certificates`, `portfolio`, `profile`, `logo`). |
| `src/components/common/` | Komponen global yang dipakai lintas layout/halaman. | Folder: `kebab-case`, File: `PascalCase.jsx` | Terdapat subfolder 1-level per komponen (misal `footer/Footer.jsx`). Sangat modular. |
| `src/components/blog/` | Section visualisasi sertifikat & lisensi. | Folder: `kebab-case`, File: `PascalCase.jsx` + `kebab-case.css` | **Inkonsistensi Semantik:** Nama folder `blog` tetapi konten aktual adalah **Sertifikat/Lisensi**. |
| `src/components/happy-clients/`| Section visualisasi keahlian & tools. | Folder: `kebab-case`, File: `PascalCase.jsx` | **Inkonsistensi Semantik:** Nama folder `happy-clients` (dari template lama) tetapi isinya **Skill & Tools**. |
| `src/components/work-process/` | Section latar belakang edukasi dan asisten lab. | Folder: `kebab-case`, File: `PascalCase.jsx` | **Inkonsistensi Semantik:** Nama folder `work-process` tetapi isinya **Education & Experience**. |
| `src/components/portfolio/` | Section galeri proyek data & software. | Folder: `kebab-case`, File: `PascalCase.jsx` | File `Projects.jsx` diletakkan langsung di dalam `portfolio/` tanpa subfolder sendiri (berbeda dengan struktur `common/`). |
| `src/components/profession/` | Section layanan UI/UX & Web Dev. | Folder: `kebab-case`, File: `PascalCase.jsx` | **Dormant Code:** Dikomentari di `Home.jsx`. Memiliki memory leak potensial pada event listener `Roles.jsx`. |
| `src/components/testimonial/`| Section testimoni klien. | Folder: `kebab-case`, File: `PascalCase.jsx` + `.css` | **Dormant Code:** Dikomentari di `Home.jsx`. |
| `src/components/contact/` | Section formulir dan alamat kontak. | Folder: `kebab-case`, File: `PascalCase.jsx` | **Dormant Code:** Dikomentari di `Home.jsx`. |
| `src/config/` | Sumber konfigurasi terpusat (navigasi). | `kebab-case.js` (`navigation.js`) | Sangat bagus: menjadi *single source of truth* untuk ID section navigasi. |
| `src/layouts/` | Wrapper layout struktural. | `PascalCase.jsx` (`MainLayout.jsx`) | Bersih dan sesuai standar React Router Outlet. |
| `src/pages/` | Aggregator komponen per view/page. | `PascalCase.jsx` (`Home.jsx`) | Menyatukan section-section menjadi halaman linier. |
| `src/routes/` | Konfigurasi routing client-side. | `PascalCase.jsx` (`Router.jsx`) | Memakai dynamic `import()` (lazy loading) dan `createBrowserRouter`. |
| `src/styles/` | Global style definition & theme tokens. | `kebab-case.css` (`index.css`) | Menggunakan `@theme` Tailwind CSS v4. |

---

## 3. Inventaris Komponen

Berikut inventaris lengkap seluruh komponen React dalam codebase:

### Section: Common Components

| Nama Komponen | Path Berkas | Props yang Diterima | Tipe & Status State | Tanggung Jawab Utama |
| :--- | :--- | :--- | :--- | :--- |
| `NavBar` | `src/components/common/navbar/NavBar.jsx` | *None* | **Stateful** (`position` via `useState`, `scroll` listener) | Header navigasi lengket (*sticky*) dengan toggle scroll background, menu desktop/mobile, dan smooth scroll. |
| `Footer` | `src/components/common/footer/Footer.jsx` | *None* | **Presentational** (Stateless) | Menampilkan logo, menu navigasi footer, dan teks hak cipta. |
| `Loading` | `src/components/common/loading/Loading.jsx` | *None* | **Presentational** (Stateless) | Fallback Suspense berupa animasi pulsing badge "Alvin". |
| `ScrollToTop` | `src/components/common/scroll-to-top/ScrollToTop.jsx` | *None* | **Stateful** (`position` via `useState`, `scroll` listener) | Tombol floating sudut kanan bawah untuk scroll kembali ke puncak halaman. |
| `SocialMedia` | `src/components/common/social-media/SocialMedia.jsx` | *None* | **Presentational** (Stateless) | Render tautan ikon sosial media (Instagram, LinkedIn) dari array konstan. |

### Section: Active Page Sections (`Home.jsx`)

| Nama Komponen | Path Berkas | Props yang Diterima | Tipe & Status State | Tanggung Jawab Utama |
| :--- | :--- | :--- | :--- | :--- |
| `Introduction` | `src/components/introduction/Introduction.jsx` | *None* | **Presentational** (Stateless) | Hero banner: teks sapaan, deskripsi singkat minat, tombol email CTA, foto hero, dan grid summary data. |
| `InformationSummary` | `src/components/introduction/InformationSummary.jsx` | `{ item }` | **Presentational** (Stateless) | Card kecil penyaji ringkasan fokus keahlian (*Data Science*, *Data Analyst*, *Data Engineering*). |
| `Profile` | `src/components/profile/Profile.jsx` | *None* | **Presentational** (Stateless) | Kartu "About Me" yang memuat foto profil sekunder, link GitHub, dan narasi personal. |
| `WorkProcess` | `src/components/work-process/WorkProcess.jsx` | *None* | **Presentational** (Stateless) | Container section "Education & Experience" yang merender narasi akademik dan daftar `WorkSteps`. |
| `WorkSteps` | `src/components/work-process/WorkSteps.jsx` | `{ data, style }` | **Stateful** (`hover` via `useState`) | Kartu item edukasi/pengalaman dengan efek hover interaktif pada icon SVG. |
| `Portfolio` | `src/components/portfolio/Portfolio.jsx` | *None* | **Presentational** (Stateless) | Container section proyek data science/analytics dan tombol 'Next Update'. |
| `Projects` | `src/components/portfolio/Projects.jsx` | `{ data }` | **Presentational** (Stateless) | Kartu display proyek individual: gambar thumbnail, kategori, judul, deskripsi, dan tombol 'Case Study'. |
| `WorkTogether` | `src/components/work-together/WorkTogether.jsx` | *None* | **Presentational** (Stateless) | Banner CTA ajakan kolaborasi proyek dengan tombol redirect ke LinkedIn. |
| `Blog` | `src/components/blog/Blog.jsx` | *None* | **Presentational** (Stateless) | Wrapper Swiper Carousel untuk menampilkan koleksi 10 sertifikasi dan lisensi. |
| `MonoBlog` | `src/components/blog/MonoBlog.jsx` | `{ data }` | **Presentational** (Stateless) | Item kartu sertifikat dalam carousel: gambar preview sertifikat, tanggal, dan nama sertifikat. |
| `HappyClients` | `src/components/happy-clients/HappyClients.jsx` | *None* | **Stateful & Async Logic** | Container Marquee untuk "Skills & Tools" menggunakan sub-komponen `RobustBrandIcon`. |
| `RobustBrandIcon` | `src/components/happy-clients/HappyClients.jsx` (internal) | `{ name, slugs, className, size }` | **Stateful & Async** (`slugIndex`, `hostIndex`, `svgContent`, `failed`) | Mengambil file SVG secara dinamis dari multi-CDN SimpleIcons dengan fallback lokal dan injeksi inline SVG. |

### Section: Inactive / Dormant Sections (Tersedia tapi dinonaktifkan di `Home.jsx`)

| Nama Komponen | Path Berkas | Props yang Diterima | Tipe & Status State | Tanggung Jawab Utama |
| :--- | :--- | :--- | :--- | :--- |
| `Profession` | `src/components/profession/Profession.jsx` | *None* | **Presentational** (Stateless) | Section "What I do?" yang memuat 3 bidang keahlian UI/UX/Web. |
| `Roles` | `src/components/profession/Roles.jsx` | `{ role }` | **Stateful** (`mouseHover` state) | Card layanan. *Catatan:* memiliki `window.addEventListener("mouseenter")` tanpa `removeEventListener`. |
| `Testimonial` | `src/components/testimonial/Testimonial.jsx` | *None* | **Presentational** (Stateless) | Wrapper carousel Swiper untuk ulasan klien. |
| `TestimonialTemplate`| `src/components/testimonial/TestimonialTemplate.jsx` | `{ testimonial }` | **Presentational** (Stateless) | Template tampilan item kutipan ulasan, nama, dan jabatan pemberi ulasan. |
| `Contact` | `src/components/contact/Contact.jsx` | *None* | **Presentational** (Stateless) | Section kontak terpadu dengan info alamat dan formulir pesan. |
| `Address` | `src/components/contact/Address.jsx` | `{ item }` | **Stateful** (`hover` state) | Kartu info kontak (Alamat, Email, No. Telepon). |
| `Form` | `src/components/contact/Form.jsx` | *None* | **Presentational** (Uncontrolled Form) | Form input kontak (Nama, Email, Lokasi, Budget, Subjek, Pesan). |

### Section: Layouts & Pages

| Nama Komponen | Path Berkas | Props yang Diterima | Tipe & Status State | Tanggung Jawab Utama |
| :--- | :--- | :--- | :--- | :--- |
| `MainLayout` | `src/layouts/MainLayout.jsx` | *None* | **Presentational** | Master template: menyatukan `NavBar`, `<Outlet />`, `Footer`, dan `ScrollToTop`. |
| `Home` | `src/pages/Home.jsx` | *None* | **Presentational** | Halaman utama yang menyusun seluruh section berurutan. |

---

## 4. Skema Data Konten Saat Ini

Saat ini, **100% data konten web bersifat hardcoded** di dalam file komponen `.jsx` dan `.js`. Berikut adalah rincian inventarisasi skema data saat ini:

### 4.1. Data Projects (`src/components/portfolio/Portfolio.jsx`)
* **Metode Import Gambar:** Diimpor sebagai modul statis ESM (`import card1 from "@assets/images/portfolio/..."`).
* **Skema Data:**
```typescript
interface ProjectItem {
  id: number;
  image: string;       // Modul biner/URL hasil bundling Vite
  category: string;    // Label kategori keahlian
  title: string;       // Judul proyek
  description: string; // Uraian teknis singkat proyek
  link: string;        // URL repositori GitHub / deployment demo
}
```
* **Jumlah Data:** 5 item aktif, 1 item dikomentari (`card6`).

### 4.2. Data Sertifikasi & Lisensi (`src/components/blog/Blog.jsx`)
* **Metode Import Gambar:** Diimpor sebagai modul statis ESM (`import img1 from "@assets/images/certificates/certificate-01.png"`, dst.).
* **Skema Data:**
```typescript
interface CertificationItem {
  id: number;
  image: string;       // Modul biner hasil import
  date: string;        // Format string tanggal/periode (misal: "26 September, 2024", "2023 / 2024")
  title: string;       // Judul sertifikat atau nama asisten lab
  link: string;        // URL tujuan (saat ini hardcoded "#!")
}
```
* **Jumlah Data:** 10 item sertifikat.

### 4.3. Data Edukasi & Pengalaman (`src/components/work-process/WorkProcess.jsx`)
* **Skema Data:**
```typescript
interface WorkStepItem {
  id: number;
  title: string;       // Judul tahap (misal: "Education", "Teaching Assistant", "Projects")
  description: string; // Uraian pengalaman
  svgPath: string;     // String raw path koordinat SVG (d="M29.3333...")
}
```
* **Konten Tambahan Hardcoded:** Dua paragraf teks naratif deskripsi profil akademik di baris 46–61.
* **Jumlah Data:** 4 item langkah pengalaman.

### 4.4. Data Hero Summary (`src/components/introduction/Introduction.jsx`)
* **Metode Import Gambar:** `import person from "@assets/images/profile/introduction-photo.jpeg"`.
* **Skema Data Summary:**
```typescript
interface InformationSummaryItem {
  id: number;
  title: string;       // Daftar tools/teknologi (misal: "Power BI, Tableau, Python, R")
  description: string; // Nama domain (misal: "Data Analyst")
}
```
* **Konten Teks Hardcoded:**
  - Nama: `"Ghozi Alvin Karim"`
  - Tagline & Bio: Minat dalam Data Science, Data Analyst, BI, dan Risk Data Analyst.
  - Link Email: `"mailto:ghozialvin374@gmail.com"`
* **Jumlah Data:** 3 item summary.

### 4.5. Data Profil ("About Me") (`src/components/profile/Profile.jsx`)
* **Metode Import Gambar:** `import person from "@assets/images/profile/about-photo.jpeg"`.
* **Konten Teks Hardcoded:**
  - Heading: `"I am Data Enthusiast"`
  - Deskripsi: 2 paragraf latar belakang lulusan Sains Data Institut Teknologi Sumatera (ITERA).
  - Tautan Eksternal: GitHub link (`https://github.com/Ghozialvin?tab=repositories`).

### 4.6. Data Skills & Tools (`src/components/happy-clients/HappyClients.jsx`)
* **Skema Data:**
```typescript
interface TechBrandItem {
  name: string;        // Nama display tool (misal: "PostgreSQL", "AWS")
  slugs: string[];     // Array alias slug SimpleIcons (misal: ["googlecloud", "google-cloud"])
}
```
* **Daftar Warna Brand (`brandColors`):** Objek kamus mapping `{ [slug: string]: string (hex code) }` berisi 24 entri warna.
* **Jumlah Data:** 15 item tools/teknologi.

### 4.7. Data Navigasi (`src/config/navigation.js`)
* **Skema Data:**
```typescript
interface NavigationItem {
  id: number;
  name: string;        // Label di navbar/footer (misal: "Introduction", "About Me", "Education", "Project", "Certification")
  sectionId: string;   // ID HTML elemen target scroll (misal: "introduction", "profile", "work-process", "portfolio", "blog")
}
```

### 4.8. Data Media Sosial (`src/components/common/social-media/SocialMedia.jsx`)
* **Skema Data:**
```typescript
interface SocialMediaItem {
  icon: IconDefinition; // Objek icon FontAwesome (faInstagram, faLinkedin)
  link: string;         // URL profil media sosial
}
```

### 4.9. Data Dormant (Layanan, Testimoni, Kontak)
* **Services / Roles (`Profession.jsx`):** `{ id, title, description }` (3 item).
* **Testimonials (`Testimonial.jsx`):** `{ message, quote, name, designation }` (3 item).
* **Contact Address (`Contact.jsx`):** `{ icon: IconDefinition, title, description }` (3 item).

---

## 5. Peta Routing

Aplikasi ini beroperasi sebagai **Single Page Application (SPA)** dengan navigasi berbasis in-page scroll:

```
[Browser Request]
       │
       ▼
┌──────────────────────────────────────────────┐
│ React Router DOM (createBrowserRouter)       │
│ Base URL: /Portofolio/ (VITE_REPO_NAME)      │
└──────────────────────┬───────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────┐
│ MainLayout (<Suspense fallback={<Loading/>}>)│
│  ├── <NavBar />                              │
│  ├── <Outlet /> ──► <Home />                 │
│  │                   ├── #introduction       │
│  │                   ├── #profile            │
│  │                   ├── #work-process       │
│  │                   ├── #portfolio          │
│  │                   ├── (WorkTogether)      │
│  │                   ├── #blog               │
│  │                   ├── (HappyClients)      │
│  │                   ├── [#services]*        │
│  │                   ├── [#testimonial]*     │
│  │                   └── [#contact]*         │
│  ├── <Footer />                              │
│  └── <ScrollToTop />                         │
└──────────────────────────────────────────────┘
* Bagian bertanda asteris [*] berstatus disabled/dikomentari di Home.jsx
```

### Mekanisme Navigasi
1. **Navigasi Atas (Desktop & Mobile Dropdown):** Menggunakan komponen `<Link>` dari library `react-scroll` dengan durasi 1000ms, *offset* -140px, dan *spy mode* aktif untuk menandai menu yang sedang aktif (`activeStyle` ungu).
2. **Navigasi Bawah (Footer):** Menggunakan elemen anchor HTML standar (`<a href="#sectionId">`).
3. **Konfigurasi Base Route:** Router memanfaatkan variabel lingkungan `VITE_REPO_NAME` (`/Portofolio`) untuk kompatibilitas deployment di GitHub Pages.

---

## 6. Sistem Styling

### 6.1. Arsitektur Styling Utama
* **Tailwind CSS v4 Engine:** Menggunakan `@tailwindcss/vite` tanpa file `tailwind.config.js`. Konfigurasi tema didefinisikan langsung dalam `src/styles/index.css` melalui direktif `@theme`.
* **DaisyUI v5 Plugin:** Terdaftar sebagai plugin CSS (`@plugin "daisyui"`) dengan konfigurasi tema `light --default, dark --prefersdark, cupcake`.

### 6.2. Design Token Terpusat (`@theme` di `index.css`)
Codebase telah mendefinisikan sejumlah design token terpusat:

```css
@theme {
  --breakpoint-xxs: 21.25rem;       /* 340px */
  --breakpoint-xs: 23.125rem;        /* 363px */
  --breakpoint-xxl: 82.5rem;         /* 1320px */
  --color-picto-primary: #9929fb;    /* Ungu Utama */
  --color-picto-primary-dark: #650fa0;
  --color-soft-white: #f0f1f3;
  --color-soft-dark: #87909d;
}
```

### 6.3. Utilitas & Variasi Styling Campuran
* **Global Utility Classes (`index.css`):**
  - `.btn-primary` (tombol dengan background picto-primary, hover transition).
  - `.content` (container layout responsive dengan max-width 1320px).
  - `.section-title` (tipografi judul section).
  - `.introduction-profile-background` & `.blog-background` (radial gradient dinamis).
* **Fragmented CSS Files:**
  - `src/components/introduction/introduction.css` (`.bg-highlight` teks bergaris bawah gradasi).
  - `src/components/blog/blog.css` (kustomisasi dot pagination Swiper).
  - `src/components/testimonial/testimonial.css` (margin pagination Swiper).
* **Inline `<style>` Component:** Ditemukan di dalam `HappyClients.jsx` untuk manipulasi filter SVG `grayscale` dan `currentColor`.
* **Arbitrary Values:** Masih banyak digunakan class arbitrary Tailwind seperti `bg-[#2A374A]`, `bg-[#F6EBFE]`, `bg-[#EDD8FF80]`, `text-[#132238]`, `text-[#697482]`.

### 6.4. Konvensi Kode (Linter & Formatter)
* **Prettier (`.prettierrc`):** `semi: true`, `singleQuote: false`, `tabWidth: 2`, `printWidth: 80`, `trailingComma: "es5"`.
* **ESLint (`eslint.config.js`):** ESLint v9 flat config, aturan `no-unused-vars` mengabaikan variabel dengan format `^[A-Z_]`, serta `react-refresh/only-export-components`.

---

## 7. State & Data Flow Saat Ini

1. **State Management:**
   - **Zero Global State:** Tidak ada Redux, Zustand, Recoil, maupun React Context API yang terpasang atau digunakan.
   - **Local State Eksklusif:** Hanya terdapat `useState` lokal untuk menangani interaksi UI:
     - Deteksi posisi scroll (`NavBar.jsx`, `ScrollToTop.jsx`).
     - State hover interaktif kartu (`WorkSteps.jsx`, `Address.jsx`, `Roles.jsx`).
     - State fallback fetching multi-CDN SVG (`HappyClients.jsx`).
2. **Data Flow Lifecycle:**
   - Seluruh aliran data bersifat **statis dan lokal** (*direct module imports*).
   - Data didefinisikan sebagai variabel konstan tepat di atas komponen yang merendernya, lalu di-pass secara satu arah (*props down*) ke anak komponen (misal: `Portfolio -> Projects`, `WorkProcess -> WorkSteps`, `Blog -> MonoBlog`).
3. **Data Fetching:**
   - Tidak ada mekanisme fetch API data konten (REST, GraphQL, atau Supabase SDK).
   - Satu-satunya request HTTP di aplikasi terjadi di `HappyClients.jsx` yang mem-fetch file SVG raw dari SimpleIcons CDN.

---

## 8. Hambatan Menuju CMS

Berdasarkan hasil audit menyeluruh, berikut adalah daftar prioritas kendala arsitektural yang wajib diselesaikan agar konten dapat dikelola dinamis melalui UI Admin/CMS:

```
[PRIORITAS TINGGI]
  1. Hardcoded Static Image Imports (ESM Bundling)
  2. Tight Coupling Data Konten di Dalam File JSX
  3. Mismatch Semantik Antara Nama Komponen & Konten
─────────────────────────────────────────────────────────────
[PRIORITAS MENENGAH]
  4. Format Data Icon Beragam (SVG Path, FA Object, Slug)
  5. Ketiadaan Client SDK Supabase & Auth Provider
─────────────────────────────────────────────────────────────
[PRIORITAS RENDAH]
  6. Routing Terbatas pada Single Page (Butuh Route /admin)
  7. Fragmentasi File CSS & Arbitrary Color Values
```

### Rincian Analisis Hambatan:

1. **[KRUSIAL] Hardcoded Static Image Imports via ESM**
   - *Masalah:* Gambar proyek dan sertifikat diimpor menggunakan sintaks build-time `import card1 from "@assets/images/portfolio/..."`. Vite mengonversi impor ini menjadi hash file biner statis saat build.
   - *Hambatan CMS:* Database atau CMS hanya akan mengembalikan URL string (misal `/uploads/img.png` atau `https://supabase.co/storage/...`). Komponen saat ini belum memiliki abstraction layer untuk menangani string URL gambar dinamis.

2. **[KRUSIAL] Tight Coupling Data Konten di File JSX**
   - *Masalah:* Variabel `projectData`, `blogData`, `workStepData`, dan `informationSummaryData` menyatu di dalam file presentasional `.jsx`.
   - *Hambatan CMS:* Tidak ada pemisahan antara layer data (Service/Repository/Store) dan layer tampilan. Komponen harus di-refactor agar menerima data dari custom hook / store / context.

3. **[KRUSIAL] Mismatch Penamaan Semantik Folder/Komponen**
   - *Masalah:* Nama komponen warisan template tidak mencerminkan data: `Blog` berisi *Sertifikat*, `WorkProcess` berisi *Pendidikan*, `HappyClients` berisi *Skills*.
   - *Hambatan CMS:* Jika skema CMS dibuat mengikuti nama folder saat ini, model database akan membingungkan (misal tabel `blogs` tapi isinya data sertifikat). Pemodelan entitas CMS harus distandardisasi menjadi: `projects`, `certifications`, `skills`, `education`, `profile`.

4. **[SIGNIFIKAN] Heterogenitas Representasi Ikon**
   - *Masalah:* `WorkProcess` menyimpan string koordinat SVG (`d="..."`), `SocialMedia` menyimpan objek modul FontAwesome, dan `HappyClients` menyimpan string slug CDN.
   - *Hambatan CMS:* Admin tidak bisa menginput objek JavaScript ke dalam CMS. Diperlukan satu mekanisme standar (misal: menyimpan nama icon string `FaGithub`, `SiPython`, atau upload file icon SVG/PNG).

5. **[SIGNIFIKAN] Kesiapan Backend & SDK Supabase**
   - *Masalah:* Kunci `.env` sudah ada, namun library `@supabase/supabase-js` belum terpasang, belum ada client singleton, belum ada autentikasi untuk membatasi akses edit admin, dan belum ada tabel database.

6. **[MODERAT] Arsitektur Routing Terbatas**
   - *Masalah:* Router hanya menangani satu rute `/`. Untuk membuat CMS/Admin UI, router perlu ditambahkan rute terproteksi (misal `/admin`, `/login`) dengan layout tersendiri yang terpisah dari `MainLayout`.

---

## 9. Rekomendasi Awal Arsitektur Target

Berikut adalah 3 opsi pendekatan arsitektur untuk mentransformasi portofolio ini menjadi berbasis CMS, beserta perbandingan trade-off-nya:

```
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│                               OPSI ARSITEKTUR CMS                                        │
├─────────────────────────┬───────────────────────────────┬────────────────────────────────┤
│ Opsi A: Local JSON File │ Opsi B: Supabase BaaS (Hybrid)│ Opsi C: LocalStorage / Demo CMS│
│ (File-based Git CMS)    │ (Rekomendasi Utama)           │ (Browser-Only Client CMS)      │
├─────────────────────────┼───────────────────────────────┼────────────────────────────────┤
│ • Data di src/data/*.json│ • Supabase Auth + Database    │ • Data disimpan di IndexedDB/  │
│ • Konten statis saat    │ • Supabase Storage (Gambar)   │   LocalStorage via Zustand     │
│   build time            │ • Realtime API / React Query  │ • Admin dashboard in-browser   │
│ • Trade-off: Harus      │ • Trade-off: Butuh internet & │ • Trade-off: Data hanya di     │
│   commit git per update │   setup tabel database        │   perangkat admin/lokal        │
└─────────────────────────┴───────────────────────────────┴────────────────────────────────┘
```

### Opsi A: File-Based JSON Data Layer (Static Decoupling)
* **Konsep:** Mengekstrak seluruh data hardcoded dari file `.jsx` ke dalam folder terpusat `src/data/` (misal `projects.json`, `certifications.json`, `skills.json`, `profile.json`).
* **Kelebihan:**
  - Sangat cepat diimplementasikan tanpa dependensi pihak ketiga.
  - Performa web tetap instan (*zero runtime API overhead*).
* **Kekurangan:**
  - Tidak memiliki GUI admin langsung; perubahan konten dilakukan dengan mengedit file JSON atau melalui tools seperti Decap CMS (membutuhkan pipeline Git commit).

### Opsi B: Supabase Cloud BaaS Integration (Rekomendasi Terbaik)
* **Konsep:** Memanfaatkan credentials Supabase yang sudah ada di `.env` dengan memasang `@supabase/supabase-js`, membuat tabel database PostgreSQL (`projects`, `certificates`, `skills`, `profile`, `education`), menggunakan Supabase Storage untuk upload gambar, dan membuat halaman admin terproteksi (`/admin`) di React Router.
* **Kelebihan:**
  - Transformasi portofolio menjadi sistem CMS modern *production-ready*.
  - Pemilik web dapat menambah, mengedit, dan menghapus proyek/sertifikat kapan saja dari perangkat apa pun tanpa perlu re-deploy kode.
  - Didukung penyimpanan gambar dinamis (*Supabase Storage Bucket*).
* **Kekurangan:**
  - Membutuhkan setup tabel SQL, RLS (*Row Level Security*), dan integrasi authentication login admin.

### Opsi C: Client-Side LocalStorage / IndexedDB CMS (Demo / Zero-Backend)
* **Konsep:** Menyediakan dashboard `/admin` di dalam aplikasi SPA yang menyimpan state hasil edit ke `localStorage` / `localforage` (didukung default fallback ke data lokal).
* **Kelebihan:**
  - Tidak bergantung pada server database eksternal.
  - Cocok untuk demonstrasi fungsionalitas CRUD secara instan di GitHub Pages.
* **Kekurangan:**
  - Perubahan data hanya tersimpan di browser lokal pengguna yang mengedit dan tidak tersinkronisasi ke pengunjung publik lain.

---

> [!NOTE]
> **Status Audit:** Selesai. Seluruh codebase telah dianalisis dalam mode *read-only*. Tidak ada file kode yang diubah. Rekomendasi di atas siap dieksekusi pada tahapan instruksi selanjutnya.

