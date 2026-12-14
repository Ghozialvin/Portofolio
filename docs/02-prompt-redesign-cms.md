# Prompt 2 — Redesign menjadi Portfolio CMS (Database & Storage: Supabase)

> **Cara pakai:** Jalankan ini SETELAH Prompt 1 selesai dan `ARCHITECTURE_AUDIT.md`
> sudah kamu review. Tempel prompt di bawah ke agent yang sama, di project yang sama,
> supaya ia punya konteks arsitektur sebelumnya. Jika kamu memulai chat baru,
> lampirkan `ARCHITECTURE_AUDIT.md` di pesan pertama.
>
> **Update:** versi ini sudah disesuaikan untuk memakai **Supabase** sebagai
> database (Postgres) + penyimpanan gambar (Supabase Storage) + autentikasi admin
> (Supabase Auth), menggantikan pendekatan "tulis langsung ke file .jsx" di versi
> sebelumnya. Kamu perlu sudah punya (atau buat dulu) 1 project Supabase kosong
> sebelum menjalankan prompt ini, lalu siapkan dua nilai berikut untuk ditaruh di
> `.env`: `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (ambil dari
> Project Settings → API di dashboard Supabase).

---

## PROMPT

```
Berdasarkan ARCHITECTURE_AUDIT.md yang sudah kamu buat, sekarang lakukan REDESIGN
FULL terhadap website portofolio ini menjadi "Portfolio Content Management System"
— yaitu portofolio yang sama seperti sekarang, TAPI setiap kontennya (proyek,
kategori, deskripsi, gambar, link, profil, testimonial, dsb.) bisa diubah langsung
lewat antarmuka admin, dan perubahan itu langsung tersimpan ke kode/data sumber —
tanpa aku harus edit file .jsx secara manual lagi.

=====================================================
BAGIAN A — REQUIREMENT FUNGSIONAL (CMS BERBASIS SUPABASE)
=====================================================
Gunakan Supabase sebagai satu-satunya sumber data untuk seluruh konten (proyek,
blog, testimonial, profile, work-process, dsb.) dan sebagai penyimpanan gambar.
JANGAN lagi menyimpan konten sebagai array/object hardcoded di file .jsx — semua
harus diambil dari Supabase saat runtime.

0. SETUP SUPABASE CLIENT
   - Install `@supabase/supabase-js`.
   - Buat `src/lib/supabaseClient.js` yang membaca `VITE_SUPABASE_URL` dan
     `VITE_SUPABASE_ANON_KEY` dari `.env` (jangan hardcode). Tambahkan `.env` ke
     `.gitignore` jika belum, dan buat `.env.example` sebagai contoh tanpa nilai asli.

1. SKEMA DATABASE (Postgres via Supabase)
   - Rancang tabel untuk setiap jenis konten yang ditemukan di ARCHITECTURE_AUDIT.md,
     contoh minimal untuk `projects`:
     `id (uuid, pk)`, `title`, `category`, `description`, `image_url`, `link`,
     `sort_order (int)`, `created_at`, `updated_at`.
   - Buat tabel serupa untuk `testimonials`, `blog_posts`, `profile` (bisa 1 baris
     saja jika kontennya tunggal), dan tabel lain sesuai temuan audit.
   - Tulis skema ini sebagai file SQL migration di `supabase/migrations/`, JANGAN
     hanya dijalankan manual lewat dashboard tanpa didokumentasikan — supaya
     reproducible.
   - Aktifkan Row Level Security (RLS) di SEMUA tabel:
     * Kebijakan `SELECT`: publik boleh baca (anon role) — supaya halaman portofolio
       publik bisa fetch data tanpa login.
     * Kebijakan `INSERT`/`UPDATE`/`DELETE`: HANYA untuk user yang sudah login
       (authenticated role) — pakai `auth.uid()` sebagai syarat.

2. AUTENTIKASI ADMIN (Supabase Auth)
   - Buat halaman/panel admin terpisah (route `/admin` atau `/studio`), terproteksi
     dengan Supabase Auth (email+password, atau magic link — pilih salah satu dan
     jelaskan alasannya).
   - Buat 1 user admin manual lewat dashboard Supabase (Authentication → Users),
     JANGAN buat fitur public sign-up untuk admin panel ini.
   - Semua route admin harus redirect ke login kalau `supabase.auth.getSession()`
     kosong/null.

