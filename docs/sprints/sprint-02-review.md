# Sprint 2 Review dan Retrospective

Status: **diperbarui 17 Desember 2026** berdasarkan pekerjaan yang tersedia dan hasil pengujian
aktual. Dokumen ini tidak mengklaim presence/feedback manusia yang belum terjadi.

## Increment Sprint 2 yang didemonstrasikan

- Data layer dan integrasi MockAPI nyata: `src/services/portfolioApi.js`,
  `src/services/portfolioData.js`, `src/composables/usePortfolioData.js`, 6 member dan 3 project
  ter-seed, `contacts` diturunkan dari `members[].public_links` (#4/#21/#22/#11).
- Wiring seluruh view ke data layer dengan state loading/empty/error/retry (#22): Home, Our Team,
  Member Profile, Projects, Project Detail, Contact.
- Profil anggota menampilkan foto, nama, role, bio, keahlian, personality, pengalaman, tautan
  publik, dan galeri 3–4 karya dengan judul/deskripsi/teknologi/tautan sumber (#14/#15).
- Direktori `/contact` menampilkan enam kartu anggota dengan foto, nama, role, dan tautan GitHub;
  form tetap berupa composer opsional tanpa endpoint/inbox kolektif dan tanpa success palsu
  (#16/#24).
- Project Showcase 18 proyek dengan pencarian, filter kategori, sort, jumlah hasil, empty state,
  clear filter; detail proyek dengan overview, fitur, teknologi, galeri, kontributor, tautan
  sumber `source_url`, dan related projects (#17/#19/#20).
- Inventaris konten dan bukti konten proyek: `docs/11-content-inventory.md`,
  `docs/20-project-content-evidence.md` (#11/#20).
- Responsif/aksesibilitas: `docs/testing/sprint-2-a11y-responsive.md`; 42 kombinasi rute ×
  viewport + keyboard mobile (#23).
- Functional review: `docs/testing/sprint-2-functional-review.md` (#24).

## Hasil pengujian aktual (17 Desember 2026)

- `npm test -- --run`: **11 file, 66 test lulus** (unit API dengan mock fetch, normalisasi data,
  router, navbar/keyboard, filter proyek, form kontak, state UI).
- `npm run lint`: pass tanpa error/warning.
- `npm run build`: sukses, 50 modul (JS 210.81 kB, CSS 56.61 kB).
- `npm run test:e2e` (Playwright + axe, build preview): **6 rute × 7 viewport = 42 kombinasi**,
  0 overflow horizontal, 0 violation axe; pemeriksaan keyboard mobile pass (toggle open, Tab ke
  link pertama, Escape menutup, fokus kembali, focus ring terlihat).
- Verifikasi real API (16 Desember 2026): `GET /members` 200 (6), `GET /projects` 200 (3), query
  `?slug=` 200, probe POST/PUT/DELETE record sementara berhasil; seed asli tetap 6/3.
- Aset: 6 foto profil lokal (`public/profil-*.jpg`) dan 18 preview proyek (`public/projects/*`);
  tidak ada gambar eksternal yang diperlukan saat runtime.

## Temuan / feedback

- Temuan review internal otomatis (17 Desember 2026): bio/keahlian profil belum dirender,
  direktori kontak enam anggota belum ada, `source_url` proyek belum tersedia, dan dokumen
  inventaris/review masih stale. Semua sudah diperbaiki dan diuji; detail di
  `docs/testing/sprint-2-functional-review.md`.
- Belum ada feedback manusia/dosen/stakeholder eksternal yang tercatat pada sesi ini. Feedback
  aktual harus ditambahkan setelah review manusia dilakukan.
- Kekurangan konten terbuka: email personal/LinkedIn belum tersedia, hobi/favorit/fun fact/quote
  kosong, sebagian metadata lanjutan proyek kosong, dan konfirmasi tertulis publikasi per anggota
  belum terdokumentasi terpisah; lihat `docs/11-content-inventory.md`.
- Form kontak tetap ada sebagai composer opsional di UI (dipertahankan dari implementasi
  sebelumnya). Tidak ada inbox/email kolektif, tidak ada endpoint palsu, dan submit tanpa
  konfigurasi menampilkan pesan jujur. Ini berbeda dari kalimat acceptance #16 "tidak ada form"
  dan perlu keputusan/review PIC.
- Panji-assigned items (#21/#22) tidak diubah pada sesi ini karena tidak ada PAT Panji; status
  Project keduanya tetap In Progress.

## Retrospective — usulan tindak lanjut (menunggu kesepakatan tim)

| # | Action | PIC | Target | Status |
| --- | --- | --- | --- | --- |
| R1 | Lakukan peer review dan merge berurutan stacked PR #48 → #49 → #50 → #51 → #52; jangan tandai Done sebelum review/merge | Adam Yudhistira Muhtar dengan tiap PIC | Sebelum penutupan Sprint 2 (20 Desember 2026) | Usulan; menunggu kesepakatan |
| R2 | Konfirmasi persetujuan publikasi per anggota dan lengkapi tautan opsional (email/LinkedIn) bila diizinkan | Muhammad Indra & Marza | Sprint 2 / awal Sprint 3 | Usulan; menunggu kesepakatan |
| R3 | Audit aksesibilitas manual (screen reader + browser pendukung) dan validasi tampilan visual di luar Chromium | Sindi Rahmawati | Sprint 3 | Usulan; menunggu kesepakatan |
| R4 | Catat feedback review manusia dan verifikasi deployment publik | Adam Yudhistira Muhtar | Setelah review/deploy | Usulan; menunggu kesepakatan |

Catatan: action di atas adalah proposal berdasarkan temuan aktual, belum merupakan hasil
kesepakatan retrospective formal karena ceremony manusia belum dilakukan.
