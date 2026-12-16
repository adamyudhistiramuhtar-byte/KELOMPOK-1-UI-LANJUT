import { describe, expect, it, vi } from 'vitest'
import { createPortfolioApi } from '../src/services/portfolioApi'

function jsonResponse(body, init = {}) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: () => Promise.resolve(body),
  }
}

const API_BASE = 'https://demo.mockapi.io/api/v1'

describe('Normalisasi payload kompleks (members & projects)', () => {
  it('mempertahankan JSON native dan mem-parsing JSON string dengan aman', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse([
        {
          slug: 'adam',
          name: 'Adam',
          preferred_name: 'Adam',
          personality: null,
          hobbies: '["reading","coffee"]',
          favorites: null,
          fun_fact: null,
          quote: null,
          skills: ['Scrum'],
          public_links: '[{"label":"GitHub","url":"https://github.com/a"}]',
          portfolio_items:
            '[{"title":"B","sort_order":2,"technologies":"[\\"Vue\\"]"},{"title":"A","sort_order":1}]',
        },
      ])
    )
    const api = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const [member] = await api.listMembers()

    expect(member.hobbies).toEqual(['reading', 'coffee'])
    expect(member.skills).toEqual(['Scrum'])
    expect(member.public_links).toEqual([{ label: 'GitHub', url: 'https://github.com/a' }])
    expect(member.portfolio_items.map((item) => item.title)).toEqual(['A', 'B'])
    expect(member.portfolio_items[1].technologies).toEqual(['Vue'])
    expect(member.preferred_name).toBe('Adam')
    expect(member.personality).toBeNull()
  })

  it('menggunakan fallback array kosong untuk JSON invalid', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse([
        {
          slug: 'x',
          skills: '{not valid json',
          public_links: 'nope',
          portfolio_items: 'also not json',
        },
      ])
    )
    const api = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const [member] = await api.listMembers()

    expect(member.skills).toEqual([])
    expect(member.public_links).toEqual([])
    expect(member.portfolio_items).toEqual([])
  })

  it('menormalkan field project baru termasuk featured boolean dan string', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse([
        {
          slug: 'cg',
          title: 'CG',
          featured: 'true',
          year: null,
          technologies: '["Vue 3"]',
          objectives: ['o'],
          features: ['f'],
          process: [],
          results: [],
          learnings: [],
          gallery: [],
          project_contributors: [],
        },
      ])
    )
    const api = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })
    const project = await api.getProject('cg')

    expect(project.featured).toBe(true)
    expect(project.technologies).toEqual(['Vue 3'])
    expect(project.year).toBeNull()
    expect(project.process).toEqual([])
    expect(project.results).toEqual([])
    expect(project.learnings).toEqual([])
  })

  it('mengambil detail member/project melalui query slug', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse([]))
    const api = createPortfolioApi({ baseUrl: API_BASE, fetchImpl })

    await api.getMember('adam')
    expect(fetchImpl).toHaveBeenCalledWith(`${API_BASE}/members?slug=adam`, expect.any(Object))

    await api.getProject('campus-notes')
    expect(fetchImpl).toHaveBeenCalledWith(
      `${API_BASE}/projects?slug=campus-notes`,
      expect.any(Object)
    )
  })
})
