# Prompt Lanjutan — Suruh Agent Membaca Sendiri File Referensi

> **Konteks:** `01-prompt-analisis-arsitektur.md` sudah kamu jalankan dan sudah
> menghasilkan `ARCHITECTURE_AUDIT.md` di root project. Sekarang, alih-alih kamu
> copy-paste seluruh isi `02-prompt-redesign-cms.md` dan `03-panduan-desain-genz.md`
> ke chat, taruh dulu kedua file itu di root repo `my-webporto-rect` (sejajar dengan
> `ARCHITECTURE_AUDIT.md`), lalu tempel prompt pendek di bawah ini ke agent-mu.
>
> **Prasyarat:** karena `02-prompt-redesign-cms.md` versi terbaru memakai Supabase,
> pastikan `.env` lokal sudah berisi `VITE_SUPABASE_URL` dan
> `VITE_SUPABASE_ANON_KEY` sebelum menjalankan prompt di bawah.

---

## PROMPT

```
Sebelum melanjutkan, baca sendiri isi file-file berikut di root project ini
(jangan tanya isinya ke aku, langsung buka dan baca filenya):

1. ARCHITECTURE_AUDIT.md   → hasil audit arsitektur yang sudah kita buat sebelumnya.
2. 02-prompt-redesign-cms.md → berisi instruksi lengkap untuk redesign menjadi
   Portfolio CMS (requirement fungsional CMS + requirement visual/UI-UX).
3. 03-panduan-desain-genz.md → referensi pendukung untuk keputusan desain (palet
   warna, tipografi, spacing, motion, checklist aksesibilitas).

Setelah membaca ketiganya, jalankan semua instruksi yang ada di dalam
02-prompt-redesign-cms.md sebagai instruksi utamamu sekarang, dengan
03-panduan-desain-genz.md sebagai sumber kebenaran untuk semua keputusan warna,
font, spacing, dan motion selama proses (gunakan token/nilai dari file itu,
jangan menebak sendiri).

Ikuti struktur "Bagian A, B, C" yang ada di 02-prompt-redesign-cms.md apa adanya.
Sesuai instruksi di Bagian C poin terakhir file itu: tunjukkan dulu RENCANA
(skema tabel Supabase, daftar RLS policy, palet warna final, font, dan struktur
komponen baru) dan tunggu persetujuanku sebelum mulai menulis kode.
```

---

### Kenapa ini lebih baik daripada copy-paste manual
- Agent membaca file langsung dari disk, jadi tidak ada risiko instruksi terpotong/berubah saat kamu copy-paste manual ke chat.
- File `02` dan `03` tetap tersimpan di repo sebagai dokumentasi — berguna lagi nanti kalau kamu mau iterasi desain di masa depan, tanpa harus generate ulang prompt-nya.
- Kalau agent coding-mu berbasis chat biasa (tanpa akses filesystem, misalnya ChatGPT web tanpa file upload), kamu tetap perlu **upload/attach** file `02` dan `03` ke chat itu terlebih dulu — prompt pendek di atas baru bisa jalan kalau agent memang punya akses baca file (seperti Claude Code, Cursor, Windsurf, atau chat yang mendukung file attachment).
