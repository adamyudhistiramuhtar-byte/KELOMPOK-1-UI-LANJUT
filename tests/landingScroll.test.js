import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'
import {
  activeLandingSection,
  prefersReducedMotion,
  resolveActiveSectionFromViewport,
  setActiveLandingSection,
} from '../src/composables/useLandingSectionSpy'

let activeWrapper = null

async function mountLanding(path = '/') {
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

describe('Scroll-spy landing page & sinkronisasi header (#7 + #8)', () => {
  afterEach(() => {
    activeWrapper?.unmount()
    activeWrapper = null
    setActiveLandingSection('home')
    vi.restoreAllMocks()
  })

  it('memetakan 4 section semantik (#home, #team, #projects, #contact) di HomeView', async () => {
    const { wrapper } = await mountLanding('/')

    expect(wrapper.find('section#home').exists()).toBe(true)
    expect(wrapper.find('section#home').text()).toContain('Who we are')
    expect(wrapper.find('section#team').exists()).toBe(true)
    expect(wrapper.find('section#team').text()).toContain('Principles that shape our practice')
    expect(wrapper.find('section#projects').exists()).toBe(true)
    expect(wrapper.find('section#projects h2').text()).toBe('Selected works')
    expect(wrapper.find('section#contact').exists()).toBe(true)
  })

  it('memindahkan indikator aktif sesuai posisi batas baca dan mengaktifkan Contact di dasar halaman tanpa mengubah fokus atau history', async () => {
    const { wrapper, router } = await mountLanding('/')

    const focusTarget = wrapper.find('.cg-wordmark').element
    focusTarget.focus()
    const pushSpy = vi.spyOn(router, 'push')

    const headerEl = wrapper.find('[data-cg-header]').element
    vi.spyOn(headerEl, 'getBoundingClientRect').mockReturnValue({ height: 72, top: 0 })

    const homeEl = document.getElementById('home')
    const teamEl = document.getElementById('team')
    const projectsEl = document.getElementById('projects')
    const contactEl = document.getElementById('contact')

    vi.spyOn(homeEl, 'getBoundingClientRect').mockReturnValue({ top: -900 })
    vi.spyOn(teamEl, 'getBoundingClientRect').mockReturnValue({ top: -400 })
    vi.spyOn(projectsEl, 'getBoundingClientRect').mockReturnValue({ top: 40 })
    vi.spyOn(contactEl, 'getBoundingClientRect').mockReturnValue({ top: 650 })

    Object.defineProperty(window, 'scrollY', { value: 900, configurable: true })
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: 2600,
      configurable: true,
    })

    expect(resolveActiveSectionFromViewport()).toBe('projects')
    setActiveLandingSection(resolveActiveSectionFromViewport())
    await flushPromises()

    expect(wrapper.findAll('.cg-nav__link--active')).toHaveLength(1)
    expect(wrapper.find('.cg-nav__link--active').text()).toBe('Projects')
    expect(pushSpy).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(focusTarget)

    // Posisi paling bawah -> Contact aktif meski bagian penutup pendek
    Object.defineProperty(window, 'scrollY', { value: 1800, configurable: true })
    expect(resolveActiveSectionFromViewport()).toBe('contact')
    setActiveLandingSection(resolveActiveSectionFromViewport())
    await flushPromises()

    expect(wrapper.findAll('.cg-nav__link--active')).toHaveLength(1)
    expect(wrapper.find('.cg-nav__link--active').text()).toBe('Contact')
  })

  it('menghormati prefers-reduced-motion pada deteksi perilaku scroll', () => {
    const matchMediaSpy = vi.fn().mockReturnValue({ matches: true })
    Object.defineProperty(window, 'matchMedia', { value: matchMediaSpy, configurable: true })

    expect(prefersReducedMotion()).toBe(true)

    matchMediaSpy.mockReturnValue({ matches: false })
    expect(prefersReducedMotion()).toBe(false)
    expect(activeLandingSection.value).toBe('home')
  })
})
