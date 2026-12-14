# Actual test results

Hasil aktual dijalankan pada integrasi Sprint 1 (`integration/sprint-1`), 14 Desember 2026. Tidak ada hasil yang dicatat sebelum pelaksanaan ini.

Environment: macOS (darwin), Node.js v24.21.0, npm 11.19.0, Vitest 4.1.12, jsdom.

| Tanggal | Test case | Command | Expected | Actual | Pass/Fail | Bukti/defect |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-14 | Build produksi | `npm run build` | Vite menghasilkan bundle tanpa error | 41 modules transformed; bundle JS 137.28 kB, CSS 16.38 kB | Pass | Output build lokal |
| 2026-12-14 | Lint | `npm run lint` | ESLint tanpa error | Tidak ada error/warning | Pass | Output ESLint |
| 2026-12-14 | Unit/component/router tests | `npm test` | Seluruh test lulus | 6 file, 33 test lulus | Pass | Vitest run |
| 2026-12-14 | Placeholder avatar kartu (#9/#10) | `npm test` | Inisial tampil tanpa foto, tidak tampil saat ada gambar | Lulus | Pass | tests/components.test.js |
| 2026-12-14 | Profil: About, skills, navigasi anggota (#10) | `npm test` | About, skills list, prev/next, tautan kembali | Lulus | Pass | tests/teamFlow.test.js |
| 2026-12-14 | Alur kartu → detail → refresh (#3/#6/#7) | `npm test` | Navigasi dan direct mount berfungsi tanpa fetch | Lulus | Pass | tests/teamFlow.test.js |
| 2026-12-14 | Search/filter proyek (#18) | `npm test` | Filter kategori/status dan pencarian bekerja | Lulus | Pass | tests/projectsFilter.test.js |
| 2026-12-14 | Navbar responsif dan keyboard (#7) | `npm test` | Menu mobile, Escape, dan status aktif | Lulus | Pass | tests/navbar.test.js |

## Hasil terbaru (Sprint 2, 14 Desember 2026)

Hasil dijalankan pada branch `feature/sprint-2-data-layer` setelah penambahan data layer
(`src/services/portfolioData.js`, `src/composables/useCommonGroundData.js`), wiring view ke
sumber data, state loading/empty/error/retry (#22), rendering galeri visual pada detail proyek
(#19), dan inventaris konten (#11).

| Tanggal | Test case | Command | Expected | Actual | Pass/Fail | Bukti/defekt |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-14 | Build produksi | `npm run build` | Vite menghasilkan bundle tanpa error | 44 modules transformed; bundle JS 145.91 kB, CSS 16.38 kB | Pass | Output build lokal |
| 2026-12-14 | Lint | `npm run lint` | ESLint tanpa error | Tidak ada error/warning | Pass | Output ESLint |
| 2026-12-14 | Unit/component/router tests | `npm test` | Seluruh test lulus | 9 file, 52 test lulus | Pass | Vitest run |
| 2026-12-14 | MockAPI client unit tests (#4/#21) | `npm test` | Success, empty, 4xx/5xx, timeout, not-configured, mapping | 9 test lulus | Pass | tests/portfolioApi.test.js (mock fetch, bukan request nyata) |
| 2026-12-14 | Data layer & composable (#21/#22) | `npm test` | Local fallback, mapping, loading, error, retry, empty | 7 test lulus | Pass | tests/portfolioData.test.js |
| 2026-12-14 | State UI di view (#22) | `npm test` | Panel loading/error dengan tombol retry | 3 test lulus | Pass | tests/viewDataStates.test.js |
| 2026-12-14 | Prettier format check | `npx prettier --check .` | Semua file lolos format | Semua file lolos format | Pass | Output prettier |

## Catatan batasan

- Pengujian visual/responsif lintas viewport dan audit aksesibilitas manual belum dijalankan pada lingkungan browser nyata dalam sesi ini; hanya unit/component test berbasis jsdom.
- Integrasi API nyata belum diuji karena belum ada penyedia API yang disetujui; data masih berasal dari fixture lokal.
- MockAPI client unit tests (`tests/portfolioApi.test.js`) menggunakan mock fetch dan tidak mewakili request-response nyata; real API integration testing dilakukan setelah `VITE_API_BASE_URL` tersedia.
- Saat `VITE_API_BASE_URL` belum dikonfigurasi, aplikasi memakai fixture lokal (mode frontend lokal); setelah URL tersedia, view dialihkan ke request real melalui `src/services/portfolioApi.js`.
- Foto anggota belum tersedia; kartu menampilkan inisial sebagai placeholder, bukan foto yang diklaim telah disetujui.

## Hasil browser-based testing (14 Desember 2026)

Browser-based testing untuk responsive dan aksesibilitas dijalankan dengan Playwright (Chromium
headless) dan axe-core setelah `npm run build` dan `npm run preview`. Skrip: `scripts/browser-check.mjs` (`npm run test:e2e` memerlukan server preview yang sudah berjalan).

- Rute yang diuji: `/`, `/team`, `/team/adam`, `/projects`, `/projects/commonground-portal`, `/contact`.
- Viewports: mobile 375x667, tablet 768x1024, desktop 1280x800.
- Hasil: 0 overflow horizontal pada semua kombinasi route/viewport; 0 violation axe
  (serious/critical) pada semua kombinasi route/viewport.

## Hasil real API (MockAPI, 14 Desember 2026)

- Base URL (verifikasi): `https://6b1fcf2d1cafc5cf6f042acb.mockapi.io` (dikembangkan via `.env.local`, tidak di-commit).
- Resource aktual: `members` (6 record), `projects` (3 record), seeded dari `src/data/mockPortfolio.js`. Resource `contacts` **tidak ada** di MockAPI; kontak dibangun dari `members[].public_links`.
- Smoke test manual (fetch): `GET /members` HTTP 200 (6), `GET /projects` HTTP 200 (3), `GET /members?slug=adam` HTTP 200 (array). Format respons berupa JSON native (bukan string untuk nested arrays/objects pada data seed saat ini).
- Kode: `src/services/portfolioApi.js` menambah parsing defensif untuk JSON string (fallback array); `src/services/portfolioData.js` mengambil members+projects dan menurunkan contacts; `src/composables/useCommonGroundData.js` memakai API saat `VITE_API_BASE_URL` diset pada mode non-test (retry tersedia di UI).
- Validasi lokal: `npm run lint` pass; `npm test` pass (9 file, 52 test, termasuk unit test dengan mock fetch). `npm run build` pass dengan `VITE_API_BASE_URL` set.
- Browser checks (Playwright + axe) dijalankan terhadap build preview dengan `VITE_API_BASE_URL` set: route utama `/`, `/team`, `/team/adam`, `/projects`, `/projects/commonground-portal`, `/contact` pada mobile/tablet/desktop — 0 overflow horizontal, 0 violation axe serious/critical pada kombinasi tersebut (18 skenario).
- Catatan: test CRUD POST/PATCH/DELETE record MockAPI tidak dilakukan otomatis di sesi ini; data seed asli tidak dihapus.
