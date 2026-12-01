/**
 * Sumber data contoh lokal CommonGround (#3 — mode frontend lokal).
 *
 * Bentuk objek mengikuti kontrak API pada `docs/api-contract.md` agar view
 * dapat beralih ke `src/services/portfolioApi.js` (#4) tanpa mengubah struktur data.
 * Selama #4 ditunda, seluruh halaman memakai modul ini tanpa request ke Supabase.
 */

export const LOCAL_MEMBERS = [
  {
    slug: 'adam',
    name: 'Adam Yudhistira Muhtar',
    role: 'Project Manager',
    bio: 'Mengelola perencanaan sprint, koordinasi lintas anggota, serta penyelarasan target rilis CommonGround.',
    photo_url: null,
    skills: ['Project Management', 'Scrum', 'Roadmap', 'Coordination'],
    public_links: [{ label: 'GitHub', url: 'https://github.com/adamyudhistiramuhtar-byte' }],
    portfolio_items: [
      {
        title: 'CommonGround Sprint & Delivery Plan',
        description:
          'Perencanaan tiga sprint, pengelolaan backlog GitHub Projects, dan pemantauan progres mingguan tim.',
        image_url: null,
        technologies: ['Scrum', 'GitHub Projects', 'Roadmap'],
        external_url: 'https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT',
        sort_order: 1,
      },
    ],
  },
  {
    slug: 'alexius',
    name: 'Alexius Prasta Nugraha',
    role: 'Frontend',
    bio: 'Fokus pada arsitektur Vue 3, Vue Router, komponen reusable, navigasi responsif, dan kualitas tooling frontend.',
    photo_url: null,
    skills: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'Vitest'],
    public_links: [{ label: 'GitHub', url: 'https://github.com/alexiusprst-tech' }],
    portfolio_items: [
      {
        title: 'CommonGround SPA Shell & Routing',
        description:
          'Kerangka aplikasi Vue 3 dengan history mode, parameter berbasis slug, dan fallback 404.',
        image_url: null,
        technologies: ['Vue 3', 'Vue Router', 'Vite'],
        external_url: 'https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT',
        sort_order: 1,
      },
      {
        title: 'Accessible Responsive Navbar',
        description:
          'Navigasi responsif desktop/mobile dengan status aktif halaman detail dan kontrol keyboard penuh.',
        image_url: null,
        technologies: ['Vue 3', 'CSS', 'ARIA'],
        external_url: null,
        sort_order: 2,
      },
    ],
  },
  {
    slug: 'indra',
    name: 'Muhammad Indra',
    role: 'QA',
    bio: 'Menjamin kualitas fungsional, pengujian lintas perangkat, validasi acceptance criteria, dan pencatatan hasil uji.',
    photo_url: null,
    skills: ['QA Testing', 'Test Planning', 'Cross-Browser', 'Bug Tracking'],
    public_links: [{ label: 'GitHub', url: 'https://github.com/dinta19' }],
    portfolio_items: [
      {
        title: 'CommonGround Test Plan & QA Verification',
        description:
          'Penyusunan skenario uji rute, responsivitas, dan verifikasi acceptance criteria per sprint.',
        image_url: null,
        technologies: ['Test Plan', 'QA', 'Accessibility Check'],
        external_url: null,
        sort_order: 1,
      },
    ],
  },
  {
    slug: 'marza',
    name: 'Marza',
    role: 'System Analyst',
    bio: 'Menganalisis kebutuhan fungsional, menyusun alur pengguna, spesifikasi SRS, dan pemetaan keterlacakan fitur.',
    photo_url: null,
    skills: ['System Analysis', 'SRS', 'User Flow', 'Requirements'],
    public_links: [{ label: 'GitHub', url: 'https://github.com/zhahere' }],
    portfolio_items: [
      {
        title: 'CommonGround SRS & User Flow Specification',
        description:
          'Analisis kebutuhan pengguna, diagram alur navigasi, dan spesifikasi kriteria penerimaan sistem.',
        image_url: null,
        technologies: ['SRS', 'User Flow', 'System Analysis'],
        external_url: null,
        sort_order: 1,
      },
    ],
  },
  {
    slug: 'panji',
    name: 'Panji Laryan',
    role: 'Backend API',
    bio: 'Merancang skema relasional, kebijakan Row Level Security Supabase, dan kontrak REST Data API untuk konsumsi frontend.',
    photo_url: null,
    skills: ['PostgreSQL', 'Supabase', 'REST API', 'RLS', 'API Testing'],
    public_links: [{ label: 'GitHub', url: 'https://github.com/panjilaryan' }],
    portfolio_items: [
      {
        title: 'Supabase Public Read Contract & RLS',
        description:
          'Skema 4 tabel dengan isolasi data draft melalui policy RLS untuk role anonim.',
        image_url: null,
        technologies: ['PostgreSQL', 'Supabase', 'SQL'],
        external_url: null,
        sort_order: 1,
      },
    ],
  },
  {
    slug: 'sindi',
    name: 'Sindi Rahmawati',
    role: 'UI/UX',
    bio: 'Merancang sistem desain editorial CommonGround, skala tipografi EB Garamond dan Inter, serta standar aksesibilitas antarmuka.',
    photo_url: null,
    skills: ['Figma', 'Design System', 'Typography', 'CSS', 'Accessibility'],
    public_links: [{ label: 'GitHub', url: 'https://github.com/sindirhmwti' }],
    portfolio_items: [
      {
        title: 'CommonGround Editorial Design Tokens',
        description:
          'Sistem token warna, tipografi, fokus keyboard, dan rasio kontras WCAG AA untuk aplikasi tim.',
        image_url: null,
        technologies: ['Figma', 'CSS Variables', 'WCAG 2.1'],
        external_url: null,
        sort_order: 1,
      },
    ],
  },
]

