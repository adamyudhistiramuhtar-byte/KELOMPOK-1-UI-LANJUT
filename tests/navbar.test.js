import { afterEach, describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'

let activeWrapper = null

async function mountAppAt(path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()

  const wrapper = mount(App, {
    attachTo: document.body,
    global: { plugins: [router] },
  })
  activeWrapper = wrapper
  return { wrapper, router }
}

describe('AppNavbar responsif, active route, & keyboard', () => {
  afterEach(() => {
    activeWrapper?.unmount()
    activeWrapper = null
  })

  it.each([
    ['/', 'Home'],
    ['/team', 'Our Team'],
    ['/team/adam', 'Our Team'],
    ['/projects', 'Projects'],
    ['/projects/campus-notes', 'Projects'],
    ['/contact', 'Contact'],
  ])('menandai tepat satu tautan aktif pada rute %s (%s)', async (path, activeLabel) => {
    const { wrapper } = await mountAppAt(path)

    const activeLinks = wrapper.findAll('.cg-nav__link--active')
    expect(activeLinks).toHaveLength(1)
    expect(activeLinks[0].text()).toContain(activeLabel)
    expect(activeLinks[0].attributes('aria-current')).toBe('page')
  })

  it('menampilkan menu final HOME | OUR TEAM | PROJECTS | CONTACT', async () => {
    const { wrapper } = await mountAppAt('/')
    const nav = wrapper.find('#primary-nav-menu')

    expect(nav.text()).toContain('Home')
    expect(nav.text()).toContain('Our Team')
    expect(nav.text()).toContain('Projects')
    expect(nav.text()).toContain('Contact')
    expect(nav.text()).not.toContain('The Crew')
    expect(nav.text()).not.toContain('The Work')

    expect(nav.find('a[href="/"]').exists()).toBe(true)
    expect(nav.find('a[href="/team"]').exists()).toBe(true)
    expect(nav.find('a[href="/projects"]').exists()).toBe(true)
    expect(nav.find('a[href="/contact"]').exists()).toBe(true)
  })

  it('membuka dan menutup menu mobile lewat tombol toggle', async () => {
    const { wrapper } = await mountAppAt('/')
    const toggleBtn = wrapper.find('button.cg-nav-toggle')
    const nav = wrapper.find('#primary-nav-menu')

    expect(toggleBtn.attributes('aria-expanded')).toBe('false')
    expect(toggleBtn.attributes('aria-controls')).toBe('primary-nav-menu')
    expect(nav.classes()).not.toContain('cg-nav--open')

    await toggleBtn.trigger('click')
    expect(toggleBtn.attributes('aria-expanded')).toBe('true')
    expect(nav.classes()).toContain('cg-nav--open')

    await toggleBtn.trigger('click')
    expect(toggleBtn.attributes('aria-expanded')).toBe('false')
    expect(nav.classes()).not.toContain('cg-nav--open')
  })

  it('menutup menu mobile dengan Escape dan mengembalikan fokus ke tombol toggle', async () => {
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

  it('menavigasi ke halaman Projects lewat tautan navigasi', async () => {
    const { wrapper, router } = await mountAppAt('/')
    const projectsLink = wrapper.find('header a[href="/projects"]')

    expect(projectsLink.exists()).toBe(true)
    await projectsLink.trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.fullPath).toBe('/projects')
    expect(wrapper.find('.cg-nav__link--active').text()).toContain('Projects')
  })
})
