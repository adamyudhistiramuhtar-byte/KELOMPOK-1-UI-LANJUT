import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'

async function mountAt(path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()
  return mount(App, { global: { plugins: [router] } })
}

describe('Our Team (personality-focused) & project flow', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('tidak menampilkan professional role, skills, atau teknologi di halaman Our Team', async () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const wrapper = await mountAt('/team')

    expect(wrapper.find('h1').text()).toContain('A BUNCH OF DIFFERENT MINDS')
    expect(wrapper.find('a[href="/team/alexius"]').exists()).toBe(true)

    const text = wrapper.text()
    expect(text).not.toContain('Project Manager')
    expect(text).not.toContain('Frontend')
    expect(text).not.toContain('Skills')
    expect(text).not.toContain('Vue 3')
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('membuka profil anggota dan hanya menampilkan info personal', async () => {
    const wrapper = await mountAt('/team/alexius')

    expect(wrapper.find('h1').text()).toBe('Alexius')
    expect(wrapper.text()).toContain('Alexius Prasta Nugraha')
    expect(wrapper.find('a[href="https://github.com/alexiusprst-tech"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('MORE OF THE CREW')

    const text = wrapper.text()
    expect(text).not.toContain('About')
    expect(text).not.toContain('Skills')
    expect(text).not.toContain('Selected Works')
    expect(text).not.toContain('Project Contribution')
  })

  it('membuka detail proyek dari kartu dan menautkan kontributor ke profil', async () => {
    const wrapper = await mountAt('/projects')

    const projectLink = wrapper.find('a[href="/projects/commonground-portal"]')
    expect(projectLink.exists()).toBe(true)

    await projectLink.trigger('click')
    await flushPromises()

    const h1 = wrapper.find('h1')
    expect(h1.text()).toBe('KELOMPOK 1 Team Portfolio')
    expect(wrapper.find('a[href="/team/alexius"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('WHO COOKED THIS UP?')
  })
})
