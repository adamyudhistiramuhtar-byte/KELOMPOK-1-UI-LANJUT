# Sprint 2 Review dan Retrospective

Status: **dibuat 14 Desember 2026** pada Sprint 2. Dokumen ini mencatat hasil demonstrasi
increment berdasarkan pekerjaan yang tersedia dan temuan, tanpa mengklaim hasil yang belum
terbukti.

## Increment Sprint 2 yang didemonstrasikan

- Data layer API + fallback fixture lokal (`src/services/portfolioApi.js`,
  `src/services/portfolioData.js`, `src/composables/useCommonGroundData.js`) (#4/#21/#22).
- Wiring seluruh view (beranda, tim, profil anggota, proyek, detail proyek, direktori kontak)
  ke data layer dengan state loading/empty/error/retry (#22).
- Section Visual pada halaman Project Detail untuk galeri (jika tersedia di data) (#19).
- Test data layer, state UI, dan browser-based responsive/a11y (Playwright + axe-core) (#22/#23).
- Inventaris konten dan persetujuan publikasi (#11) — `docs/11-content-inventory.md`.

## Hasil pengujian yang dicatat

- `npm run build`: pass (44 modules transformed).
- `npm run lint`: pass.
- `npm test`: 9 file, 52 test lulus (termasuk unit test MockAPI dengan mock fetch, data layer
  dengan mock fetch, dan state UI dengan mock komposable).
- Browser check (mobile/tablet/desktop, rute `/`, `/team`, `/team/adam`, `/projects`,
  `/projects/commonground-portal`, `/contact`): 0 overflow horizontal dan 0 violation axe
  (serious/critical).

## Temuan / feedback

- Foto anggota, screenshot karya, dan izin publikasi belum tersedia; checklist #11 dicatat
  sebagai "Belum tersedia" dan bukan diartifikan.
- Base URL MockAPI (`VITE_API_BASE_URL`) belum tersedia; request-response nyata, response
  kosong/error/timeout/network failure pada API nyata, dan wiring halaman ke API belum bisa
  diverifikasi. Saat ini aplikasi memakai fixture lokal.
- LinkedIn tidak ada di data anggota; tautan opsional (LinkedIn) tercatat sebagai menunggu data.

## Retrospective

| # | Action | PIC | Target |
| --- | --- | --- | --- |
| R1 | Real API integration: setujui base URL MockAPI, jalankan request-response nyata untuk `/members`, `/projects`, `/contacts`, termasuk empty, HTTP error, timeout, dan network failure | Panji Laryan (#21/#22) | Sebelum akhir Sprint 2 (20 Desember 2026) atau Sprint 3 |
| R2 | Isi foto resmi, screenshot karya (3–5 per anggota), dan status izin publikasi | Muhammad Indra (#11) | Sprint 3 |
| R3 | Audit aksesibilitas dan responsif dengan tooling browser nyata di seluruh rute | Sindi Rahmawati (#23) | Sprint 3 |
| R4 | Review integrasi lintas fitur dan functional review setelah semua fitur Sprint 2 berjalan | Adam Yudhistira Muhtar (#24) | Sprint 3 |

Keputusan PM diperlukan untuk: penyedia base URL MockAPI (melalui konfigurasi environment yang
aman, bukan chat), dan persetujuan untuk pencatatan feedback/retrospective di atas.
