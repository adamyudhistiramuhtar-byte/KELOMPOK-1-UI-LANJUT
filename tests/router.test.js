import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'

async function mountAt(path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, {
    global: { plugins: [router] },
  })

  return { wrapper, router }
}

describe('KELOMPOK 1 Router & Data Lokal', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it.each([
    ['/', 'home', 'WE MAKE'],
    ['/team', 'team', 'A BUNCH OF DIFFERENT MINDS'],
    ['/team/adam', 'member-detail', 'Adam Yudhistira Muhtar'],
    ['/projects', 'projects', 'THE RECEIPTS'],
    ['/projects/commonground-portal', 'project-detail', 'KELOMPOK 1 Team Portfolio'],
    ['/contact', 'contact', 'GOT A GOOD IDEA'],
  ])(
    'merender rute %s (%s) memakai fixture lokal tanpa memanggil fetch',
    async (path, name, expectedText) => {
      const fetchSpy = vi.fn()
      vi.stubGlobal('fetch', fetchSpy)

      const { wrapper, router } = await mountAt(path)

      expect(router.currentRoute.value.name).toBe(name)
      expect(wrapper.text()).toContain(expectedText)
      expect(fetchSpy).not.toHaveBeenCalled()
    }
  )

  it('tidak meninggalkan branding OFFSCRIPT pada judul dokumen', async () => {
    const { router } = await mountAt('/')

    await flushPromises()
    expect(router.currentRoute.value.name).toBe('home')
    expect(document.title).toBe('KELOMPOK 1 — We Make “What If?” Happen')
    expect(document.title).not.toContain('OFFSCRIPT')
    expect(document.title).not.toContain('CommonGround')
  })

  it('memakai metadata dinamis untuk detail project dan anggota', async () => {
    const { router } = await mountAt('/projects/commonground-portal')
    await flushPromises()
    expect(router.currentRoute.value.name).toBe('project-detail')
    expect(document.title).toBe('KELOMPOK 1 Team Portfolio — KELOMPOK 1')

    await router.push('/team/adam')
    await flushPromises()
    expect(document.title).toBe('Adam Yudhistira Muhtar — KELOMPOK 1')
  })

  it('menampilkan state tidak ditemukan untuk slug anggota dan proyek asing', async () => {
    const memberNotFound = await mountAt('/team/slug-tidak-ada')
    expect(memberNotFound.wrapper.text()).toContain('NOTHING HERE. YET.')
    expect(memberNotFound.wrapper.text()).toContain('tidak ditemukan')

    const projectNotFound = await mountAt('/projects/proyek-tidak-ada')
    expect(projectNotFound.wrapper.text()).toContain('NOTHING HERE. YET.')
    expect(projectNotFound.wrapper.text()).toContain('tidak ditemukan')
  })

  it('menangani URL tidak dikenal dengan halaman 404', async () => {
    const { wrapper, router } = await mountAt('/rute-tidak-dikenal/uji')

    expect(router.currentRoute.value.name).toBe('not-found')
    expect(wrapper.text()).toContain('NOTHING HERE. YET.')
    expect(wrapper.text()).toContain('/rute-tidak-dikenal/uji')
  })

  it('membuka login /admin tanpa form unggah atau panggilan katalog bagi pengunjung', async () => {
    vi.stubEnv('VITE_API_BASE_URL', 'https://6b1fcf2d1cafc5cf6f042acb.mockapi.io')
    const fetchSpy = vi.fn().mockResolvedValue(new Response(null, { status: 401 }))
    vi.stubGlobal('fetch', fetchSpy)

    const { wrapper, router } = await mountAt('/admin')
    await flushPromises()

    expect(router.currentRoute.value.name).toBe('content-editor')
    expect(wrapper.text()).toContain('Masuk sebagai pengelola')
    expect(wrapper.find('input[type="password"]').exists()).toBe(true)
    expect(wrapper.find('dialog').exists()).toBe(false)
    expect(fetchSpy).toHaveBeenCalledExactlyOnceWith(
      '/.netlify/functions/admin-content',
      expect.objectContaining({
        method: 'GET',
        credentials: 'same-origin',
      })
    )
    wrapper.unmount()
  })

  it('memperbarui konten saat berpindah slug pada instance yang sama', async () => {
    const memberSession = await mountAt('/team/alexius')
    expect(memberSession.wrapper.find('h1').text()).toBe('Alexius')

    await memberSession.router.push('/team/sindi')
    await memberSession.wrapper.vm.$nextTick()
    expect(memberSession.router.currentRoute.value.params.id).toBe('sindi')
    expect(memberSession.wrapper.find('h1').text()).toBe('Sindi')

    const projectSession = await mountAt('/projects/commonground-portal')
    expect(projectSession.wrapper.find('h1').text()).toBe('KELOMPOK 1 Team Portfolio')

    await projectSession.router.push('/projects/siris-capstone-42')
    await projectSession.wrapper.vm.$nextTick()
    expect(projectSession.router.currentRoute.value.params.id).toBe('siris-capstone-42')
    expect(projectSession.wrapper.find('h1').text()).toBe(
      'SIRIS — Sistem Informasi Rekonsiliasi & Inventaris Stok'
    )
  })

  it('memulihkan scroll ketika fragmen yang tidak dikenal memuat karakter selector CSS', async () => {
    const router = createAppRouter(createMemoryHistory())
    const unknownAnchor = router.resolve('/#%5B')
    const from = router.resolve('/projects')

    await expect(router.options.scrollBehavior(unknownAnchor, from, null)).resolves.toEqual({
      top: 0,
      behavior: 'auto',
    })
  })
})
