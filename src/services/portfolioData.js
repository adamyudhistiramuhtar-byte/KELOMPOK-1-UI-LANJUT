import { ApiError, createPortfolioApi } from './portfolioApi'
import {
  LOCAL_MEMBER_PHOTOS,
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
  const [rawMembers, rawProjects] = await Promise.all([client.listMembers(), client.listProjects()])
  const localProfiles = new Map(getLocalMembers().map((member) => [member.slug, member]))
  const members = rawMembers.map((member) => {
    const local = localProfiles.get(member?.slug)
    return {
      ...member,
      preferred_name: local?.preferred_name || member?.preferred_name || null,
      photo_url: LOCAL_MEMBER_PHOTOS[member?.slug] || member?.photo_url || null,
      role: local?.role || member?.role || null,
      bio: local?.bio || member?.bio || null,
      skills: local?.skills?.length ? local.skills : (member?.skills ?? []),
      personality: local?.personality || member?.personality || null,
      experience: local?.experience || member?.experience || null,
      portfolio_items: local?.portfolio_items?.length
        ? local.portfolio_items
        : (member?.portfolio_items ?? []),
    }
  })
  const localProjects = getLocalProjects().map((project) => getLocalProjectBySlug(project.slug))
  const localProjectsBySlug = new Map(localProjects.map((project) => [project.slug, project]))
  const retiredProjectSlugs = new Set(['campus-notes', 'design-token-checker'])
  const projects = [
    ...rawProjects
      .filter((project) => !retiredProjectSlugs.has(project.slug))
      .map((project) => {
        const local = localProjectsBySlug.get(project.slug)
        return local ? { ...project, ...local } : project
      }),
    ...localProjects.filter((project) => !rawProjects.some((item) => item.slug === project.slug)),
  ]
  const contacts = members.map((member) => ({
    slug: member.slug,
    name: member.name,
    role: member.role,
    public_links: Array.isArray(member?.public_links) ? member.public_links : [],
  }))
  return { members, projects, contacts }
}
