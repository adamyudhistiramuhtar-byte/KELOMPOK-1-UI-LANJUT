import { ApiError, createPortfolioApi } from '../../src/services/portfolioApi.js'

const CATALOG_URL = 'https://6b1fcf2d1cafc5cf6f042acb.mockapi.io'

export function createCatalogStore(token) {
  const readers = createPortfolioApi({ baseUrl: CATALOG_URL })

  async function write(resource, method, id, payload) {
    if (id != null && !/^[a-z0-9_-]+$/i.test(String(id))) {
      throw new ApiError('ID dari penyimpanan tidak valid.', { status: 502 })
    }
    const path = id == null ? resource : `${resource}/${encodeURIComponent(id)}`
    let response
    try {
      response = await fetch(`${CATALOG_URL}/${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: payload === undefined ? undefined : JSON.stringify(payload),
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      })
    } catch {
      throw new ApiError(
        'Penyimpanan tidak dapat dihubungi. Muat ulang daftar sebelum mencoba lagi.',
        {
          status: 502,
        }
      )
    }
    if (!response.ok) {
      throw new ApiError('Penyimpanan menolak perubahan. Muat ulang daftar sebelum mencoba lagi.', {
        status: 502,
      })
    }
  }

  return {
    ...readers,
    createEntry: (resource, values) => write(resource, 'POST', null, values),
    updateEntry: (resource, id, values) => write(resource, 'PUT', id, values),
    deleteEntry: (resource, id) => write(resource, 'DELETE', id),
  }
}
