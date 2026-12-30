import { describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { createPortfolioApi } from '../src/services/portfolioApi'
import {
  fetchAllData,
  fetchMemberData,
  fetchProjectData,
  loadLocalData,
  removeContentEntry,
  saveContentEntry,
} from '../src/services/portfolioData'
import { getLocalMemberBySlug } from '../src/data/mockPortfolio'
import { usePortfolioData } from '../src/composables/usePortfolioData'

function jsonResponse(body, init = {}) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: () => Promise.resolve(body),
  }
}

const API_BASE = 'https://demo.mockapi.io/api/v1'

describe('Data layer: local fixtures and API mode (#21/#22)', () => {
  it('loadLocalData mengembalikan data penuh untuk anggota, proyek, dan kontak', () => {
    const data = loadLocalData()

    expect(data.members).toHaveLength(6)
    expect(data.projects.length).toBeGreaterThanOrEqual(3)
    expect(data.contacts).toHaveLength(6)

    const adam = data.members.find((member) => member.slug === 'adam')
    expect(adam.bio).toBeTruthy()
    expect(adam.public_links.length).toBeGreaterThan(0)
    expect(adam.portfolio_items.length).toBeGreaterThan(0)

    const project = data.projects.find((item) => item.slug === 'commonground-portal')
    expect(project.objectives.length).toBeGreaterThan(0)
    expect(project.project_contributors.length).toBeGreaterThan(0)
  })

  it('fetchAllData melempar ApiError not_configured saat client belum dikonfigurasi', async () => {
    const client = createPortfolioApi({ baseUrl: '' })
    await expect(fetchAllData(client)).rejects.toMatchObject({
      name: 'ApiError',
      code: 'not_configured',
    })
  })

  it('fetchAllData mengambil dan memetakan members, projects, dan contacts dari API', async () => {
    const fetchImpl = vi.fn((url) => {
      if (url.endsWith('/members')) {
        return Promise.resolve(
          jsonResponse([
            {
              slug: 'api-guest',
              name: 'API Guest',
              role: 'Project Manager',
              skills: ['Scrum'],
              public_links: [{ label: 'GitHub', url: 'https://github.com/a' }],
              portfolio_items: [
                { title: 'B', sort_order: 2 },
                { title: 'A', sort_order: 1 },
              ],
            },
          ])
        )
      }
      if (url.endsWith('/projects')) {
        return Promise.resolve(
          jsonResponse([
            {
              slug: 'cg',
              title: 'CG',
              technologies: ['Vue'],
              objectives: ['o'],
              features: ['f'],
              gallery: [],
              project_contributors: [],
            },
          ])
        )
      }
      return Promise.resolve(jsonResponse([]))
    })
    const client = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const data = await fetchAllData(client)

    expect(data.members[0].portfolio_items.map((item) => item.title)).toEqual(['A', 'B'])
    expect(data.projects[0].technologies).toEqual(['Vue'])
    expect(data.contacts[0]).toMatchObject({ slug: 'api-guest', role: 'Project Manager' })
    expect(data.contacts[0].public_links).toEqual([])
  })

  it('menggunakan tautan publik yang diinventarisasi walaupun API mengirim kontak lain', async () => {
    const client = {
      listMembers: async () => [
        {
          slug: 'adam',
          name: 'Nama dari API',
          public_links: [{ label: 'Email', url: 'mailto:unverified@example.com' }],
        },
      ],
      listProjects: async () => [],
    }

    const data = await fetchAllData(client)
    expect(data.members[0].name).toBe('Nama dari API')
    const approvedLinks = getLocalMemberBySlug('adam').public_links
    expect(approvedLinks.map(({ label }) => label)).toEqual(['GitHub', 'LinkedIn', 'Email'])
    expect(data.members[0].public_links).toEqual(approvedLinks)
    expect(data.contacts[0].public_links).toEqual(approvedLinks)
  })

  it('mempertahankan detail lama saat katalog memuat perubahan editor', async () => {
    const client = {
      listMembers: async () => [
        { slug: 'adam', id: '1', name: 'Nama baru', role: 'Peran baru', content_edited: true },
      ],
      listProjects: async () => [
        {
          slug: 'commonground-portal',
          id: '2',
          title: 'Judul baru',
          summary: 'Ringkasan baru',
          content_edited: true,
          source_url: 'javascript:alert(1)',
        },
        { slug: 'siris-capstone-42', title: 'SIRIS', status: 'archived' },
      ],
    }
    const { members } = await fetchMemberData(client)
    expect(members[0]).toMatchObject({ name: 'Nama baru', role: 'Peran baru' })
    expect(members[0].portfolio_items.length).toBeGreaterThan(0)
    expect(members[0].public_links).toEqual(getLocalMemberBySlug('adam').public_links)

    const { projects } = await fetchProjectData(client)
    expect(projects.find(({ slug }) => slug === 'siris-capstone-42')).toBeUndefined()
    const project = projects.find(({ slug }) => slug === 'commonground-portal')
    expect(project).toMatchObject({
      title: 'Judul baru',
      summary: 'Ringkasan baru',
      source_url: null,
    })
    expect(project.gallery.length).toBeGreaterThan(0)
  })

  it('menggunakan ID untuk mutasi dan menyembunyikan proyek fixture yang dihapus', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse([]))
    const client = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const profile = { slug: 'anggota-baru', name: 'Anggota baru' }
    await saveContentEntry(client, 'members', null, profile)
    expect(fetchImpl).toHaveBeenCalledWith(
      `${API_BASE}/members`,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ ...profile, content_edited: true }),
      })
    )

    await saveContentEntry(client, 'members', { id: '7' }, profile)
    expect(fetchImpl).toHaveBeenCalledWith(
      `${API_BASE}/members/7`,
      expect.objectContaining({ method: 'PATCH' })
    )
    await removeContentEntry(client, 'members', { ...profile, id: '7' })
    expect(fetchImpl).toHaveBeenCalledWith(
      `${API_BASE}/members/7`,
      expect.objectContaining({ method: 'DELETE' })
    )

    await removeContentEntry(client, 'projects', { slug: 'siris-capstone-42', title: 'SIRIS' })
    expect(fetchImpl).toHaveBeenCalledWith(
      `${API_BASE}/projects`,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ slug: 'siris-capstone-42', title: 'SIRIS', status: 'archived' }),
      })
    )
    await expect(
      saveContentEntry(client, 'projects', null, { slug: 'siris-capstone-42' })
    ).rejects.toMatchObject({ code: 'duplicate_slug' })
  })

  it('usePortfolioData tanpa API memakai fixture lokal', () => {
    const state = usePortfolioData()
    expect(state.status.value).toBe('ready')
    expect(state.source.value).toBe('local')
    expect(state.data.value.members).toHaveLength(6)
  })

  it('usePortfolioData dalam mode API menampilkan loading lalu data siap', async () => {
    const fetchImpl = vi.fn((url) => {
      if (url.endsWith('/members')) {
        return Promise.resolve(
          jsonResponse([{ slug: 'adam', name: 'Adam', role: 'PM', skills: [] }])
        )
      }
      if (url.endsWith('/projects')) return Promise.resolve(jsonResponse([]))
      return Promise.resolve(jsonResponse([]))
    })
    const client = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const state = usePortfolioData({ apiClient: client })

    expect(state.status.value).toBe('loading')
    await flushPromises()
    expect(state.status.value).toBe('ready')
    expect(state.source.value).toBe('api')
    expect(state.data.value.members).toHaveLength(1)
  })

  it('usePortfolioData menampilkan error lalu retry bisa mengganti dengan data baru', async () => {
    let calls = 0
    const fetchImpl = vi.fn().mockImplementation((url) => {
      calls += 1
      if (calls === 1) return Promise.reject(new Error('offline'))
      if (url.endsWith('/members')) {
        return Promise.resolve(
          jsonResponse([{ slug: 'adam', name: 'Adam', role: 'PM', skills: [] }])
        )
      }
      if (url.endsWith('/projects')) return Promise.resolve(jsonResponse([]))
      return Promise.resolve(jsonResponse([]))
    })
    const client = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const state = usePortfolioData({ apiClient: client })
    await flushPromises()

    expect(state.status.value).toBe('error')
    expect(state.error.value).not.toBeNull()

    state.retry()
    expect(state.status.value).toBe('loading')
    await flushPromises()
    expect(state.status.value).toBe('ready')
    expect(state.data.value.members).toHaveLength(1)
  })

  it('usePortfolioData mempertahankan katalog lokal saat API mengembalikan array kosong', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse([]))
    const client = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const state = usePortfolioData({ apiClient: client })
    await flushPromises()

    expect(state.status.value).toBe('ready')
    expect(state.data.value.members).toEqual([])
    expect(state.data.value.projects.length).toBeGreaterThanOrEqual(18)
    expect(state.data.value.contacts).toEqual([])
  })
})
