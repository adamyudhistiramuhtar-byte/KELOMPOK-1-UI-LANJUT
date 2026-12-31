#!/usr/bin/env node
/**
 * Idempotent seed untuk MockAPI KELOMPOK 1 (#21).
 *
 * Langkah aman:
 *   1. GET seluruh record.
 *   2. Cocokkan berdasarkan `slug`.
 *   3. POST record baru dan isi projectsLead yang belum ada pada proyek katalog.
 *   4. GET ulang untuk verifikasi.
 *
 * Pemakaian:
 *   VITE_API_BASE_URL="https://xxxx.mockapi.io" node scripts/seed-mockapi.mjs
 *   node scripts/seed-mockapi.mjs --base-url "https://xxxx.mockapi.io"
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { LOCAL_MEMBERS, LOCAL_PROJECTS } from '../src/data/mockPortfolio.js'
import { TEAM_PROJECT_SLUG, normalizeProjectLeads } from '../src/data/projectLeads.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = resolve(__dirname, '..')

function readEnvFile() {
  try {
    const raw = readFileSync(resolve(projectRoot, '.env.local'), 'utf8')
    const env = {}
    for (const line of raw.split('\n')) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
      if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, '')
    }
    return env
  } catch {
    return {}
  }
}

function resolveBaseUrl() {
  const argIndex = process.argv.indexOf('--base-url')
  const fromArg = argIndex !== -1 ? process.argv[argIndex + 1] : ''
  const fromEnv = process.env.VITE_API_BASE_URL || readEnvFile().VITE_API_BASE_URL || ''
  return String(fromArg || fromEnv).replace(/\/+$/, '')
}

function summarize(records, label) {
  console.log(
    `  ${label}: ${records.length} record -> ${records.map((r) => r.slug).join(', ') || '(kosong)'}`
  )
}

function catalogLeads(project, membersBySlug) {
  const owners = LOCAL_MEMBERS.filter(({ portfolio_items }) =>
    portfolio_items.some(({ external_url }) => external_url === project.source_url)
  )
  if (project.slug !== TEAM_PROJECT_SLUG && owners.length !== 1) return []
  return owners.flatMap(({ slug }) => {
    const member = membersBySlug.get(slug)
    return member?.id == null ? [] : [{ id: String(member.id), name: member.name }]
  })
}

async function writeRecord(url, method, payload) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`${method} ${url} gagal: HTTP ${res.status}`)
  return res.json()
}

async function main() {
  const baseUrl = resolveBaseUrl()
  if (!baseUrl) {
    console.error('Base URL kosong. Set VITE_API_BASE_URL atau pakai --base-url.')
    process.exit(1)
  }

  if (new URL(baseUrl).hostname.replace(/\.$/, '') === '6b1fcf2d1cafc5cf6f042acb.mockapi.io') {
    console.error('Gunakan editor pengelola untuk mengubah katalog produksi.')
    process.exitCode = 1
    return
  }

  console.log(`MockAPI seed -> ${baseUrl}`)

  const resources = [
    { path: 'members', records: LOCAL_MEMBERS, label: 'members' },
    { path: 'projects', records: LOCAL_PROJECTS, label: 'projects' },
  ]

  let created = 0
  let backfilled = 0
  const membersBySlug = new Map()
  const expectedLeads = new Map()
  for (const resource of resources) {
    const existingRes = await fetch(`${baseUrl}/${resource.path}`)
    if (!existingRes.ok) {
      console.error(`GET /${resource.path} gagal: HTTP ${existingRes.status}`)
      process.exit(1)
    }
    const existing = await existingRes.json()
    if (!Array.isArray(existing)) throw new Error(`Respons /${resource.path} bukan daftar.`)
    const recordsBySlug = new Map(existing.map((record) => [record.slug, record]))
    summarize(existing, `${resource.path} (sebelum)`)

    for (const record of resource.records) {
      const current = recordsBySlug.get(record.slug)
      if (resource.path === 'members') {
        const member = current ?? (await writeRecord(`${baseUrl}/members`, 'POST', record))
        membersBySlug.set(record.slug, member)
        if (!current) created += 1
        continue
      }
      if (current?.status === 'archived' || current?.projectsLead != null) continue
      const projectsLead = catalogLeads(record, membersBySlug)
      if (current) {
        if (!projectsLead.length) continue
        await writeRecord(`${baseUrl}/projects/${encodeURIComponent(current.id)}`, 'PUT', {
          projectsLead,
        })
        backfilled += 1
      } else {
        await writeRecord(`${baseUrl}/projects`, 'POST', { ...record, projectsLead })
        created += 1
      }
      expectedLeads.set(record.slug, projectsLead)
    }
  }

  console.log(`\n${created} record baru dibuat, ${backfilled} pemilik proyek diperbarui.`)
  for (const resource of resources) {
    const res = await fetch(`${baseUrl}/${resource.path}`)
    if (!res.ok) throw new Error(`Verifikasi /${resource.path} gagal: HTTP ${res.status}`)
    const data = await res.json()
    if (!Array.isArray(data)) throw new Error(`Respons /${resource.path} bukan daftar.`)
    summarize(data, `${resource.path} (sesudah)`)
    if (resource.path === 'projects') {
      const projectsBySlug = new Map(data.map((project) => [project.slug, project]))
      for (const [slug, leads] of expectedLeads) {
        const saved = normalizeProjectLeads(projectsBySlug.get(slug)?.projectsLead)
        if (
          saved?.length !== leads.length ||
          leads.some(({ id, name }) => !saved.some((lead) => lead.id === id && lead.name === name))
        ) {
          throw new Error(`Verifikasi projectsLead gagal untuk ${slug}.`)
        }
      }
    }
  }
}

main().catch((error) => {
  console.error('Seed gagal:', error)
  process.exit(1)
})
