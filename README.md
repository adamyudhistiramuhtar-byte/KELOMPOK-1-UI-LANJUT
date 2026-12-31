# Kelompok 1 — Team Portfolio Website

> KELOMPOK 1 portfolio is implemented on the Sprint 2 feature stack (final integration branch
> `feature/24-32-final-integration-docs`, stacked on `feature/sprint-2-data-layer` / PR #46):
> five required features, 18 real projects, MockAPI integration, responsive design, and automated
> tests. Remaining content gaps and human review are documented honestly in the
> [final report](docs/final-report.md) and [actual test results](docs/testing/test-results.md).

## Project Overview dan Product Goal
Website portofolio responsif untuk mengenalkan enam anggota, kompetensi, karya, proyek, dan kontak profesional yang disetujui untuk publikasi. Mata kuliah Pengembangan UI Lanjut; Agile dengan Scrum yang diadaptasi.

## Team Members
Adam Yudhistira Muhtar (Project Manager dan System Analyst), Alexius Prasta Nugraha, Sindi Rahmawati, Marza, Panji Laryan, Muhammad Indra. Alokasi awal tersedia pada [team responsibilities](docs/team-responsibilities.md).

## Project Scope dan Functional Requirements
Beranda `/` berisi hero, nilai, CTA Tim dan Proyek serta tautan teks proyek unggulan. `/team` menampilkan enam kartu; `/team/:id` profil, kompetensi dan 3–5 screenshot karya; `/projects` menampilkan minimal tiga proyek dengan search dan filter; `/projects/:id` memuat detail dan kontribusi; `/contact` memuat direktori kontak profesional yang disetujui. Detail: [requirements](docs/requirements.md), [SRS draft](docs/SRS.md).

## Non-functional Requirements
Responsif desktop/tablet/mobile, aksesibilitas, komponen reusable, state loading/error/empty dan retry, serta pengujian relevan. Integrasi minimal satu API dengan request-response nyata; array statis tidak memenuhi ketentuan.

## Technology Stack
Vue 3 + Vite 6 + Vue Router 4, with Vitest, ESLint, Prettier, and Playwright + axe-core for
browser/a11y checks. Node.js >= 20.19.0 is required. The data layer reads MockAPI when
`VITE_API_BASE_URL` is configured. Local development without the URL uses fixtures.
See [architecture](docs/component-architecture.md), [API contract](docs/api-contract.md), and the
[final report](docs/final-report.md).

## Local Setup
```bash
npm ci
npm run dev      # local development server
npm run build    # production build
npm run lint     # ESLint
npm test         # Vitest unit/component/router tests
npm run seed     # seed MockAPI (uses VITE_API_BASE_URL or --base-url)
npm run test:e2e # Playwright + axe against a running preview server
npm run test:admin # local Playwright editor flow with intercepted network requests
```

### Editor konten

Buka `/admin` dan masuk dengan akun Netlify Identity berperan `admin`. Editor memakai resource
`members` dan `projects` yang sama dengan portofolio. Foto anggota dan sampul proyek dapat
diunggah dari perangkat atau ditentukan lewat URL. Gunakan slug yang sama saat memperbarui entri.
Ketika proyek bawaan dihapus, editor menyimpan tanda arsip agar proyek hilang dari katalog publik.

Netlify Function `admin-content` memeriksa sesi dan peran untuk setiap permintaan editor. Lihat
[prosedur verifikasi dan batasan penyimpanan](docs/api-contract.md#rilis-editor-produksi).
`npm run test:admin` memakai build lokal dengan URL baca katalog yang sama dan mencegat request
di Playwright sehingga pengujian tidak menulis data produksi.

Form **Drop the Details** di `/contact#drop-the-details` mengirim `name`, `email`, `subject`,
`inquiry`, dan `message` ke resource `/message` di MockAPI.
Gunakan `VITE_CONTACT_ENDPOINT` untuk mengganti URL resource. Pesan demo dapat dibaca publik
di MockAPI. Gunakan data contoh.

## Deployment

Production is served at [kelompok-1-ui-lanjut.netlify.app](https://kelompok-1-ui-lanjut.netlify.app/).
Netlify runs `npm run build` and publishes `dist`. The production and pull-request preview contexts
get the public MockAPI base URL from `netlify.toml`. The build copies `public/_redirects` into
`dist` so direct URLs and refreshes reach Vue Router. Local builds can set `VITE_API_BASE_URL`
explicitly to exercise the real API.

Check `GET /members` and `GET /projects` in the browser Network tab on the deployed URL. Make
production catalog changes through the editor when the storage protection gate is enabled.

## Project Roadmap dan Sprint Goals
| Sprint | Tanggal (Asia/Jakarta) | Goal | Increment |
| --- | --- | --- | --- |
| 1, Week 11–12 | 23 November–6 Desember 2026 | Pengunjung mengakses website, melihat anggota dan membuka profil melalui struktur dan sumber data dasar terintegrasi. | Core Member Flow Ready |
| 2, Week 13–14 | 7–20 Desember 2026 | Pengunjung mengeksplorasi portofolio, mencari dan membuka proyek serta kontak dengan API berfungsi. | Feature Complete & Integrated |
| 3, Week 15 | 21–27 Desember 2026 | Website stabil, responsif, teruji, terdokumentasi dan siap dipresentasikan. | Final Product Ready |

## Development Workflow
Issue → branch → development → commit → PR → peer review → merge → Done. Lihat [CONTRIBUTING](CONTRIBUTING.md). Tidak ada asumsi bahwa PR saja berarti Done.

## GitHub Projects
Project: https://github.com/users/adamyudhistiramuhtar-byte/projects/1. Repository: https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT

## Documentation Links
[SRS](docs/SRS.md) · [Design](docs/DESIGN.md) · [User flow](docs/user-flow.md) · [Sprint plan](docs/sprint-plan.md) · [Risk register](docs/risk-register.md) · [Decision log](docs/decision-log.md) · [DoR/DoD](docs/definition-of-done.md)

## Testing Strategy
Unit atau functional, integration/API failure, responsif, usability, dan aksesibilitas. [Test plan](docs/testing/test-plan.md), [test cases](docs/testing/test-cases.md), [actual results](docs/testing/test-results.md) harus diisi berdasarkan pelaksanaan.

## Contribution Guidelines
Lihat [CONTRIBUTING](CONTRIBUTING.md); seluruh anggota berkontribusi pada produk dan memperbarui issue masing-masing.

## Sprint 1 coordination

Perencanaan dan batasan audit dependency: [sprint plan](docs/sprint-plan.md), [dependency map](docs/dependency-map.md), [Definition of Ready](docs/definition-of-ready.md). Template review dan retrospective akan dipersiapkan terpisah. Artefak masih memerlukan review tim.
