# Sprint 2 — planning dan transisi

Status: **dimulai 14 Desember 2026** atas keputusan PM. Baseline perencanaan project mencatat Sprint 2 pada 7–20 Desember 2026; tanggal mulai aktual 14 Desember 2026 dicatat di sini tanpa memundurkan tanggal (tidak ada backdating). Akhir Sprint 2 tetap 20 Desember 2026; Sprint 3 tetap 21–27 Desember 2026.

## Sprint Goal
**Feature Complete & Integrated** — pengunjung dapat menjelajahi portofolio, mencari proyek, membuka detail, dan mengakses kontak dengan API yang berfungsi.

## Keputusan PM — 14 Desember 2026
- Foto resmi belum tersedia: placeholder inisial diterima untuk #9/#10; aset dan izin tetap dilacak di #11.
- Penyedia API: **MockAPI**. Base URL dan resource harus disediakan PM sebelum bukti request-response nyata dapat dicatat.
- Sprint 2 dimulai 14 Desember 2026 dan berakhir 20 Desember 2026.
- Sprint 1 ditutup sebagai engineering-complete; #4 dan #11 dipindahkan ke Sprint 2.

## Backlog Sprint 2 dan kesiapan
| Issue | PIC | Status kesiapan | Catatan |
| --- | --- | --- | --- |
| #14 Galeri karya individu | Sindi | Blocked #11 | Butuh 3–5 screenshot dan izin per anggota |
| #15 Konten profil dan tautan profesional | Marza | Partial | Struktur profil ada; butuh konten/tautan disetujui (#11) |
| #16 Direktori kontak | Marza | Partial | ContactView ada di main; butuh konten disetujui (#11) |
| #17 Kartu proyek dan showcase | Indra | Siap verifikasi | ProjectsView dengan 3 proyek sudah ada di main (PR #43) |
| #18 Search/filter/state proyek | Alexius | Siap verifikasi | Sudah diimplementasikan + tests/projectsFilter.test.js |
| #19 Halaman Project Detail | Indra | In Review | ProjectView ada; galeri/visual dan konten nyata menyusul |
| #20 Konten proyek dan kontribusi | Indra | Blocked #11 | Butuh konten proyek resmi |
| #21 Integrasi API request-response nyata | Panji | Blocked #4/URL | Penyedia MockAPI dipilih; base URL belum tersedia |
| #22 Loading/empty/error/retry | Panji | Blocked #21 | Bergantung pada integrasi API |
| #23 Refinement responsif/aksesibilitas | Sindi | Siap sebagian | Didahului audit browser nyata |
| #24 Integrasi lintas fitur | Adam | Blocked #22 | Menunggu API dan konten |
| #25 Review/retrospective Sprint 2 | Adam | Blocked #24 | Ceremony aktual |

