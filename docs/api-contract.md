# API contract — MockAPI (KELOMPOK 1)

Penyedia: **MockAPI**. Base URL dikonfigurasi melalui `VITE_API_BASE_URL` (lihat `.env.example`).
**Base URL terverifikasi:** `https://6b1fcf2d1cafc5cf6f042acb.mockapi.io` (tanpa prefix `/api/v1`).

Resource yang tersedia: `GET/POST/PUT/DELETE /members` dan `/projects`. Saat verifikasi terakhir
(30 Desember 2026) berisi **6 member** dan **18 project** dari katalog
`src/data/mockPortfolio.js` melalui `npm run seed`. Resource `contacts` **tidak ada** (404);
data kontak diturunkan dari `members[].public_links` di layer data.

## Konvensi umum
- Format: JSON, `Accept: application/json`.
- Timeout klien: 8000 ms (`AbortController`).
- Endpoint baca yang dipakai:
  - `GET /members` — daftar member.
  - `GET /members?slug=:slug` — filter slug (respons berupa array).
  - `GET /projects` — daftar project.
  - `GET /projects?slug=:slug` — filter slug (respons berupa array).
- Endpoint tulis yang diverifikasi: `POST`, `PUT /:id`, `DELETE /:id`.
- Editor `/admin` menggunakan `POST` untuk entri baru dan `PUT /:id` untuk perubahan parsial.
  `content_edited: true` membuat field editor yang tersimpan di API menggantikan nilai fixture.
  Field `members.photo_url` dan `projects.cover_url` menerima URL HTTP/HTTPS, path aset situs,
  atau data URL JPEG dari gambar JPG, PNG, atau WebP yang dipilih di perangkat. Browser
  mengecilkan gambar sebelum menyimpannya di JSON, dengan batas 64 KiB per data URL di klien.
  Proyek bawaan yang dihapus disimpan dengan `status: "archived"` agar tidak tampil lagi melalui
  fallback katalog. Entri yang tidak berasal dari fixture memakai `DELETE /:id`.
- `listContacts()` memakai `GET /members` dan membentuk direktori dari `public_links`.
- Beranda, Our Team, dan profil anggota memuat anggota dan proyek secara independen. Direktori
  kontak memakai `/members`, sedangkan katalog dan detail proyek memakai `/projects`.

## Rilis editor produksi

- Aktifkan Netlify Identity dengan registrasi **Invite only**. Beri role `admin` hanya kepada
  pengelola yang disetujui. Perubahan role berlaku saat login berikutnya atau saat token diperbarui.
  Uji undangan, login, logout, dan reload di Deploy Preview. Pastikan akun biasa menerima `403`
  dari Function, dan permintaan anonim menerima `401`.
- Editor memanggil `/.netlify/functions/admin-content` pada origin yang sama. `GET` memeriksa sesi
  serta kemampuan tulis. `POST` meminta perubahan katalog. Netlify Function memverifikasi pengguna,
  role, origin, dan payload sebelum menghubungi penyimpanan. Halaman publik tetap membaca katalog
  melalui `VITE_API_BASE_URL`.
- Penyimpanan `mockapi.io` yang aktif menyediakan CRUD langsung. Probe repo sebelumnya mencatat
  keberhasilan POST, PUT, dan DELETE ke `/projects`. Dokumentasi publik `mockapi.io` belum menunjukkan
  kebijakan yang menolak seluruh mutasi langsung tanpa autentikasi pada resource yang sama. Konfigurasi
  penyimpanan adalah syarat terpisah dari otorisasi Netlify Function. Jika penyedia tidak dapat
  menerapkan kebijakan itu, rilis memerlukan storage produksi dengan autentikasi mutasi.
- Tetapkan `MOCKAPI_WRITES_VERIFIED` dan `MOCKAPI_WRITE_TOKEN` di scope **Functions** hanya setelah
  pemilik storage membuktikan bahwa endpoint yang sama menolak semua metode mutasi anonim maupun
  dengan kredensial salah, menerima Bearer token yang sah, dan tetap melayani GET publik. Nilai gate
  yang mengizinkan perubahan adalah `true`. Simpan token sebagai secret dan batasi ke konteks yang
  disetujui. Kedua variabel dibiarkan kosong sampai proteksi terverifikasi. Editor menampilkan katalog
  baca-saja kepada admin selama gate tertutup.
