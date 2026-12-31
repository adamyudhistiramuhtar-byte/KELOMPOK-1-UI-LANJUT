import { getUser, verifyRequestOrigin } from '@netlify/identity'
import { ApiError } from '../../src/services/portfolioApi.js'
import { runCatalogCommand } from '../lib/catalog-command.js'
import { createCatalogStore } from '../lib/catalog-store.js'

function reply(status, body, headers) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

export default async function adminContent(request) {
  if (!['GET', 'POST'].includes(request.method)) {
    return reply(405, { message: 'Metode tidak didukung.' }, { Allow: 'GET, POST' })
  }

  const user = await getUser()
  if (!user?.id) return reply(401, { message: 'Masuk untuk melanjutkan.' })
  if (!Array.isArray(user.roles) || !user.roles.includes('admin')) {
    return reply(403, { message: 'Akun ini tidak memiliki akses pengelola.' })
  }

  const token = process.env.MOCKAPI_WRITE_TOKEN?.trim()
  // The storage owner must verify direct anonymous writes are denied before enabling this gate.
  const writesEnabled = process.env.MOCKAPI_WRITES_VERIFIED === 'true' && Boolean(token)
  if (request.method === 'GET') return reply(200, { writesEnabled })

  try {
    verifyRequestOrigin(request)
  } catch {
    return reply(403, { message: 'Asal permintaan tidak diizinkan.' })
  }
  if (!writesEnabled) return reply(503, { message: 'Penyimpanan belum siap menerima perubahan.' })

  try {
    await runCatalogCommand(request, createCatalogStore(token))
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    if (error instanceof ApiError) {
      if (['duplicate_slug', 'member_has_projects'].includes(error.code)) {
        return reply(409, { message: error.message })
      }
      if ([400, 409, 413, 415].includes(error.status) || error.code === 'invalid_project_lead') {
        return reply(error.status || 400, { message: error.message })
      }
    }
    return reply(502, {
      message: 'Perubahan belum terkonfirmasi. Muat ulang daftar sebelum mencoba lagi.',
    })
  }
}
