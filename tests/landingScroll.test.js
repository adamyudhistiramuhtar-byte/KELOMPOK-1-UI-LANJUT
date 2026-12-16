import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../src/App.vue'
import { createAppRouter } from '../src/router'
import { prefersReducedMotion } from '../src/composables/useLandingSectionSpy'

let activeWrapper = null

async function mountAt(path = '/') {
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

describe('Home KELOMPOK 1 — brand, sections, dan CTA', () => {
  afterEach(() => {
    activeWrapper?.unmount()
    activeWrapper = null
    vi.restoreAllMocks()
  })

  it('menampilkan brand, hero, dan supporting line sesuai spesifikasi', async () => {
    const { wrapper } = await mountAt('/')
    const text = wrapper.text()

    expect(text).toContain('KELOMPOK 1')
    expect(text).toContain('Creative Tech Collective')
    expect(wrapper.find('h1').text()).toContain('WE MAKE')
    expect(text).toContain('DESIGN / DEVELOP / EXPERIMENT')
    expect(text).not.toContain('OFFSCRIPT')
  })

  it('memiliki seluruh section Home: capabilities, projects, team, values, closing', async () => {
    const { wrapper } = await mountAt('/')
    const text = wrapper.text()

    expect(text).toContain("WE'RE INTO MAKING COOL THINGS.")
    expect(text).toContain('OKAY, ENOUGH ABOUT US. LOOK AT THIS.')
    expect(text).toContain('THE PEOPLE. THE BRAINS. THE PERSONALITIES.')
    expect(text).toContain('WE HAVE OUR OWN KIND OF CRAZY.')
    expect(text).toContain('Stay Curious')
    expect(text).toContain('Build Together')
    expect(text).toContain('Details Matter')
    expect(text).toContain('YOU MADE IT THIS FAR. SAY HI?')
  })

  it('menampilkan project highlight dan team preview dari data layer', async () => {
    const { wrapper } = await mountAt('/')

    expect(wrapper.find('a[href="/projects/commonground-portal"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/team/adam"]').exists()).toBe(true)
  })

  it('mengarahkan CTA hero dan closing ke rute yang benar', async () => {
    const { wrapper } = await mountAt('/')

    const explore = wrapper.findAll('a').find((a) => a.text().includes('EXPLORE THE WORK'))
    expect(explore?.attributes('href')).toBe('/projects')

    const meet = wrapper.findAll('a').find((a) => a.text().includes('MEET THE TEAM'))
    expect(meet?.attributes('href')).toBe('/team')

    const talk = wrapper.findAll('a').find((a) => a.text().includes("LET'S TALK"))
    expect(talk?.attributes('href')).toBe('/contact')
  })

  it('menghormati prefers-reduced-motion', () => {
    const matchMediaSpy = vi.fn().mockReturnValue({ matches: true })
    Object.defineProperty(window, 'matchMedia', { value: matchMediaSpy, configurable: true })

    expect(prefersReducedMotion()).toBe(true)

    matchMediaSpy.mockReturnValue({ matches: false })
    expect(prefersReducedMotion()).toBe(false)
  })
})