## Fondasi Sprint 1 yang sudah tersedia di main
- Direktori, profil, beranda, kontak, navbar, komponen, token.
- Project showcase, search/filter kategori/status, dan project detail sudah ada sebagai groundwork (#17/#18/#19) meski issue-nya milik Sprint 2.
- Sumber data masih fixture lokal sampai MockAPI terhubung.

## Dependency dan risiko
- **Kritis:** base URL/resource MockAPI (#4/#21) dan konten/izin anggota (#11).
- **Risiko:** Sprint 2 hanya 7 hari efektif (14–20 Desember); fokus pada integrasi API, konten, dan refinement, bukan fitur baru dari nol.
- **Bukan klaim:** tidak ada hasil API nyata, feedback stakeholder, atau ceremony yang dicatat sebelum terjadi.

## Update implementasi Panji (branch `feature/21-22-api-integration-states`, 14 Desember 2026)

### Issue #21 — Integrasi API request-response nyata
- Audit PR #45 / `src/services/portfolioApi.js`: client MockAPI sudah ada (base URL dari `VITE_API_BASE_URL`, timeout 8000ms, `ApiError`, normalisasi array, method `listMembers/getMember/listProjects/getProject/listContacts`). Tidak dibuat ulang.
- Perbaikan kecil client: `getMember/getProject` kini mengembalikan `null` saat endpoint detail merespons HTTP 404 (selaras kontrak "slug tidak ditemukan -> null/not found"), selain menangani respons kosong.
- Wiring API ke view:
  - `src/views/ProjectsView.vue` -> `listProjects()` saat mount.
  - `src/views/ProjectView.vue` -> `getProject(slug)` + `listProjects()` (untuk "More Projects") saat mount/perubahan slug.
  - `src/views/ContactView.vue` -> `listContacts()` saat mount.
  - `src/views/TeamView.vue` -> `listMembers()` saat mount (konsistensi sumber data API).
  - `src/views/MemberView.vue` -> `getMember(slug)` + `listMembers()` saat mount/perubahan slug (konsistensi sumber data API).
- Fallback lokal: karena `VITE_API_BASE_URL` belum diberikan PM, view memakai fixture lokal hanya ketika API belum dikonfigurasi agar Sprint 1 tetap bisa diverifikasi. Saat base URL diisi, view akan memakai request MockAPI nyata. Ini bukan klaim integrasi MockAPI produksi.
- Filter/search proyek tetap lokal di sisi client setelah data API diterima (tanpa request ulang saat filter berubah).

### Issue #22 — Loading / empty / error / retry
- Semua halaman cakupan memiliki state `loading`, `ready`, `error` dengan `StatePanel`.
- Loading: pesan loading tampil saat request berjalan; data/empty tidak ditampilkan prematur.
- Empty: array kosong dari API sukses menampilkan empty state; pencarian/filter tanpa hasil menampilkan "No matching projects" (berbeda dari empty data API).
- Error: menampilkan pesan ramah pengguna; untuk `not_configured` menampilkan pesan konfigurasi env; tidak menampilkan stack trace/data palsu.
- Retry: tombol "Try Again" memanggil ulang fungsi load (request baru). State kembali ke loading saat retry; sukses -> data/empty; gagal -> error.
- Not-found detail proyek/anggota dipisahkan dari error API (menggunakan null/404-mapped-to-null).

### File yang diubah (Panji)
- `src/services/portfolioApi.js` (penanganan 404 detail -> null)
- `src/views/ProjectsView.vue` (API + states)
- `src/views/ProjectView.vue` (API + states)
- `src/views/ContactView.vue` (API + states)
- `src/views/TeamView.vue` (API + states, konsistensi)
- `src/views/MemberView.vue` (API + states, konsistensi)
- `tests/portfolioApi.test.js` (kasus 404 detail)
- `tests/apiIntegration.test.js` (baru: loading/empty/error/retry/filter/detail/contact dengan mock fetch)
- `docs/api-contract.md`, `docs/testing/test-cases.md`, `docs/testing/test-results.md`, `docs/sprints/sprint-02.md`

### Pengujian yang dijalankan
- `npm run lint` — lulus.
- `npm test` — 8 file, 54 test lulus.
- `npm run build` — lulus.

### Blocker tersisa
- **Base URL MockAPI + resource/data dari PM belum tersedia** (`VITE_API_BASE_URL` kosong). Integrasi request-response nyata ke MockAPI produksi belum bisa dibuktikan.
- Konten/izin (#11) tetap di luar cakupan Panji.
- Bukti API nyata (TC-API-13) harus dicatat setelah PM memberikan base URL.

### Rekomendasi status
- #21: **In Review / Blocked for live proof** — implementasi wiring API + kontrak + tests lulus; bukti request-response MockAPI nyata tertahan karena base URL belum diberikan.
- #22: **In Review** — loading/empty/error/retry terimplementasi dan teruji dengan mock fetch; verifikasi live mengikuti saat base URL tersedia.
