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

  it('tidak menampilkan professional role, skills, atau teknologi di kartu anggota halaman Our Team', async () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const wrapper = await mountAt('/team')

    expect(wrapper.find('h1').text()).toContain('A BUNCH OF DIFFERENT MINDS')
    expect(wrapper.find('a[href="/team/alexius"]').exists()).toBe(true)

    const memberGridText = wrapper.find('.cg-team-grid').text()
    expect(memberGridText).not.toContain('Project Manager')
    expect(memberGridText).not.toContain('Frontend')
    expect(memberGridText).not.toContain('Skills')
    expect(memberGridText).not.toContain('Vue 3')
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('menampilkan hanya tautan kontak yang tercatat di inventaris publik', async () => {
    const wrapper = await mountAt('/team')

    const adamCard = wrapper
      .findAll('.cg-member-card')
      .find((card) => card.find('.cg-member-card__name').text() === 'Adam')
    expect(adamCard).toBeTruthy()
    expect(adamCard.find('a[href="https://github.com/adamyudhistiramuhtar-byte"]').exists()).toBe(
      true
    )
    for (const card of wrapper.findAll('.cg-member-card__links')) {
      expect(card.get('a[href^="https://www.linkedin.com/in/"]').attributes('target')).toBe(
        '_blank'
      )
      expect(card.get('a[href^="mailto:"]').attributes('target')).toBeUndefined()
      expect(card.findAll('.cg-social-icon')).toHaveLength(3)
    }
  })

  it('mendukung pencarian dan filter All, Members, dan Projects di halaman Our Team', async () => {
    const wrapper = await mountAt('/team')

    expect(wrapper.findAll('.cg-member-card')).toHaveLength(6)
    expect(wrapper.findAll('.cg-project-card').length).toBeGreaterThan(0)

    const filterButtons = wrapper.findAll('.cg-filter-pill')
    expect(filterButtons.map((btn) => btn.text())).toEqual(['All', 'Members', 'Projects'])

    await filterButtons[1].trigger('click')
    expect(wrapper.findAll('.cg-member-card')).toHaveLength(6)
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(0)

    await filterButtons[2].trigger('click')
    expect(wrapper.findAll('.cg-member-card')).toHaveLength(0)
    expect(wrapper.findAll('.cg-project-card').length).toBeGreaterThan(0)

    const searchInput = wrapper.find('#team-search')
    await searchInput.setValue('SIRIS')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(1)
    expect(wrapper.find('.cg-project-card__title').text()).toContain('SIRIS')

    await filterButtons[0].trigger('click')
    await searchInput.setValue('Panji')
    expect(wrapper.findAll('.cg-member-card')).toHaveLength(1)
    expect(wrapper.find('.cg-member-card__name').text()).toBe('Panji')
    expect(wrapper.findAll('.cg-project-card').length).toBeGreaterThan(0)
  })

  it('membuka profil anggota dengan bio, keahlian, tautan GitHub, dan galeri karya', async () => {
    const wrapper = await mountAt('/team/alexius')

    expect(wrapper.find('h1').text()).toBe('Alexius')
    expect(wrapper.text()).toContain('Alexius Prasta Nugraha')
    expect(wrapper.find('a[href="https://github.com/alexiusprst-tech"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('MORE OF THE CREW')
    expect(wrapper.find('.cg-member-profile__bio').text()).toContain(
      'Mengerjakan sisi frontend dan backend aplikasi'
    )
    const toolkit = wrapper.find('.cg-member-profile__toolkit')
    expect(toolkit.text()).toContain('Vue 3')
    expect(toolkit.findAll('.cg-tag').length).toBeGreaterThanOrEqual(3)
    expect(wrapper.findAll('.cg-portfolio-card')).toHaveLength(4)
    expect(wrapper.find('.cg-portfolio-card__title').text()).toBeTruthy()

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
    expect(
      wrapper
        .find('a[href="https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT"]')
        .exists()
    ).toBe(true)
  })
})
