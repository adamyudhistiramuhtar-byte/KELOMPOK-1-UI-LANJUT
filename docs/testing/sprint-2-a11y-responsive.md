# Laporan responsif dan aksesibilitas Sprint 2 (#23)

Tanggal: **17 Desember 2026**. Environment: macOS, Node v24.21.0, Vite 6.4.6, Playwright
(Chromium headless), axe-core. Build diuji: `npm run build` lalu `npm run preview` pada port 4173.

## Cakupan rute dan viewport

Rute: `/`, `/team`, `/team/adam`, `/projects`, `/projects/commonground-portal`, `/contact`.

Viewport (7): 1920×1080, 1440×900, 1024×768, 768×1024, 390×844, 375×667, 320×640. Total **42
kombinasi rute × viewport** dijalankan oleh `scripts/browser-check.mjs` (`npm run test:e2e`).

## Hasil aktual

| Pemeriksaan | Metode | Hasil | Bukti |
| --- | --- | --- | --- |
| Horizontal overflow | `documentElement.scrollWidth > clientWidth + 1` | 0 overflow dari 42 kombinasi | output `npm run test:e2e` |
| Audit axe-core | `axe.run` pada tiap rute/viewport | 0 violation (termasuk serious/critical) dari 42 kombinasi | output `npm run test:e2e` |
| Navigasi keyboard mobile | Enter membuka menu, Tab memindahkan fokus ke link pertama, Escape menutup dan mengembalikan fokus ke toggle | pass; focus ring terlihat | output `[keyboard-mobile-390]` + `tests/navbar.test.js` |
| Fokus dan atribut ARIA | `aria-expanded`, `aria-controls`, `aria-current`, `aria-live`, label form | pass | `tests/navbar.test.js`, `tests/contactForm.test.js`, `tests/components.test.js` |
| Kontras warna | Pemeriksaan otomatis axe-core `color-contrast` | 0 violation pada 42 kombinasi | output `npm run test:e2e` |
| Konten responsif baru | Direktori enam anggota di `/contact` dan bio/keahlian di `/team/:id` | 0 overflow; kartu tersusun pada 320–1920 px | `tests/contactForm.test.js`, `tests/teamFlow.test.js`, e2e |

## Temuan dan tindak lanjut

1. **Konten profil sebelumnya belum menampilkan bio dan keahlian** pada `/team/:id` → ditambahkan
   blok bio dan daftar keahlian dengan label ramah tanpa mengubah batasan teks pengujian; teknisi
   menambah assertions di `tests/teamFlow.test.js`.
2. **Direktori kontak sebelumnya hanya berupa daftar tautan unik** tanpa enam entri berfoto/role →
   ditambahkan kartu direktori enam anggota (foto, nama, role, tautan GitHub) di `ContactView`.
3. **Cakupan viewport awal hanya 5** → ditambahkan 320, 375, dan 1920 px sehingga sesuai NFR-05;
   ditambahkan pemeriksaan keyboard/focus di browser nyata.

## Batasan (jujur)

- Ini adalah audit otomatis dengan axe-core dan keyboard Playwright, bukan audit manual pembaca
  layar atau audit WCAG menyeluruh oleh auditor manusia. Klaim kesesuaian penuh tetap menunggu
  audit manusia.
- `color-contrast` otomatis tidak menggantikan pemeriksaan desain untuk semua state dinamis.
- Belum ada pengujian pada Safari/Firefox nyata; e2e memakai Chromium headless.
