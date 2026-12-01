import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'

async function mountAt(path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, {
    global: {
      plugins: [router],
    },
  })

  return { wrapper, router }
}

describe('CommonGround Router & Data Lokal (#3)', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it.each([
    ['/', 'home', 'Explore our work'],
    ['/team', 'team', 'Alexius Prasta Nugraha'],
    ['/team/alexius', 'member-detail', 'Alexius Prasta Nugraha'],
    ['/projects', 'projects', 'CommonGround Team Portfolio'],
    ['/projects/commonground-portal', 'project-detail', 'CommonGround Team Portfolio'],
    ['/contact', 'contact', 'Approved professional links'],
  ])(
    'merender rute %s (%s) memakai fixture lokal tanpa memanggil fetch',
    async (path, name, expectedText) => {
      vi.stubEnv('VITE_SUPABASE_URL', '')
      vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', '')
      const fetchSpy = vi.fn()
      vi.stubGlobal('fetch', fetchSpy)

      const { wrapper, router } = await mountAt(path)

      expect(router.currentRoute.value.name).toBe(name)
      expect(wrapper.text()).toContain(expectedText)
      expect(fetchSpy).not.toHaveBeenCalled()
    }
  )

  it('tetap lulus dan bebas request Supabase saat env Supabase berisi nilai dummy', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://dummy-dev.supabase.co')
    vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_dummy_local_key')
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    for (const [path, expected] of [
      ['/team', 'Alexius Prasta Nugraha'],
      ['/team/alexius', 'CommonGround SPA Shell & Routing'],
      ['/projects', 'CommonGround Team Portfolio'],
      ['/projects/commonground-portal', 'Contributors'],
    ]) {
      const { wrapper } = await mountAt(path)
      expect(wrapper.text()).toContain(expected)
    }

    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('menampilkan state tidak ditemukan untuk slug anggota dan proyek asing', async () => {
    const memberNotFound = await mountAt('/team/slug-tidak-ada')
    expect(memberNotFound.wrapper.text()).toContain('Profil tidak ditemukan')

    const projectNotFound = await mountAt('/projects/proyek-tidak-ada')
    expect(projectNotFound.wrapper.text()).toContain('Proyek tidak ditemukan')
  })

  it('menangani URL tidak dikenal dengan halaman 404', async () => {
    const { wrapper, router } = await mountAt('/rute-tidak-dikenal/uji')

    expect(router.currentRoute.value.name).toBe('not-found')
    expect(wrapper.text()).toContain('Halaman tidak ditemukan')
    expect(wrapper.text()).toContain('/rute-tidak-dikenal/uji')
  })

  it('memperbarui konten saat berpindah slug pada instance MemberView dan ProjectView yang sama', async () => {
    const memberSession = await mountAt('/team/alexius')
    expect(memberSession.wrapper.text()).toContain('Alexius Prasta Nugraha')

    await memberSession.router.push('/team/sindi')
    await memberSession.wrapper.vm.$nextTick()
    expect(memberSession.router.currentRoute.value.params.id).toBe('sindi')
    expect(memberSession.wrapper.text()).toContain('Sindi Rahmawati')
    expect(memberSession.wrapper.find('h1').text()).toBe('Sindi Rahmawati')

    const projectSession = await mountAt('/projects/commonground-portal')
    expect(projectSession.wrapper.find('h1').text()).toBe('CommonGround Team Portfolio')

    await projectSession.router.push('/projects/campus-notes')
    await projectSession.wrapper.vm.$nextTick()
    expect(projectSession.router.currentRoute.value.params.id).toBe('campus-notes')
    expect(projectSession.wrapper.find('h1').text()).toBe('Campus Notes Editorial Hub')
  })
})