export const LOCAL_PROJECTS = [
  {
    slug: 'commonground-portal',
    title: 'CommonGround Team Portfolio',
    summary:
      'Website portofolio kolaboratif Kelompok 1 dengan pendekatan editorial minimalis dan aksesibilitas tinggi.',
    category: 'Web Application',
    status: 'in_progress',
    technologies: ['Vue 3', 'Vite', 'Vue Router', 'CSS', 'Supabase'],
    cover_url: null,
    background:
      'Dibangun sebagai ruang publik terpadu untuk memperkenalkan enam anggota tim, karya individu, proyek kolaboratif, dan kontak profesional yang disetujui.',
    objectives: [
      'Menyajikan direktori dan profil anggota berbasis slug yang mudah dibagikan',
      'Menyediakan katalog proyek lengkap dengan kontribusi tiap anggota',
      'Menerapkan desain editorial responsif yang teruji di desktop, tablet, dan mobile',
    ],
    features: [
      'Enam rute SPA dengan fallback refresh Vercel',
      'Komponen reusable SummaryCard dan StatePanel',
      'Navbar responsif ramah keyboard (Tab, Enter/Space, Escape)',
    ],
    gallery: [],
    project_contributors: [
      {
        role: 'Project Manager',
        contribution: 'Mengelola perencanaan sprint, backlog, dan koordinasi rilis tim.',
        members: {
          slug: 'adam',
          name: 'Adam Yudhistira Muhtar',
          photo_url: null,
        },
      },
      {
        role: 'Frontend',
        contribution:
          'Menyiapkan scaffold Vue 3, router berbasis slug, komponen reusable, dan navbar.',
        members: {
          slug: 'alexius',
          name: 'Alexius Prasta Nugraha',
          photo_url: null,
        },
      },
      {
        role: 'UI/UX',
        contribution:
          'Menetapkan arah visual editorial CommonGround, token warna, dan audit kontras.',
        members: {
          slug: 'sindi',
          name: 'Sindi Rahmawati',
          photo_url: null,
        },
      },
      {
        role: 'Backend API',
        contribution: 'Menyusun skema 4 tabel, kontrak REST, dan kebijakan RLS publik.',
        members: {
          slug: 'panji',
          name: 'Panji Laryan',
          photo_url: null,
        },
      },
      {
        role: 'System Analyst',
        contribution: 'Merumuskan SRS, alur pengguna, dan kriteria penerimaan fitur.',
        members: {
          slug: 'marza',
          name: 'Marza',
          photo_url: null,
        },
      },
      {
        role: 'QA',
        contribution:
          'Memverifikasi skenario uji, navigasi lintas viewport, dan pelaporan hasil uji.',
        members: {
          slug: 'indra',
          name: 'Muhammad Indra',
          photo_url: null,
        },
      },
    ],
  },
  {
    slug: 'campus-notes',
    title: 'Campus Notes Editorial Hub',
    summary:
      'Aplikasi catatan kuliah kolaboratif dengan pencarian cepat dan pembacaan bebas distraksi.',
    category: 'Productivity',
    status: 'completed',
    technologies: ['Vue 3', 'JavaScript', 'CSS'],
    cover_url: null,
    background:
      'Mahasiswa sering kesulitan mengumpulkan ringkasan materi lintas mata kuliah dalam satu struktur yang konsisten.',
    objectives: [
      'Menyediakan format ringkasan yang rapi dan mudah dibaca di layar ponsel',
      'Mempermudah pencarian topik berdasarkan kategori mata kuliah',
    ],
    features: ['Daftar catatan terurut alfabetis', 'Filter kategori ringan tanpa reload halaman'],
    gallery: [],
    project_contributors: [
      {
        role: 'System Analyst',
        contribution: 'Merumuskan struktur informasi dan kebutuhan pengguna.',
        members: {
          slug: 'marza',
          name: 'Marza',
          photo_url: null,
        },
      },
      {
        role: 'UI/UX',
        contribution: 'Merancang hierarki tipografi dan tata letak kartu.',
        members: {
          slug: 'sindi',
          name: 'Sindi Rahmawati',
          photo_url: null,
        },
      },
      {
        role: 'QA',
        contribution: 'Menjalankan pengujian fungsional dan keterbacaan di mobile.',
        members: {
          slug: 'indra',
          name: 'Muhammad Indra',
          photo_url: null,
        },
      },
    ],
  },
  {
    slug: 'design-token-checker',
    title: 'Design Token Contrast Auditor',
    summary:
      'Utilitas internal untuk memeriksa rasio kontras WCAG 2.1 pasangan warna latar dan teks secara otomatis.',
    category: 'Design Tooling',
    status: 'completed',
    technologies: ['JavaScript', 'CSS', 'WCAG 2.1'],
    cover_url: null,
    background:
      'Memastikan setiap pembaruan palet desain tetap memenuhi standar keterbacaan minimal 4,5:1 untuk teks normal.',
    objectives: [
      'Mendeteksi pasangan warna di bawah ambang WCAG AA sejak tahap token',
      'Menyajikan rekomendasi penyesuaian warna sekunder',
    ],
    features: [
      'Perhitungan luminansi relatif presisi',
      'Laporan pasangan warna latar utama dan permukaan lembut',
    ],
    gallery: [],
    project_contributors: [
      {
        role: 'UI/UX',
        contribution: 'Menentukan daftar pasangan warna kritis pada antarmuka.',
        members: {
          slug: 'sindi',
          name: 'Sindi Rahmawati',
          photo_url: null,
        },
      },
      {
        role: 'Frontend',
        contribution: 'Mengimplementasikan verifikasi otomatis pada alur pengembangan.',
        members: {
          slug: 'alexius',
          name: 'Alexius Prasta Nugraha',
          photo_url: null,
        },
      },
      {
        role: 'QA',
        contribution: 'Memvalidasi hasil rasio kontras terhadap ambang WCAG 2.1 AA.',
        members: {
          slug: 'indra',
          name: 'Muhammad Indra',
          photo_url: null,
        },
      },
    ],
  },
]

