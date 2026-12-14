# Sprint 1 Review — catatan penutupan berbasis bukti

Status: **review asinkron berbasis bukti repository, 14 Desember 2026**. Tidak ada ceremony sinkron dengan stakeholder yang tercatat; dokumen ini tidak mengklaim rapat, peserta, atau persetujuan yang tidak terjadi. Baseline perencanaan Sprint 1: 23 November–6 Desember 2026.

## Sprint Goal
Pengunjung dapat mengakses website, melihat daftar anggota, dan membuka profil individu melalui struktur aplikasi dan sumber data dasar yang terintegrasi.

## Increment yang diverifikasi
- `main` HEAD saat review: `6045c0f` (integrasi Sprint 1 melalui PR #43).
- Aplikasi Vue 3 + Vite + Vue Router dengan rute `/`, `/team`, `/team/:id`, `/projects`, `/projects/:id`, `/contact`, dan fallback 404.
- Beranda, direktori enam anggota, profil individu (About, skills, selected works, tautan kembali, penanganan slug tidak ditemukan, navigasi antaranggota), navbar responsif ramah keyboard, komponen reusable, dan token desain.
- Sumber data: fixture lokal bersama (`src/data/mockPortfolio.js`) yang dipakai direktori dan profil. Ini **bukan** bukti integrasi API nyata.

## Bukti pengujian (aktual, 14 Desember 2026)
Environment: macOS, Node.js v24.21.0, npm 11.19.0, Vitest 4.1.12 (jsdom).

| Pemeriksaan | Command | Hasil |
| --- | --- | --- |
| Build produksi | `npm run build` | Pass — 41 modules, bundle JS 137.28 kB |
| Lint | `npm run lint` | Pass — tanpa error |
| Unit/component/router | `npm test` | Pass — 6 file, 33 test |
| Validasi SRS/RTM | `python3 docs/testing/validate-requirements.py` | Pass — 16 FR, 10 NFR, 6 UC, 34 issue |

Catatan bukti terperinci: [test results](../testing/test-results.md).

## Checklist demonstrasi (hasil aktual)
- [x] Beranda dapat dibuka dan menampilkan hero, nilai, CTA, dan tautan proyek.
- [x] `/team` menampilkan enam kartu anggota (foto diganti inisial karena foto belum disetujui).
- [x] Kartu membuka profil yang sesuai; profil menampilkan nama, role, About, skills, dan selected work.
- [x] Tautan kembali ke `/team` dan navigasi antaranggota berfungsi.
- [x] Slug tidak ditemukan ditangani oleh StatePanel, bukan profil keliru.
- [x] `/projects`, `/projects/:id`, `/contact`, dan route tidak dikenal berfungsi.
- [x] Direct URL dan refresh tercakup oleh router test.
- [ ] Bukti request-response API nyata — belum tersedia.
- [ ] Audit responsif dan aksesibilitas pada browser nyata — belum dijalankan pada sesi ini (hanya jsdom).
- [ ] Persetujuan konten/foto enam anggota — belum tersedia.

## Status issue Sprint 1
| Issue | Outcome | Bukti / catatan |
| --- | --- | --- |
| #1 Project Brief, SRS, RTM | Selesai | PR #35 merged; validasi RTM pass |
| #2 Rencana Scrum dan GitHub Flow | Selesai | PR #36 merged |
| #3 Setup dan routing | Selesai | PR #43; router + tests |
| #4 Model data dan kontrak API | Belum selesai | `docs/api-contract.md` masih draft; belum ada endpoint/penyedia nyata |
| #5 Design tokens | Selesai | Token + base styles pada `main` |
| #6 Komponen reusable | Selesai | SummaryCard/StatePanel + tests |
| #7 Navbar responsif | Selesai | Navbar + keyboard tests |
| #8 Beranda | Selesai | HomeView + PR #37 kontrak |
| #9 Direktori Tim | Sebagian | Enam kartu dan navigasi selesai; foto resmi belum disetujui |
| #10 Profil individu | Sebagian | Profil lengkap; foto resmi belum disetujui |
| #11 Inventaris konten dan izin | Belum selesai | Belum ada inventaris resmi, 3–5 screenshot, dan izin publikasi |
| #12 Integrasi sumber data anggota | Selesai (fixture) | Direktori dan profil memakai sumber data sama; API nyata = #21 |
| #13 Review dan retrospective | Selesai (asinkron) | Dokumen ini + retrospective; bukan ceremony tim |

Angka issue bukan ukuran nilai produk. Status GitHub Project diperbarui secara terpisah dan harus dibaca sebagai kondisi saat ini.

## Umpan balik stakeholder
Tidak ada umpan balik stakeholder yang diterima dan tercatat. Tidak ada feedback yang dikarang.

## Pekerjaan yang tidak dapat diselesaikan
1. **#4 kontrak API nyata** — penyedia/endpoint belum disetujui PM.
2. **#11 konten dan izin publikasi** — foto, screenshot karya, dan izin anggota belum tersedia.
3. **#9/#10 foto asli** — bergantung pada #11; sementara memakai placeholder inisial.
4. **Audit responsif/aksesibilitas browser** — hanya teruji via jsdom pada sesi ini.
5. **#12 API nyata** — ditunda ke Sprint 2 (#21).

## Tindak lanjut (proposed, perlu konfirmasi tim)
| Action | PIC | Target | Evidence | Status |
| --- | --- | --- | --- | --- |
| Kumpulkan foto, 3–5 screenshot karya, dan izin publikasi enam anggota | Muhammad Indra | Sprint 2 awal | Inventaris #11 | Open |
| Finalisasi kontrak API dan penyedia | Panji Laryan | Sprint 2 | `docs/api-contract.md` + PR #21 | Open |
| Audit responsif dan aksesibilitas di browser nyata | Sindi Rahmawati | Sprint 2 | Laporan viewport + keyboard | Open |
| Ganti placeholder inisial dengan foto setelah disetujui | Alexius / Sindi | Setelah #11 | PR + screenshot | Open |

## Keputusan PM — 14 Desember 2026
- Sprint 1 **disetujui ditutup** sebagai engineering-complete: 9 issue Done, sisa pekerjaan dipindahkan ke Sprint 2.
- Placeholder inisial **diterima** untuk #9/#10; #9/#10 ditutup dan penyediaan foto/izin tetap di #11 (Sprint 2).
- Penyedia API yang dipilih: **MockAPI**; base URL/resource menunggu penyediaan PM sebelum bukti request-response nyata dicatat.
- #4 dan #11 dipindahkan ke milestone/iterasi Sprint 2.
- Sprint 2 dimulai **14 Desember 2026** dan berakhir 20 Desember 2026; Sprint 3 tidak berubah (21–27 Desember 2026). Tidak ada backdating.

Milestone Sprint 1 ditutup dengan 0 issue terbuka. Status akhir issue: #1,#2,#3,#5,#6,#7,#8,#9,#10,#12,#13 Done; #4,#11 carry-over ke Sprint 2.
