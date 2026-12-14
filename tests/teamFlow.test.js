import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'

describe('Alur kartu -> detail -> refresh dengan fixture lokal (#3 + #6 + #7)', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('membuka profil anggota dari kartu di /team dan tetap bekerja saat direct mount (refresh)', async () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const router = createAppRouter(createMemoryHistory())
    await router.push('/team')
    await router.isReady()

    const wrapper = mount(App, {
      global: { plugins: [router] },
    })

    const alexiusLink = wrapper.find('a[href="/team/alexius"]')
    expect(alexiusLink.exists()).toBe(true)

    await alexiusLink.trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.fullPath).toBe('/team/alexius')
    expect(wrapper.find('h1').text()).toBe('Alexius Prasta Nugraha')
    expect(wrapper.text()).toContain('CommonGround SPA Shell & Routing')
    expect(fetchSpy).not.toHaveBeenCalled()

    // Simulasi refresh langsung pada URL detail
    const refreshedRouter = createAppRouter(createMemoryHistory())
    await refreshedRouter.push('/team/alexius')
    await refreshedRouter.isReady()
    const refreshedWrapper = mount(App, {
      global: { plugins: [refreshedRouter] },
    })
    expect(refreshedWrapper.find('h1').text()).toBe('Alexius Prasta Nugraha')
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('profil individual menampilkan About dan navigasi antaranggota (#10)', async () => {
    const router = createAppRouter(createMemoryHistory())
    await router.push('/team/alexius')
    await router.isReady()

    const wrapper = mount(App, {
      global: { plugins: [router] },
    })

    expect(wrapper.find('h1').text()).toBe('Alexius Prasta Nugraha')
    expect(wrapper.text()).toContain('About')
    expect(wrapper.find('ul[aria-label="Skills"]').exists()).toBe(true)

    const pagination = wrapper.find('nav[aria-label="Member navigation"]')
    expect(pagination.exists()).toBe(true)
    expect(wrapper.find('a[href="/team/adam"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/team/marza"]').exists()).toBe(true)
  })

  it('membuka detail proyek dari kartu di /projects dan menautkan kontributor ke profil', async () => {
    const router = createAppRouter(createMemoryHistory())
    await router.push('/projects')
    await router.isReady()

    const wrapper = mount(App, {
      global: { plugins: [router] },
    })

    const projectLink = wrapper.find('a[href="/projects/commonground-portal"]')
    expect(projectLink.exists()).toBe(true)

    await projectLink.trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.fullPath).toBe('/projects/commonground-portal')
    expect(wrapper.find('h1').text()).toBe('CommonGround Team Portfolio')
    expect(wrapper.find('a[href="/team/alexius"]').exists()).toBe(true)
  })
})