3. CRUD KONTEN
   - Di panel admin, sediakan CRUD penuh (Create, Read, Update, Delete) untuk tiap
     tabel di atas, memanggil Supabase client (`.from('projects').select()/.insert()/
     .update()/.delete()`).
   - Form edit WYSIWYG-friendly: live preview di sisi kanan/bawah form yang
     menunjukkan tampilan akhir sebagai visitor, update real-time saat diketik.

4. UPLOAD GAMBAR (Supabase Storage)
   - Buat bucket Storage (misal `portfolio-images`), set policy agar publik bisa
     `read` tapi hanya `authenticated` yang bisa `write`/`delete`.
   - Fitur upload di admin panel: drag-and-drop atau file picker → upload ke bucket
     via `supabase.storage.from('portfolio-images').upload()` → ambil public URL →
     simpan URL tersebut ke kolom `image_url` di tabel terkait.
   - Tampilkan preview thumbnail sebelum & sesudah upload, dan validasi ukuran/tipe
     file (misal maks 2MB, hanya jpg/png/webp).
   - Saat gambar diganti/dihapus, hapus juga file lama dari Storage supaya tidak
     menumpuk file tak terpakai.

5. DATA FETCHING DI HALAMAN PUBLIK
   - Ganti seluruh import data statis (`projectData`, dsb.) di komponen publik
     dengan fetch dari Supabase (`.select()` dengan `order('sort_order')`).
   - Tambahkan loading state & empty state yang rapi (skeleton/placeholder) selama
     data masih dimuat dari Supabase.

6. VALIDASI & FEEDBACK
   - Tambahkan validasi form dasar (field wajib, format URL untuk link, ukuran
     gambar maksimum) dan notifikasi sukses/gagal (toast) untuk setiap operasi CRUD.

7. REORDER KONTEN
   - Sediakan fitur reorder/drag di admin panel untuk mengubah urutan tampil
     proyek, yang meng-update kolom `sort_order` di Supabase.

8. KEAMANAN
   - Jelaskan di README bahwa `VITE_SUPABASE_ANON_KEY` memang publik/terekspos di
     browser (itu wajar untuk arsitektur Supabase), dan keamanan sesungguhnya
     bergantung pada RLS policy di poin 1 — pastikan policy sudah benar-benar
     membatasi write hanya untuk authenticated user sebelum deploy ke production.
   - Jangan commit `.env` berisi kredensial asli ke repo publik GitHub.

=====================================================
BAGIAN B — REQUIREMENT VISUAL / UI-UX (REDESIGN)
=====================================================
Redesign SELURUH tampilan publik (bukan cuma admin panel) dengan prinsip berikut,
konsisten di semua halaman/section:

1. MENARIK & EYE-CATCHING namun TIDAK RAMAI WARNA
   - Gunakan palet minim: 1 warna netral gelap (background/teks), 1 warna netral
     terang, dan MAKSIMAL 1 accent color yang dipakai konsisten untuk CTA, highlight,
     dan aksen kecil saja (bukan untuk elemen besar).
   - Hindari gradient berlebihan atau warna acak per section; visual interest datang
     dari tipografi, whitespace, dan layout — bukan dari banyaknya warna.

2. PROFESIONAL
   - Grid & alignment rapi, konsisten spacing scale (misal kelipatan 4px/8px).
   - Hierarki tipografi jelas (headline besar & tegas, body text mudah dibaca,
     minimal 2 level ukuran font untuk hirarki, jangan lebih dari 2 typeface).
   - Section jelas batasnya (portfolio, tentang, kontak, testimonial) tanpa terkesan
     berantakan atau terlalu "ramai" dengan efek.

