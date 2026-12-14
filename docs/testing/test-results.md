# Actual test results

Hasil aktual dijalankan pada branch kerja Panji `feature/21-22-api-integration-states`, 14 Desember 2026. Tidak ada hasil yang diklaim sebelum pelaksanaan.

Environment: Windows (win32), Node.js v24.15.0, npm 11.12.1, Vitest 4.1.12, jsdom.

| Tanggal | Test case | Command / langkah | Expected | Actual | Pass/Fail | Bukti/defect |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-14 | Build produksi (baseline Sprint 1) | `npm run build` | Vite menghasilkan bundle tanpa error | 41 modules transformed; bundle JS 137.28 kB, CSS 16.38 kB | Pass | Output build lokal (Sprint 1) |
| 2026-12-14 | Lint (baseline Sprint 1) | `npm run lint` | ESLint tanpa error | Tidak ada error/warning | Pass | Output ESLint |
| 2026-12-14 | Unit/component/router tests (baseline Sprint 1) | `npm test` | Seluruh test lulus | 6 file, 33 test lulus | Pass | Vitest run |
| 2026-12-14 | TC-FR-09/10/11 Search/filter proyek | `npm test` (tests/projectsFilter.test.js) | Filter kategori/status/search/clear bekerja | Lulus | Pass | Vitest |
| 2026-12-14 | TC-FR-05/06/12/16 Alur kartu→detail→refresh | `npm test` (tests/teamFlow.test.js, router.test.js) | Navigasi/detail/refresh/not-found bekerja | Lulus | Pass | Vitest |
| 2026-12-14 | TC-API-12 API client: not_configured/http/timeout/network/normalisasi | `npx vitest run` (tests/portfolioApi.test.js) | ApiError code/status sesuai; normalisasi member/project; slug kosong/null; 404 detail -> null | 10 test lulus (termasuk kasus 404 detail -> null) | Pass | Vitest; mock fetch |
| 2026-12-14 | TC-API-01/02/03/04 ProjectsView API + loading/empty/error/retry/filter | `npx vitest run` (tests/apiIntegration.test.js) | Memanggil GET /projects; loading tampil; empty saat []; error+retry memicu request baru; search/filter/clear tetap jalan | Lulus | Pass | Vitest; mock fetch (`VITE_API_BASE_URL` stub) |
| 2026-12-14 | TC-API-05/06/07 ProjectView detail API + loading/not-found/error/retry | `npx vitest run` (tests/apiIntegration.test.js) | GET /projects?slug= memuat detail; slug tidak ada -> not-found; error+retry request baru | Lulus | Pass | Vitest; mock fetch |
| 2026-12-14 | TC-API-08/09/10 ContactView API + loading/empty/error/retry | `npx vitest run` (tests/apiIntegration.test.js) | GET /contacts memuat kontak; empty saat []; error+retry request baru; link tampil | Lulus | Pass | Vitest; mock fetch |
| 2026-12-14 | Lint setelah perubahan #21/#22 | `npm run lint` | ESLint tanpa error | Exit code 0, tanpa error | Pass | Output ESLint lokal |
| 2026-12-14 | Seluruh test setelah perubahan #21/#22 | `npm test` | Seluruh test lama + baru lulus | 8 file test, 54 test lulus | Pass | Vitest run lokal |
| 2026-12-14 | Build produksi setelah perubahan #21/#22 | `npm run build` | Build sukses | ✓ 42 modules transformed; `dist/assets/index-BVZtaEVV.js` 143.88 kB (gzip 51.38 kB), CSS 16.38 kB | Pass | Output Vite build lokal |
| 2026-12-14 | TC-API-13 Integrasi nyata MockAPI | Belum dijalankan (butuh base URL/resource PM) | GET /members,/members?slug,/projects,/projects?slug,/contacts mengembalikan 200 dengan struktur kontrak | BLOCKED: `VITE_API_BASE_URL`/resource MockAPI belum diberikan | Blocked | Tidak ada bukti request-response nyata |

## Catatan batasan

- Pengujian TC-API-01 s.d. TC-API-12 di atas menggunakan **mock fetch** di Vitest/jsdom. Ini membuktikan wiring kode dan state UI, **bukan** bukti koneksi ke MockAPI produksi.
- Integrasi API nyata (TC-API-13) belum diuji karena base URL MockAPI belum tersedia.
- Bila `VITE_API_BASE_URL` kosong, aplikasi sengaja memakai fallback fixture lokal agar halaman tetap dapat didemokan; saat base URL terisi, jalur API yang sama akan dipakai.
- Pengujian visual browser nyata/manual accessibility belum dijalankan dalam sesi ini.
