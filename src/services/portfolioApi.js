import { normalizeProjectLeads, TEAM_PROJECT_SLUG } from '../data/projectLeads'
import { isContentEditorApiAllowed } from '../data/contentEditor'

const DEFAULT_TIMEOUT_MS = 8000
const CONTACT_MOCK_API = 'https://6b34fae349844334f9c2ed85.mockapi.io'
const CONTACT_MESSAGE_RESOURCE = 'message'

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

function asRecords(value) {
  return asArray(value).filter(isRecord)
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function parseMaybeJson(value, fallback) {
  if (value === null || value === undefined) return fallback
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (!trimmed) return fallback
    try {
      return JSON.parse(trimmed)
    } catch {
      return fallback
    }
  }
  return value
}

function asBoolean(value) {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string') return value.trim().toLowerCase() === 'true'
  return false
}

function asNullableString(value) {
  if (value === null || value === undefined) return null
  const trimmed = String(value).trim()
  return trimmed ? trimmed : null
}

function normalizeMember(member) {
  const skills = asArray(parseMaybeJson(member?.skills, []))
  const public_links = asRecords(parseMaybeJson(member?.public_links, []))
  const hobbies = asArray(parseMaybeJson(member?.hobbies, []))
  const rawItems = parseMaybeJson(member?.portfolio_items, [])
  const portfolio_items = asRecords(rawItems)
    .map((item) => ({
      ...item,
      technologies: asArray(parseMaybeJson(item?.technologies, [])),
    }))
    .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
  return {
    ...member,
    slug: member.slug.trim(),
    name: asNullableString(member.name) ?? member.slug.trim(),
    photo_url: asNullableString(member?.photo_url),
    preferred_name: asNullableString(member?.preferred_name),
    personality: asNullableString(member?.personality),
    experience: asNullableString(member?.experience),
    favorites: asNullableString(member?.favorites),
    fun_fact: asNullableString(member?.fun_fact),
    quote: asNullableString(member?.quote),
    hobbies,
    skills,
    public_links,
    portfolio_items,
  }
}

function normalizeProject(project) {
  const slug = project.slug.trim()
  const leads = normalizeProjectLeads(parseMaybeJson(project.projectsLead, undefined))
  return {
    ...project,
    slug,
    title: asNullableString(project.title) ?? project.slug.trim(),
    category: asNullableString(project.category),
    cover_url: asNullableString(project.cover_url),
    featured: asBoolean(parseMaybeJson(project.featured, project.featured)),
    year: project?.year ?? null,
    audience: asNullableString(project?.audience),
    scope: asNullableString(project?.scope),
    timeline: asNullableString(project?.timeline),
    problem: asNullableString(project?.problem),
    solution: asNullableString(project?.solution),
    technologies: asArray(parseMaybeJson(project?.technologies, [])),
    objectives: asArray(parseMaybeJson(project?.objectives, [])),
    features: asArray(parseMaybeJson(project?.features, [])),
    process: asArray(parseMaybeJson(project?.process, [])),
    results: asArray(parseMaybeJson(project?.results, [])),
    learnings: asArray(parseMaybeJson(project?.learnings, [])),
    gallery: asRecords(parseMaybeJson(project?.gallery, [])),
    projectsLead: slug === TEAM_PROJECT_SLUG ? leads : leads?.slice(0, 1),
    project_contributors: asRecords(parseMaybeJson(project?.project_contributors, [])).map(
      (entry) => {
        const members = parseMaybeJson(entry.members, null)
        return { ...entry, members: isRecord(members) ? members : null }
      }
    ),
  }
}

async function request(url, { fetchImpl, timeoutMs, headers, body, method, readJson, redirect }) {
  if (typeof fetchImpl !== 'function') {
    throw new ApiError('Fetch tidak tersedia pada environment ini.', { code: 'fetch_unavailable' })
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetchImpl(url, {
      headers,
      body,
      method,
      redirect,
      signal: controller.signal,
    })
    if (!response?.ok) {
      throw new ApiError(`Request gagal (${response?.status ?? 'unknown'}).`, {
        status: response?.status ?? 0,
        code: 'http_error',
      })
    }

    if (
      headers?.Accept === 'application/json' &&
      response.headers?.get('content-type')?.includes('text/html')
    ) {
      throw new ApiError('Endpoint API mengembalikan halaman HTML.', { code: 'invalid_response' })
    }

    if (!readJson) return
    return response.status === 204 ? [] : await response.json()
  } catch (error) {
    if (error instanceof ApiError) throw error
    if (controller.signal.aborted) {
      throw new ApiError(`Request melebihi batas ${timeoutMs} ms.`, {
        code: 'timeout',
        cause: error,
      })
    }
    if (error instanceof SyntaxError) {
      throw new ApiError('Respons API bukan JSON yang valid.', {
        code: 'invalid_response',
        cause: error,
      })
    }
    throw new ApiError('Gagal menghubungi API.', { code: 'network', cause: error })
  } finally {
    clearTimeout(timeoutId)
  }
}

