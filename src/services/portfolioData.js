import { ApiError, createPortfolioApi, toMemberContact } from './portfolioApi'
import {
  LOCAL_MEMBER_PHOTOS,
  getLocalMemberBySlug,
  getLocalMemberContacts,
  getLocalMembers,
  getLocalProjects,
  getLocalProjectBySlug,
} from '../data/mockPortfolio'

let apiClient = null
const RETIRED_PROJECT_SLUGS = new Set(['campus-notes', 'design-token-checker'])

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

function requireResource(client, method) {
  if (typeof client?.isConfigured === 'function' && !client.isConfigured()) {
    throw new ApiError('API base URL belum dikonfigurasi (VITE_API_BASE_URL).', {
      status: 0,
      code: 'not_configured',
    })
  }
  if (typeof client?.[method] !== 'function') {
    throw new ApiError('Client API tidak tersedia.', { status: 0, code: 'client_unavailable' })
  }
}

export async function fetchMemberData(client = getApiClient()) {
  requireResource(client, 'listMembers')
  const rawMembers = await client.listMembers()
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
      public_links: local?.public_links?.length ? local.public_links : (member?.public_links ?? []),
      portfolio_items: local?.portfolio_items?.length
        ? local.portfolio_items
        : (member?.portfolio_items ?? []),
    }
  })
  return { members, contacts: members.map(toMemberContact) }
}

export async function fetchProjectData(client = getApiClient()) {
  requireResource(client, 'listProjects')
  const rawProjects = await client.listProjects()
  const localProjects = getLocalProjects().map((project) => getLocalProjectBySlug(project.slug))
  const localProjectsBySlug = new Map(localProjects.map((project) => [project.slug, project]))
  const apiSlugs = new Set(rawProjects.map((project) => project.slug))
  const projects = [
    ...rawProjects
      .filter((project) => !RETIRED_PROJECT_SLUGS.has(project.slug))
      .map((project) => {
        const local = localProjectsBySlug.get(project.slug)
        return local ? { ...project, ...local } : project
      }),
    ...localProjects.filter((project) => !apiSlugs.has(project.slug)),
  ]
  return { projects }
}

export async function fetchAllData(client = getApiClient()) {
  const [memberData, projectData] = await Promise.all([
    fetchMemberData(client),
    fetchProjectData(client),
  ])
  return { ...memberData, ...projectData }
}
