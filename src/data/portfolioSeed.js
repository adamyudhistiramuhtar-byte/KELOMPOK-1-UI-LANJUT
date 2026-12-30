/**
 * Data lokal KELOMPOK 1 — dikumpulkan dari repository GitHub masing-masing
 * anggota (lihat PAT-GITHUB.md) dan portofolio publik yang ditautkan.
 * Field role/bio/skills tetap data faktual tim; halaman Our Team tetap
 * berfokus pada kepribadian.
 */

export const LOCAL_MEMBER_PHOTOS = {
  adam: '/profil-adam.jpg',
  alexius: '/profil-alexius.jpg',
  indra: '/profil-indra.jpg',
  marza: '/profil-marza.jpg',
  panji: '/profil-panji.jpg',
  sindi: '/profil-sindi.jpg',
}

const TEAM_PORTFOLIO_ITEM = {
  title: 'KELOMPOK 1 Team Portfolio',
  description:
    'Website portofolio kolaboratif enam anggota tim: profil kepribadian, katalog proyek nyata, detail kontributor, dan halaman kontak dalam satu SPA Vue 3.',
  image_url: '/projects/kelompok-1-portfolio.jpg',
  thumbnail_url: '/projects/thumbnails/commonground-portal.svg',
  technologies: ['Vue 3', 'Vite', 'Vue Router', 'CSS'],
  external_url: 'https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT',
  sort_order: 9,
}

