# Panduan Lengkap Portfolio Content Management System (CMS) — my-webporto-rect

Website ini telah sepenuhnya ditransformasikan menjadi **Portfolio CMS Modern** yang didukung oleh **Supabase (PostgreSQL, Authentication, Storage, Row Level Security)** dan antarmuka web modern dengan gaya visual **Gen Z Aesthetic** (High-contrast, Minimalis, Responsive, Dark/Light Mode).

---

## 1. Persiapan & Setup Supabase dari Nol

Ikuti langkah mudah di bawah ini untuk menghubungkan website dengan project Supabase Anda:

### Langkah 1: Buat Project Baru di Supabase
1. Buka [database.new](https://database.new) dan login ke akun Supabase Anda.
2. Buat organisasi dan project baru (misal diberi nama `my-portfolio`).
3. Catat **Project URL** dan **Anon API Key** dari menu `Project Settings -> API`.

### Langkah 2: Jalankan Migration SQL & Seed Data
1. Buka dashboard Supabase Anda, lalu pilih menu **SQL Editor** di sidebar kiri.
2. Buka berkas [`supabase/migrations/20260825000000_initial_schema.sql`](../supabase/migrations/20260825000000_initial_schema.sql), salin seluruh isinya, lalu tempel ke SQL Editor Supabase dan klik **Run**.
   - *Skrip ini akan otomatis membuat tabel `profile`, `focus_areas`, `projects`, `certificates`, `education_timeline`, `skills`, `contact_messages`, `testimonials`, mengaktifkan RLS policies, membuat storage bucket `portfolio-assets`, dan trigger timestamp.*
3. Jalankan juga migration berikutnya dengan cara yang sama: [`supabase/migrations/20261213000000_timeline_location.sql`](../supabase/migrations/20261213000000_timeline_location.sql) (kolom `location` untuk Experience & Education).
   - Lalu [`supabase/migrations/20261214000000_projects_client_work.sql`](../supabase/migrations/20261214000000_projects_client_work.sql) (penanda proyek freelance / klien).
4. Setelah semua migration sukses, buka berkas [`supabase/seed.sql`](../supabase/seed.sql), salin isinya, tempel ke SQL Editor dan klik **Run**.
   - *Skrip ini akan memasukkan seluruh data awal (6 proyek termasuk 1 proyek klien, 10 sertifikat, 5 pengalaman kerja, 4 riwayat edukasi & kepemimpinan, profil Alvin, dan 15 skills) sehingga tidak ada konten yang hilang.*

### Langkah 3: Buat Akun Admin
1. Di dashboard Supabase, buka menu **Authentication -> Users**.
2. Klik tombol **Add user -> Create user**.
3. Masukkan email admin (misal: `ghozialvin374@gmail.com`) dan buat password yang kuat.
4. Centang opsi **Auto Confirm User?** agar akun langsung aktif tanpa perlu konfirmasi email.
5. Klik **Create user**.
6. Buka **Authentication -> Sign In / Providers** dan matikan **Allow new users to sign up**, supaya tidak ada orang lain yang bisa membuat akun dan mengubah konten.

### Langkah 4: File Gambar & CV (Supabase Storage)
Gambar dan CV **tidak disimpan di repository**. Semuanya ada di bucket Storage `portfolio-assets`:

| Folder | Isi |
| --- | --- |
| `profile/` | Foto Hero & About |
| `projects/` | Screenshot proyek |
| `certificates/` | Gambar sertifikat |
| `documents/` | CV (PDF) |

Database hanya menyimpan path di dalam bucket (misal `projects/beach-waste-detection.png`), lalu website mengubahnya menjadi URL publik lewat `src/lib/assetUrl.js`.

- Upload/ganti gambar dan CV lewat **Admin Panel** (menu Profile, Projects, Certificates).
- Jika suatu saat pindah ke project Supabase lain, setelah menjalankan migration & seed, salin juga isi bucket `portfolio-assets` (folder di atas) ke project baru dengan nama file yang sama, misalnya dengan mengunduhnya dari menu **Storage** project lama lalu mengunggahnya ke project baru.

---

## 2. Konfigurasi Environment Variables (`.env`)

Pastikan file `.env` di root project Anda berisi kredensial aktif:

```env
# Path dasar situs ("/" untuk https://ghozialvin.github.io)
VITE_BASE_PATH=/

# Kredensial Supabase Project Anda
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here
```

> **Catatan Keamanan:** File `.env` sudah terdaftar di `.gitignore` dan tidak akan ter-commit ke GitHub. Untuk repositori publik, gunakan `.env.example` sebagai referensi.

---

## 3. Cara Mengakses & Menggunakan Admin Studio

### 3.1. Login ke Panel Admin
1. Buka browser dan arahkan ke rute:
   ```
   http://localhost:5173/admin/login
   ```
   *(Atau klik tombol **Admin Studio** / ikon perisai pada Navbar & Footer website).*
2. Masukkan email dan password admin yang telah dibuat pada Langkah 3 di atas.
3. Setelah login berhasil, Anda akan dialihkan ke **Admin Studio Cockpit** (`/admin`).

### 3.2. Fitur-Fitur Manajemen Konten (CRUD)

| Tab Navigasi | Fungsi & Kemampuan |
| :--- | :--- |
| **Projects** | Tambah proyek baru, edit judul/deskripsi, upload thumbnail ke Supabase Storage, atur tech stack tags, dan **Drag / Up-Down Reorder** untuk mengubah urutan tampil di web publik. Dilengkapi *Live Visitor Preview*. |
| **Certificates** | Kelola sertifikat lisensi, posisi asisten laboratorium, upload gambar sertifikat resolusi tinggi, dan tautan verifikasi kredensial. |
| **Profile & Bio** | Edit nama lengkap, headline, narasi hero section, narasi About Me mendalam, email, tautan GitHub/LinkedIn/Instagram, foto profil hero & about, status *Available for Hire*, dan 3 kartu summary hero. |
| **Skills & Tools** | Tambah dan edit tools teknologi dengan slug resmi [SimpleIcons](https://simpleicons.org), custom brand color picker, dan kategori. |
| **Education & Exp** | Kelola riwayat milestone pendidikan, asisten praktikum, topik riset machine learning, dan pengalaman kepanitiaan organisasi. |
| **Inbox Messages** | Membaca pesan masuk dari pengunjung web publik melalui form kontak, membalas langsung via email, menandai sudah/belum dibaca, dan menghapus pesan. |

---

## 4. Arsitektur Keamanan & Row Level Security (RLS)

* **Mengapa `VITE_SUPABASE_ANON_KEY` aman di browser?**
  Supabase mengadopsi arsitektur *Zero Trust*. Kunci anon sengaja didesain untuk browser publik. Keamanan sebenarnya ditegakkan di level database PostgreSQL melalui **Row Level Security (RLS)**:
  - **Akses Baca Publik (`SELECT`):** Pengunjung publik hanya memiliki hak baca pada data konten portofolio.
  - **Akses Tulis/Ubah/Hapus (`INSERT`, `UPDATE`, `DELETE`):** Wajib memiliki sesi login aktif (`auth.uid() IS NOT NULL`). Akses mutasi tanpa token autentikasi admin akan langsung ditolak oleh PostgreSQL.
  - **Form Kontak Publik:** Tabel `contact_messages` mengizinkan `INSERT` untuk publik agar pengunjung dapat mengirim pesan, namun hanya admin yang memiliki hak `SELECT` (membaca inbox).
  - **Storage Bucket (`portfolio-assets`):** Publik dapat melihat/mengunduh gambar, namun hanya admin yang dapat mengunggah atau menghapus file.

---

## 5. Menjalankan Website Secara Lokal

1. **Jalankan Development Server:**
   ```bash
   npm run dev
   ```
2. **Build untuk Production:**
   ```bash
   npm run build
   ```
3. **Deploy ke GitHub Pages:**
   ```bash
   npm run deploy
   ```
   Hasil build dikirim ke branch `main` di repository `Ghozialvin.github.io` dan tampil di https://ghozialvin.github.io. Kode sumber tetap di repository ini.

---

## 5.1. Google Search (SEO)

Yang sudah otomatis:
- Judul & deskripsi tiap halaman diatur di `src/lib/seo.js`.
- Setiap `npm run build` menghasilkan halaman `/about/`, `/projects/`, `/experience/`, `/education/`, `/certifications/`, plus `sitemap.xml`, `robots.txt` dan `404.html`.
- Halaman admin bertanda `noindex` sehingga tidak muncul di Google.

Langkah manual (sekali saja) di [Google Search Console](https://search.google.com/search-console):
1. **Add property** → pilih **URL prefix** → isi `https://ghozialvin.github.io/`.
2. Pilih verifikasi **HTML tag**, salin nilai `content` dari tag `<meta name="google-site-verification" ...>`, tambahkan tag itu ke `<head>` di `index.html`, lalu `npm run deploy` dan klik **Verify**.
3. Menu **Sitemaps** → isi `sitemap.xml` → **Submit**.
4. Menu **URL Inspection** → masukkan `https://ghozialvin.github.io/` → **Request indexing**.

Catatan: Google biasanya mulai menampilkan situs dalam beberapa hari sampai minggu. Daftar link di bawah hasil pencarian (sitelinks) dipilih otomatis oleh Google dan tidak bisa dipaksa.

---

## 6. Offline Fallback Layer

Website ini dilengkapi dengan modul `src/data/fallbackData.js`. Jika Supabase belum dikonfigurasi atau koneksi internet terputus, halaman publik akan secara otomatis menampilkan seluruh data proyek dan sertifikat lokal sehingga portofolio tidak pernah tampil rusak atau kosong.

