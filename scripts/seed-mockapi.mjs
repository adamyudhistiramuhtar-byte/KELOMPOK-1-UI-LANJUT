#!/usr/bin/env node
/**
 * Idempotent seed untuk MockAPI KELOMPOK 1 (#21).
 *
 * Langkah aman:
 *   1. GET seluruh record.
 *   2. Cocokkan berdasarkan `slug`.
 *   3. POST hanya record yang belum ada (tidak menimpa / menghapus data).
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

async function main() {
  const baseUrl = resolveBaseUrl()
  if (!baseUrl) {
    console.error('Base URL kosong. Set VITE_API_BASE_URL atau pakai --base-url.')
    process.exit(1)
  }

  console.log(`MockAPI seed -> ${baseUrl}`)

  const resources = [
    { path: 'members', records: LOCAL_MEMBERS, label: 'members' },
    { path: 'projects', records: LOCAL_PROJECTS, label: 'projects' },
  ]

  let created = 0
  for (const resource of resources) {
    const existingRes = await fetch(`${baseUrl}/${resource.path}`)
    if (!existingRes.ok) {
      console.error(`GET /${resource.path} gagal: HTTP ${existingRes.status}`)
      process.exit(1)
    }
    const existing = await existingRes.json()
    const existingSlugs = new Set((Array.isArray(existing) ? existing : []).map((r) => r.slug))
    summarize(Array.isArray(existing) ? existing : [], `${resource.path} (sebelum)`)

    for (const record of resource.records) {
      if (existingSlugs.has(record.slug)) {
        console.log(`  skip ${resource.path}/${record.slug} (sudah ada)`)
        continue
      }
      const res = await fetch(`${baseUrl}/${resource.path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(record),
      })
      if (!res.ok) {
        console.error(`POST /${resource.path} (${record.slug}) gagal: HTTP ${res.status}`)
        process.exit(1)
      }
      created += 1
      console.log(`  created ${resource.path}/${record.slug}`)
    }
  }

  console.log(`\nSelesai. ${created} record baru dibuat. Verifikasi ulang:`)
  for (const resource of resources) {
    const res = await fetch(`${baseUrl}/${resource.path}`)
    const data = await res.json()
    summarize(Array.isArray(data) ? data : [], `${resource.path} (sesudah)`)
  }
}

main().catch((error) => {
  console.error('Seed gagal:', error)
  process.exit(1)
})
