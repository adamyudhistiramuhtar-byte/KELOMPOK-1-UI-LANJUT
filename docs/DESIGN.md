# Design System CommonGround (Issue #5)

- **PIC Issue #5:** Sindi Rahmawati
- **Sumber tunggal nilai token CSS:** [`src/styles/tokens.css`](../src/styles/tokens.css) (diimpor sebelum [`src/styles/base.css`](../src/styles/base.css) di [`src/main.js`](../src/main.js)).
- **Acuan visual yang disepakati:** Mockup Figma CommonGround (`https://www.figma.com/make/T6aCTrMtH25vqmzn7rzU1k/Team-Portfolio-Website`). Arsip mockup "Ruang Baca" sudah digantikan.
- **Status review visual:** **PENDING REVIEW SINDI** — nilai awal pada file token memakai baseline tertulis karena mockup Figma belum dapat diakses langsung dari environment implementasi.

---

## 1. Arah Visual & Identitas
- **Gaya:** Clean Corporate Editorial, people-first, high-end minimalist; putih primer, navy sekunder, tanpa logo (menggunakan wordmark teks `CommonGround`).
- **Tipografi:**
  - `--font-display`: **EB Garamond** (fallback serif) untuk display, judul halaman, judul section, judul kartu, dan wordmark.
  - `--font-body`: **Inter** (fallback sans-serif) untuk paragraf, label, navigasi, tombol, dan kontrol UI.
- **Ikonografi:** Referensi **Font Awesome Free** dari draft awal tetap dipertahankan di dokumen ini sampai ada keputusan final terkait paket ikon bersama Sindi.
- **Aset gambar:** Aset final pada halaman anggota dan proyek bukan gambar hasil AI.

---

## 2. Peta Token Warna & Audit Kontras (WCAG 2.1)

Semua nilai hex dipelihara hanya di [`src/styles/tokens.css`](../src/styles/tokens.css).

| Token CSS | Peran | Nilai Acuan |
| --- | --- | --- |
| `--color-bg` | Latar halaman utama | `#FFFFFF` |
| `--color-bg-secondary` | Latar sekunder / tag / inline code | `#F3F4F5` |
| `--color-surface-muted` | Permukaan lembut (footer, state box) | `#F8F9FA` |
| `--color-text` | Teks isi utama | `#252B35` |
| `--color-text-muted` | Teks sekunder / eyebrow / metadata | `#5A606B` *(dikoreksi dari acuan awal `#727782`)* |
| `--color-accent` | Aksen utama (heading, tombol primary, focus ring) | `#17243A` |
| `--color-border` | Garis pembatas halus | `#E6E8EB` |

### Hasil Audit & Koreksi Kontras (WCAG 2.1 AA)
| Pasangan Teks / Latar | Rasio Kontras | Status WCAG AA | Catatan untuk Review Sindi |
| --- | :---: | --- | --- |
| `#252B35` di atas `#FFFFFF` | 14.34 : 1 | Lulus (AAA) | Aman untuk semua ukuran teks |
| `#17243A` di atas `#FFFFFF` | 15.44 : 1 | Lulus (AAA) | Aman untuk display, heading, dan tombol |
| `#FFFFFF` di atas `#17243A` | 15.44 : 1 | Lulus (AAA) | Aman untuk tombol primary |
| `#252B35` di atas `#F3F4F5` | 13.05 : 1 | Lulus (AAA) | Aman untuk chip/tag (`.cg-tag`) |
| `#727782` *(acuan awal)* di atas `#FFFFFF` | **4.49 : 1** (4,4905:1) | **Gagal AA** (< 4,5:1) | Temuan audit: terlalu tipis untuk teks normal |
| `#5A606B` *(koreksi aktif)* di atas `#FFFFFF` | **6.33 : 1** | **Lulus AA** | Mempertahankan nuansa slate abu-abu yang sama |
| `#5A606B` *(koreksi aktif)* di atas `#F8F9FA` | **6.06 : 1** | **Lulus AA** | Aman pada permukaan lembut (footer, `StatePanel`) |
| `#5A606B` *(koreksi aktif)* di atas `#F3F4F5` | **5.79 : 1** | **Lulus AA** | Aman pada latar sekunder |

> **Perbandingan 1:1 Figma:** Preview Figma Make belum dapat dibuka otomatis karena Chrome remote debugging belum aktif (`DevToolsActivePort` tidak ditemukan). Token spasi, ukuran huruf, radius, dan tata letak masih berbasis baseline tertulis dan menunggu screenshot/akses preview untuk penyelarasan 1:1 bersama Sindi.

---

## 3. Panduan Pemakaian Elemen Dasar (`src/styles/base.css`)
- **Heading & Display:** Gunakan `.cg-display` untuk hero beranda, `.cg-page-title` untuk judul `<h1>` halaman, dan `.cg-section-title` untuk `<h2>`.
- **Body & Metadata:** Gunakan teks standar (`--color-text`) untuk paragraf utama, `.cg-lead` untuk ringkasan pengantar, dan `.cg-eyebrow` / `.cg-muted` untuk label konteks.
- **Link:** Gunakan `.cg-link` dengan garis bawah eksplisit (`text-underline-offset: 0.2em`) agar tidak hanya mengandalkan warna.
- **Tombol:** `.cg-btn--primary` (latar `#17243A`, teks `#FFFFFF`) untuk CTA utama; `.cg-btn--secondary` (latar `#FFFFFF`, border `#C8CDD4`, teks `#17243A`) untuk aksi sekunder.
- **Card & Gambar:** `.cg-card` menggunakan border `#E6E8EB` dan perubahan border halus pada `:hover`. `.cg-card__media` menjaga rasio `4 / 3` dengan `object-fit: cover` agar gambar tidak distorsi.
- **Hover & Focus-Visible:** Semua elemen interaktif mewarisi `:focus-visible` dengan `outline: 2px solid var(--color-accent)` dan `outline-offset: 2px`. Animasi/transisi dinonaktifkan otomatis untuk `prefers-reduced-motion: reduce`.

---

## 4. Nilai yang Masih Perlu Konfirmasi Figma bersama Sindi
Karena mockup Figma belum dapat diinspeksi langsung pada tahap fondasi ini, nilai berikut masih berupa **usulan baseline** di [`src/styles/tokens.css`](../src/styles/tokens.css):
1. **Skala spasi** (`--space-1` s.d. `--space-16`, kelipatan 4px)
2. **Skala ukuran huruf** (`--text-xs` s.d. `--text-display`)
3. **Border radius** (`--radius-sm: 4px`, `--radius-md: 8px`, `--radius-pill: 9999px`)
4. **Lebar container** (`--container-max: 72rem` / 1152px) dan **breakpoint responsif** (`768px` tablet, `1024px` desktop; target review pada **390 px, 768 px, dan 1440 px**)
5. **Keputusan ikonografi:** mempertahankan Font Awesome Free atau beralih ke SVG/ikon ringan
6. **Penyesuaian kontras `--color-text-muted`** pada permukaan `#F8F9FA` dan `#F3F4F5`

---

## 5. Daftar Review Visual Sindi (390 px · 768 px · 1440 px)
- [ ] Periksa clipping dan overflow horizontal pada 390 px, 768 px, dan 1440 px
- [ ] Periksa keterbacaan teks panjang pada kartu dan halaman detail (`/team`, `/team/alexius`)
- [ ] Periksa urutan fokus keyboard (`Tab` / `Shift+Tab`) dan visibilitas focus ring
- [ ] Konfirmasi nilai spacing, radius, container, breakpoint, dan keputusan Font Awesome Free
