# API contract — MockAPI (Sprint 2)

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
- `tests/portfolioApi.test.js` — success, empty, 4xx/5xx, timeout, not-configured, dan mapping.

## Belum dilakukan
- UI belum dialihkan ke API karena base URL MockAPI belum tersedia; view masih memakai fixture lokal. Setelah `VITE_API_BASE_URL` tersedia, wiring loading/empty/error/retry ke view dilakukan pada #21/#22.