export function getLocalMembers() {
  return [...LOCAL_MEMBERS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, role, photo_url, skills }) => ({
      slug,
      name,
      role,
      photo_url,
      skills: [...skills],
    }))
}

export function getLocalMemberBySlug(slug) {
  const normalized = typeof slug === 'string' ? slug.trim() : ''
  if (!normalized) return null

  const found = LOCAL_MEMBERS.find((member) => member.slug === normalized)
  if (!found) return null

  return {
    ...found,
    skills: [...found.skills],
    public_links: found.public_links.map((link) => ({ ...link })),
    portfolio_items: [...found.portfolio_items]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((item) => ({ ...item, technologies: [...item.technologies] })),
  }
}

export function getLocalProjects() {
  return [...LOCAL_PROJECTS]
    .sort((a, b) => a.title.localeCompare(b.title))
    .map(({ slug, title, summary, category, status, technologies, cover_url }) => ({
      slug,
      title,
      summary,
      category,
      status,
      technologies: [...technologies],
      cover_url,
    }))
}

export function getLocalProjectBySlug(slug) {
  const normalized = typeof slug === 'string' ? slug.trim() : ''
  if (!normalized) return null

  const found = LOCAL_PROJECTS.find((project) => project.slug === normalized)
  if (!found) return null

  return {
    ...found,
    technologies: [...found.technologies],
    objectives: [...found.objectives],
    features: [...found.features],
    gallery: found.gallery.map((item) => ({ ...item })),
    project_contributors: found.project_contributors.map((entry) => ({
      ...entry,
      members: entry.members ? { ...entry.members } : null,
    })),
  }
}

export function formatProjectStatus(status) {
  return status === 'completed' ? 'Completed' : 'In Progress'
}

export function getLocalMemberContacts() {
  return [...LOCAL_MEMBERS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, role, public_links }) => ({
      slug,
      name,
      role,
      public_links: public_links.map((link) => ({ ...link })),
    }))
}