export const LOCAL_MEMBERS = [
  {
    slug: 'adam',
    name: 'Adam Yudhistira Muhtar',
    preferred_name: 'Adam',
    role: 'Quality Engineer',
    bio: 'Menjaga kualitas produk lewat pengujian fungsional dan regresi.',
    photo_url: '/profil-adam.jpg',
    personality: 'Hari-hari testing kerjaannya',
    hobbies: [],
    favorites: null,
    fun_fact: null,
    quote: null,
    experience: 'Ex Quality Engineer at Perum Peruri',
    skills: ['Project Management', 'Scrum', 'Roadmap', 'Coordination'],
    public_links: [
      { label: 'GitHub', url: 'https://github.com/adamyudhistiramuhtar-byte' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/adamyudhistira' },
      { label: 'Email', url: 'mailto:adamyudhistiramuhtar@gmail.com' },
    ],
    portfolio_items: [
      {
        title: 'SIRIS — Sistem Informasi Rekonsiliasi & Inventaris Stok',
        description:
          'Aplikasi web pendamping Erasoft untuk gudang PT Harina Chemicals Industry: penerimaan barang, work order, pencatatan stok fisik, rekonsiliasi inventaris, serta audit bukti dengan Vue 3, Express/TypeScript, dan PostgreSQL.',
        image_url: '/projects/siris-capstone-42.png',
        thumbnail_url: '/projects/thumbnails/siris-capstone-42.svg',
        technologies: [
          'Vue 3',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'Node.js',
          'Express',
          'PostgreSQL',
        ],
        external_url: 'https://github.com/adamyudhistiramuhtar-byte/SIRIS-CAPSTONE-42',
        sort_order: 1,
      },
      {
        title: 'PAKAR-AIR — Sistem Pakar Klasifikasi Sanitasi Air',
        description:
          'Sistem klasifikasi kelayakan air yang menggabungkan YOLOv8 untuk analisis citra air dan Random Forest untuk data manual, dilengkapi dashboard admin, riwayat analisis, edukasi, notifikasi, dan chatbot Gemini.',
        image_url: '/projects/pakar-air.png',
        thumbnail_url: '/projects/thumbnails/pakar-air.svg',
        technologies: [
          'Vue 3',
          'Vite',
          'Pinia',
          'Axios',
          'FastAPI',
          'Python',
          'YOLOv8',
          'Random Forest',
          'Supabase',
          'Docker',
        ],
        external_url: 'https://github.com/PPL-KELOMPOK-D-23-04/PAKAR-AIR',
        sort_order: 2,
      },
      {
        title: 'SisTrackV2 — Cloud-Native Microservices',
        description:
          'Sistem pemesanan dan manajemen tempat duduk restoran berbasis microservices di Azure: API gateway, layanan auth/produk/pesanan/notifikasi/analitik, komunikasi gRPC dan Socket.IO, serta load balancing dengan failover.',
        image_url: '/projects/sistrack-v2.png',
        thumbnail_url: '/projects/thumbnails/sistrack-v2.svg',
        technologies: [
          'Vue 3',
          'Node.js',
          'Microservices',
          'gRPC',
          'Socket.IO',
          'MySQL',
          'Azure',
          'Nginx',
        ],
        external_url: 'https://github.com/adamyudhistiramuhtar-byte/SistrackV2',
        sort_order: 3,
      },
      { ...TEAM_PORTFOLIO_ITEM },
    ],
  },
  {
    slug: 'alexius',
    name: 'Alexius Prasta Nugraha',
    preferred_name: 'Alexius',
    role: 'Frontend/Backend',
    bio: 'Mengerjakan sisi frontend dan backend aplikasi, dari arsitektur sampai integrasi.',
    photo_url: '/profil-alexius.jpg',
    personality: 'Sandal jepit sandal swallow, hidup sulit tetap selow',
    hobbies: [],
    favorites: null,
    fun_fact: null,
    quote: null,
    experience: 'Ex Full-Stack Web Developer at Telkom University Jakarta',
    skills: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'Vitest'],
    public_links: [
      { label: 'GitHub', url: 'https://github.com/alexiusprst-tech' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alexiusprastanugraha' },
      { label: 'Email', url: 'mailto:alexiusprst@gmail.com' },
    ],
    portfolio_items: [
      {
        title: 'InfraTrack — Platform Manajemen Infrastruktur',
        description:
          'Platform pemantauan kondisi aset dan alur petugas lapangan dengan React/Vite, backend Express, Supabase, serta deployment multi-VM Azure di balik Nginx load balancer; mendukung rekap dan ekspor laporan PDF/Excel.',
        image_url: '/projects/infratrack.jpg',
        thumbnail_url: '/projects/thumbnails/infratrack.svg',
        technologies: [
          'React',
          'Vite',
          'JavaScript',
          'Tailwind CSS',
          'Node.js',
          'Express',
          'Supabase',
          'PostgreSQL',
          'Azure',
          'Nginx',
        ],
        external_url: 'https://github.com/PPL-KelompokB-TUJ/InfraTrack',
        sort_order: 1,
      },
      {
        title: 'Pengadaan Barang & SPJ Dokumen — Capstone 36',
        description:
          'Sistem terintegrasi pengadaan barang dan pengelolaan dokumen SPJ untuk CV. Alpharo Artha Jaya, mencakup katalog produk, permintaan gudang, transaksi pembelian, proyek SPJ, dan REST API terautentikasi.',
        image_url: '/projects/capstone36-pengadaan-spj.png',
        thumbnail_url: '/projects/thumbnails/capstone36-pengadaan-spj.svg',
        technologies: ['Vue 3', 'Vite', 'Tailwind CSS', 'Laravel 12', 'PHP', 'REST API', 'Sanctum'],
        external_url: 'https://github.com/alexiusprst-tech/capstone36',
        sort_order: 2,
      },
      {
        title: 'SHOPNEST & Gatherly — E-Commerce + Event Platform',
        description:
          'Aplikasi Vue 3 dengan dua alur terpadu: SHOPNEST untuk katalog produk, keranjang, profil, dan dashboard admin e-commerce; Gatherly untuk katalog acara, registrasi, tiket, serta manajemen acara penyelenggara.',
        image_url: '/projects/shopnest-gatherly.png',
        thumbnail_url: '/projects/thumbnails/shopnest-gatherly.svg',
        technologies: ['Vue 3', 'Vite', 'JavaScript', 'Vue Router', 'CSS'],
        external_url: 'https://github.com/alexiusprst-tech/UILanjut',
        sort_order: 3,
      },
      { ...TEAM_PORTFOLIO_ITEM },
    ],
  },
  {
    slug: 'indra',
    name: 'Muhammad Indra',
    preferred_name: 'Indra',
    role: 'Quality Engineer',
    bio: 'Menjalankan pengujian fungsional dan memverifikasi kriteria penerimaan.',
    photo_url: '/profil-indra.jpg',
    personality: 'Rebahan doang',
    hobbies: [],
    favorites: null,
    fun_fact: null,
    quote: null,
    experience: 'Ex QA Engineer at Perum Peruri',
    skills: ['QA Testing', 'Test Planning', 'Cross-Browser', 'Bug Tracking'],
    public_links: [
      { label: 'GitHub', url: 'https://github.com/dinta19' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-indra-fata-109920285/' },
      { label: 'Email', url: 'mailto:indrafataa19@gmail.com' },
    ],
    portfolio_items: [
      {
        title: 'Portofolio Muhammad Indra Fata',
        description:
          'Website portofolio statis Vue 3 + Vite yang menampilkan pengalaman QA, proyek, keahlian, pendidikan, dan kontak; dilengkapi pilihan bahasa Indonesia/Inggris, tema terang/gelap, serta pengujian browser.',
        image_url: '/projects/portofolio-indra.webp',
        thumbnail_url: '/projects/thumbnails/portofolio-indra.svg',
        technologies: ['Vue 3', 'Vite', 'JavaScript', 'CSS', 'HTML'],
        external_url: 'https://github.com/dinta19/Portofolio_Indra',
        sort_order: 1,
      },
      {
        title: 'Taman Teras Cafe — Self-Ordering Website',
        description:
          'Website self-ordering kafe dengan frontend Vue 3, backend Express, dan integrasi Supabase PostgreSQL/Auth: katalog menu, keranjang, checkout, serta dashboard admin untuk menu, pesanan, stok, laporan, dan QR meja.',
        image_url: '/projects/taman-teras-cafe.jpg',
        thumbnail_url: '/projects/thumbnails/taman-teras-cafe.svg',
        technologies: ['Vue 3', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Vite', 'CSS'],
        external_url: 'https://github.com/dinta19/draft_metopen',
        sort_order: 2,
      },
      {
        title: 'Clipsi — Landing Page PO Lanyard + Carabiner',
        description:
          'Landing page statis satu halaman untuk Pre-Order Batch 1 lanyard sublimasi dan carabiner 2-in-1 khas Telkom University Jakarta oleh Kelompok 5, lengkap dengan modal checkout dan integrasi Google Sheets.',
        image_url: '/projects/clipsi-merchandise.jpg',
        thumbnail_url: '/projects/thumbnails/clipsi-merchandise.svg',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Google Sheets', 'Vercel'],
        external_url: 'https://github.com/dinta19/web_kewirausahaan',
        sort_order: 3,
      },
      { ...TEAM_PORTFOLIO_ITEM },
    ],
  },
  {
    slug: 'marza',
    name: 'Marza',
    preferred_name: 'Marza',
    role: 'System Analyst',
    bio: 'Menganalisis kebutuhan sistem, alur pengguna, dan spesifikasi fitur.',
    photo_url: '/profil-marza.jpg',
    personality: 'Deadline adalah motivasi',
    hobbies: [],
    favorites: null,
    fun_fact: null,
    quote: null,
    experience: 'Ex System Analyst at Perum Peruri',
    skills: ['System Analysis', 'SRS', 'User Flow', 'Requirements'],
    public_links: [
      { label: 'GitHub', url: 'https://github.com/zhahere' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/marzaa/' },
      { label: 'Email', url: 'mailto:Marza1824@gmail.com' },
    ],
    portfolio_items: [
      {
        title: 'Marza — Portofolio Canva',
        description:
          'Portofolio pribadi Marza berbasis situs Canva yang merangkum profil, minat, dan karya kreatif dalam satu halaman.',
        image_url: '/projects/canva-portofolio-marza.jpg',
        thumbnail_url: '/projects/thumbnails/canva-portofolio-marza.svg',
        technologies: ['Canva', 'Web Design'],
        external_url: 'https://marzaporto.my.canva.site/dahlhl5lzyw',
        sort_order: 1,
      },
      {
        title: 'Aplikasi Manajemen Acara — UI Lanjut',
        description:
          'Aplikasi berbasis Vue 3 untuk menjelajah acara, melihat detail dan kategori, mendaftar sebagai peserta, menerima tiket, mengelola acara, serta melihat riwayat acara yang diikuti.',
        image_url: '/projects/marza-ui-lanjut-events.png',
        thumbnail_url: '/projects/thumbnails/marza-ui-lanjut-events.svg',
        technologies: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'CSS'],
        external_url: 'https://github.com/zhahere/marza_102042300107_uilanjut',
        sort_order: 2,
      },
      {
        title: 'Pengembangan Web Dasar — Halaman Profil & Latihan',
        description:
          'Kumpulan halaman HTML/CSS dasar berisi latihan alignment, tabel, form, text indent, dan halaman profil/CV Marza.',
        image_url: '/projects/marza-web-dasar.png',
        thumbnail_url: '/projects/thumbnails/marza-web-dasar.svg',
        technologies: ['HTML', 'CSS'],
        external_url: 'https://github.com/zhahere/Pengembangan-Web',
        sort_order: 3,
      },
      { ...TEAM_PORTFOLIO_ITEM },
    ],
  },
  {
    slug: 'panji',
    name: 'Panji Laryan',
    preferred_name: 'Panji',
    role: 'System Analyst',
    bio: 'Merancang alur sistem, kebutuhan fungsional, dan dokumentasi analisis.',
    photo_url: '/profil-panji.jpg',
    personality: 'Hidup bawa tenang aja',
    hobbies: [],
    favorites: null,
    fun_fact: null,
    quote: null,
    experience: 'Ex Designer & Editor at DPR RI',
    skills: ['PostgreSQL', 'Supabase', 'REST API', 'RLS', 'API Testing'],
    public_links: [
      { label: 'GitHub', url: 'https://github.com/panjilaryan' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/m-panji-laryan' },
      { label: 'Email', url: 'mailto:laryanpanji31@gmail.com' },
    ],
    portfolio_items: [
      {
        title: 'Aplikasi Manajemen Acara — Praktikum UI Lanjut',
        description:
          'Aplikasi Vue 3 untuk daftar dan detail acara, filter kategori, pendaftaran peserta, pembuatan acara, pengelolaan acara penyelenggara, dan tiket peserta.',
        image_url: '/projects/panji-praktikum-ui-lanjut.png',
        thumbnail_url: '/projects/thumbnails/panji-praktikum-ui-lanjut.svg',
        technologies: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'CSS'],
        external_url: 'https://github.com/panjilaryan/Praktikum-UI-Lanjut',
        sort_order: 1,
      },
      {
        title: 'CV Website — M. Panji Laryan',
        description:
          'Website CV satu halaman berbasis HTML dan CSS untuk menampilkan profil, pendidikan, kemampuan, serta pengalaman kerja dan organisasi.',
        image_url: '/projects/panji-cv-website.png',
        thumbnail_url: '/projects/thumbnails/panji-cv-website.svg',
        technologies: ['HTML', 'CSS'],
        external_url: 'https://github.com/panjilaryan/CV-panjilaryan',
        sort_order: 2,
      },
      { ...TEAM_PORTFOLIO_ITEM, title: 'KELOMPOK 1 Team Portfolio — Peran Analis & Data' },
    ],
  },
  {
    slug: 'sindi',
    name: 'Sindi Rahmawati',
    preferred_name: 'Sindi',
    role: 'UI/UX Designer',
    bio: 'Merancang antarmuka dan pengalaman pengguna yang jelas serta aksesibel.',
    photo_url: '/profil-sindi.jpg',
    personality: 'mulai tertarik design',
    hobbies: [],
    favorites: null,
    fun_fact: null,
    quote: null,
    experience: 'Ex UI/UX Designer at Kemdiktisaintek',
    skills: ['Figma', 'Design System', 'Typography', 'CSS', 'Accessibility'],
    public_links: [
      { label: 'GitHub', url: 'https://github.com/sindirhmwti' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sindi-rahmawati-a32b66290/' },
      { label: 'Email', url: 'mailto:rhmwtisindi@gmail.com' },
    ],
    portfolio_items: [
      {
        title: 'Hirify — Platform Pengembangan Karier',
        description:
          'Aplikasi monolitik Laravel 12 + Tailwind CSS untuk mahasiswa dan pencari kerja: profil, generator CV ATS, roadmap karier, self-assessment, pelatihan, mentorship, job matching, dan notifikasi.',
        image_url: '/projects/hirify.png',
        thumbnail_url: '/projects/thumbnails/hirify.svg',
        technologies: ['Laravel 12', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL', 'JWT'],
        external_url: 'https://github.com/KelompokPPLA/HIRIFY-KELA',
        sort_order: 1,
      },
      {
        title: 'Temukerja — Pencocokan Pekerja & Klien',
        description:
          'Sistem informasi untuk PT Shaka Abadi Nusantara yang mempertemukan klien dengan calon ART, baby sitter, dan perawat lansia; dibangun dengan Laravel 12, MySQL, Tailwind CSS 4, serta rekomendasi berbasis cosine similarity.',
        image_url: '/projects/temukerja.webp',
        thumbnail_url: '/projects/thumbnails/temukerja.svg',
        technologies: ['Laravel 12', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL', 'Cosine Similarity'],
        external_url: 'https://github.com/sindirhmwti/capstone-project',
        sort_order: 2,
      },
      {
        title: 'Aplikasi Manajemen Acara — UI Lanjut',
        description:
          'Aplikasi Vue 3 untuk katalog acara, detail dan kategori, registrasi peserta, tiket, dashboard penyelenggara, serta pengelolaan acara.',
        image_url: '/projects/sindi-ui-lanjut-events.png',
        thumbnail_url: '/projects/thumbnails/sindi-ui-lanjut-events.svg',
        technologies: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'CSS'],
        external_url: 'https://github.com/sindirhmwti/uilanjutsindi',
        sort_order: 3,
      },
      { ...TEAM_PORTFOLIO_ITEM },
    ],
  },
]

function contributor(slug, name, photo_url, role, contribution) {
  return {
    role,
    contribution,
    members: { slug, name, photo_url },
  }
}

export const LOCAL_PROJECTS = [
  {
    slug: 'commonground-portal',
    source_url: 'https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT',
    title: 'KELOMPOK 1 Team Portfolio',
    summary:
      'Website portofolio kolaboratif KELOMPOK 1 dengan pendekatan editorial minimalis dan aksesibilitas tinggi.',
    category: 'Web Application',
    status: 'in_progress',
    featured: true,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'Vue Router', 'CSS', 'JavaScript'],
    cover_url: '/projects/thumbnails/commonground-portal.svg',
    background:
      'Dibangun sebagai ruang publik terpadu untuk memperkenalkan enam anggota tim, karya individu, proyek kolaboratif, dan kontak yang disetujui.',
    objectives: [
      'Menyajikan direktori dan profil anggota berbasis slug yang mudah dibagikan',
      'Menyediakan katalog proyek nyata lengkap dengan kontribusi tiap anggota',
      'Menerapkan desain editorial responsif yang teruji di desktop, tablet, dan mobile',
    ],
    features: [
      'Enam rute SPA dengan fallback refresh pada hosting statis',
      'Komponen reusable termasuk kartu proyek, kartu anggota, dan state panel',
      'Navbar responsif ramah keyboard (Tab, Enter/Space, Escape)',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Tampilan utama portofolio KELOMPOK 1',
        image_url: '/projects/kelompok-1-portfolio.jpg',
      },
    ],
    project_contributors: [
      contributor(
        'adam',
        'Adam Yudhistira Muhtar',
        '/profil-adam.jpg',
        'Project Manager',
        'Mengelola perencanaan sprint, backlog, dan koordinasi rilis tim.'
      ),
      contributor(
        'alexius',
        'Alexius Prasta Nugraha',
        '/profil-alexius.jpg',
        'Frontend',
        'Menyiapkan scaffold Vue 3, router berbasis slug, komponen reusable, dan navbar.'
      ),
      contributor(
        'sindi',
        'Sindi Rahmawati',
        '/profil-sindi.jpg',
        'UI/UX',
        'Menetapkan arah visual editorial, token warna, dan audit kontras.'
      ),
      contributor(
        'panji',
        'Panji Laryan',
        '/profil-panji.jpg',
        'Backend API',
        'Menyusun skema data, kontrak REST, dan kebijakan akses publik.'
      ),
      contributor(
        'marza',
        'Marza',
        '/profil-marza.jpg',
        'System Analyst',
        'Merumuskan SRS, alur pengguna, dan kriteria penerimaan fitur.'
      ),
      contributor(
        'indra',
        'Muhammad Indra',
        '/profil-indra.jpg',
        'QA',
        'Memverifikasi skenario uji, navigasi lintas viewport, dan pelaporan hasil uji.'
      ),
    ],
  },
  {
    slug: 'siris-capstone-42',
    source_url: 'https://github.com/adamyudhistiramuhtar-byte/SIRIS-CAPSTONE-42',
    title: 'SIRIS — Sistem Informasi Rekonsiliasi & Inventaris Stok',
    summary:
      'Aplikasi web pendamping Erasoft untuk gudang PT Harina Chemicals Industry, mencakup inbound, work order, stok fisik, rekonsiliasi, dan bukti audit.',
    category: 'Web Application',
    status: 'in_progress',
    featured: false,
    year: 2026,
    technologies: [
      'Vue 3',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
    ],
    cover_url: '/projects/thumbnails/siris-capstone-42.svg',
    background:
      'SIRIS dikembangkan dengan metode Evolutionary Prototyping sebagai monorepo npm workspaces berisi aplikasi web Vue 3, API Express/TypeScript, kontrak data bersama, dan database PostgreSQL.',
    objectives: [
      'Mendukung proses penerimaan barang dan manajemen work order di gudang',
      'Mencatat stok fisik serta membantu rekonsiliasi inventaris',
      'Menyediakan audit dan keterlacakan bukti dari setiap transaksi',
    ],
    features: [
      'Monorepo Vue 3 + Express/TypeScript + PostgreSQL',
      'Kontrak data bersama dan alur kerja bertahap development → staging → production',
      'Pengujian unit, integrasi lintas modul, dan pemeriksaan kualitas repositori',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori SIRIS-CAPSTONE-42',
        image_url: '/projects/siris-capstone-42.png',
      },
    ],
    project_contributors: [
      contributor(
        'adam',
        'Adam Yudhistira Muhtar',
        '/profil-adam.jpg',
        'Quality Engineer',
        'Mengembangkan dan menguji alur aplikasi SIRIS sesuai kebutuhan capstone.'
      ),
    ],
  },
  {
    slug: 'pakar-air',
    source_url: 'https://github.com/PPL-KELOMPOK-D-23-04/PAKAR-AIR',
    title: 'PAKAR-AIR — Sistem Pakar Klasifikasi Sanitasi Air',
    summary:
      'Aplikasi klasifikasi kelayakan air yang memadukan YOLOv8 untuk citra dan Random Forest untuk data manual, dengan dashboard admin, riwayat, edukasi, dan chatbot.',
    category: 'Machine Learning',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: [
      'Vue 3',
      'Vite',
      'Pinia',
      'Axios',
      'FastAPI',
      'Python',
      'YOLOv8',
      'Random Forest',
      'Supabase',
      'Docker',
    ],
    cover_url: '/projects/thumbnails/pakar-air.svg',
    background:
      'PAKAR-AIR memakai dua pendekatan sekaligus: deteksi objek YOLOv8 pada citra air dan klasifikasi Random Forest dari parameter kimia manual. Keduanya digabung menjadi satu prediksi kelayakan.',
    objectives: [
      'Mengklasifikasikan kualitas sanitasi air menjadi layak atau tidak layak',
      'Menyediakan input citra dan parameter kimia manual dalam satu alur',
      'Membantu admin memantau statistik, riwayat, dan edukasi kualitas air',
    ],
    features: [
      'Unggah citra air dan input data parameter kimia manual',
      'Fusion prediksi deep learning dan machine learning',
      'Dashboard admin, notifikasi, artikel edukasi, dan chatbot Gemini',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori PAKAR-AIR',
        image_url: '/projects/pakar-air.png',
      },
    ],
    project_contributors: [
      contributor(
        'adam',
        'Adam Yudhistira Muhtar',
        '/profil-adam.jpg',
        'Quality Engineer',
        'Berkontribusi pada pengembangan dan kualitas aplikasi PAKAR-AIR.'
      ),
    ],
  },
  {
    slug: 'sistrack-v2',
    source_url: 'https://github.com/adamyudhistiramuhtar-byte/SistrackV2',
    title: 'SisTrackV2 — Cloud-Native Microservices',
    summary:
      'Sistem pemesanan dan manajemen tempat duduk restoran berbasis microservices di Azure dengan gateway, gRPC, Socket.IO, dan high availability.',
    category: 'Cloud Computing',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: [
      'Vue 3',
      'Node.js',
      'Microservices',
      'gRPC',
      'Socket.IO',
      'MySQL',
      'Azure',
      'Nginx',
    ],
    cover_url: '/projects/thumbnails/sistrack-v2.svg',
    background:
      'SisTrackV2 memisahkan domain bisnis menjadi enam layanan: gateway, auth, product, order, notification, dan analytics. Infrastruktur berjalan di Microsoft Azure dengan load balancer dan availability set.',
    objectives: [
      'Menyediakan alur pemesanan dan pengaturan tempat duduk restoran',
      'Menerapkan arsitektur microservices yang independen dan mudah diskalakan',
      'Menjaga ketersediaan layanan melalui health probe dan failover di Azure',
    ],
    features: [
      'Layanan terpisah untuk auth, produk, pesanan, notifikasi, dan analitik',
      'Komunikasi REST, gRPC, dan WebSocket real-time',
      'Deployment Azure dengan Azure Standard Load Balancer dan database privat',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori SistrackV2',
        image_url: '/projects/sistrack-v2.png',
      },
    ],
    project_contributors: [
      contributor(
        'adam',
        'Adam Yudhistira Muhtar',
        '/profil-adam.jpg',
        'Quality Engineer',
        'Berkontribusi pada pengembangan dan pengujian sistem SisTrackV2.'
      ),
    ],
  },
  {
    slug: 'infratrack',
    source_url: 'https://github.com/PPL-KelompokB-TUJ/InfraTrack',
    title: 'InfraTrack — Platform Manajemen Infrastruktur',
    summary:
      'Platform manajemen aset dan petugas lapangan dengan React/Vite, Express, Supabase, serta deployment multi-VM Azure di balik Nginx load balancer.',
    category: 'Cloud Computing',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Supabase',
      'PostgreSQL',
      'Azure',
      'Nginx',
    ],
    cover_url: '/projects/thumbnails/infratrack.svg',
    background:
      'InfraTrack dirancang untuk kebutuhan tugas besar cloud computing: frontend di Vercel, backend Express berjalan di dua VM Azure, target database Supabase, dan load balancer Nginx dengan SSL Let’s Encrypt.',
    objectives: [
      'Mengelola data kondisi aset dan pekerjaan petugas lapangan',
      'Menyediakan rekap pemeliharaan dan kinerja petugas yang dapat diekspor',
      'Menerapkan arsitektur terdistribusi dengan load balancing dan database terpusat',
    ],
    features: [
      'Dashboard inventaris, kondisi aset, dan pekerjaan petugas lapangan',
      'Ekspor laporan PDF dan Excel dari backend',
      'Deployment frontend Vercel + dua app server Azure + Nginx reverse proxy',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Tampilan aplikasi InfraTrack',
        image_url: '/projects/infratrack.jpg',
      },
    ],
    project_contributors: [
      contributor(
        'alexius',
        'Alexius Prasta Nugraha',
        '/profil-alexius.jpg',
        'Full-Stack Developer',
        'Mengembangkan frontend dan backend InfraTrack beserta konfigurasi layanannya.'
      ),
    ],
  },
  {
    slug: 'capstone36-pengadaan-spj',
    source_url: 'https://github.com/alexiusprst-tech/capstone36',
    title: 'Pengadaan Barang & SPJ Dokumen — Capstone 36',
    summary:
      'Sistem terintegrasi pengadaan barang dan pengelolaan dokumen SPJ untuk CV. Alpharo Artha Jaya dengan frontend Vue 3 dan backend Laravel 12.',
    category: 'Enterprise Web',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'Tailwind CSS', 'Laravel 12', 'PHP', 'REST API', 'Sanctum'],
    cover_url: '/projects/thumbnails/capstone36-pengadaan-spj.svg',
    background:
      'Sistem memisahkan frontend SPA Vue 3 dan backend REST API Laravel 12 untuk mendukung proses pengadaan barang hingga dokumentasi SPJ di CV. Alpharo Artha Jaya.',
    objectives: [
      'Mendigitalkan katalog produk, permintaan gudang, dan transaksi pembelian',
      'Mengelola proyek dan dokumen SPJ beserta kelengkapan berkasnya',
      'Menyediakan API terautentikasi untuk berbagai peran pengguna',
    ],
    features: [
      'Katalog produk dan pengelolaan permintaan gudang',
      'Transaksi pembelian serta proyek dokumen SPJ',
      'Frontend SPA Vue 3 dengan REST API Laravel Sanctum',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori Capstone 36',
        image_url: '/projects/capstone36-pengadaan-spj.png',
      },
    ],
    project_contributors: [
      contributor(
        'alexius',
        'Alexius Prasta Nugraha',
        '/profil-alexius.jpg',
        'Full-Stack Developer',
        'Mengembangkan antarmuka dan API sistem pengadaan barang serta SPJ.'
      ),
    ],
  },
  {
    slug: 'shopnest-gatherly',
    source_url: 'https://github.com/alexiusprst-tech/UILanjut',
    title: 'SHOPNEST & Gatherly — E-Commerce + Event Platform',
    summary:
      'Aplikasi Vue 3 dengan alur e-commerce SHOPNEST dan manajemen acara Gatherly: katalog produk, keranjang, registrasi, tiket, dan dashboard penyelenggara.',
    category: 'E-Commerce',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'JavaScript', 'Vue Router', 'CSS'],
    cover_url: '/projects/thumbnails/shopnest-gatherly.svg',
    background:
      'Proyek praktikum UI Lanjut ini menggabungkan alur belanja dan alur acara dalam satu aplikasi SPA, lengkap dengan halaman publik, halaman peserta, dan dashboard admin.',
    objectives: [
      'Menyediakan katalog produk, detail, keranjang, dan profil pengguna',
      'Mendukung katalog acara, pendaftaran, dan tiket peserta',
      'Menyediakan dashboard admin untuk produk, pesanan, dan acara',
    ],
    features: [
      'Modul e-commerce: produk, keranjang, detail produk, dan admin',
      'Modul acara: daftar acara, registrasi, struk tiket, dan pengelolaan acara',
      'Navigasi SPA dengan Vue Router dan beberapa state pencarian/filter',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori UILanjut SHOPNEST & Gatherly',
        image_url: '/projects/shopnest-gatherly.png',
      },
    ],
    project_contributors: [
      contributor(
        'alexius',
        'Alexius Prasta Nugraha',
        '/profil-alexius.jpg',
        'Frontend Developer',
        'Membangun antarmuka SPA dan alur e-commerce serta event pada proyek UILanjut.'
      ),
    ],
  },
  {
    slug: 'portofolio-indra',
    source_url: 'https://github.com/dinta19/Portofolio_Indra',
    title: 'Portofolio Muhammad Indra Fata',
    summary:
      'Website portofolio statis Vue 3 + Vite yang menampilkan pengalaman QA, proyek, keahlian, pendidikan, dan kontak dengan mode dwibahasa serta tema gelap/terang.',
    category: 'Personal Portfolio',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'JavaScript', 'CSS', 'HTML'],
    cover_url: '/projects/thumbnails/portofolio-indra.svg',
    background:
      'Proyek ini disusun dari CV sebagai website statis tanpa backend, database, API, atau environment variable. Pengunjung dapat membaca profil dan pengalaman QA dalam bahasa Indonesia atau Inggris.',
    objectives: [
      'Menyajikan profil dan pengalaman QA dalam bentuk portofolio yang mudah diakses',
      'Menyediakan pilihan bahasa serta tema terang dan gelap',
      'Menjaga performa dan aksesibilitas situs statis',
    ],
    features: [
      'Halaman pengalaman, proyek, keahlian, pendidikan, dan kontak',
      'Pilihan bahasa Indonesia/Inggris dan tema terang/gelap',
      'Pengujian browser untuk navigasi, responsivitas, dan aksesibilitas',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Visual utama portofolio Indra',
        image_url: '/projects/portofolio-indra.webp',
      },
    ],
    project_contributors: [
      contributor(
        'indra',
        'Muhammad Indra',
        '/profil-indra.jpg',
        'Developer',
        'Menyusun dan mengembangkan website portofolio pribadinya.'
      ),
    ],
  },
  {
    slug: 'taman-teras-cafe',
    source_url: 'https://github.com/dinta19/draft_metopen',
    title: 'Taman Teras Cafe — Self-Ordering Website',
    summary:
      'Website self-ordering kafe dengan Vue 3, Express, dan Supabase: pemesanan dari meja, katalog menu, checkout, dan dashboard admin lengkap.',
    category: 'Web Application',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Vite', 'CSS'],
    cover_url: '/projects/thumbnails/taman-teras-cafe.svg',
    background:
      'Dibangun berdasarkan proposal tugas akhir dan draft rancangan, frontend Vue 3 melayani pemesanan pelanggan, sementara backend Express menangani autentikasi dan integrasi data Supabase.',
    objectives: [
      'Memungkinkan pelanggan memesan langsung dari meja tanpa menunggu pelayan',
      'Menyediakan dashboard admin untuk menu, pesanan, stok, laporan, dan QR meja',
      'Menyiapkan integrasi Supabase PostgreSQL dan Auth untuk operasional kafe',
    ],
    features: [
      'Katalog menu, keranjang, dan alur checkout pelanggan',
      'Dashboard admin: manajemen menu, pesanan, stok, laporan, dan QR meja',
      'Backend Express dengan dukungan Supabase PostgreSQL/Auth',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Visual hero Taman Teras Cafe',
        image_url: '/projects/taman-teras-cafe.jpg',
      },
    ],
    project_contributors: [
      contributor(
        'indra',
        'Muhammad Indra',
        '/profil-indra.jpg',
        'Developer',
        'Mengembangkan website self-ordering Taman Teras Cafe.'
      ),
    ],
  },
  {
    slug: 'clipsi-merchandise',
    source_url: 'https://github.com/dinta19/web_kewirausahaan',
    title: 'Clipsi — Landing Page PO Lanyard + Carabiner',
    summary:
      'Landing page statis satu halaman untuk Pre-Order Batch 1 lanyard sublimasi dan carabiner 2-in-1 khas Telkom University Jakarta oleh Kelompok 5.',
    category: 'Static Landing Page',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['HTML', 'CSS', 'JavaScript', 'Google Sheets', 'Vercel'],
    cover_url: '/projects/thumbnails/clipsi-merchandise.svg',
    background:
      'Website mempromosikan produk merchandise khas Telkom University Jakarta dan menerima PO langsung lewat modal checkout tanpa pelanggan perlu login. Data pesanan dapat terhubung ke Google Sheets.',
    objectives: [
      'Memperkenalkan produk lanyard dan carabiner kepada mahasiswa',
      'Membuka Pre-Order Batch 1 dengan alur checkout yang sederhana',
      'Menyediakan pengelolaan status PO dan stok melalui konfigurasi terpusat',
    ],
    features: [
      'Satu halaman responsif dengan modal checkout Pre-Order',
      'Filter desain produk dan image fallback',
      'Integrasi Google Sheets untuk rekap pesanan',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Tampilan halaman Clipsi',
        image_url: '/projects/clipsi-merchandise.jpg',
      },
    ],
    project_contributors: [
      contributor(
        'indra',
        'Muhammad Indra',
        '/profil-indra.jpg',
        'Web Developer',
        'Membangun landing page dan alur pre-order merchandise Kelompok 5.'
      ),
    ],
  },
  {
    slug: 'canva-portofolio-marza',
    source_url: 'https://marzaporto.my.canva.site/dahlhl5lzyw',
    title: 'Marza — Portofolio Canva',
    summary:
      'Portofolio pribadi Marza berbasis situs Canva yang merangkum profil, minat, dan karya kreatif dalam satu halaman.',
    category: 'Personal Portfolio',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Canva', 'Web Design'],
    cover_url: '/projects/thumbnails/canva-portofolio-marza.svg',
    background:
      'Marza memakai Canva Sites untuk menyusun portofolio pribadi yang mudah diperbarui dan dibagikan melalui tautan publik.',
    objectives: [
      'Menampilkan profil dan karya kreatif dalam satu halaman',
      'Menyediakan tautan portofolio yang dapat dibagikan secara publik',
    ],
    features: ['Halaman portofolio bergaya visual', 'Tautan publik yang siap dibagikan'],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Tampilan portofolio Canva Marza',
        image_url: '/projects/canva-portofolio-marza.jpg',
      },
    ],
    project_contributors: [
      contributor(
        'marza',
        'Marza',
        '/profil-marza.jpg',
        'Designer',
        'Menyusun portofolio pribadi menggunakan Canva.'
      ),
    ],
  },
  {
    slug: 'marza-ui-lanjut-events',
    source_url: 'https://github.com/zhahere/marza_102042300107_uilanjut',
    title: 'Aplikasi Manajemen Acara — UI Lanjut',
    summary:
      'Aplikasi Vue 3 untuk menjelajah acara, registrasi peserta, tiket, dan pengelolaan acara penyelenggara dengan filter kategori dan riwayat acara.',
    category: 'Event Management',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'CSS'],
    cover_url: '/projects/thumbnails/marza-ui-lanjut-events.svg',
    background:
      'Proyek praktikum UI Lanjut ini membagi aplikasi menjadi area publik (beranda, jelajah acara, kategori, acara saya) dan area penyelenggara di dashboard.',
    objectives: [
      'Menyediakan katalog acara dengan pencarian dan filter kategori',
      'Memungkinkan peserta mendaftar dan melihat tiket serta riwayat acara',
      'Menyediakan alur pengelolaan acara bagi penyelenggara',
    ],
    features: [
      'Halaman beranda, jelajah acara, detail acara, dan kategori',
      'Formulir pendaftaran, ringkasan, struk tiket, serta acara saya',
      'Dashboard penyelenggara untuk membuat dan mengelola acara',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori aplikasi acara Marza',
        image_url: '/projects/marza-ui-lanjut-events.png',
      },
    ],
    project_contributors: [
      contributor(
        'marza',
        'Marza',
        '/profil-marza.jpg',
        'System Analyst',
        'Merancang alur dan mengembangkan aplikasi manajemen acara pada praktikum UI Lanjut.'
      ),
    ],
  },
  {
    slug: 'marza-web-dasar',
    source_url: 'https://github.com/zhahere/Pengembangan-Web',
    title: 'Pengembangan Web Dasar — Halaman Profil & Latihan',
    summary:
      'Kumpulan halaman HTML/CSS dasar berisi latihan alignment, tabel, form, text indent, dan halaman profil/CV Marza.',
    category: 'Web Fundamentals',
    status: 'completed',
    featured: false,
    year: 2025,
    technologies: ['HTML', 'CSS'],
    cover_url: '/projects/thumbnails/marza-web-dasar.svg',
    background:
      'Repositori ini mendokumentasikan latihan dasar pengembangan web dan satu halaman profil yang disusun dengan HTML serta CSS.',
    objectives: [
      'Berlatih struktur HTML dan styling CSS dasar',
      'Menyusun halaman profil pribadi sederhana',
    ],
    features: [
      'Halaman latihan alignment, tabel, form, dan text indent',
      'Halaman profil/CV Marza berbasis HTML/CSS',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori Pengembangan-Web',
        image_url: '/projects/marza-web-dasar.png',
      },
    ],
    project_contributors: [
      contributor(
        'marza',
        'Marza',
        '/profil-marza.jpg',
        'Learner',
        'Mengerjakan halaman-halaman latihan HTML/CSS dan profil.'
      ),
    ],
  },
  {
    slug: 'panji-praktikum-ui-lanjut',
    source_url: 'https://github.com/panjilaryan/Praktikum-UI-Lanjut',
    title: 'Aplikasi Manajemen Acara — Praktikum UI Lanjut',
    summary:
      'Aplikasi Vue 3 untuk daftar dan detail acara, filter kategori, pendaftaran peserta, pembuatan acara, pengelolaan acara, dan tiket peserta.',
    category: 'Event Management',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'CSS'],
    cover_url: '/projects/thumbnails/panji-praktikum-ui-lanjut.svg',
    background:
      'Proyek praktikum UI Lanjut ini menyediakan alur publik untuk menemukan dan mengikuti acara, serta dashboard bagi penyelenggara untuk membuat dan mengelola acara.',
    objectives: [
      'Menyediakan katalog acara dengan pencarian dan kategori',
      'Memudahkan peserta mendaftar dan menyimpan tiket',
      'Mendukung penyelenggara mengelola acara dan pendaftar',
    ],
    features: [
      'Jelajah acara, detail acara, filter kategori, dan pencarian',
      'Pendaftaran peserta, ringkasan, tiket, dan acara saya',
      'Dashboard penyelenggara untuk membuat dan mengelola acara',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori Praktikum UI Lanjut Panji',
        image_url: '/projects/panji-praktikum-ui-lanjut.png',
      },
    ],
    project_contributors: [
      contributor(
        'panji',
        'Panji Laryan',
        '/profil-panji.jpg',
        'System Analyst',
        'Merancang alur dan mengembangkan aplikasi manajemen acara.'
      ),
    ],
  },
  {
    slug: 'panji-cv-website',
    source_url: 'https://github.com/panjilaryan/CV-panjilaryan',
    title: 'CV Website — M. Panji Laryan',
    summary:
      'Website CV satu halaman berbasis HTML dan CSS yang menampilkan profil, pendidikan, kemampuan, serta pengalaman kerja dan organisasi.',
    category: 'Personal Portfolio',
    status: 'completed',
    featured: false,
    year: 2025,
    technologies: ['HTML', 'CSS'],
    cover_url: '/projects/thumbnails/panji-cv-website.svg',
    background:
      'Halaman CV statis disusun dengan struktur dua kolom: sidebar untuk profil dan kontak, serta konten utama untuk profil, pendidikan, dan pengalaman.',
    objectives: [
      'Menyajikan informasi CV dalam format web yang rapi',
      'Berlatih tata letak HTML/CSS untuk halaman profil profesional',
    ],
    features: ['Sidebar profil dan kontak', 'Bagian pendidikan, kemampuan, dan pengalaman'],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori CV Panji',
        image_url: '/projects/panji-cv-website.png',
      },
    ],
    project_contributors: [
      contributor(
        'panji',
        'Panji Laryan',
        '/profil-panji.jpg',
        'Designer & Developer',
        'Menyusun konten dan tampilan website CV pribadinya.'
      ),
    ],
  },
  {
    slug: 'hirify',
    source_url: 'https://github.com/KelompokPPLA/HIRIFY-KELA',
    title: 'Hirify — Platform Pengembangan Karier',
    summary:
      'Aplikasi monolitik Laravel 12 + Tailwind CSS untuk mahasiswa dan pencari kerja: CV ATS, roadmap karier, pelatihan, mentorship, job matching, dan notifikasi.',
    category: 'Web Application',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Laravel 12', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL', 'JWT'],
    cover_url: '/projects/thumbnails/hirify.svg',
    background:
      'Hirify adalah platform pengembangan karier berbasis web yang dikembangkan sebagai proyek tugas besar perangkat lunak dengan arsitektur monolitik SSR Laravel 12 dan Blade.',
    objectives: [
      'Membantu mahasiswa dan pencari kerja meningkatkan kesiapan kerja',
      'Menyediakan alur profil, CV ATS, roadmap, pelatihan, mentorship, dan job matching',
      'Mengintegrasikan autentikasi berbasis peran serta data MySQL',
    ],
    features: [
      'Manajemen profil dan generator CV berbasis ATS',
      'Career roadmap, self-assessment, pelatihan, dan mentorship',
      'Job matching serta notifikasi dalam satu platform',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori Hirify',
        image_url: '/projects/hirify.png',
      },
    ],
    project_contributors: [
      contributor(
        'sindi',
        'Sindi Rahmawati',
        '/profil-sindi.jpg',
        'Contributor',
        'Berkontribusi pada pengembangan dan dokumentasi platform Hirify.'
      ),
    ],
  },
  {
    slug: 'temukerja',
    source_url: 'https://github.com/sindirhmwti/capstone-project',
    title: 'Temukerja — Pencocokan Pekerja & Klien',
    summary:
      'Sistem informasi untuk PT Shaka Abadi Nusantara yang mempertemukan klien dengan calon ART, baby sitter, dan perawat lansia, lengkap dengan rekomendasi cosine similarity.',
    category: 'Web Application',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Laravel 12', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL', 'Cosine Similarity'],
    cover_url: '/projects/thumbnails/temukerja.svg',
    background:
      'Temukerja adalah proyek capstone Program Studi S1 Sistem Informasi untuk sebuah penyalur ART, baby sitter, dan perawat lansia. Sistem mengelola tiga peran: admin, klien, dan pekerja.',
    objectives: [
      'Mempertemukan kebutuhan klien dengan calon pekerja yang sesuai',
      'Mengelola verifikasi dan status ketersediaan pekerja',
      'Memberikan rekomendasi pekerja menggunakan algoritma cosine similarity',
    ],
    features: [
      'Autentikasi session Laravel dengan hak akses per peran',
      'Manajemen data pekerja, klien, dan proses rekrutmen',
      'Rekomendasi pekerja berbasis cosine similarity',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Visual hero Temukerja',
        image_url: '/projects/temukerja.webp',
      },
    ],
    project_contributors: [
      contributor(
        'sindi',
        'Sindi Rahmawati',
        '/profil-sindi.jpg',
        'Contributor',
        'Berkontribusi pada pengembangan sistem informasi Temukerja.'
      ),
    ],
  },
  {
    slug: 'sindi-ui-lanjut-events',
    source_url: 'https://github.com/sindirhmwti/uilanjutsindi',
    title: 'Aplikasi Manajemen Acara — UI Lanjut',
    summary:
      'Aplikasi Vue 3 untuk katalog acara, detail dan kategori, registrasi peserta, tiket, dashboard penyelenggara, serta pengelolaan acara.',
    category: 'Event Management',
    status: 'completed',
    featured: false,
    year: 2026,
    technologies: ['Vue 3', 'Vite', 'Vue Router', 'JavaScript', 'CSS'],
    cover_url: '/projects/thumbnails/sindi-ui-lanjut-events.svg',
    background:
      'Proyek praktikum UI Lanjut ini memiliki dua area utama: layout publik untuk peserta dan layout dashboard untuk penyelenggara acara.',
    objectives: [
      'Menyediakan pengalaman menjelajah dan mendaftar acara yang jelas',
      'Menampilkan tiket dan riwayat acara peserta',
      'Membantu penyelenggara mengelola acara melalui dashboard',
    ],
    features: [
      'Beranda, tentang, jelajah acara, kategori, dan kontak',
      'Registrasi acara, ringkasan, tiket, dan acara saya',
      'Dashboard penyelenggara untuk membuat dan mengelola acara',
    ],
    audience: null,
    scope: null,
    timeline: null,
    problem: null,
    solution: null,
    process: [],
    results: [],
    learnings: [],
    gallery: [
      {
        title: 'Preview repositori aplikasi acara Sindi',
        image_url: '/projects/sindi-ui-lanjut-events.png',
      },
    ],
    project_contributors: [
      contributor(
        'sindi',
        'Sindi Rahmawati',
        '/profil-sindi.jpg',
        'UI/UX Designer',
        'Merancang antarmuka dan mengembangkan aplikasi manajemen acara.'
      ),
    ],
  },
]
