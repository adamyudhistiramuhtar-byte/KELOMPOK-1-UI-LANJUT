# Component architecture — Draft

Vue Router menghubungkan halaman dalam aplikasi Vue 3. Komponen menggunakan JavaScript dan CSS. Rancangan komponen mencakup navbar responsif, layout halaman, kartu anggota, kartu proyek, galeri, dan tampilan status data. Props dan composition mendukung variasi komponen.

Untuk pencarian proyek, `ref` menyimpan kueri dan kategori aktif. `computed` menghasilkan daftar proyek yang cocok dengan keduanya. Logika state yang dipakai beberapa komponen dapat dibagikan lewat composable Vue. Lapisan akses data Supabase terpisah dari tampilan.

## Komponen Reusable & Navigasi (#6 dan #7)

### 1. `SummaryCard` (`src/components/SummaryCard.vue`) — Issue #6
Kartu editorial reusable yang digunakan lintas halaman untuk daftar proyek unggulan (`HomeView`), direktori anggota (`TeamView`), karya individu (`MemberView`), daftar proyek (`ProjectsView`), dan kartu kontak (`ContactView`).

- **Props:** `title` (wajib), `meta`, `summary`, `to`, `linkLabel`, `imageUrl`, `imageAlt`, `tags`, `tagsLabel`, `headingTag` (`h2` | `h3` | `h4`).
- **Slots:** `#media` (override area gambar), `#default` (isi tambahan), `#actions` (tautan atau tombol aksi kustom).
- **State yang didukung:** dengan/tanpa gambar (`imageUrl`), dengan/tanpa daftar tag (`tags`), dan aksi default `RouterLink` vs slot `#actions`.

### 2. `StatePanel` (`src/components/StatePanel.vue`) — Issue #6
Panel umpan balik reusable untuk kondisi kosong, tidak ditemukan (`MemberView`, `ProjectView`, `NotFoundView`), maupun galat (`variant="error"`).

- **Props:** `title` (wajib), `message`, `variant` (`neutral` | `error`), `headingTag` (`h1` | `h2` | `h3`).
- **Slots:** `#default` (detail tambahan), `#actions` (tombol coba ulang atau tautan kembali).
- **Aksesibilitas:** otomatis memakai `role="status"` + `aria-live="polite"` untuk varian `neutral`, dan `role="alert"` + `aria-live="assertive"` untuk varian `error`.

### 3. `ArrowRightIcon` (`src/components/ArrowRightIcon.vue`) — Issue #6
Ikon panah kanan SVG (`aria-hidden="true"`, `.cg-btn__arrow`) yang dipakai bersama pada tombol CTA utama di `HomeView` dan `ContactView`.

### 4. `AppNavbar` (`src/components/AppNavbar.vue`) — Issue #7
Navigasi sticky responsif untuk **Home** (`/`), **Our Team** (`/team`), **Projects** (`/projects`), dan **Contact** (`/contact`).

- **Status aktif:** di landing page (`/`), indikator mengikuti scroll-spy 4 section (`#home`, `#team`, `#projects`, `#contact`) melalui `src/composables/useLandingSectionSpy.js`; di halaman lain, `/team` aktif pada `/team` & `/team/:id`, `/projects` aktif pada `/projects` & `/projects/:id`, dan `/contact` aktif pada `/contact`.
- **Perilaku klik kontekstual:** di `/`, klik item navbar menggulir ke hash section (`/#team`, `/#projects`, `/#contact`); di luar `/`, klik item navbar menavigasi ke rute penuh (`/team`, `/projects`, `/contact`).
- **Perilaku mobile & keyboard:** tombol toggle memiliki `aria-expanded`, `aria-controls="primary-nav-menu"`, dan label aksesibel yang jelas; panel menutup sebelum menggulir saat memilih tautan; menekan `Escape` menutup menu dan mengembalikan fokus ke tombol toggle.

### 5. Pencarian & Filter Proyek (`src/views/ProjectsView.vue`)
Menggunakan `ref` (`searchQuery`, `selectedCategory`, `selectedStatus`) dan `computed` (`filteredProjects`, `categories`, `hasActiveFilters`) untuk menyaring proyek lokal secara langsung, dengan tombol `Clear filters` dan `StatePanel` untuk kondisi hasil pencarian kosong.
