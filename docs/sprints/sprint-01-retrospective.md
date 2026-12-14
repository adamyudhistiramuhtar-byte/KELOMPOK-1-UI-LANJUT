# Sprint 1 Retrospective — berbasis bukti repository

Status: **retrospective asinkron, 14 Desember 2026**, disusun dari bukti commit, PR, issue, dan hasil uji. Ini bukan catatan konsensus tim sampai ditinjau anggota. Tanggal rapat, peserta, dan keputusan yang tidak terjadi tidak dicatat.

## What Went Well
- Pekerjaan frontend tersusun sebagai branch bertumpuk yang bersih (#3 → #5 → #6 → #7) dan dapat diintegrasikan tanpa konflik.
- Seluruh pemeriksaan otomatis lulus: build, lint, 33 test, dan validasi SRS/RTM.
- Struktur data fixture lokal mengikuti bentuk kontrak sehingga view tidak perlu berubah saat API nyata diintegrasikan.
- Aksesibilitas dasar nyata: skip link, landmark, label ARIA, fokus keyboard, dan penanganan route tidak ditemukan.

## What Did Not Go Well
- Branch implementasi utama (#3/#5/#6/#7) tidak pernah memiliki PR; `main` hanya berisi dokumentasi sampai integrasi pada 14 Desember, sehingga increment tidak dapat diperiksa lebih awal.
- PR dokumentasi (#35, #36) terbuka lama tanpa reviewer dan baru digabungkan pada penutupan.
- PR #42 mengimplementasikan ulang profil di atas cabang lama, sehingga berkonflik dengan design system dan tidak dapat digabungkan langsung.
- Integrasi API nyata (#4/#21) dan konten resmi (#11) belum tersedia; foto anggota masih placeholder.
- Tidak ada ceremony sinkron yang tercatat, sehingga feedback stakeholder belum ada.

## What Can Be Improved
- Buka PR segera setelah branch dibuat, walau masih draft, agar integrasi berkelanjutan.
- Satukan implementasi profil pada satu jalur komponen agar tidak ada duplikasi.
- Tetapkan penyedia API dan bentuk konten sebelum Sprint 2 dimulai.
- Tambahkan pengujian responsif/aksesibilitas berbasis browser (mis. Playwright) ke pipeline.
- Jadwalkan check-in singkat dengan bukti commit/PR, bukan hanya status issue.

## Action Items
| Action | PIC | Target Date | Evidence | Status |
| --- | --- | --- | --- | --- |
| Wajibkan PR draft untuk setiap branch implementasi | Adam Yudhistira Muhtar | Sprint 2 awal | Aturan di CONTRIBUTING/PR template | Open |
| Selesaikan inventaris konten + izin (#11) | Muhammad Indra | Sprint 2 awal | Checklist #11 | Open |
| Finalisasi kontrak API dan penyedia (#4 → #21) | Panji Laryan | Sprint 2 | `docs/api-contract.md`, PR #21 | Open |
| Tambah uji browser responsif/aksesibilitas | Sindi Rahmawati / Alexius | Sprint 2 | Skenario + hasil uji | Open |
| Ganti placeholder inisial dengan foto resmi | Alexius / Sindi | Setelah #11 | PR + screenshot | Open |

## Keputusan PM — 14 Desember 2026
- Sprint 1 ditutup sebagai engineering-complete; #4 (kontrak/API) dan #11 (konten/izin) menjadi backlog Sprint 2.
- Placeholder inisial diterima untuk #9/#10 sampai foto resmi tersedia.
- Penyedia API: MockAPI. Sprint 2 berjalan 14–20 Desember 2026 tanpa backdating.
- Action item di atas tetap berlaku dan dipantau pada Sprint 2.
