# Functional review integrasi lintas fitur Sprint 2 (#24)

Tanggal: **17 Desember 2026**. PIC: Adam Yudhistira Muhtar. Lingkungan: lokal dengan fixture dan
verifikasi API MockAPI (`VITE_API_BASE_URL` di `.env.local`), build Vite produksi.

## Alur yang diperiksa

| Alur | Langkah | Hasil | Bukti |
| --- | --- | --- | --- |
| Home → Projects → Detail | `/` → tautan proyek → `/projects` → kartu proyek → `/projects/:id` | pass; 18 proyek, search/filter/sort dan empty state bekerja | `tests/landingScroll.test.js`, `tests/projectsFilter.test.js`, `tests/teamFlow.test.js`, e2e |
| Beranda → Tim → Profil → galeri | `/` → `/team` → `/team/alexius` → kartu karya dan tautan sumber | pass; 6 kartu tim, profil memuat bio, keahlian, pengalaman, 4 karya | `tests/teamFlow.test.js`, e2e |
| Detail proyek → kontributor → profil | `/projects/commonground-portal` → tautan kontributor `/team/alexius` | pass; nama/role/kontribusi dan tautan profil tersedia | `tests/teamFlow.test.js`, `tests/router.test.js` |
| Kontak → direktori enam anggota | `/contact` | pass; 6 entri dengan foto, nama, role, dan tautan GitHub | `tests/contactForm.test.js`, e2e |
| Contact form | submit kosong, email invalid, endpoint kosong | pass; validasi tampil dan tidak ada success palsu | `tests/contactForm.test.js` |
| State loading/error/retry | mock status error → tombol retry | pass | `tests/viewDataStates.test.js`, `tests/portfolioData.test.js` |
| Normalisasi API | payload JSON native/string, field baru | pass | `tests/portfolioNormalization.test.js`, `tests/portfolioApi.test.js` |
| Keyboard/navbar/responsif | menu mobile Enter/Tab/Escape, 7 viewport, axe | pass; 0 overflow, 0 violation, fokus kembali ke toggle | `tests/navbar.test.js`, `npm run test:e2e` |
| Data API nyata | `GET /members` 6, `GET /projects` 3, probe CRUD sementara | pass (verifikasi 16 Desember 2026; detail di `docs/api-contract.md`) | curl/Node fetch |

## Defect/temuan yang ditemukan dan ditindaklanjuti

1. Profil anggota belum menampilkan `bio` dan `skills` meskipun data tersedia → diperbaiki di
   `MemberView.vue`; `portfolioData.js` juga menggabungkan `bio`, `skills`, dan `preferred_name`
   dari profil lokal saat mode API aktif.
2. `/contact` belum menampilkan enam anggota dengan foto/role; hanya tautan unik → ditambahkan
   direktori `.cg-contact-member` di `ContactView.vue` dan pengujian enam entri.
3. Data proyek belum memiliki tautan sumber yang dapat ditelusuri → ditambahkan `source_url` untuk
   18 proyek dan tautan **VIEW THE SOURCE** di `ProjectView.vue`.
4. Dokumen inventaris konten dan review Sprint 2 masih memuat data lama (9 file/52 test, tanpa
   foto) → diperbarui pada `docs/11-content-inventory.md` dan
   `docs/sprints/sprint-02-review.md`.
5. Galeri proyek hanya memiliki satu preview per proyek; kebutuhan 3–5 screenshot per anggota
   dipenuhi lewat `portfolio_items` anggota, bukan field galeri proyek. Batasan dicatat.

## Hasil pengujian aktual

- `npm test -- --run`: 11 file, **66 test lulus**.
- `npm run lint`: pass tanpa error/warning.
- `npm run build`: pass, 50 modul (JS 210.81 kB, CSS 56.61 kB).
- `npm run test:e2e`: pass; 6 rute × 7 viewport = **42 kombinasi**, 0 overflow horizontal, 0
  violation axe; pemeriksaan keyboard mobile pass.

## Batasan terbuka

- Review board internal 17 Desember 2026 selesai; status Project dipindahkan ke `Done` atas keputusan
  PM pada review board. Merge stacked PR masih dituntaskan sebagai tindak lanjut R1, dan review
  eksternal/dosen belum diklaim.
- Verifikasi deployment publik belum dilakukan pada sesi ini.
- Referensi sumber hanya repository/portofolio publik yang ditautkan; konfirmasi tertulis
  publikasi per anggota tetap perlu dikonfirmasi.
