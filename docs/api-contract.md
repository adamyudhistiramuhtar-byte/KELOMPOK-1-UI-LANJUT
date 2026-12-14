# API contract â€” MockAPI (Sprint 2)

Penyedia yang dipilih PM: **MockAPI**. Base URL disediakan melalui environment variable `VITE_API_BASE_URL` (lihat `.env.example`). Base URL dan data resource belum tersedia saat kontrak ini ditulis; tidak ada hasil request-response nyata yang diklaim sampai URL terpasang.

## Konvensi umum
- Format: JSON, `Accept: application/json`.
- Base URL: `https://<project>.mockapi.io/api/v1` (contoh bentuk; nilai aktual dari `VITE_API_BASE_URL`).
- Timeout klien: 8000 ms (AbortController).
- Endpoint yang dipakai:
  - `GET /members`
  - `GET /members?slug=:slug`
  - `GET /projects`
  - `GET /projects?slug=:slug`
  - `GET /contacts`

## Model `members`
```json
{
  "id": "1",
  "slug": "adam",
  "name": "Adam Yudhistira Muhtar",
  "role": "Project Manager",
  "bio": "â€¦",
  "photo_url": null,
  "skills": ["Project Management", "Scrum"],
  "public_links": [{ "label": "GitHub", "url": "https://github.com/â€¦" }],
  "portfolio_items": [
    {
      "title": "â€¦",
      "description": "â€¦",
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
  "summary": "â€¦",
  "category": "Web Application",
  "status": "in_progress",
  "technologies": ["Vue 3", "Vite"],
  "cover_url": null,
  "background": "â€¦",
  "objectives": ["â€¦"],
  "features": ["â€¦"],
  "gallery": [],
  "project_contributors": [
    {
      "role": "Frontend",
      "contribution": "â€¦",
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
  "public_links": [{ "label": "GitHub", "url": "https://github.com/â€¦" }]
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
- `src/services/portfolioApi.js` â€” fetch, timeout, normalisasi, dan error terstruktur.
- `tests/portfolioApi.test.js` â€” success, empty, 4xx/5xx, timeout, not-configured, dan mapping.

## Status integrasi UI (update implementasi #21/#22)

- `ProjectsView.vue`, `ProjectView.vue`, `ContactView.vue`, `TeamView.vue`, dan `MemberView.vue` sudah menggunakan `createPortfolioApi()` (`listProjects/getProject/listContacts/listMembers/getMember`).
- Bila `VITE_API_BASE_URL` belum dikonfigurasi, view memakai fixture lokal (`src/data/mockPortfolio.js`) sebagai fallback pengembangan agar fitur Sprint 1 tetap dapat diverifikasi; ini **bukan** bukti request-response MockAPI nyata.
- Bila `VITE_API_BASE_URL` terisi, view memanggil endpoint MockAPI dan menampilkan state loading/empty/error + tombol retry (retry memicu request baru).
- `getMember/getProject` mengembalikan `null` untuk slug kosong, respons kosong, atau HTTP 404 pada endpoint detail (sesuai kontrak not-found).

## Bukti request-response nyata
- Belum ada. Base URL/resource MockAPI dari PM belum tersedia di repository/sesi ini, sehingga pengujian live terhadap MockAPI belum dapat dijalankan. Pengujian yang ada memakai mock `fetch` (unit/integration test lokal), bukan respons server MockAPI produksi.
- UI belum dialihkan ke API karena base URL MockAPI belum tersedia; view masih memakai fixture lokal. Setelah `VITE_API_BASE_URL` tersedia, wiring loading/empty/error/retry ke view dilakukan pada #21/#22.
