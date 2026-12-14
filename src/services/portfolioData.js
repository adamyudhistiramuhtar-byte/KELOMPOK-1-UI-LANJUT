import { ApiError, createPortfolioApi } from './portfolioApi'
import {
  getLocalMemberBySlug,
  getLocalMemberContacts,
  getLocalMembers,
  getLocalProjects,
  getLocalProjectBySlug,
} from '../data/mockPortfolio'

let apiClient = null

export function getApiClient() {
  if (!apiClient) {
    apiClient = createPortfolioApi({ baseUrl: import.meta.env?.VITE_API_BASE_URL })
  }
  return apiClient
}

export function isApiConfigured() {
  return getApiClient().isConfigured()
}

export function loadLocalData() {
  const members = getLocalMembers()
    .map((member) => getLocalMemberBySlug(member.slug))
    .filter(Boolean)
  const projects = getLocalProjects()
    .map((project) => getLocalProjectBySlug(project.slug))
    .filter(Boolean)
  return {
    members,
    projects,
    contacts: getLocalMemberContacts(),
  }
}

export async function fetchAllData(client = getApiClient()) {
  if (typeof client?.isConfigured === 'function' && !client.isConfigured()) {
    throw new ApiError('API base URL belum dikonfigurasi (VITE_API_BASE_URL).', {
      status: 0,
      code: 'not_configured',
    })
  }
  if (typeof client?.listMembers !== 'function') {
    throw new ApiError('Client API tidak tersedia.', { status: 0, code: 'client_unavailable' })
  }
  const [members, projects] = await Promise.all([client.listMembers(), client.listProjects()])
  const contacts = members.map((member) => ({
    slug: member.slug,
    name: member.name,
    role: member.role,
    public_links: Array.isArray(member?.public_links) ? member.public_links : [],
  }))
  return { members, projects, contacts }
}
