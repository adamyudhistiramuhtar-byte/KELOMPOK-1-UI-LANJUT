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

## Catatan batasan

- Pengujian visual/responsif lintas viewport dan audit aksesibilitas manual belum dijalankan pada lingkungan browser nyata dalam sesi ini; hanya unit/component test berbasis jsdom.
- Integrasi API nyata belum diuji karena belum ada penyedia API yang disetujui; data masih berasal dari fixture lokal.
- Foto anggota belum tersedia; kartu menampilkan inisial sebagai placeholder, bukan foto yang diklaim telah disetujui.
