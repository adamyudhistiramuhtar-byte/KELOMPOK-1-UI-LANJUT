export const TEAM_PROJECT_SLUG = 'commonground-portal'

export function normalizeProjectLeads(value) {
  if (!Array.isArray(value)) return undefined
  const leads = new Map()
  for (const lead of value) {
    const rawId = lead?.id
    if (typeof rawId !== 'string' && typeof rawId !== 'number') continue
    const id = String(rawId).trim()
    const name = typeof lead.name === 'string' ? lead.name.trim() : ''
    if (id && name && !leads.has(id)) leads.set(id, { id, name })
  }
  return [...leads.values()]
}
