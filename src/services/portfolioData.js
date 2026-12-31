import { ApiError, createPortfolioApi, toMemberContact } from './portfolioApi.js'
import {
  LOCAL_MEMBER_PHOTOS,
  LOCAL_PROJECTS,
  getLocalMemberBySlug,
  getLocalMemberContacts,
  getLocalMembers,
  getLocalProjects,
  getLocalProjectBySlug,
} from '../data/mockPortfolio.js'
import { contentOverrides, isContentUrl } from '../data/contentEditor.js'
import { TEAM_PROJECT_SLUG } from '../data/projectLeads.js'

let apiClient = null
const RETIRED_PROJECT_SLUGS = new Set(['campus-notes', 'design-token-checker'])
const ARCHIVED_PROJECT_STATUS = 'archived'
const fixtureSourceBySlug = new Map(
  LOCAL_PROJECTS.map(({ slug, source_url }) => [slug, source_url])
)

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
      public_links: local?.public_links ?? [],
      portfolio_items: local?.portfolio_items?.length
        ? local.portfolio_items
        : (member?.portfolio_items ?? []),
      ...contentOverrides('members', member),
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
      .filter(
        (project) =>
          project.status !== ARCHIVED_PROJECT_STATUS && !RETIRED_PROJECT_SLUGS.has(project.slug)
      )
      .map((project) => {
        const local = localProjectsBySlug.get(project.slug)
        return { ...project, ...local, ...contentOverrides('projects', project) }
      }),
    ...localProjects.filter((project) => !apiSlugs.has(project.slug)),
  ]
  return { projects }
}

export function getMemberPortfolioItems(member, projects) {
  const legacy = member?.portfolio_items ?? []
  if (member?.id == null || !projects) return legacy

  const memberId = String(member.id)
  const activeSlugs = new Set(projects.map(({ slug }) => slug))
  const replacedUrls = new Set(
    [...fixtureSourceBySlug].filter(([slug]) => !activeSlugs.has(slug)).map(([, url]) => url)
  )
  const legacyByUrl = new Map(
    legacy.filter((item) => item.external_url).map((item) => [item.external_url, item])
  )
  const owned = []
  for (const project of projects) {
    if (!project.projectsLead) continue
    const fixtureUrl = fixtureSourceBySlug.get(project.slug)
    if (fixtureUrl) replacedUrls.add(fixtureUrl)
    if (project.source_url) replacedUrls.add(project.source_url)
    if (!project.projectsLead.some(({ id }) => id === memberId)) continue

    const original = legacyByUrl.get(fixtureUrl || project.source_url)
    owned.push({
      projectSlug: project.slug,
      title: project.title,
      description: project.summary,
      thumbnail_url: project.cover_url || original?.thumbnail_url,
      image_url: original?.image_url,
      technologies: project.technologies,
      external_url: isContentUrl(project.source_url) ? project.source_url : null,
    })
  }
  return [...owned, ...legacy.filter((item) => !replacedUrls.has(item.external_url))]
}

export async function saveContentEntry(client, resource, existing, values) {
  if (existing?.id == null) {
    const records =
      resource === 'members' ? await client.listMembers() : await client.listProjects()
    const current = records.find((record) => record.slug === values.slug)
    const reservedProjectSlug =
      resource === 'projects' &&
      (RETIRED_PROJECT_SLUGS.has(values.slug) || (!existing && getLocalProjectBySlug(values.slug)))
    if (current || reservedProjectSlug) {
      throw new ApiError('Slug sudah dipakai. Pilih slug lain atau muat ulang daftar.', {
        code: 'duplicate_slug',
      })
    }
  }
  const { projectLeadIds, ...fields } = values
  const payload = { ...fields, content_edited: true }
  if (resource === 'projects') {
    const ids = [...new Set((projectLeadIds ?? []).map(String))]
    if (!ids.length || (values.slug !== TEAM_PROJECT_SLUG && ids.length !== 1)) {
      throw new ApiError('Pilih pemilik proyek yang sesuai.', { code: 'invalid_project_lead' })
    }
    const members = await client.listMembers()
    const membersById = new Map(members.map((member) => [String(member.id), member]))
    const leads = ids.map((id) => membersById.get(id))
    if (leads.some((member) => !member)) {
      throw new ApiError('Pemilik proyek sudah tidak tersedia. Muat ulang daftar anggota.', {
        code: 'invalid_project_lead',
      })
    }
    payload.projectsLead = leads.map(({ id, name }) => ({ id: String(id), name }))
  }
  if (existing?.id != null) return client.updateEntry(resource, existing.id, payload)
  return client.createEntry(resource, payload)
}

export async function removeContentEntry(client, resource, entry) {
  // Keep a marker for fixture projects so a deleted project cannot reappear from the fallback.
  if (resource === 'projects' && getLocalProjectBySlug(entry.slug)) {
    const marker = { slug: entry.slug, title: entry.title, status: ARCHIVED_PROJECT_STATUS }
    if (entry.id != null) return client.updateEntry(resource, entry.id, marker)
    const projects = await client.listProjects()
    const current = projects.find((project) => project.slug === entry.slug)
    if (current?.id != null) return client.updateEntry(resource, current.id, marker)
    return client.createEntry(resource, marker)
  }
  if (entry.id == null) {
    throw new ApiError('ID entri tidak tersedia. Muat ulang daftar dan coba lagi.', {
      code: 'invalid_response',
    })
  }
  if (resource === 'members') {
    const projects = await client.listProjects()
    const hasProjects = projects.some(
      (project) =>
        project.status !== ARCHIVED_PROJECT_STATUS &&
        project.projectsLead?.some(({ id }) => id === String(entry.id))
    )
    if (hasProjects) {
      throw new ApiError('Pindahkan proyek milik anggota ini sebelum menghapusnya.', {
        code: 'member_has_projects',
      })
    }
  }
  return client.deleteEntry(resource, entry.id)
}

export async function fetchAllData(client = getApiClient()) {
  const [memberData, projectData] = await Promise.all([
    fetchMemberData(client),
    fetchProjectData(client),
  ])
  return { ...memberData, ...projectData }
}
