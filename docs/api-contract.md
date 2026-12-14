# API contract — MockAPI (Sprint 2)

Catatan carry-over: issue #4 (Model data dan kontrak API) merupakan carry-over yang kemudian
ditutup melalui PR #45 pada Sprint 2; kontrak ini sudah menjadi dasar implementasi.

Penyedia yang dipilih PM: **MockAPI** (project CommonGround). Base URL disediakan melalui environment variable `VITE_API_BASE_URL` (lihat `.env.example`). **Base URL terverifikasi (14 Desember 2026):** `https://6b1fcf2d1cafc5cf6f042acb.mockapi.io` (tanpa prefix `/api/v1`). Resource tersedia: `GET /members`, `GET /projects` (masing-masing 6 dan 3 record hasil seed dari `src/data/mockPortfolio.js`). Resource `contacts` **tidak dibuat** (batas resource); endpoint `GET /contacts` tidak digunakan; `contacts` diturunkan dari `members.public_links` di layer data.

## Konvensi umum
- Format: JSON, `Accept: application/json`.
- Base URL aktual (terverifikasi): `https://6b1fcf2d1cafc5cf6f042acb.mockapi.io` (diset via `VITE_API_BASE_URL`; tanpa `/api/v1`).
- Timeout klien: 8000 ms (AbortController).
- Endpoint yang dipakai (real API):
  - `GET /members` (MockAPI mendukung filter query seperti `?slug=:slug` bila tersedia; klien juga dapat memakai hasil list untuk fallback filtering di layer data jika perlu).
  - `GET /projects` (idem).
- `GET /contacts`: **tidak ada resource terpisah** di MockAPI; `contacts` dibangun di frontend dari `members[].public_links` (sesuai batas 2 resource).

## Model `members`
```json
{
  "id": "1",
  "slug": "adam",
  "name": "Adam Yudhistira Muhtar",
  "role": "Project Manager",
  "bio": "…",
  "photo_url": null,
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

## Model `projects`
```json
{
  "id": "1",
  "slug": "commonground-portal",
  "title": "CommonGround Team Portfolio",
  "summary": "…",
  "category": "Web Application",
  "status": "in_progress",
  "technologies": ["Vue 3", "Vite"],
  "cover_url": null,
  "background": "…",
  "objectives": ["…"],
  "features": ["…"],
  "gallery": [],
  "project_contributors": [
    {
      "role": "Frontend",
      "contribution": "…",
      "members": { "slug": "alexius", "name": "Alexius Prasta Nugraha", "photo_url": null }
    }
  ]
}
```

## Model `contacts`
```json
{
  "id": "1",
  "slug": "adam",
  "name": "Adam Yudhistira Muhtar",
  "role": "Project Manager",
  "public_links": [{ "label": "GitHub", "url": "https://github.com/…" }]
}
```

## Failure contract
| Kondisi | Perilaku klien | State UI |
| --- | --- | --- |
| `VITE_API_BASE_URL` kosong | `ApiError` code `not_configured` | Error/unconfigured |
| HTTP 4xx/5xx | `ApiError` dengan `status` | Error + retry |
| Timeout > 8000 ms | `ApiError` code `timeout` | Error + retry |
| Jaringan gagal | `ApiError` code `network` | Error + retry |
| Array kosong | Mengembalikan `[]` / `null` untuk detail | Empty |
| Slug tidak ada | `getMember`/`getProject` mengembalikan `null` | Not found |

## Modul implementasi
- `src/services/portfolioApi.js` — fetch, timeout, normalisasi, dan error terstruktur.
- `src/services/portfolioData.js` — data layer gabungan (API atau fallback fixture lokal) dan
  pemetaan `loadLocalData`/`fetchAllData`.
- `src/composables/useCommonGroundData.js` — state `loading`/`ready`/`error` plus aksi retry
  untuk seluruh view (#22).
- `tests/portfolioApi.test.js` — unit test MockAPI client (mock fetch; bukan request nyata).
- `tests/portfolioData.test.js` — unit test data layer, mapping, empty, error, dan retry.
- `tests/viewDataStates.test.js` — state UI (loading/empty/error/retry) di view.

## Status pengujian
- Unit test MockAPI (client, mapping, failure contract) dijalankan dengan mock fetch; ini
  bukan real API integration.
- Real API integration (request-response nyata ke MockAPI) belum dijalankan; menunggu
  `VITE_API_BASE_URL` tersedia dari PM. Setelah tersedia, seluruh resource (`/members`,
  `/projects`, `/contacts`) harus diuji, termasuk response kosong, error HTTP, timeout, dan
  network failure, dan halaman harus dialihkan ke API.
- Selama `VITE_API_BASE_URL` belum dikonfigurasi, view memakai fixture lokal; mode ini
  ditandai dengan `source: 'local'` dan tidak meminta request ke API.

## Hasil real API (MockAPI, 14 Desember 2026)

- Base URL (verifikasi): `https://6b1fcf2d1cafc5cf6f042acb.mockapi.io` (dikonfigurasi via `.env.local`, **tidak di-commit**).
- Resource: `members` (6 record, ter-seed dari `src/data/mockPortfolio.js`), `projects` (3 record). Resource `contacts` **tidak dibuat** (keterbatasan paket MockAPI); frontend membangun `contacts` dari `members[].public_links` (`src/services/portfolioData.js`).
- Endpoint aktif: `GET /members`, `GET /members?slug=<slug>` (respons array), `GET /projects`, `GET /projects?slug=<slug>`. Respons `GET /members` dan `GET /projects` pada verifikasi berupa JSON native (array objek) untuk field kompleks.
- `src/services/portfolioApi.js` menambah parsing aman untuk kemungkinan field kompleks berupa JSON string (fallback array kosong jika parse gagal).
- Perilaku app: dengan `VITE_API_BASE_URL` di-set (mode non-test), `useCommonGroundData` memuat dari API (loading/error/retry). Mode test tetap menggunakan fixture lokal kecuali `VITE_FORCE_API=true`.
- Smoke test (curl/fetch manual, Node): `GET /members` 200 (6 item), `GET /projects` 200 (3 item), `GET /members?slug=adam` 200 array berisi `adam`. CRUD test record tidak dijalankan otomatis di sini; seed asli tidak dihapus.
