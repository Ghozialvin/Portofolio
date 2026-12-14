# Prompt 1 — Analisis Struktur & Arsitektur Codebase

> **Cara pakai:** Buka project `my-webporto-rect` di Claude Code / Cursor / Windsurf / AI coding agent pilihanmu (jalankan di root folder repo), lalu tempel prompt di bawah ini apa adanya. Jalankan prompt ini **sebelum** Prompt 2 (redesign), supaya agent punya konteks penuh tentang codebase sebelum mengubah apa pun.

---

## PROMPT

```
Kamu adalah senior frontend architect. Sebelum melakukan perubahan apa pun ke kode,
lakukan AUDIT ARSITEKTUR menyeluruh terhadap project React (Vite) ini bernama
"my-webporto-rect". JANGAN mengubah/menulis file apa pun di tahap ini — mode kamu
adalah read-only analysis.

Lakukan langkah berikut secara berurutan:

1. TECH STACK DETECTION
   - Baca package.json, vite.config.js, eslint.config.js, jsconfig.json.
   - Identifikasi: framework, versi React, bundler, router yang dipakai (lihat folder
     `routes`), styling approach (CSS biasa / Tailwind / CSS Modules / styled-components),
     library tambahan (animasi, ikon, form, dsb).

2. PETA STRUKTUR FOLDER
   - Telusuri seluruh isi `src/` (components, pages, layouts, config, styles, routes).
   - Buat tabel: nama folder → fungsi/tanggung jawabnya → pola penamaan file yang dipakai.
   - Tandai folder yang isinya duplikatif atau tidak konsisten penamaannya.

3. INVENTARISASI KOMPONEN
   - Untuk setiap subfolder di `components/` (blog, common, contact, happy-clients,
     introduction, portfolio, profession, profile, testimonial, work-process,
     work-together, dst.) — daftar file .jsx di dalamnya, props yang diterima, dan
     apakah komponen bersifat presentational atau punya logic/state sendiri.

4. PEMETAAN DATA
   - Fokus khusus ke `src/components/portfolio/portfolio/projectData` (atau lokasi
     serupa untuk data blog, testimonial, dsb).
   - Dokumentasikan skema data yang dipakai sekarang, contoh:
     { id, image, category, title, description, link }
   - Cari SEMUA sumber data hardcoded lain di seluruh project (array/object konstan
     yang isinya konten, bukan logic) — ini krusial karena akan jadi target migrasi ke CMS.
   - Catat: apakah gambar (card1, card2, dst.) diimpor sebagai file statis dari `assets/`
     atau dari URL eksternal.

5. ROUTING & NAVIGASI
   - Baca folder `routes/` dan `layouts/` — buat diagram alur halaman (Home → section
     apa saja / halaman terpisah apa saja).

6. STYLING SYSTEM
   - Baca folder `styles/` — apakah ada design token (warna, spacing, font) yang
     sudah didefinisikan secara terpusat, atau semuanya inline/tersebar per komponen.
   - Cek `.prettierrc` dan `eslint.config.js` untuk konvensi kode yang harus dipatuhi.

7. STATE & DATA FLOW SAAT INI
   - Apakah ada state management (Context API, Redux, Zustand, dll)? Atau semua
     komponen bersifat statis/stateless?
   - Apakah ada mekanisme fetch data (API call) atau semuanya import langsung dari
     file JS lokal?

8. IDENTIFIKASI HAMBATAN UNTUK DIJADIKAN CMS
   - Berdasarkan temuan di atas, buat daftar spesifik: bagian mana dari codebase yang
     akan jadi tantangan terbesar saat data diubah dari "hardcoded di kode" menjadi
     "bisa diedit lewat UI admin" (misalnya: gambar yang diimpor statis via `import`,
     bukan path string dinamis).

OUTPUT YANG DIMINTA:
Tulis hasilnya sebagai file markdown baru bernama `ARCHITECTURE_AUDIT.md` di root
project, dengan struktur:

# Architecture Audit — my-webporto-rect

## 1. Tech Stack
(tabel: kategori | tools/library | versi)

## 2. Struktur Folder
(tabel: folder | tanggung jawab | catatan)

## 3. Inventaris Komponen
(tabel per section: Nama Komponen | Path | Props | Punya State?)

## 4. Skema Data Konten Saat Ini
(daftar semua "data source" hardcoded + skema field-nya, per jenis konten:
projects, blog, testimonial, profile, dst.)

## 5. Peta Routing
(diagram/daftar route → halaman/komponen yang dirender)

## 6. Sistem Styling
(ringkasan pendekatan styling + ada/tidaknya design token terpusat)

## 7. State & Data Flow
(ringkasan singkat)

## 8. Hambatan Menuju CMS
(daftar prioritas: item apa yang paling mendesak direfactor supaya konten bisa
di-manage dari UI, urut dari yang paling krusial)

## 9. Rekomendasi Awal Arsitektur Target
(2-3 opsi pendekatan singkat untuk membangun CMS di atas struktur ini — misalnya:
CMS lokal berbasis JSON+file write, CMS berbasis localStorage untuk demo, atau
headless CMS eksternal — tanpa implementasi dulu, cukup opsi + trade-off singkat)

Jangan mengeksekusi perubahan kode apa pun di prompt ini. Tunggu instruksi lanjutan.
```

---

### Kenapa prompt ini penting
Sebelum agent AI mulai "vibe coding" redesign, ia perlu tahu persis:
- di mana semua konten sekarang disimpan (supaya tidak ada data yang hilang saat migrasi ke CMS),
- pola penamaan & konvensi yang sudah ada (supaya kode baru konsisten, bukan menambah kekacauan),
- serta titik-titik yang secara teknis menyulitkan (misalnya import gambar statis) sehingga solusi CMS bisa dirancang dengan tepat sejak awal, bukan tambal sulam belakangan.

Setelah `ARCHITECTURE_AUDIT.md` dihasilkan, baca-review dulu sebelum lanjut ke **Prompt 2** (`02-prompt-redesign-cms.md`).
