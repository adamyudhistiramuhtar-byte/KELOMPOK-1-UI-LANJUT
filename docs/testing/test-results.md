# Test Results — Frontend Lokal CommonGround (#3, #5, #6, #7, & Integrasi #8)

- **Tanggal pencatatan:** 30 November 2026
- **Branch / Checkout:** `feature/3-setup-routing` di `D:\TubesUI\KELOMPOK-1-UI-LANJUT` (basis `origin/main` `739a872`)
- **Runtime lokal:** Node `v25.8.1`, npm `11.11.0`

## Hasil Verifikasi Otomatis Lokal (Terjalankan)

| Pemeriksaan | Perintah | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Format Prettier | `npm run format:check` | Exit 0 | Exit 0 (`All matched files use Prettier code style!`) | Lulus |
| Linter ESLint | `npm run lint` | Exit 0 tanpa error/warning | Exit 0 | Lulus |
| Vitest (unit & integrasi lokal) | `npm test` (`vitest run`) | Seluruh tes #3, #6, #7, search proyek, dan scroll-spy lulus | 6 file tes, **30/30 tes lulus** | Lulus |
| Production Build | `npm run build` | Exit 0, artefak di `dist/` | Exit 0 (`dist/index.html`, JS, CSS dalam 730ms) | Lulus |

## Cakupan Tes per Issue
- **#3 (Routing & Data Lokal):** `tests/router.test.js` (10 tes) + `tests/teamFlow.test.js` (2 tes) — 6 rute, 404, kartu → detail → refresh, pergantian slug di instance view yang sama, slug asing ("Profil tidak ditemukan" / "Proyek tidak ditemukan"), isolasi env kosong & dummy dengan 0 call `fetch`.
- **#5 (Fondasi Visual & Kontras):** `--color-text-muted` dikoreksi dari `#727782` (4,4905:1) ke `#5A606B` (6,33:1 di `#FFFFFF`; 6,06:1 di `#F8F9FA`; 5,79:1 di `#F3F4F5`). Review visual Sindi & perbandingan 1:1 Figma masih **PENDING**.
- **#6 (Komponen Reusable) & #18 (Search & Filter Proyek):** `tests/components.test.js` (3 tes) + `tests/projectsFilter.test.js` (2 tes) — `SummaryCard`, `StatePanel`, `ArrowRightIcon`, CTA tunggal `Explore our work`, serta pencarian & filter kategori/status + reset filter di `/projects`.
- **#7 (Navbar Sticky, Klik Kontekstual, Mobile, Keyboard) & Titik Integrasi #8:** `tests/navbar.test.js` (10 tes) + `tests/landingScroll.test.js` (3 tes) — klik `Projects` di `/` (`/#projects`) vs dari `/team/alexius` (`/projects`), klik CTA `Explore our work` (`/projects`), scroll-spy 4 section (`#home`, `#team`, `#projects`, `#contact`) dengan 1 item aktif, `Contact` aktif di dasar halaman tanpa menambah history atau memindahkan fokus, menu mobile tutup sebelum scroll, `Escape` mengembalikan fokus ke tombol toggle, dan deteksi `prefers-reduced-motion`.
- **#4 (Kontrak API & Supabase — PIC: Panji):** Ditunda; source code Supabase tidak disertakan pada PR frontend ini.

## Status Visual & Verifikasi yang Masih Pending
- **Aset gambar:** Landing page saat ini merender **0 gambar** karena `photo_url` anggota dan `cover_url` proyek masih `null` menunggu aset resmi tim.
- **Kecocokan 1:1 Figma & review Sindi (#5):** Masih **PENDING** (bukti saat ini membuktikan frontend lokal berfungsi; penyesuaian visual 1:1 dan persetujuan desain Sindi di 1440 / 768 / 390 px belum selesai).
- **Preview Vercel (#3):** Masih **PENDING** hingga branch dipublikasikan dan dideploy.
- **Penyelarasan CI dengan PR #40:** Wajib diselesaikan sebelum merge ke `main`.
