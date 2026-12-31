import { ApiError } from './portfolioApi.js'

const ENDPOINT = '/.netlify/functions/admin-content'

async function requestAdmin(command) {
  const response = await fetch(ENDPOINT, {
    method: command ? 'POST' : 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
    redirect: 'error',
    headers: command ? { 'Content-Type': 'application/json' } : undefined,
    body: command ? JSON.stringify(command) : undefined,
    signal: AbortSignal.timeout(25000),
  })
  if (response.status === 204) return
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) {
    throw new ApiError(data?.message || 'Layanan pengelola tidak dapat dihubungi.', {
      status: response.status,
    })
  }
  return data
}

export async function getAdminSession() {
  try {
    const { writesEnabled } = await requestAdmin()
    if (typeof writesEnabled !== 'boolean') throw new ApiError('Respons sesi tidak valid.')
    return { status: 'admin', writesEnabled }
  } catch (error) {
    if (error.status === 401) return { status: 'anonymous', writesEnabled: false }
    if (error.status === 403) return { status: 'forbidden', writesEnabled: false }
    throw error
  }
}

export function submitCatalogCommand(command) {
  return requestAdmin(command)
}