- Sebelum merge, verifikasi CRUD dan persistensi kedua jenis gambar dengan data uji yang disetujui
  pemilik katalog. Verifikasi setelah reload dan bersihkan entri uji. Jalankan tes terhadap Deploy
  Preview dan minta review independen. Bukti lokal dengan request yang dicegat belum mencakup
  Identity atau proteksi storage yang sebenarnya.

## Model `members`
```json
{
  "id": "1",
  "slug": "adam",
  "name": "Adam Yudhistira Muhtar",
  "preferred_name": "Adam",
  "role": "Project Manager",
  "bio": "…",
  "photo_url": null,
  "personality": null,
  "hobbies": [],
  "favorites": null,
  "fun_fact": null,
  "quote": null,
  "skills": ["Project Management", "Scrum"],
  "public_links": [{ "label": "GitHub", "url": "https://github.com/…" }],
  "portfolio_items": [
    {
      "title": "…",
      "description": "…",
      "image_url": null,
      "technologies": ["Scrum"],
      "external_url": null,
      "sort_order": 1
    }
  ]
}
```

Catatan: `role`, `bio`, `skills`, `portfolio_items` tetap disimpan sebagai data faktual untuk
Project Detail, tetapi **tidak ditampilkan** di halaman Our Team (personality-focused). Data
lokal `src/data/portfolioSeed.js` menyertakan foto, `personality`, `experience`, dan
`portfolio_items`; saat mode API aktif, field ini dan katalog 18 proyek lokal digabungkan oleh
`src/services/portfolioData.js`. Field opsional `hobbies`/`favorites`/`fun_fact`/`quote` yang
kosong ditangani UI dengan fallback sopan. Untuk UI profil dan direktori, tautan kontak
dibaca dari inventaris lokal yang sudah diperiksa. Tautan yang hanya ada pada respons API
tidak dipublikasikan secara otomatis.

## Model `projects`
```json
{
  "id": "1",
  "slug": "commonground-portal",
  "title": "KELOMPOK 1 Team Portfolio",
  "summary": "…",
  "category": "Web Application",
  "status": "in_progress",
  "featured": true,
  "year": null,
  "source_url": "https://github.com/…",
  "audience": null,
  "scope": null,
  "timeline": null,
  "problem": null,
  "solution": null,
  "process": [],
  "results": [],
  "learnings": [],
  "technologies": ["Vue 3", "Vite"],
  "cover_url": null,
  "background": "…",
  "objectives": ["…"],
  "features": ["…"],
  "gallery": [],
  "projectsLead": [{ "id": "2", "name": "Alexius Prasta Nugraha" }],
  "project_contributors": [
    {
      "role": "Frontend",
      "contribution": "…",
      "members": { "slug": "alexius", "name": "Alexius Prasta Nugraha", "photo_url": null }
    }
  ]
}
```

`featured` adalah boolean; normalizer menerima boolean native maupun string `"true"`/`"false"`.
`source_url` adalah tautan sumber publik proyek; ditampilkan sebagai **VIEW THE SOURCE** pada
halaman detail. Saat mode API aktif, `bio`, `skills`, `preferred_name`, `role`, `personality`,
`experience`, foto, dan `portfolio_items` digabung dari profil lokal agar field yang belum ada di
API tetap tersedia.

`projectsLead` berisi ID dari `/members` dan nama anggota saat disimpan. Editor mewajibkan satu
pemilik untuk proyek biasa. Proyek `commonground-portal` (KELOMPOK-1-UI-LANJUT) dapat memiliki
beberapa pemilik. Profil mencocokkan proyek dengan ID anggotanya. `npm run seed` mengisi pemilik
katalog lama dari portofolio yang sudah diinventarisasi jika field belum tersedia. Pindahkan
proyek aktif ke anggota lain sebelum menghapus pemiliknya.

