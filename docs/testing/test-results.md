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

---

# Hasil terbaru — KELOMPOK 1 completion (2026-12-17)

Branch: `feature/24-32-final-integration-docs` (stacked di atas `feature/sprint-2-data-layer` /
PR #46). Environment: macOS, Node v24.21.0, Vitest 4.1.12, jsdom, Playwright Chromium headless,
axe-core. `.env.local` berisi `VITE_API_BASE_URL` (tidak di-commit).

| Test | Command | Result | Evidence |
| --- | --- | --- | --- |
| Build produksi | `npm run build` | Pass | 50 modules; JS 210.81 kB, CSS 56.61 kB (setelah perubahan Sprint 2 completion) |
| Lint | `npm run lint` | Pass | ESLint tanpa error/warning |
| Unit/component/router/API (mock) | `npm test` | Pass | 11 file, 66 test lulus |
| Real API read | curl/fetch | Pass | `GET /members` 200 (6), `GET /projects` 200 (3), `?slug=` filter 200 |
| Real API write | curl | Pass | Probe `POST` 201, `PUT` 200, `DELETE` 200, `GET` setelah delete 404; seed tetap 6/3 |
| Real API in browser | Playwright | Pass | Data API tampil di `/team`, `/projects`, `/projects/:id` |
| Responsive + a11y | `npm run test:e2e` | Pass | 6 route × 7 viewport = 42 skenario; 0 overflow; 0 violation axe; keyboard mobile pass |
| Profil bio/skills/galeri | `npm test` | Pass | `tests/teamFlow.test.js`: bio, 5 skill, 4 kartu karya, tautan GitHub, source_url proyek |
| Direktori kontak 6 anggota | `npm test` | Pass | `tests/contactForm.test.js`: 6 `.cg-contact-member` dengan img, nama, role, link GitHub |

## Cakupan baru (2026-12-17)

- Brand KELOMPOK 1 pada navbar, footer, judul dokumen, meta description, dan favicon.
- Home lengkap: hero, capabilities, project highlights, team preview, values, closing CTA.
- Our Team personality-focused: tanpa role/job title/skills/teknologi/kontribusi project.
- Member Profile: foto asli, catatan personality, pengalaman, tautan publik, dan galeri 3–4
  karya dengan judul, deskripsi, teknologi dan tautan sumber.
- Project Showcase: 18 proyek nyata dengan search (judul/summary/kategori/teknologi), category
  filter, sorting FEATURED/LATEST/OLDEST, result count, clear filter, empty state.
- Project Detail: overview, problem/our take, key features, tech stack terkelompok, galeri
  visual proyek, contributors, related projects, back navigation.
- Contact: validasi required + format email, loading/success hanya jika `VITE_CONTACT_ENDPOINT`
  nyata, mailto fallback jika `VITE_CONTACT_EMAIL` diset, dan tanpa success palsu saat keduanya
  kosong. Direct contact memakai `members[].public_links` aktual.
- Normalizer terpusat menangani JSON native maupun JSON string dan fallback aman.

## Aset dan data (2026-12-17)

- `src/data/portfolioSeed.js` memuat 6 profil anggota dan 18 proyek nyata (3–4 karya per
  anggota termasuk portofolio tim).
- Aset lokal: `public/profil-*.jpg` untuk enam anggota dan `public/projects/*` untuk preview
  seluruh proyek; tidak ada request gambar eksternal yang diperlukan saat runtime.
- Personality note tersedia untuk enam anggota; field hobi/favorit/fun fact/quote masih kosong.

## Batasan yang masih terbuka (jujur)

- Hobi, favorit, fun fact, dan quote anggota belum tersedia → UI menampilkan fallback sopan,
  bukan data karangan.
- `year`, problem/solution/process/results/learnings, audience/scope/timeline sebagian proyek
  belum terdokumentasi → section disembunyikan atau memakai data yang ada.
- Endpoint `contacts` tidak ada di MockAPI (404) dan endpoint/email form belum dikonfigurasi →
  contact form tidak mengirim ke endpoint fiktif dan tidak menampilkan sukses palsu.
- Hanya GitHub yang tersedia sebagai direct link; LinkedIn/Instagram/email belum tersedia.
- Deployment publik belum diverifikasi dalam sesi ini.


## Hasil pembaruan Sprint 2 (17 Desember 2026)

Perubahan yang diuji: `MemberView.vue` menampilkan bio dan keahlian (dengan label yang tidak
melanggar assertion teks lama), `ContactView.vue` menampilkan direktori enam anggota, data proyek
memiliki `source_url` dan tautan **VIEW THE SOURCE**, serta `portfolioData.js` menggabungkan
`bio`/`skills`/`preferred_name` dari profil lokal saat mode API.

- `npm test -- --run`: 11 file, 66 test lulus.
- `npm run lint`: pass.
- `npm run build`: pass, 50 modul (JS 210.81 kB, CSS 56.61 kB).
- `npm run test:e2e` terhadap build preview: 42 kombinasi rute × viewport, 0 overflow, 0 violation
  axe; keyboard mobile: toggle Enter membuka, Tab ke link navigasi pertama, focus ring terlihat,
  Escape menutup dan fokus kembali ke tombol toggle.
- Detail laporan: `docs/testing/sprint-2-a11y-responsive.md` dan
  `docs/testing/sprint-2-functional-review.md`.
