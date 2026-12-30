# Bukti konten proyek dan kontribusi anggota (#20)

Status: **17 Desember 2026**. Sumber data: `src/data/portfolioSeed.js`; data lokal dipetakan oleh
`src/data/mockPortfolio.js` dan digabung dengan API oleh `src/services/portfolioData.js`.

## Ringkasan

- Katalog berisi **18 proyek nyata**; seluruhnya memiliki `title`, `summary`, `category`,
  `technologies`, `cover_url`, minimal satu item `gallery`, dan minimal satu kontributor.
- Setiap proyek memiliki `source_url` yang dapat ditelusuri ke repository GitHub atau portofolio
  publik sumbernya. Tautan ditampilkan sebagai **VIEW THE SOURCE** pada halaman detail proyek.
- Kontributor ditampilkan dengan nama, role, kontribusi, dan tautan ke profil anggota; proyek tim
  `KELOMPOK 1 Team Portfolio` memiliki enam kontributor.
- Thumbnail SVG untuk 18 proyek disimpan di `public/projects/thumbnails/` dan digunakan pada
  `cover_url` serta `portfolio_items[].thumbnail_url`. Ilustrasi memakai [Lucide](https://lucide.dev/icons/)
  dan ikon [carabiner Pictogrammers](https://pictogrammers.com/library/mdi/icon/carabiner/) pada
  thumbnail Clipsi. Ketentuan lisensi disertakan bersama aset.
- Screenshot sumber di `public/projects/` tersedia pada galeri detail dan melalui tautan
  `View screenshot` di kartu karya pada profil anggota.

## Inventaris proyek

| Slug | Judul | Kategori | Kontributor | Visual | Sumber |
| --- | --- | --- | --- | --- | --- |
| `commonground-portal` | KELOMPOK 1 Team Portfolio | Web Application | 6 | cover + 1 galeri | `github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT` |
| `siris-capstone-42` | SIRIS — Sistem Informasi Rekonsiliasi & Inventaris Stok | Web Application | 1 | cover + 1 galeri | `github.com/adamyudhistiramuhtar-byte/SIRIS-CAPSTONE-42` |
| `pakar-air` | PAKAR-AIR — Sistem Pakar Klasifikasi Sanitasi Air | Machine Learning | 1 | cover + 1 galeri | `github.com/PPL-KELOMPOK-D-23-04/PAKAR-AIR` |
| `sistrack-v2` | SisTrackV2 — Cloud-Native Microservices | Cloud Computing | 1 | cover + 1 galeri | `github.com/adamyudhistiramuhtar-byte/SistrackV2` |
| `infratrack` | InfraTrack — Platform Manajemen Infrastruktur | Cloud Computing | 1 | cover + 1 galeri | `github.com/PPL-KelompokB-TUJ/InfraTrack` |
| `capstone36-pengadaan-spj` | Pengadaan Barang & SPJ Dokumen — Capstone 36 | Enterprise Web | 1 | cover + 1 galeri | `github.com/alexiusprst-tech/capstone36` |
| `shopnest-gatherly` | SHOPNEST & Gatherly — E-Commerce + Event Platform | E-Commerce | 1 | cover + 1 galeri | `github.com/alexiusprst-tech/UILanjut` |
| `portofolio-indra` | Portofolio Muhammad Indra Fata | Personal Portfolio | 1 | cover + 1 galeri | `github.com/dinta19/Portofolio_Indra` |
| `taman-teras-cafe` | Taman Teras Cafe — Self-Ordering Website | Web Application | 1 | cover + 1 galeri | `github.com/dinta19/draft_metopen` |
| `clipsi-merchandise` | Clipsi — Landing Page PO Lanyard + Carabiner | Static Landing Page | 1 | cover + 1 galeri | `github.com/dinta19/web_kewirausahaan` |
| `canva-portofolio-marza` | Marza — Portofolio Canva | Personal Portfolio | 1 | cover + 1 galeri | `marzaporto.my.canva.site/dahlhl5lzyw` |
| `marza-ui-lanjut-events` | Aplikasi Manajemen Acara — UI Lanjut | Event Management | 1 | cover + 1 galeri | `github.com/zhahere/marza_102042300107_uilanjut` |
| `marza-web-dasar` | Pengembangan Web Dasar — Halaman Profil & Latihan | Web Fundamentals | 1 | cover + 1 galeri | `github.com/zhahere/Pengembangan-Web` |
| `panji-praktikum-ui-lanjut` | Aplikasi Manajemen Acara — Praktikum UI Lanjut | Event Management | 1 | cover + 1 galeri | `github.com/panjilaryan/Praktikum-UI-Lanjut` |
| `panji-cv-website` | CV Website — M. Panji Laryan | Personal Portfolio | 1 | cover + 1 galeri | `github.com/panjilaryan/CV-panjilaryan` |
| `hirify` | Hirify — Platform Pengembangan Karier | Web Application | 1 | cover + 1 galeri | `github.com/KelompokPPLA/HIRIFY-KELA` |
| `temukerja` | Temukerja — Pencocokan Pekerja & Klien | Web Application | 1 | cover + 1 galeri | `github.com/sindirhmwti/capstone-project` |
| `sindi-ui-lanjut-events` | Aplikasi Manajemen Acara — UI Lanjut | Event Management | 1 | cover + 1 galeri | `github.com/sindirhmwti/uilanjutsindi` |

## Status publikasi dan batasan

- Konten berasal dari repository/portofolio publik yang ditautkan; tidak ada data privat yang
  disimpan. Konfirmasi tertulis per anggota belum terdokumentasi terpisah dan dicatat terbuka di
  `docs/11-content-inventory.md`.
- Sebagian proyek belum memiliki metadata lanjutan (`problem`, `solution`, `process`, `results`,
  `learnings`, `audience`, `scope`, `timeline`); UI menyembunyikan section yang kosong dan tidak
  mengarang isi.
- Galeri saat ini berisi satu visual preview per proyek; jumlah screenshot karya 3–4 per anggota
  berasal dari `portfolio_items` pada profil anggota, bukan dari field `gallery` proyek.
- Verifikasi tampilan: `tests/teamFlow.test.js` memeriksa tautan kontributor dan halaman detail;
  `npm run test:e2e` memeriksa `/projects` dan `/projects/commonground-portal` di 7 viewport.
