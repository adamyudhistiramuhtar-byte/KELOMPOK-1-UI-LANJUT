import { afterEach, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'
import { setActiveLandingSection } from '../src/composables/useLandingSectionSpy'

let activeWrapper = null

async function mountAppAt(path) {
  setActiveLandingSection('home')
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, {
    attachTo: document.body,
    global: {
      plugins: [router],
    },
  })
  activeWrapper = wrapper
  return { wrapper, router }
}

describe('AppNavbar responsif, klik kontekstual, & keyboard (#7)', () => {
  afterEach(() => {
    activeWrapper?.unmount()
    activeWrapper = null
    setActiveLandingSection('home')
  })

  it.each([
    ['/', 'Home', 'page'],
    ['/#projects', 'Projects', 'location'],
    ['/team', 'Our Team', 'page'],
    ['/team/alexius', 'Our Team', 'page'],
    ['/projects', 'Projects', 'page'],
    ['/projects/commonground-portal', 'Projects', 'page'],
    ['/contact', 'Contact', 'page'],
  ])(
    'menandai tepat satu tautan aktif pada rute %s (%s)',
    async (path, activeLabel, expectedAriaCurrent) => {
      const { wrapper } = await mountAppAt(path)

      const activeLinks = wrapper.findAll('.cg-nav__link--active')
      expect(activeLinks).toHaveLength(1)
      expect(activeLinks[0].text()).toBe(activeLabel)
      expect(activeLinks[0].attributes('aria-current')).toBe(expectedAriaCurrent)
    }
  )

  it('membedakan klik Projects di beranda (/#projects), dari profil (/projects), dan CTA Explore our work (/projects)', async () => {
    // 1. Klik Projects dari landing page -> /#projects
    const homeSession = await mountAppAt('/')
    const homeProjectsNav = homeSession.wrapper.find('header a[href="/#projects"]')
    expect(homeProjectsNav.exists()).toBe(true)

    await homeProjectsNav.trigger('click')
    await flushPromises()

    expect(homeSession.router.currentRoute.value.fullPath).toBe('/#projects')
    expect(homeSession.wrapper.findAll('.cg-nav__link--active')).toHaveLength(1)
    expect(homeSession.wrapper.find('.cg-nav__link--active').text()).toBe('Projects')

    // 2. Klik CTA Explore our work dari landing page -> katalog penuh /projects
    const exploreCta = homeSession.wrapper.find('main a[href="/projects"]')
    expect(exploreCta.text()).toBe('Explore our work')
    await exploreCta.trigger('click')
    await flushPromises()

    expect(homeSession.router.currentRoute.value.fullPath).toBe('/projects')
    expect(homeSession.wrapper.find('.cg-nav__link--active').text()).toBe('Projects')
    expect(homeSession.wrapper.find('.cg-nav__link--active').attributes('aria-current')).toBe(
      'page'
    )

    homeSession.wrapper.unmount()

    // 3. Klik Projects dari halaman profil anggota (/team/alexius) -> /projects
    const memberSession = await mountAppAt('/team/alexius')
    const memberProjectsNav = memberSession.wrapper.find('header a[href="/projects"]')
    expect(memberProjectsNav.exists()).toBe(true)

    await memberProjectsNav.trigger('click')
    await flushPromises()

    expect(memberSession.router.currentRoute.value.fullPath).toBe('/projects')
    expect(memberSession.wrapper.find('.cg-nav__link--active').text()).toBe('Projects')
  })

  it('membuka menu mobile dengan aria-expanded dan menutupnya sebelum menggulir ke /#projects', async () => {
    const { wrapper, router } = await mountAppAt('/')
    const toggleBtn = wrapper.find('button.cg-nav-toggle')
    const nav = wrapper.find('#primary-nav-menu')

    expect(toggleBtn.attributes('aria-expanded')).toBe('false')
    expect(toggleBtn.attributes('aria-controls')).toBe('primary-nav-menu')
    expect(nav.classes()).not.toContain('cg-nav--open')

    await toggleBtn.trigger('click')
    expect(toggleBtn.attributes('aria-expanded')).toBe('true')
    expect(nav.classes()).toContain('cg-nav--open')

    const projectsLink = wrapper.find('header a[href="/#projects"]')
    await projectsLink.trigger('click')
    await flushPromises()

    expect(toggleBtn.attributes('aria-expanded')).toBe('false')
    expect(nav.classes()).not.toContain('cg-nav--open')
    expect(router.currentRoute.value.fullPath).toBe('/#projects')
  })

  it('menutup menu mobile dengan tombol Escape dan mengembalikan fokus ke tombol toggle', async () => {
    const { wrapper } = await mountAppAt('/')
    const toggleBtn = wrapper.find('button.cg-nav-toggle')

    await toggleBtn.trigger('click')
    expect(toggleBtn.attributes('aria-expanded')).toBe('true')

    const firstLink = wrapper.find('#primary-nav-menu a')
    firstLink.element.focus()
    expect(document.activeElement).toBe(firstLink.element)

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()

    expect(toggleBtn.attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('#primary-nav-menu').classes()).not.toContain('cg-nav--open')
    expect(document.activeElement).toBe(toggleBtn.element)
  })
})
