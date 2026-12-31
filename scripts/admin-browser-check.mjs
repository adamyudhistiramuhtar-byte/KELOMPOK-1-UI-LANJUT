import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import adminContent from '../netlify/functions/admin-content.mjs'

const require = createRequire(import.meta.url)
const site = 'http://localhost:4173'
const api = 'https://6b1fcf2d1cafc5cf6f042acb.mockapi.io'
const identityPath = '/.netlify/identity/'
const functionPath = '/.netlify/functions/admin-content'
const fixtureToken = 'local-browser-fixture'
const store = { members: [], projects: [] }
const sessions = new Map()
let nextId = 1

function json(body, status = 200) {
  return Response.json(body, { status })
}

function fakeIdentity(url, method, headers, body) {
  const token = new Headers(headers).get('authorization')?.replace(/^Bearer /, '')
  if (url.pathname.endsWith('/settings'))
    return json({ disable_signup: true, external: { email: true } })
  if (method === 'POST' && (url.pathname.endsWith('/token') || url.pathname.endsWith('/verify'))) {
    const invite = url.pathname.endsWith('/verify')
    if (invite) assert.equal(JSON.parse(body).token, 'browser-invite-fixture')
    const username = invite ? 'invited@example.test' : new URLSearchParams(body).get('username')
    const roles = username === 'editor@example.test' ? ['admin'] : ['member']
    const id = String(nextId++)
    const expires = Math.floor(Date.now() / 1000) + 3600
    const payload = Buffer.from(JSON.stringify({ sub: id, exp: expires })).toString('base64url')
    const accessToken = `e30.${payload}.playwright-fixture`
    sessions.set(accessToken, { id, email: username, app_metadata: { roles } })
    return json({
      access_token: accessToken,
      token_type: 'bearer',
      refresh_token: 'fixture',
      expires_in: 3600,
    })
  }
  if (url.pathname.endsWith('/logout')) {
    sessions.delete(token)
    return new Response(null, { status: 204 })
  }
  const user = sessions.get(token)
  return user ? json(user) : json({ message: 'Invalid test session' }, 401)
}

function fakeCatalog(url, options) {
  const [, resource, id] = url.pathname.split('/')
  const records = store[resource]
  if (!records) throw new Error(`Unexpected catalog path ${url.pathname}`)
  const method = options.method ?? 'GET'
  if (method === 'GET') {
    const slug = url.searchParams.get('slug')
    return json(slug ? records.filter((record) => record.slug === slug) : records)
  }
  assert.equal(new Headers(options.headers).get('authorization'), `Bearer ${fixtureToken}`)
  const index = records.findIndex((record) => record.id === id)
  if (method === 'POST') {
    const created = { ...JSON.parse(options.body), id: String(nextId++) }
    records.push(created)
    return json(created, 201)
  }
  if (index === -1) return json({ message: 'Missing record' }, 404)
  if (method === 'PUT') {
    records[index] = { ...records[index], ...JSON.parse(options.body) }
    return json(records[index])
  }
  if (method === 'DELETE') return json(records.splice(index, 1)[0])
  throw new Error(`Unexpected catalog method ${method}`)
}

async function routeRequests(context) {
  await context.route('**/*', async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    const options = {
      method: request.method(),
      headers: await request.allHeaders(),
      body: request.postData(),
    }
    let response
    if (url.origin === api) {
      assert.equal(options.method, 'GET', 'A browser mutation must use the Netlify Function')
      assert.equal(options.headers.authorization, undefined)
      response = fakeCatalog(url, options)
    } else if (url.origin === site && url.pathname.startsWith(identityPath)) {
      response = fakeIdentity(url, options.method, options.headers, options.body)
    } else if (url.origin === site && url.pathname === functionPath) {
      const cookie = options.headers.cookie
        ?.split('; ')
        .find((value) => value.startsWith('nf_jwt='))
      globalThis.Netlify = {
        context: { url: site, cookies: { get: () => cookie?.slice('nf_jwt='.length) } },
      }
      response = await adminContent(
        new Request(request.url(), {
          ...options,
          body: options.body ?? undefined,
        })
      )
    } else {
      return route.continue()
    }
    return route.fulfill({
      status: response.status,
      headers: Object.fromEntries(response.headers),
      body: Buffer.from(await response.arrayBuffer()),
    })
  })
}

async function checkAxe(page, label) {
  if (!(await page.evaluate(() => Boolean(window.axe)))) {
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  }
  const { violations } = await page.evaluate(() => window.axe.run())
  assert.deepEqual(
    violations.map(({ id, impact }) => ({ id, impact })),
    [],
    label
  )
}

async function login(page, email) {
  await page.getByLabel('Email', { exact: true }).fill(email)
  await page.getByLabel('Kata sandi', { exact: true }).fill('browser-fixture-password')
  await page.getByRole('button', { name: 'Masuk', exact: true }).click()
}

async function upload(page, dialog, label) {
  const png = await page.evaluate(() => document.createElement('canvas').toDataURL('image/png'))
  await dialog.getByLabel(label).setInputFiles({
    name: 'fixture.png',
    mimeType: 'image/png',
    buffer: Buffer.from(png.split(',')[1], 'base64'),
  })
  await dialog.getByRole('img', { name: /^Pratinjau/ }).waitFor()
}