export function getContactEndpoint(env = import.meta.env) {
  const endpoint = String(env.VITE_CONTACT_ENDPOINT ?? '').trim()
  const useMockApiRoot = normalizeBaseUrl(endpoint) === CONTACT_MOCK_API
  if (endpoint && !useMockApiRoot) return endpoint

  const resource = String(env.VITE_CONTACT_RESOURCE ?? CONTACT_MESSAGE_RESOURCE)
    .trim()
    .replace(/^\/+|\/+$/g, '')
  if (!resource && useMockApiRoot) return `${CONTACT_MOCK_API}/${CONTACT_MESSAGE_RESOURCE}`
  if (!/^[\w-]+(?:\/[\w-]+)*$/.test(resource)) return ''
  return `${CONTACT_MOCK_API}/${resource}`
}

export function submitContactMessage(endpoint, payload) {
  const body =
    normalizeBaseUrl(endpoint) === `${CONTACT_MOCK_API}/${CONTACT_MESSAGE_RESOURCE}`
      ? { ...payload, your_message: payload.message }
      : payload
  return request(endpoint, {
    fetchImpl: globalThis.fetch,
    timeoutMs: DEFAULT_TIMEOUT_MS,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })
}

/**
 * MockAPI client for the approved provider (Sprint 2, #4/#21).
 * The base URL is supplied through VITE_API_BASE_URL. No request is made
 * until the provider's URL is configured, so local fixtures keep working.
 */
export function createPortfolioApi({
  baseUrl = import.meta.env?.VITE_API_BASE_URL,
  fetchImpl = globalThis.fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
} = {}) {
  const configuredBaseUrl = typeof baseUrl === 'string' ? normalizeBaseUrl(baseUrl.trim()) : ''

  function resourceUrl(path) {
    if (!configuredBaseUrl) {
      throw new ApiError('API base URL belum dikonfigurasi (VITE_API_BASE_URL).', {
        code: 'not_configured',
      })
    }
    return `${configuredBaseUrl}${path}`
  }

  async function list(path, normalize) {
    const data = await request(resourceUrl(path), {
      fetchImpl,
      timeoutMs,
      headers: { Accept: 'application/json' },
      readJson: true,
    })
    if (
      !Array.isArray(data) ||
      data.some((item) => !isRecord(item) || typeof item.slug !== 'string' || !item.slug.trim())
    ) {
      throw new ApiError('Format daftar dari API tidak valid.', { code: 'invalid_response' })
    }
    return data.map(normalize)
  }

  async function get(path, slug, normalize) {
    const normalized = typeof slug === 'string' ? slug.trim() : ''
    if (!normalized) return null
    try {
      const records = await list(`${path}?slug=${encodeURIComponent(normalized)}`, normalize)
      return records.find((item) => item.slug === normalized) ?? null
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null
      throw error
    }
  }

  const listMembers = () => list('/members', normalizeMember)
  const listProjects = () => list('/projects', normalizeProject)

  function write(resource, method, id, payload) {
    if (resource !== 'members' && resource !== 'projects') {
      throw new ApiError('Resource portofolio tidak dikenal.', { code: 'invalid_resource' })
    }
    if (!isContentEditorApiAllowed(configuredBaseUrl)) {
      throw new ApiError('Perubahan katalog memerlukan API khusus testing.', {
        code: 'write_not_allowed',
      })
    }
    const recordPath = id == null ? '' : `/${encodeURIComponent(id)}`
    return request(resourceUrl(`/${resource}${recordPath}`), {
      fetchImpl,
      timeoutMs,
      method,
      redirect: 'error',
      headers: {
        Accept: 'application/json',
        ...(payload ? { 'Content-Type': 'application/json' } : {}),
      },
      body: payload ? JSON.stringify(payload) : undefined,
    })
  }

  return {
    isConfigured: () => Boolean(configuredBaseUrl),
    listMembers,
    getMember: (slug) => get('/members', slug, normalizeMember),
    listProjects,
    getProject: (slug) => get('/projects', slug, normalizeProject),
    createEntry: (resource, payload) => write(resource, 'POST', null, payload),
    updateEntry: (resource, id, payload) => write(resource, 'PUT', id, payload),
    deleteEntry: (resource, id) => write(resource, 'DELETE', id),
    async listContacts() {
      return (await listMembers()).map(toMemberContact)
    },
  }
}

export function toMemberContact({ slug, name, role, public_links }) {
  return { slug, name, role, public_links: asRecords(public_links) }
}
