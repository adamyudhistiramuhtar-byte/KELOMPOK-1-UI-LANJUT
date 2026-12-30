import { describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { createPortfolioApi } from '../src/services/portfolioApi'
import { fetchAllData, loadLocalData } from '../src/services/portfolioData'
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
    const approvedLinks = [{ label: 'GitHub', url: 'https://github.com/adamyudhistiramuhtar-byte' }]
    expect(data.members[0].public_links).toEqual(approvedLinks)
    expect(data.contacts[0].public_links).toEqual(approvedLinks)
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
