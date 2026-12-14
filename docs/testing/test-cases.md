# Test cases

Skenario di bawah mencakup skenario Sprint 1 (sebagian sudah diuji otomatis) dan penambahan Sprint 2 untuk integrasi API/state Panji (#21/#22). Hasil aktual dicatat di [test-results](test-results.md). Pengujian API nyata MockAPI hanya dapat dijalankan setelah PM menyediakan `VITE_API_BASE_URL` dan resource.

| ID | Persiapan dan langkah | Hasil yang diharapkan |
| --- | --- | --- |
| TC-FR-01 | Pada /, sediakan permintaan / dan jalankan skenario menampilkan identitas dan hero. | Nama, headline dan deskripsi persis sesuai baseline. |
| TC-FR-02 | Pada /, sediakan pilihan navigasi dan jalankan skenario menampilkan navigasi utama. | Setiap tautan menuju route yang ditetapkan. |
| TC-FR-03 | Pada /, sediakan referensi proyek yang disetujui dan jalankan skenario menampilkan tautan proyek unggulan. | Jika tersedia, tautan membuka detail proyek yang sesuai. |
| TC-FR-04 | Pada /team, sediakan data anggota dan jalankan skenario menampilkan daftar anggota. | Enam kartu sesuai data dan dapat dipilih. |
| TC-FR-05 | Pada /team → /team/:id, sediakan pilihan kartu dan id dan jalankan skenario membuka profil anggota. | Setiap kartu membuka profil yang sesuai dan dapat digunakan dengan keyboard. |
| TC-FR-06 | Pada /team/:id, sediakan id dan data anggota dan jalankan skenario menampilkan identitas dan kompetensi. | Elemen yang tersedia dan disetujui sesuai anggota yang dipilih. |
| TC-FR-07 | Pada /team/:id, sediakan data karya dan persetujuan dan jalankan skenario menampilkan galeri karya. | Setiap anggota memiliki 3–5 screenshot dan metadata sesuai sumber yang disetujui. |
| TC-FR-08 | Pada /team/:id, sediakan tautan yang diizinkan dan jalankan skenario menampilkan tautan personal. | Tautan yang tampil sesuai data yang disetujui dan dapat dibuka. |
| TC-FR-09 | Pada /projects, sediakan data proyek dan jalankan skenario menampilkan showcase proyek. | Minimal tiga kartu dengan atribut yang ditentukan ditampilkan. |
| TC-FR-10 | Pada /projects, sediakan teks pencarian dan jalankan skenario mencari proyek. | Hasil cocok dengan aturan pencarian yang disepakati; query tanpa hasil menampilkan empty state. |
| TC-FR-11 | Pada /projects, sediakan kategori terpilih dan jalankan skenario memfilter kategori. | Hasil hanya mencakup kategori terpilih dan menghormati query aktif. |
| TC-FR-12 | Pada /projects/:id, sediakan id proyek dan jalankan skenario menampilkan detail proyek. | Data detail sesuai proyek dan link ke profil kontributor tersedia. |
| TC-FR-13 | Pada /contact, sediakan data kontak yang disetujui dan jalankan skenario menampilkan direktori kontak. | Enam entri memuat informasi yang diizinkan; tidak ada email kolektif atau form tim. |
| TC-FR-14 | Pada /projects, sediakan status request dan respons dan jalankan skenario menampilkan status pengambilan data. | Tiap kondisi memunculkan state yang berbeda dan dapat dipahami. |
| TC-FR-15 | Pada /projects, sediakan aktivasi retry dan jalankan skenario mengulangi request gagal. | Retry memicu request baru dan hasilnya ditampilkan. |
| TC-FR-16 | Pada /team/:id; /projects/:id, sediakan aktivasi tautan kembali dan jalankan skenario mengembalikan pengunjung. | Tautan profil menuju /team dan tautan detail menuju /projects. |
| TC-API-01 | Konfigurasi `VITE_API_BASE_URL` MockAPI. Buka `/projects`. Mock/fetch mengembalikan array proyek. | Halaman memanggil `GET /projects`, menampilkan loading lalu daftar proyek dari respons API. |
| TC-API-02 | `/projects` dengan API mengembalikan `[]`. | Tampil empty state "No projects available" (bukan error). |
| TC-API-03 | `/projects` dengan API gagal (network/5xx/timeout). Klik "Try Again". | Tampil error state + tombol retry; klik retry memicu request baru; jika sukses data tampil. |
| TC-API-04 | `/projects` dengan data API tersedia. Gunakan search, filter kategori, filter status, Clear filters. | Filter/search bekerja lokal pada data API; tidak memicu request baru; empty hasil pencarian berbeda dari empty data API. |
| TC-API-05 | Buka `/projects/:slug` dengan slug valid. | Memanggil `GET /projects?slug=:slug` (dan `GET /projects` untuk More Projects), menampilkan detail proyek, kontributor, dan tautan kembali. |
| TC-API-06 | Buka `/projects/:slug` dengan slug tidak ditemukan (respons kosong/404). | Menampilkan not-found state "Proyek tidak ditemukan"; bukan error server. |
| TC-API-07 | `/projects/:slug` request gagal lalu klik "Try Again". | Tampil error state; retry memicu request baru; slug tetap dari route. |
| TC-API-08 | Buka `/contact` dengan API kontak sukses. | Memanggil `GET /contacts`, menampilkan nama/role/tautan profesional yang disetujui; tautan kosong tidak ditampilkan. |
| TC-API-09 | `/contact` dengan API mengembalikan `[]`. | Tampil empty state kontak. |
| TC-API-10 | `/contact` request gagal lalu klik "Try Again". | Tampil error state; retry memicu request baru. |
| TC-API-11 | `portfolioApi` tanpa `VITE_API_BASE_URL`. | Method API melempar `ApiError` code `not_configured`; view menampilkan fallback lokal (dev) atau pesan konfigurasi sesuai konteks. |
| TC-API-12 | `portfolioApi` menerima 500/timeout/network. | Melempar `ApiError` dengan code/status sesuai (`http_error`/`timeout`/`network`). |
| TC-API-13 | Pengujian nyata MockAPI (setelah base URL diberikan). Jalankan GET `/projects`, `/projects?slug=:slug`, `/contacts`, `/members`, `/members?slug=:slug`. | Respons 200 dengan struktur sesuai kontrak; hasil dicatat sebagai bukti nyata (bukan mock). |

## Non-functional cases

| ID | Skenario | Hasil diharapkan |
| --- | --- | --- |
| TC-NFR-01 | Periksa usability pada Semua menggunakan metode pada NFR-01. | Label sesuai tujuan. |
| TC-NFR-02 | Periksa performance pada Semua menggunakan metode pada NFR-02. | Target usulan belum disepakati. |
| TC-NFR-03 | Periksa reliability pada /projects menggunakan metode pada NFR-03. | Error dan retry dapat diperiksa. |
| TC-NFR-04 | Periksa compatibility pada Semua menggunakan metode pada NFR-04. | Browser dan versi disepakati lulus. |
| TC-NFR-05 | Periksa responsiveness pada Semua menggunakan metode pada NFR-05. | Viewport dan zoom dapat digunakan. |
| TC-NFR-06 | Periksa accessibility pada Semua menggunakan metode pada NFR-06. | Temuan aksesibilitas dicatat. |
| TC-NFR-07 | Periksa privacy pada Tim/profil/kontak menggunakan metode pada NFR-07. | Hanya konten berizin ditampilkan. |
| TC-NFR-08 | Periksa security pada Deployment menggunakan metode pada NFR-08. | Rahasia tidak terpapar dan HTTPS tersedia. |
| TC-NFR-09 | Periksa maintainability pada Komponen menggunakan metode pada NFR-09. | Komponen/token didokumentasikan. |
| TC-NFR-10 | Periksa testability pada Semua menggunakan metode pada NFR-10. | FR memiliki test case dan hasil aktual. |
