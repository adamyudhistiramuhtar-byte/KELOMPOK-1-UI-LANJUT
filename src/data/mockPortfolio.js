import { LOCAL_MEMBERS, LOCAL_PROJECTS } from './portfolioSeed.js'

export { LOCAL_MEMBER_PHOTOS, LOCAL_MEMBERS, LOCAL_PROJECTS } from './portfolioSeed.js'

export function getLocalMembers() {
  return [...LOCAL_MEMBERS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((member) => ({
      slug: member.slug,
      name: member.name,
      preferred_name: member.preferred_name ?? null,
      role: member.role,
      bio: member.bio,
      photo_url: member.photo_url,
      personality: member.personality ?? null,
      experience: member.experience ?? null,
      hobbies: [...(member.hobbies ?? [])],
      favorites: member.favorites ?? null,
      fun_fact: member.fun_fact ?? null,
      quote: member.quote ?? null,
      skills: [...(member.skills ?? [])],
      public_links: (member.public_links ?? []).map((link) => ({ ...link })),
      portfolio_items: [...(member.portfolio_items ?? [])]
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((item) => ({ ...item, technologies: [...(item.technologies ?? [])] })),
    }))
}

export function getLocalMemberBySlug(slug) {
  const normalized = typeof slug === 'string' ? slug.trim() : ''
  if (!normalized) return null

  const found = LOCAL_MEMBERS.find((member) => member.slug === normalized)
  if (!found) return null

  return {
    ...found,
    hobbies: [...(found.hobbies ?? [])],
    skills: [...(found.skills ?? [])],
    public_links: (found.public_links ?? []).map((link) => ({ ...link })),
    portfolio_items: [...(found.portfolio_items ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((item) => ({ ...item, technologies: [...(item.technologies ?? [])] })),
  }
}

export function getLocalProjects() {
  return [...LOCAL_PROJECTS]
    .sort((a, b) => a.title.localeCompare(b.title))
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      summary: project.summary,
      category: project.category,
      status: project.status,
      featured: Boolean(project.featured),
      year: project.year ?? null,
      technologies: [...(project.technologies ?? [])],
      cover_url: project.cover_url,
      source_url: project.source_url ?? null,
    }))
}

export function getLocalProjectBySlug(slug) {
  const normalized = typeof slug === 'string' ? slug.trim() : ''
  if (!normalized) return null

  const found = LOCAL_PROJECTS.find((project) => project.slug === normalized)
  if (!found) return null

  return {
    ...found,
    source_url: found.source_url ?? null,
    technologies: [...(found.technologies ?? [])],
    objectives: [...(found.objectives ?? [])],
    features: [...(found.features ?? [])],
    process: [...(found.process ?? [])],
    results: [...(found.results ?? [])],
    learnings: [...(found.learnings ?? [])],
    gallery: (found.gallery ?? []).map((item) => ({ ...item })),
    project_contributors: (found.project_contributors ?? []).map((entry) => ({
      ...entry,
      members: entry.members ? { ...entry.members } : null,
    })),
  }
}

export function formatProjectStatus(status) {
  return status === 'completed' ? 'Completed' : 'In Progress'
}

export function getLocalMemberContacts() {
  return [...LOCAL_MEMBERS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ slug, name, role, public_links }) => ({
      slug,
      name,
      role,
      public_links: (public_links ?? []).map((link) => ({ ...link })),
    }))
}

const TECHNOLOGY_CATEGORY_MAP = {
  'Vue 3': 'Frontend',
  Vite: 'Frontend',
  'Vue Router': 'Frontend',
  JavaScript: 'Frontend',
  TypeScript: 'Frontend',
  React: 'Frontend',
  CSS: 'Frontend',
  HTML: 'Frontend',
  'Tailwind CSS': 'Frontend',
  Pinia: 'Frontend',
  Axios: 'Frontend',
  Blade: 'Frontend',
  'Node.js': 'Backend',
  Express: 'Backend',
  'Laravel 12': 'Backend',
  PHP: 'Backend',
  FastAPI: 'Backend',
  Python: 'Backend',
  'REST API': 'Backend',
  Sanctum: 'Backend',
  JWT: 'Backend',
  'Socket.IO': 'Backend',
  gRPC: 'Backend',
  Microservices: 'Backend',
  PostgreSQL: 'Database',
  MySQL: 'Database',
  Supabase: 'Database',
  SQL: 'Database',
  YOLOv8: 'AI & Data',
  'Random Forest': 'AI & Data',
  'Cosine Similarity': 'AI & Data',
  Azure: 'Cloud & DevOps',
  Nginx: 'Cloud & DevOps',
  Docker: 'Cloud & DevOps',
  Vercel: 'Cloud & DevOps',
  Figma: 'Design',
  Canva: 'Design',
  'Web Design': 'Design',
  'Design System': 'Design',
  Typography: 'Design',
  'CSS Variables': 'Design',
  'Google Sheets': 'Integration',
  Vitest: 'Testing',
  QA: 'Testing',
  'Test Plan': 'Testing',
  'Accessibility Check': 'Testing',
  Scrum: 'Process',
  'GitHub Projects': 'Process',
  Roadmap: 'Process',
  SRS: 'Process',
  'User Flow': 'Process',
  'System Analysis': 'Process',
  Requirements: 'Process',
  'Project Management': 'Process',
  Coordination: 'Process',
}

export function groupTechnologies(technologies = []) {
  const groups = new Map()
  for (const tech of technologies) {
    const category = TECHNOLOGY_CATEGORY_MAP[tech] ?? 'Others'
    if (!groups.has(category)) groups.set(category, [])
    groups.get(category).push(tech)
  }
  return [...groups.entries()].map(([category, items]) => ({ category, items }))
}
