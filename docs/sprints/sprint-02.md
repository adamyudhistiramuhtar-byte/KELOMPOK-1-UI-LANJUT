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
