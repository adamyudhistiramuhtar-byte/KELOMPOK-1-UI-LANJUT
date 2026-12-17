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
| #14 Galeri karya individu | Sindi | Partial | Galeri per anggota memakai data yang tersedia; screenshot 3–5 dan izin masih perlu (#11) |
| #15 Konten profil dan tautan profesional | Marza | Partial | Struktur profil ada; konten disetujui dan tautan opsional (LinkedIn) perlu (#11) |
| #16 Direktori kontak | Marza | Partial | ContactView ada di main; konten disetujui dan tautan opsional (LinkedIn) perlu (#11) |
| #17 Kartu proyek dan showcase | Indra | Siap verifikasi | ProjectsView dengan 3 proyek sudah ada di main (PR #43) |
| #18 Search/filter/state proyek | Alexius | Siap verifikasi | Sudah diimplementasikan + tests/projectsFilter.test.js; state loading/empty/error/retry ditambahkan (#22) |
| #19 Halaman Project Detail | Indra | In Review | ProjectView ada; section Visual untuk galeri ditambahkan; konten nyata menyusul (#11/#20) |
| #20 Konten proyek dan kontribusi | Indra | Blocked #11 | Butuh konten proyek resmi dan izin (#11) |
| #21 Integrasi API request-response nyata | Panji | In Progress | Client (`src/services/portfolioApi.js`), data layer, dan unit test selesai; request-response nyata menunggu URL (`VITE_API_BASE_URL`) |
| #22 Loading/empty/error/retry | Panji | In Progress | State loading/empty/error/retry di view ditambahkan (unit test dengan mock fetch); request nyata menunggu URL |
| #23 Refinement responsif/aksesibilitas | Sindi | In Progress | Audit browser nyata masih perlu; unit test responstif/a11y belum ada tooling browser |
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