## Model `contacts`
Tidak ada resource API. Dibentuk di `src/services/portfolioData.js`:
```json
{
  "slug": "adam",
  "name": "Adam Yudhistira Muhtar",
  "role": "Project Manager",
  "public_links": [{ "label": "GitHub", "url": "https://github.com/…" }]
}
```

## Contact form (tanpa endpoint palsu)
- Form di `/contact#drop-the-details` mengirim `POST` JSON ke
  `https://6b34fae349844334f9c2ed85.mockapi.io/message` dengan timeout 8000 ms. Payload berisi
  `name`, `email`, `subject`, `inquiry`, dan `message`. Resource MockAPI ini juga menerima
  isi pesan di kolom `your_message`. UI menampilkan sukses setelah respons HTTP sukses diterima.
- `VITE_CONTACT_ENDPOINT` dapat mengganti URL. Base URL proyek MockAPI kontak dipetakan ke
  `/message`. `VITE_CONTACT_RESOURCE` dapat menentukan path lain pada proyek yang sama.
- Set `VITE_CONTACT_ENDPOINT` dan `VITE_CONTACT_RESOURCE` ke string kosong untuk menonaktifkan
  pengiriman API.
- Jika tidak ada resource API dan `VITE_CONTACT_EMAIL` diset → fallback `mailto:`.
- Jika tidak ada keduanya → tampilkan pesan konfigurasi; **tidak ada success palsu**.

## Failure contract
| Kondisi | Perilaku klien | State UI |
| --- | --- | --- |
| `VITE_API_BASE_URL` kosong | `ApiError` code `not_configured` jika klien dipanggil langsung | Fixture pada pengembangan lokal; build Netlify Production ditolak |
| HTTP 4xx/5xx | `ApiError` dengan `status` | Error + retry |
| Timeout > 8000 ms | `ApiError` code `timeout` | Error + retry |
| Jaringan gagal | `ApiError` code `network` | Error + retry |
| Respons bukan JSON yang valid atau format daftar salah | `ApiError` code `invalid_response` | Error + retry |
| Array kosong | Mengembalikan `[]` / `null` untuk detail | Daftar anggota kosong; katalog proyek lokal tetap digabung |
| Slug tidak ada | `getMember`/`getProject` mengembalikan `null` | Not found |

## Modul implementasi
- `src/services/portfolioApi.js` — fetch, timeout, normalisasi (native/string JSON), error terstruktur.
- `src/services/portfolioData.js` — data layer gabungan (API atau fixture lokal) dan pemetaan.
- `src/composables/usePortfolioData.js` — state `loading`/`ready`/`error` plus retry untuk semua view.
- `scripts/seed-mockapi.mjs` — seed idempoten yang menambahkan slug yang belum ada.
- `tests/portfolioApi.test.js` — unit test client (mock fetch, bukan request nyata).
- `tests/portfolioData.test.js` — data layer, mapping, empty, error, retry.
- `tests/viewDataStates.test.js` — state UI (loading/empty/error/retry) di view.

## Bukti real API (16 Desember 2026)
- `GET /members` → 200, 6 record. `GET /projects` → 200, 3 record.
- `GET /members?slug=adam` → 200, array berisi `adam`. `GET /projects?slug=commonground-portal` → 200.
- `GET /contacts` → 404 (sesuai dugaan; tidak dipakai).
- `GET /members/1` saat record tidak ada → 500 (MockAPI); klien memperlakukan detail hilang sebagai
  not found / error yang dapat di-retry.
- Probe CRUD pada record sementara: `POST /projects` berhasil, `PUT /projects/:id` 200,
  `DELETE /projects/:id` 200, `GET` setelah delete 404. Seed asli tetap 6 member / 3 project.
- Respons berupa JSON native (bukan string) untuk field kompleks pada data seed saat ini; normalizer
  tetap menangani kemungkinan string JSON.
- Build preview dengan `VITE_API_BASE_URL` memuat data API nyata di browser (`/team`, `/projects`,
  `/projects/:id`), diverifikasi Playwright.