3. EYE-CATCHING & MEREPRESENTASIKAN GEN Z
   - Tipografi bold/expressive untuk headline (boleh mix serif aksen atau font
     display modern untuk judul, tapi body tetap sans-serif yang sangat mudah dibaca).
   - Micro-interaction halus: hover state pada card project, subtle animation saat
     scroll (fade/slide ringan, JANGAN berlebihan), cursor interaktif jika relevan.
   - Layout boleh sedikit asimetris/dinamis (bukan grid kaku 3 kolom membosankan),
     tapi tetap terasa terstruktur, bukan berantakan.
   - Dark mode sebagai opsi (toggle), karena preferensi umum Gen Z terhadap dark UI.
   - Nada visual: percaya diri, bersih, sedikit playful di detail kecil (misalnya
     badge kategori, tag skill) — TANPA mengorbankan kesan profesional untuk
     recruiter/klien yang melihat portofolio ini.

4. MUDAH DIBACA & DIPAHAMI (READABILITY)
   - Kontras warna teks vs background wajib memenuhi WCAG AA minimum.
   - Line-height dan line-length body text nyaman dibaca (jangan terlalu lebar).
   - Informasi penting (judul proyek, kategori, tech stack, link) harus langsung
     terlihat tanpa perlu banyak scroll/klik.
   - Struktur section logis: Hero → About singkat → Portfolio (paling menonjol) →
     Skills/Process → Testimonial → Kontak.

=====================================================
BAGIAN C — CARA KERJA
=====================================================
1. Sebelum menulis kode, buat dulu ringkasan rencana singkat:
   a) Skema tabel Supabase final (nama tabel, kolom, tipe data) untuk semua jenis
      konten.
   b) Daftar RLS policy yang akan dibuat per tabel dan per bucket Storage.
   c) Palet warna final (kasih kode hex) dan pilihan font (headline + body).
   d) Struktur komponen baru yang diperlukan untuk mendukung CMS (misal:
      <AdminLayout>, <ContentEditor>, <ImageUploader>, <LivePreview>,
      <ProtectedRoute>).
2. Setelah rencana di-approve, buat migration SQL dulu (Bagian A poin 1) dan
   `supabaseClient.js` (Bagian A poin 0) sebelum menyentuh UI.
3. Redesign komponen visual satu per satu per section, sambil tetap menjaga agar
   data publik hanya datang dari Supabase (bukan hardcoded ulang di komponen).
4. Pastikan responsive di mobile, tablet, dan desktop.
5. Migrasikan SEMUA konten yang sudah ada sekarang (dari `projectData` dkk. yang
   ditemukan di ARCHITECTURE_AUDIT.md) menjadi data awal (seed) di Supabase —
   tulis sebagai SQL seed file atau script migrasi satu kali, jangan sampai ada
   proyek yang hilang.
6. Setelah selesai, buat `CMS_README.md` berisi: cara setup Supabase project dari
   nol (menjalankan migration + seed), isi `.env` yang dibutuhkan, cara login ke
   admin panel, cara menambah/edit/hapus konten, dan known limitations.

Tunjukkan dulu RENCANA (poin 1 di atas) sebelum mulai menulis kode, supaya aku bisa
approve dulu.
```

---

### Catatan penggunaan
- Jika agent coding-mu mendukung *plan mode* (seperti Claude Code), minta ia berhenti di akhir "Bagian C poin 1" dan tunggu persetujuanmu dulu sebelum lanjut menulis kode — ini penting khusus untuk Supabase karena kesalahan di skema tabel/RLS lebih menyulitkan diperbaiki belakangan dibanding kesalahan di layout.
- Pendekatan Supabase ini justru cocok dengan hosting statis GitHub Pages: kamu tidak perlu server Node sendiri, karena semua baca/tulis data terjadi langsung dari browser ke Supabase lewat `supabase-js` — GitHub Pages cukup meng-host file statis (HTML/JS/CSS) hasil build Vite seperti biasa.
- Sebelum menjalankan prompt ini, siapkan dulu 1 project kosong di [supabase.com](https://supabase.com) dan salin `Project URL` + `anon public key` dari Project Settings → API, lalu masukkan ke `.env` lokal (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
- Ingat: kunci `anon` memang didesain untuk boleh terlihat publik di browser — keamanan sebenarnya ada di RLS policy, bukan di menyembunyikan kunci ini. Pastikan agent benar-benar menjelaskan/menunjukkan policy yang dibuat, jangan cuma bilang "sudah aman".
