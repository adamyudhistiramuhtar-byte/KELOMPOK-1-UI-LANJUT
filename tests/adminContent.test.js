// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getUser } from '@netlify/identity'
import adminContent from '../netlify/functions/admin-content.mjs'

vi.mock('@netlify/identity', async (importOriginal) => ({
  ...(await importOriginal()),
  getUser: vi.fn(),
}))

const SITE = 'https://portfolio.example'
const API = 'https://6b1fcf2d1cafc5cf6f042acb.mockapi.io'
const TEST_TOKEN = 'unit-test-only'
const JPEG = 'data:image/jpeg;base64,/9j/2Q=='
const newMember = {
  action: 'create',
  resource: 'members',
  slug: 'example',
  values: { name: 'Example' },
}

function post(command, headers = { Origin: SITE }) {
  return new Request(`${SITE}/.netlify/functions/admin-content`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(command),
  })
}

describe('Netlify catalog function', () => {
  const upstream = vi.fn()

  beforeEach(() => {
    vi.stubEnv('MOCKAPI_WRITES_VERIFIED', 'true')
    vi.stubEnv('MOCKAPI_WRITE_TOKEN', TEST_TOKEN)
    getUser.mockResolvedValue({ id: 'editor-1', roles: ['admin'] })
    upstream.mockReset()
    vi.stubGlobal('fetch', upstream)
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('rejects a missing session for both session status and writes', async () => {
    getUser.mockResolvedValue(null)
    const [session, write] = await Promise.all([
      adminContent(new Request(SITE)),
      adminContent(post(newMember)),
    ])
    expect(session.status).toBe(401)
    expect(session.headers.get('cache-control')).toBe('no-store')
    expect(write.status).toBe(401)
    expect(upstream).not.toHaveBeenCalled()
  })

  it('rejects an invalid cookie through the real SDK when only user-supplied role markers are present', async () => {
    const identity = await vi.importActual('@netlify/identity')
    getUser.mockImplementationOnce(identity.getUser)
    vi.stubGlobal('Netlify', {
      context: { url: SITE, cookies: { get: () => 'invalid-session-token' } },
    })
    upstream.mockResolvedValue(new Response(null, { status: 401 }))
    const response = await adminContent(post(newMember, { Origin: SITE, 'X-Role': 'admin' }))
    expect(response.status).toBe(401)
    expect(upstream).toHaveBeenCalledExactlyOnceWith(
      `${SITE}/.netlify/identity/user`,
      expect.objectContaining({ headers: { Authorization: 'Bearer invalid-session-token' } })
    )
  })

  it('rejects a signed-in user without a provider-assigned admin role', async () => {
    getUser.mockResolvedValue({
      id: 'member-1',
      roles: ['member'],
      userMetadata: { roles: ['admin'] },
    })
    expect((await adminContent(new Request(SITE))).status).toBe(403)
    expect((await adminContent(post(newMember))).status).toBe(403)
    expect(upstream).not.toHaveBeenCalled()
  })

  it.each([{}, { Origin: 'https://other.example' }])(
    'rejects invalid Origin %o',
    async (headers) => {
      expect((await adminContent(post(newMember, headers))).status).toBe(403)
      expect(upstream).not.toHaveBeenCalled()
    }
  )

  it.each(['MOCKAPI_WRITES_VERIFIED', 'MOCKAPI_WRITE_TOKEN'])(
    'keeps writes disabled without %s',
    async (key) => {
      vi.stubEnv(key, '')
      const session = await adminContent(new Request(SITE))
      expect(session.status).toBe(200)
      expect(await session.json()).toEqual({ writesEnabled: false })
      expect((await adminContent(post(newMember))).status).toBe(503)
      expect(upstream).not.toHaveBeenCalled()
    }
  )

  it.each([
    { ...newMember, resource: '../projects' },
    { ...newMember, slug: '../example' },
    { ...newMember, values: { name: 'Example', content_edited: true } },
    { ...newMember, values: { name: 'Example', photo_url: 'data:image/svg+xml;base64,PHN2Zz4=' } },
    { ...newMember, values: { name: 'Example', photo_url: 'data:image/jpeg;base64,AAAA' } },
  ])('rejects invalid command %j before storage access', async (command) => {
    expect((await adminContent(post(command))).status).toBe(400)
    expect(upstream).not.toHaveBeenCalled()
  })

  it('rejects oversized requests and unsafe HTTP methods', async () => {
    const oversized = { ...newMember, values: { name: 'A'.repeat(100_000) } }
    expect((await adminContent(post(oversized))).status).toBe(413)
    const response = await adminContent(new Request(SITE, { method: 'DELETE' }))
    expect(response.status).toBe(405)
    expect(response.headers.get('allow')).toBe('GET, POST')
    expect(upstream).not.toHaveBeenCalled()
  })

  it('adds a member photo and updates a project cover using server-only credentials', async () => {
    upstream.mockImplementation(async (url, options) => {
      if (options.method === undefined && url === `${API}/members`) {
        return Response.json([{ id: '5', slug: 'existing-member', name: 'Existing' }])
      }
      if (options.method === undefined && url === `${API}/projects?slug=example-project`) {
        return Response.json([{ id: '8', slug: 'example-project', title: 'Example' }])
      }
      return Response.json({}, { status: 200 })
    })
    const session = await adminContent(new Request(SITE))
    expect(await session.json()).toEqual({ writesEnabled: true })

    const photo = await adminContent(
      post({ ...newMember, values: { name: 'Example', photo_url: JPEG } })
    )
    expect(photo.status).toBe(204)
    const cover = await adminContent(
      post({
        action: 'update',
        resource: 'projects',
        slug: 'example-project',
        id: '8',
        values: {
          title: 'Example project',
          summary: 'Demo summary',
          projectLeadIds: ['5'],
          cover_url: JPEG,
        },
      })
    )
    expect(cover.status).toBe(204)
    const writes = upstream.mock.calls.filter(([, options]) => options.method)
    expect(writes).toHaveLength(2)
    expect(writes[0]).toEqual([
      `${API}/members`,
      expect.objectContaining({ method: 'POST', redirect: 'error' }),
    ])
    expect(JSON.parse(writes[0][1].body)).toEqual({
      name: 'Example',
      photo_url: JPEG,
      slug: 'example',
      content_edited: true,
    })
    expect(writes[1]).toEqual([
      `${API}/projects/8`,
      expect.objectContaining({ method: 'PUT', redirect: 'error' }),
    ])
    expect(JSON.parse(writes[1][1].body)).toMatchObject({
      cover_url: JPEG,
      projectsLead: [{ id: '5', name: 'Existing' }],
    })
    for (const [, options] of writes)
      expect(options.headers.Authorization).toBe(`Bearer ${TEST_TOKEN}`)
  })

  it('does not delete a replacement record with a stale ID', async () => {
    upstream.mockResolvedValueOnce(
      Response.json([{ id: '9', slug: 'example', name: 'Replacement' }])
    )
    const response = await adminContent(
      post({ action: 'delete', resource: 'members', slug: 'example', id: '4' })
    )
    expect(response.status).toBe(409)
    expect(upstream).toHaveBeenCalledTimes(1)
  })

  it('archives a fixture project and deletes a non-fixture record using canonical IDs', async () => {
    upstream
      .mockResolvedValueOnce(
        Response.json([{ id: '9', slug: 'siris-capstone-42', title: 'Stored title' }])
      )
      .mockResolvedValueOnce(Response.json({}))
      .mockResolvedValueOnce(Response.json([{ id: '10', slug: 'example', title: 'Example' }]))
      .mockResolvedValueOnce(Response.json({}))
    for (const [slug, id] of [
      ['siris-capstone-42', '9'],
      ['example', '10'],
    ]) {
      const response = await adminContent(
        post({ action: 'delete', resource: 'projects', slug, id })
      )
      expect(response.status).toBe(204)
    }
    expect(upstream).toHaveBeenCalledWith(
      `${API}/projects/9`,
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify({
          slug: 'siris-capstone-42',
          title: 'Stored title',
          status: 'archived',
        }),
      })
    )
    expect(upstream).toHaveBeenCalledWith(
      `${API}/projects/10`,
      expect.objectContaining({ method: 'DELETE' })
    )
  })
})
