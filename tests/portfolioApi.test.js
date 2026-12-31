import { afterEach, describe, expect, it, vi } from 'vitest'
import { isContentEditorApiAllowed, isContentEditorEnabled } from '../src/data/contentEditor'
import { ApiError, createPortfolioApi } from '../src/services/portfolioApi'

function jsonResponse(body, init = {}) {
  return {
    ok: init.ok ?? true,
    status: init.status ?? 200,
    json: () => Promise.resolve(body),
  }
}

describe('MockAPI client (#4/#21)', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('melempar not_configured saat VITE_API_BASE_URL kosong', async () => {
    const api = createPortfolioApi({ baseUrl: '' })
    await expect(api.listMembers()).rejects.toMatchObject({
      name: 'ApiError',
      code: 'not_configured',
    })
    expect(api.isConfigured()).toBe(false)
  })

  it('membatasi editor ke loopback walaupun build hosted mengaktifkan flag editor', () => {
    const env = { VITE_ENABLE_CONTENT_EDITOR: 'true' }
    expect(isContentEditorEnabled(env, '127.0.0.1')).toBe(true)
    expect(isContentEditorEnabled(env, 'kelompok-1-ui-lanjut.netlify.app')).toBe(false)
    expect(isContentEditorApiAllowed('https://demo.mockapi.io/api/v1')).toBe(true)
    expect(isContentEditorApiAllowed('http://127.0.0.1:4191')).toBe(true)
    expect(isContentEditorApiAllowed('http://demo.mockapi.io')).toBe(false)
  })

  it('tetap mengizinkan GET katalog produksi dan mencegah mutasi dari klien editor', async () => {
    const baseUrl = 'https://6b1fcf2d1cafc5cf6f042acb.mockapi.io'
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse([]))
    const api = createPortfolioApi({ baseUrl, fetchImpl })
    const writeNotAllowed = expect.objectContaining({ code: 'write_not_allowed' })

    await expect(api.listMembers()).resolves.toEqual([])
    expect(() => api.createEntry('members', {})).toThrow(writeNotAllowed)
    expect(() => api.updateEntry('projects', '1', {})).toThrow(writeNotAllowed)
    expect(() => api.deleteEntry('members', '1')).toThrow(writeNotAllowed)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('mengirim perubahan ke API testing tanpa mengikuti redirect', async () => {
    const baseUrl = 'https://demo.mockapi.io/api/v1'
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ id: '1' }))
    const api = createPortfolioApi({ baseUrl, fetchImpl })

    await api.createEntry('members', { name: 'Anggota Uji' })
    expect(fetchImpl).toHaveBeenCalledWith(
      `${baseUrl}/members`,
      expect.objectContaining({ method: 'POST', redirect: 'error' })
    )
  })

  it('mengambil dan menormalkan daftar member', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse([
        {
          slug: 'adam',
          name: 'Adam',
          skills: ['Scrum'],
          public_links: [{ label: 'GitHub', url: 'https://github.com/a' }],
          portfolio_items: [
            { title: 'B', sort_order: 2 },
            { title: 'A', sort_order: 1 },
          ],
        },
      ])
    )

    const api = createPortfolioApi({ baseUrl: 'https://demo.mockapi.io/api/v1/', fetchImpl })
    const members = await api.listMembers()

    expect(fetchImpl).toHaveBeenCalledWith(
      'https://demo.mockapi.io/api/v1/members',
      expect.objectContaining({ headers: { Accept: 'application/json' } })
    )
    expect(members).toHaveLength(1)
    expect(members[0].skills).toEqual(['Scrum'])
    expect(members[0].portfolio_items.map((item) => item.title)).toEqual(['A', 'B'])
  })

  it('mengembalikan null untuk slug yang tidak ditemukan', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse([]))
    const api = createPortfolioApi({ baseUrl: 'https://demo.mockapi.io/api/v1', fetchImpl })

    await expect(api.getMember('missing')).resolves.toBeNull()
    expect(fetchImpl).toHaveBeenCalledWith(
      'https://demo.mockapi.io/api/v1/members?slug=missing',
      expect.any(Object)
    )
  })

  it('menormalkan detail project dan kontributor', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(
      jsonResponse([
        {
          slug: 'cg',
          title: 'CG',
          technologies: ['Vue'],
          objectives: ['x'],
          features: ['y'],
          gallery: [],
          project_contributors: [{ role: 'Frontend', members: { slug: 'alexius' } }],
        },
      ])
    )
    const api = createPortfolioApi({ baseUrl: 'https://demo.mockapi.io/api/v1', fetchImpl })

    const project = await api.getProject('cg')
    expect(project.title).toBe('CG')
    expect(project.project_contributors).toHaveLength(1)
  })

  it('melempar ApiError dengan status pada respons HTTP error', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({}, { ok: false, status: 500 }))
    const api = createPortfolioApi({ baseUrl: 'https://demo.mockapi.io/api/v1', fetchImpl })

    await expect(api.listProjects()).rejects.toMatchObject({
      name: 'ApiError',
      code: 'http_error',
      status: 500,
    })
  })

  it('melempar ApiError network saat fetch gagal', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'))
    const api = createPortfolioApi({ baseUrl: 'https://demo.mockapi.io/api/v1', fetchImpl })

    await expect(api.listContacts()).rejects.toMatchObject({ code: 'network' })
  })

  it('melempar ApiError timeout saat request melewati batas', async () => {
    vi.useFakeTimers()
    const fetchImpl = vi.fn(
      (_url, { signal }) =>
        new Promise((_resolve, reject) => {
          signal.addEventListener('abort', () => {
            const error = new Error('aborted')
            error.name = 'AbortError'
            reject(error)
          })
        })
    )
    const api = createPortfolioApi({
      baseUrl: 'https://demo.mockapi.io/api/v1',
      fetchImpl,
      timeoutMs: 50,
    })

    const pending = api.listMembers()
    const assertion = expect(pending).rejects.toMatchObject({ code: 'timeout' })
    await vi.advanceTimersByTimeAsync(60)
    await assertion
  })

  it('mengembalikan array kosong sebagai state empty', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse([]))
    const api = createPortfolioApi({ baseUrl: 'https://demo.mockapi.io/api/v1', fetchImpl })
    await expect(api.listProjects()).resolves.toEqual([])
  })

  it('ApiError membawa konteks status dan code', () => {
    const error = new ApiError('x', { status: 404, code: 'http_error' })
    expect(error).toBeInstanceOf(Error)
    expect(error.status).toBe(404)
    expect(error.code).toBe('http_error')
  })
})