async function main() {
  process.env.MOCKAPI_WRITES_VERIFIED = 'true'
  process.env.MOCKAPI_WRITE_TOKEN = fixtureToken
  globalThis.fetch = async (target, options) => {
    const url = new URL(target)
    if (url.origin === api) return fakeCatalog(url, options)
    assert.equal(url.origin, site)
    assert.ok(url.pathname.startsWith(identityPath))
    return fakeIdentity(url, options.method, options.headers, options.body)
  }

  const browser = await chromium.launch()
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
    await routeRequests(context)
    const page = await context.newPage()
    await page.goto(`${site}/admin`)
    const loginHeading = page.getByRole('heading', { name: 'Masuk sebagai pengelola' })
    await loginHeading.waitFor()
    await checkAxe(page, 'Login form')
    await page.reload()
    await loginHeading.waitFor()

    await login(page, 'member@example.test')
    await page.getByRole('heading', { name: 'Akses dibatasi' }).waitFor()
    assert.equal(await page.getByRole('button', { name: /Tambah/ }).count(), 0)
    await page.getByRole('button', { name: 'Keluar' }).click()
    await loginHeading.waitFor()

    await login(page, 'editor@example.test')
    await page.getByRole('button', { name: /Tambah anggota/ }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByLabel(/Nama lengkap/).fill('Demo Owner')
    await upload(page, dialog, /Unggah foto/)
    await checkAxe(page, 'Member upload dialog')
    await dialog.getByRole('button', { name: 'Simpan' }).click()
    await page.getByText('Demo Owner berhasil disimpan.', { exact: true }).waitFor()

    await page.reload()
    await page.getByRole('button', { name: 'Ubah Demo Owner' }).click()
    await dialog.getByRole('img', { name: /Pratinjau foto/ }).waitFor()
    await dialog.getByLabel(/Nama lengkap/).fill('Demo Owner Updated')
    await dialog.getByRole('button', { name: 'Simpan' }).click()
    await page.getByText('Demo Owner Updated berhasil disimpan.', { exact: true }).waitFor()

    await page.getByRole('button', { name: 'Proyek', exact: true }).click()
    await page.getByRole('button', { name: /Tambah proyek/ }).click()
    await dialog.getByLabel(/Judul proyek/).fill('Demo Project')
    await dialog.getByLabel(/Ringkasan/).fill('Demo summary')
    await dialog.getByLabel(/Pemilik proyek/).selectOption({ label: 'Demo Owner Updated' })
    await upload(page, dialog, /Unggah sampul/)
    await checkAxe(page, 'Project upload dialog')
    await dialog.getByRole('button', { name: 'Simpan' }).click()
    await page.getByText('Demo Project berhasil disimpan.', { exact: true }).waitFor()

    await page.reload()
    await page.getByRole('button', { name: 'Proyek', exact: true }).click()
    await page.getByRole('button', { name: 'Ubah Demo Project' }).click()
    await dialog.getByRole('img', { name: /Pratinjau sampul/ }).waitFor()
    await dialog.getByLabel(/Judul proyek/).fill('Demo Project Updated')
    await dialog.getByRole('button', { name: 'Simpan' }).click()
    await page.getByText('Demo Project Updated berhasil disimpan.', { exact: true }).waitFor()
    await page.getByRole('button', { name: 'Hapus Demo Project Updated' }).click()
    await dialog.getByRole('button', { name: 'Hapus', exact: true }).click()
    await page.getByText('Demo Project Updated dihapus dari situs.', { exact: true }).waitFor()
    await page.getByRole('button', { name: 'Anggota', exact: true }).click()
    await page.getByRole('button', { name: 'Hapus Demo Owner Updated' }).click()
    await dialog.getByRole('button', { name: 'Hapus', exact: true }).click()
    await page.getByText('Demo Owner Updated dihapus dari situs.', { exact: true }).waitFor()

    await page.getByRole('button', { name: 'Keluar' }).click()
    await loginHeading.waitFor()
    await page.reload()
    await loginHeading.waitFor()

    delete process.env.MOCKAPI_WRITES_VERIFIED
    await login(page, 'editor@example.test')
    await page
      .getByText('Perubahan katalog tersedia setelah proteksi penyimpanan terverifikasi.')
      .waitFor()
    await page.getByText('Belum ada anggota.', { exact: true }).waitFor()
    assert.equal(await page.getByRole('button', { name: /Tambah/ }).count(), 0)
    await page.getByRole('button', { name: 'Keluar' }).click()
    await loginHeading.waitFor()

    await page.goto(`${site}/#invite_token=browser-invite-fixture`)
    await page.getByRole('heading', { name: 'Atur kata sandi' }).waitFor()
    assert.equal(new URL(page.url()).pathname, '/admin')
    assert.equal(new URL(page.url()).hash, '')
    await page.getByLabel('Kata sandi', { exact: true }).fill('browser-fixture-password')
    await page.getByRole('button', { name: 'Simpan kata sandi' }).click()
    await page.getByRole('heading', { name: 'Akses dibatasi' }).waitFor()
    assert.deepEqual(store, { members: [], projects: [] })
    console.log(
      'Admin Playwright + axe: login, invite, roles, reload, read-only mode, both CRUD and uploads, logout passed'
    )
  } finally {
    await browser.close()
  }
}

await main()
