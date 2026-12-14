import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import { createAppRouter } from '../src/router'
import ProjectsView from '../src/views/ProjectsView.vue'
import ProjectView from '../src/views/ProjectView.vue'
import ContactView from '../src/views/ContactView.vue'

const API_BASE_URL = 'https://demo.mockapi.io/api/v1'

function jsonResponse(body, init = {}) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: () => Promise.resolve(body),
  }
}

const projectsFixture = [
  {
    id: '1',
    slug: 'commonground-portal',
    title: 'CommonGround Team Portfolio',
    summary: 'Website portofolio kolaboratif.',
    category: 'Web Application',
    status: 'in_progress',
    technologies: ['Vue 3'],
    cover_url: null,
    background: 'Ruang publik CommonGround.',
    objectives: ['Menyajikan direktori anggota'],
    features: ['Enam rute SPA'],
    gallery: [],
    project_contributors: [
      {
        role: 'Frontend',
        contribution: 'Membangun SPA shell.',
        members: { slug: 'alexius', name: 'Alexius Prasta Nugraha', photo_url: null },
      },
    ],
  },
  {
    id: '2',
    slug: 'campus-notes',
    title: 'Campus Notes Editorial Hub',
    summary: 'Aplikasi catatan kuliah.',
    category: 'Productivity',
    status: 'completed',
    technologies: ['Vue 3', 'JavaScript'],
    cover_url: null,
    background: 'Catatan kuliah edisi.',
    objectives: ['Ringkasan rapi'],
    features: ['Pencarian cepat'],
    gallery: [],
    project_contributors: [],
  },
]

const contactsFixture = [
  {
    id: '1',
    slug: 'adam',
    name: 'Adam Yudhistira Muhtar',
    role: 'Project Manager',
    public_links: [{ label: 'GitHub', url: 'https://github.com/adamyudhistiramuhtar-byte' }],
  },
]

function createApiFetchMock() {
  return vi.fn(async (url) => {
    if (url.includes('/contacts')) {
      return jsonResponse(contactsFixture)
    }
    if (url.includes('/projects') && url.includes('slug=')) {
      const slug = new URLSearchParams(url.split('?')[1]).get('slug')
      const found = projectsFixture.find((project) => project.slug === slug)
      return jsonResponse(found ? [found] : [])
    }
    if (url.endsWith('/projects')) {
      return jsonResponse(projectsFixture)
    }
    return jsonResponse([])
  })
}

async function mountAt(Component, path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()
  return mount(Component, { global: { plugins: [router] } })
}

describe('API integration — halaman dengan VITE_API_BASE_URL dikonfigurasi', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_BASE_URL', API_BASE_URL)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('ProjectsView memuat proyek dari GET /projects', async () => {
    const fetchMock = createApiFetchMock()
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = await mountAt(ProjectsView, '/projects')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledWith(`${API_BASE_URL}/projects`, expect.anything())
    expect(wrapper.findAll('article.cg-card')).toHaveLength(2)
    expect(wrapper.text()).toContain('CommonGround Team Portfolio')
    expect(wrapper.text()).toContain('Campus Notes Editorial Hub')
  })

  it('ProjectsView menampilkan loading state saat request berjalan', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {}))
    )

    const wrapper = await mountAt(ProjectsView, '/projects')

    expect(wrapper.text()).toContain('Loading project data...')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(0)
  })

  it('ProjectsView menampilkan empty state saat API mengembalikan array kosong', async () => {
    const fetchMock = vi.fn(async () => jsonResponse([]))
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = await mountAt(ProjectsView, '/projects')
    await flushPromises()

    expect(wrapper.find('.cg-state-box').exists()).toBe(true)
    expect(wrapper.text()).toContain('No projects available')
    expect(fetchMock).toHaveBeenCalled()
  })

  it('ProjectsView menampilkan error state dan retry mengirim request baru', async () => {
    const fetchMock = vi.fn(async () => Promise.reject(new Error('offline')))
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = await mountAt(ProjectsView, '/projects')
    await flushPromises()

    expect(wrapper.text()).toContain('Sorry, data failed to load. Please try again.')
    expect(wrapper.find('.cg-state-box--error').exists()).toBe(true)

    await wrapper.find('.cg-state-box button').trigger('click')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('ProjectsView tetap memfilter data dari API (search, kategori, status, clear)', async () => {
    vi.stubGlobal('fetch', createApiFetchMock())

    const wrapper = await mountAt(ProjectsView, '/projects')
    await flushPromises()

    await wrapper.find('#project-search').setValue('Campus')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(1)
    expect(wrapper.text()).toContain('Campus Notes Editorial Hub')

    await wrapper.find('#project-search').setValue('')
    await wrapper.find('#project-category').setValue('Web Application')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(1)

    await wrapper.find('#project-category').setValue('')
    await wrapper.find('#project-status').setValue('completed')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(1)

    await wrapper.find('button.cg-clear-btn').trigger('click')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(2)
  })

  it('ProjectView menampilkan detail proyek dari GET /projects?slug=:slug', async () => {
    vi.stubGlobal('fetch', createApiFetchMock())

    const wrapper = await mountAt(ProjectView, '/projects/commonground-portal')
    await flushPromises()

    expect(wrapper.find('h1').text()).toBe('CommonGround Team Portfolio')
    expect(wrapper.text()).toContain('Background')
    expect(wrapper.text()).toContain('Objectives')
    expect(wrapper.text()).toContain('Key Features')
    expect(wrapper.text()).toContain('Contributors')
    expect(wrapper.find('a[href="/team/alexius"]').exists()).toBe(true)
  })

  it('ProjectView menampilkan loading state dan not-found state', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {}))
    )
    const loadingWrapper = await mountAt(ProjectView, '/projects/commonground-portal')
    expect(loadingWrapper.text()).toContain('Loading project data...')

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => jsonResponse([]))
    )
    const notFoundWrapper = await mountAt(ProjectView, '/projects/does-not-exist')
    await flushPromises()
    expect(notFoundWrapper.text()).toContain('Proyek tidak ditemukan')
  })

  it('ProjectView menampilkan error state dan retry mengambil detail kembali', async () => {
    const fetchMock = vi.fn(async () => Promise.reject(new Error('offline')))
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = await mountAt(ProjectView, '/projects/commonground-portal')
    await flushPromises()

    expect(wrapper.find('.cg-state-box--error').exists()).toBe(true)

    await wrapper.find('.cg-state-box button').trigger('click')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('ContactView memuat kontak dari GET /contacts', async () => {
    vi.stubGlobal('fetch', createApiFetchMock())

    const wrapper = await mountAt(ContactView, '/contact')
    await flushPromises()

    expect(wrapper.text()).toContain('Adam Yudhistira Muhtar')
    expect(wrapper.find('a[href="https://github.com/adamyudhistiramuhtar-byte"]').exists()).toBe(
      true
    )
  })

  it('ContactView menampilkan empty state saat kontak kosong', async () => {
    const fetchMock = vi.fn(async () => jsonResponse([]))
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = await mountAt(ContactView, '/contact')
    await flushPromises()

    expect(wrapper.find('.cg-state-box').exists()).toBe(true)
    expect(wrapper.text()).toContain('No contacts available')
  })

  it('ContactView menampilkan error state dan retry mengirim request baru', async () => {
    const fetchMock = vi.fn(async () => Promise.reject(new Error('offline')))
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = await mountAt(ContactView, '/contact')
    await flushPromises()

    expect(wrapper.find('.cg-state-box--error').exists()).toBe(true)
    await wrapper.find('.cg-state-box button').trigger('click')
    await flushPromises()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
