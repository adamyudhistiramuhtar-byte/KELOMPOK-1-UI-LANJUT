# Final Report — Website Portofolio KELOMPOK 1

Tanggal: 17 Desember 2026 · Branch: `feature/24-32-final-integration-docs` (stacked di atas
`feature/sprint-2-data-layer` / PR #46)

## A. Ringkasan eksekutif
Website portofolio tim KELOMPOK 1 selesai dibangun ulang di atas Vue 3 + Vite 6 + Vue Router 4
dengan lima fitur wajib (Home, Our Team, Projects, Project Detail, Contact) plus halaman 404,
desain system berbasis token, integrasi MockAPI nyata, dan pengujian otomatis. Brand lama
(OFFSCRIPT/CommonGround) sudah tidak ada pada UI, judul dokumen, maupun nama paket. Seluruh
konten yang belum tersedia tidak dikarang: UI memakai state kosong, fallback sopan, atau
menyembunyikan section terkait.

## B. Fitur dan perilaku
- **Home (`/`)** — hero dengan identitas dan CTA, capabilities, project highlights dari data,
  preview tim, values, closing CTA. Navbar/footer konsisten dengan brand KELOMPOK 1.
- **Our Team (`/team`)** — kartu personality-focused. Sesuai batasan, **tidak** menampilkan
  role/job title, skills, teknologi, atau kontribusi proyek. Field personality yang kosong
  menampilkan fallback sopan, bukan data palsu.
- **Member (`/team/:id`)** — foto profil, nama, role, bio, keahlian, catatan personality,
  pengalaman, minat, tautan publik yang tersedia, galeri 3–4 karya beserta judul, deskripsi,
  teknologi dan tautan sumber, navigasi anggota sebelumnya/berikutnya, serta kembali ke daftar.
  Slug tidak dikenal → not found.
- **Projects (`/projects`)** — katalog 18 proyek nyata dengan pencarian
  (judul/summary/kategori/teknologi), filter kategori, sorting FEATURED/LATEST/OLDEST, jumlah
  hasil, tombol reset, empty state, dan spotlight proyek unggulan. Status tampil dalam label
  yang ramah.
- **Project Detail (`/projects/:id`)** — overview, problem/our take, fitur kunci, teknologi
  terkelompok, galeri visual, kontributor (menaut ke profil), tautan sumber `source_url`
  (VIEW THE SOURCE), proyek terkait, dan tombol kembali. Section tanpa data disembunyikan.
- **Contact (`/contact`)** — direktori enam anggota dengan foto, nama, role, dan tautan GitHub;
  validasi nama/email/pesan, state loading, dan pengiriman jujur: memakai
  `VITE_CONTACT_ENDPOINT` bila ada, `mailto:` bila `VITE_CONTACT_EMAIL` diisi, dan pesan
  "belum dikonfigurasi" bila keduanya kosong — tidak pernah menampilkan sukses palsu.
- **404** — halaman not found dengan navigasi kembali.
- **Loading/error/empty/retry** — konsisten di seluruh view.

## C. Arsitektur dan struktur file
- Data layer: `services/portfolioApi.js` (fetch + timeout + normalizer + error terstruktur),
  `services/portfolioData.js` (API atau fixture lokal), `composables/usePortfolioData.js`
  (state loading/ready/error + retry).
- Routing: `router/index.js` dengan history mode, meta judul/deskripsi, `applyPageMeta`, dan
  scroll behavior yang menghormati preferensi reduced-motion.
- Komponen reusable: `SectionHeading`, `LoadingState`, `EmptyState`, `ErrorState`,
  `CapabilityCard`, `ValueCard`, `MemberCard`, `ProjectCard`, `AppNavbar`.
- Data seed: `data/portfolioSeed.js` + `data/mockPortfolio.js` (18 proyek dan 6 profil) +
  `scripts/seed-mockapi.mjs`; aset visual di `public/profil-*.jpg` dan `public/projects/*`.
- Branding: `index.html`, `public/favicon.svg`, `App.vue`, `AppNavbar.vue`.

## D. Design system dan responsivitas
Token di `styles/tokens.css` (warna, tipografi, spasi, radius, shadow, motion) dan komponen di
`styles/base.css`. Palet putih-dominan dengan navy `#11335f` dan aksen `#0563e9`. Tipografi
editorial: **EB Garamond** untuk display/heading dan **Inter** untuk antarmuka/body, sesuai
DESIGN.md.
Motion 220–320 ms dengan `prefers-reduced-motion`. Layout diuji pada 1920, 1440, 1024, 768, 390,
375, dan 320 px: **0 overflow horizontal** dan **0 violation axe** di 42 kombinasi rute ×
viewport, ditambah pemeriksaan keyboard/focus mobile yang lulus.

## E. Integrasi API dan kontribusi data
- Base URL: `https://6b1fcf2d1cafc5cf6f042acb.mockapi.io` via `VITE_API_BASE_URL` (`.env.local`,
  tidak di-commit).
- Resource: `members` (6), `projects` (3); `contacts` tidak ada (404) dan diturunkan dari
  `public_links`.
- Request-response nyata diverifikasi: GET list/filter, dan probe CRUD `POST`/`PUT`/`DELETE`
  pada record sementara (seed asli tetap 6/3).
- Data API benar-benar tampil di browser pada `/team`, `/projects`, dan `/projects/:id`
  (diverifikasi Playwright terhadap build preview). Saat API aktif, data lokal memperkaya field
  profil/foto dan katalog 18 proyek tetap tersedia lewat penggabungan di layer data.
- Field opsional yang belum tersedia (hobi, favorit, fun fact, quote, sebagian metadata
  proyek) dibiarkan kosong dan ditangani UI, bukan diisi data karangan.

## F. Pengujian dan bukti
- `npm test`: **11 file, 66 test lulus** (unit, komponen, router, alur tim, filter proyek,
  contact, normalisasi).
- `npm run lint`: bersih tanpa error/warning.
- `npm run build`: sukses, 50 modul (JS 210.81 kB, CSS 56.61 kB).
- `npm run test:e2e` (Playwright + axe): 6 rute × 7 viewport = 42 skenario, 0 overflow,
  0 violation; keyboard mobile lulus.
- Detail lengkap: `docs/testing/test-results.md`,
  `docs/testing/sprint-2-a11y-responsive.md`, `docs/testing/sprint-2-functional-review.md`.

## G. Keterlacakan kebutuhan
| Kebutuhan | Implementasi | Bukti |
| --- | --- | --- |
| FR-01–03 Home/hero/nav/featured | `HomeView.vue` | `landingScroll.test.js`, e2e |
| FR-04–08 Tim/profil/tautan | `TeamView.vue`, `MemberView.vue` | `teamFlow.test.js`, e2e |
| FR-09–12 Projects/search/filter/detail | `ProjectsView.vue`, `ProjectView.vue` | `projectsFilter.test.js`, e2e |
| FR-13 Contact | `ContactView.vue` (direktori 6 anggota) | `contactForm.test.js` |
| FR-14–15 State & retry | `usePortfolioData.js`, state components | `viewDataStates.test.js` |
| FR-16 Kembali | tombol back di detail | `teamFlow.test.js`, `router.test.js` |
| NFR-05/06 Responsif & a11y | tokens/base CSS, ARIA | e2e 42 skenario + keyboard |
| NFR-09/10 Maintainability/testability | komponen + 66 test | `npm test`, `npm run build` |

## H. Batasan dan risiko (jujur)
- Foto profil enam anggota, catatan personality, dan aset preview/galeri proyek sudah tersedia
  secara lokal; hobi, favorit, fun fact, dan quote masih kosong → fallback sopan.
- `year`, problem/solution/process/results/learnings, audience/scope/timeline proyek sebagian
  belum terdokumentasi → section relevan disembunyikan atau memakai data yang ada.
- Direktori menampilkan tautan GitHub yang tercatat dalam inventaris publik.
- Contact form belum punya endpoint/email nyata → perilaku jujur tanpa sukses palsu. Form tetap
  ada sebagai composer opsional (bukan inbox kolektif); review board internal 17 Desember 2026
  menerima deviasi dari kalimat awal acceptance #16.
- Netlify membaca SPA rewrite dari `public/_redirects`; Vercel menggunakan `vercel.json`.
- Review board internal 17 Desember 2026 menyelesaikan verifikasi acceptance dan mencatat tindak
  lanjut merge/deploy pada `docs/sprints/sprint-02-review.md`; review eksternal/dosen tetap perlu.
  Bukti Sprint 2 tambahan: `docs/11-content-inventory.md`, `docs/20-project-content-evidence.md`,
  `docs/sprints/sprint-02-review.md`.

## I. Matriks cakupan per anggota
| Anggota | Fokus | Deliverable utama |
| --- | --- | --- |
| Adam Yudhistira Muhtar | PM, analisis, Home, integrasi, presentasi | `HomeView`, `App.vue` footer, koordinasi data/API, laporan |
| Alexius Prasta Nugraha | Fondasi, routing, komponen, state | `router/index.js`, `AppNavbar`, komponen reusable, `usePortfolioData` |
| Sindi Rahmawati | UI/UX, token, kartu, galeri, responsif, a11y | `tokens.css`, `base.css`, `MemberCard`, `ProjectCard`, audit e2e/axe |
| Marza | Profil, about, kontak, konten anggota | `MemberView`, `TeamView`, konten profil, `ContactView` |
| Panji Laryan | Model, kontrak API, state, retry, pengujian teknis | `portfolioApi.js`, `portfolioData.js`, `mockPortfolio.js`, seed, unit test |
| Indra | Showcase, detail proyek, konten dan dokumentasi | `ProjectsView`, `ProjectView`, `portfolioSeed.js`, aset proyek |

## J. Verifikasi rilis Netlify (#30, #32, #33)

- Versi sebelum rilis masih mengembalikan HTTP 404 pada akses langsung dan refresh detail serta
  belum memanggil MockAPI dari browser produksi. Kandidat di PR #57 menambahkan rewrite SPA
  dan konfigurasi Netlify untuk URL API publik.
- Tiga regresi tambahan mencakup urutan campuran tahun/tanggal, reset sortir, dan fragmen URL.
  Audit kontak #29 membatasi tautan yang ditampilkan ke inventaris GitHub yang terdokumentasi.
- Bukti Deploy Preview dan verifikasi produksi dicatat terpisah. Pengujian terhadap data
  sementara memakai simulasi respons atau resource yang disetujui pemilik API.

## Kesimpulan
Fitur wajib, integrasi API nyata, desain system, responsivitas, dan aksesibilitas telah
diimplementasikan dan diverifikasi otomatis. Keterbatasan konten dilaporkan terbuka dan tidak
ditutupi dengan data palsu. Hasil penerimaan produksi ditetapkan setelah verifikasi langsung pada domain utama.
