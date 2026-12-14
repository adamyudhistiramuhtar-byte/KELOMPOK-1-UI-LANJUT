const DEFAULT_TIMEOUT_MS = 8000

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'request_failed', cause } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    if (cause) this.cause = cause
  }
}

function normalizeBaseUrl(baseUrl) {
  return String(baseUrl).replace(/\/+$/, '')
}

function asArray(value) {
  return Array.isArray(value) ? value : []
}

function normalizeMember(member) {
  return {
    ...member,
    skills: asArray(member?.skills),
    public_links: asArray(member?.public_links),
    portfolio_items: asArray(member?.portfolio_items)
      .map((item) => ({ ...item, technologies: asArray(item?.technologies) }))
      .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)),
  }
}

function normalizeProject(project) {
  return {
    ...project,
    technologies: asArray(project?.technologies),
    objectives: asArray(project?.objectives),
    features: asArray(project?.features),
    gallery: asArray(project?.gallery),
    project_contributors: asArray(project?.project_contributors),
  }
}

/**
 * MockAPI client for the approved provider (Sprint 2, #4/#21).
 * The base URL is supplied through VITE_API_BASE_URL. No request is made
 * until the providers' URL is configured, so local fixtures keep working.
 */
export function createPortfolioApi({
  baseUrl = import.meta.env?.VITE_API_BASE_URL,
  fetchImpl = globalThis.fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
} = {}) {
  const configuredBaseUrl = typeof baseUrl === 'string' ? baseUrl.trim() : ''

  async function request(path, { signal } = {}) {
    if (!configuredBaseUrl) {
      throw new ApiError('API base URL belum dikonfigurasi (VITE_API_BASE_URL).', {
        status: 0,
        code: 'not_configured',
      })
    }
    if (typeof fetchImpl !== 'function') {
      throw new ApiError('Fetch tidak tersedia pada environment ini.', {
        status: 0,
        code: 'fetch_unavailable',
      })
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs)
    const onAbort = () => controller.abort()
    if (signal) signal.addEventListener('abort', onAbort)

    try {
      const response = await fetchImpl(`${normalizeBaseUrl(configuredBaseUrl)}${path}`, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      })

      if (!response || !response.ok) {
        throw new ApiError(`Request gagal (${response?.status ?? 'unknown'}).`, {
          status: response?.status ?? 0,
          code: 'http_error',
        })
      }

      return await response.json()
    } catch (error) {
      if (error instanceof ApiError) throw error
      if (error?.name === 'AbortError') {
        throw new ApiError(`Request melebihi batas ${timeoutMs} ms.`, {
          status: 0,
          code: 'timeout',
        })
      }
      throw new ApiError('Gagal menghubungi API.', {
        status: 0,
        code: 'network',
        cause: error,
      })
    } finally {
      clearTimeout(timeoutId)
      if (signal) signal.removeEventListener('abort', onAbort)
    }
  }

  return {
    isConfigured: () => Boolean(configuredBaseUrl),
    async listMembers() {
      const data = await request('/members')
      return asArray(data).map(normalizeMember)
    },
    async getMember(slug) {
      const normalized = typeof slug === 'string' ? slug.trim() : ''
      if (!normalized) return null
      try {
        const data = await request(`/members?slug=${encodeURIComponent(normalized)}`)
        const found = asArray(data)[0]
        return found ? normalizeMember(found) : null
      } catch (error) {
        // Kontrak: slug yang tidak ditemukan pada endpoint detail mengembalikan null.
        if (error instanceof ApiError && error.status === 404) return null
        throw error
      }
    },
    async listProjects() {
      const data = await request('/projects')
      return asArray(data).map(normalizeProject)
    },
    async getProject(slug) {
      const normalized = typeof slug === 'string' ? slug.trim() : ''
      if (!normalized) return null
      try {
        const data = await request(`/projects?slug=${encodeURIComponent(normalized)}`)
        const found = asArray(data)[0]
        return found ? normalizeProject(found) : null
      } catch (error) {
        // Kontrak: slug yang tidak ditemukan pada endpoint detail mengembalikan null.
        if (error instanceof ApiError && error.status === 404) return null
        throw error
      }
    },
    async listContacts() {
      const data = await request('/contacts')
      return asArray(data).map((contact) => ({
        ...contact,
        public_links: asArray(contact?.public_links),
      }))
    },
  }
}
