# Panduan Desain Pendukung — Referensi untuk Prompt 2

Dokumen ini bukan prompt yang dijalankan ke AI, tapi **referensi arahan desain**
yang bisa kamu tempel/lampirkan bersama Prompt 2 kalau ingin lebih spesifik, atau
kamu edit dulu sesuai selera sebelum diberikan ke agent coding.

---

## 1. Prinsip Utama

| Prinsip | Artinya di implementasi |
|---|---|
| Minim warna | 2 netral + 1 accent color saja, dipakai konsisten |
| Profesional | Grid rapi, spacing konsisten, hierarki tipografi jelas |
| Eye-catching | Tipografi besar/tegas + micro-interaction, bukan warna ramai |
| Representasi Gen Z | Layout dinamis, dark mode, nada visual percaya diri & bersih |
| Mudah dibaca | Kontras cukup, line-length nyaman, informasi penting terlihat cepat |

---

## 2. Contoh Palet Warna (bisa disesuaikan)

**Opsi A — Dark-first, minimalis**
| Token | Hex | Kegunaan |
|---|---|---|
| `--bg-primary` | `#0B0B0F` | Background utama |
| `--bg-surface` | `#16161C` | Card/section surface |
| `--text-primary` | `#F5F5F7` | Teks utama |
| `--text-secondary` | `#9A9AA4` | Teks sekunder/caption |
| `--accent` | `#7CFF6B` *(atau warna brand pilihanmu)* | CTA, highlight, tag aktif |
| `--border` | `#26262E` | Divider, outline card |

**Opsi B — Light-first, clean**
| Token | Hex | Kegunaan |
|---|---|---|
| `--bg-primary` | `#FAFAF9` | Background utama |
| `--bg-surface` | `#FFFFFF` | Card/section surface |
| `--text-primary` | `#101014` | Teks utama |
| `--text-secondary` | `#5C5C66` | Teks sekunder |
| `--accent` | `#FF5A36` *(atau warna brand pilihanmu)* | CTA, highlight |
| `--border` | `#E5E5E0` | Divider |

> Sediakan toggle dark/light yang menukar token-token ini, bukan menulis ulang warna per komponen — supaya konsisten dan mudah dirawat.

---

## 3. Tipografi

- **Headline/Display:** font modern dengan karakter kuat (contoh kategori: Space Grotesk, Clash Display, Satoshi, General Sans, General Sans) — bold, tracking sedikit rapat.
- **Body:** font sans-serif yang sangat mudah dibaca (contoh kategori: Inter, Manrope, Plus Jakarta Sans) — regular/medium weight.
- **Skala:** gunakan skala rasio konsisten, misal 1.25 (Minor Third): 14 / 16 / 20 / 25 / 32 / 40 / 50 / 64px.
- Maksimal 2 typeface dalam satu halaman.

---

## 4. Spacing & Grid

- Base unit 4px atau 8px — semua padding/margin kelipatan unit ini.
- Container max-width konsisten (misal 1200–1280px), dengan padding horizontal aman di mobile (16–24px).
- Card project pakai rasio gambar konsisten (misal 4:3 atau 16:10) supaya grid rapi.

---

## 5. Motion & Interaksi (ciri "Gen Z" tanpa berlebihan)

- Hover card: scale halus (1.00 → 1.02) + shadow naik, durasi 150–200ms, easing `ease-out`.
- Scroll reveal: fade + translateY kecil (8–16px), jangan pakai animasi berat/bounce berlebihan.
- Sediakan `prefers-reduced-motion` fallback (matikan animasi untuk user yang minta).

---

## 6. Nada Visual & Konten

- Copywriting singkat, langsung, percaya diri — hindari kalimat formal kaku ala korporat lama.
- Tag/badge kategori proyek (misal "Machine Learning", "Computer Vision") ditampilkan sebagai pill kecil dengan accent color — ini elemen yang paling "playful" dan boleh sedikit menonjol.
- Ikon dan ilustrasi (jika ada) bergaya line/minimal, bukan flat-3D ramai warna.

---

## 7. Checklist Aksesibilitas Cepat

- [ ] Kontras teks-vs-background ≥ 4.5:1 untuk body text
- [ ] Semua interaktif elemen bisa diakses keyboard (Tab/Enter)
- [ ] Alt text untuk semua gambar proyek
- [ ] Ukuran target sentuh minimum 44x44px di mobile
- [ ] Tidak hanya mengandalkan warna untuk menyampaikan informasi (misal status/kategori juga pakai label teks)

---

### Cara pakai dokumen ini
Lampirkan file ini bersama `02-prompt-redesign-cms.md` ke agent coding-mu, atau minta agent membaca file ini di repo (taruh sebagai `DESIGN_GUIDE.md`) sebagai sumber kebenaran token warna & tipografi selama proses redesign — supaya keputusan visual tidak berubah-ubah tiap kali agent generate ulang komponen.
