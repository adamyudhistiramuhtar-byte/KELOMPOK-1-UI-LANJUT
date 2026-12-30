import { describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import ProjectsView from '../src/views/ProjectsView.vue'
import { createAppRouter } from '../src/router'
import * as portfolioData from '../src/composables/usePortfolioData'

async function mountProjects() {
  const router = createAppRouter(createMemoryHistory())
  await router.push('/projects')
  await router.isReady()

  return mount(ProjectsView, {
    global: { plugins: [router] },
  })
}

describe('ProjectsView — search, category, sort, result count, empty', () => {
  it('menampilkan 18 project dengan featured dipisah dari grid "the rest"', async () => {
    const wrapper = await mountProjects()

    expect(wrapper.text()).toContain('Showing 18 of 18 projects')
    expect(wrapper.find('.cg-featured').exists()).toBe(true)
    // Grid "the rest" tidak menduplikasi featured saat tanpa filter.
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(17)
    expect(wrapper.find('button.cg-clear-btn').attributes('disabled')).toBeDefined()
  })

  it('mencari berdasarkan judul dan mereset lewat clear filter', async () => {
    const wrapper = await mountProjects()

    await wrapper.find('#project-search').setValue('SIRIS')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(1)
    expect(wrapper.text()).toContain('SIRIS — Sistem Informasi Rekonsiliasi & Inventaris Stok')
    expect(wrapper.find('button.cg-clear-btn').attributes('disabled')).toBeUndefined()

    await wrapper.find('button.cg-clear-btn').trigger('click')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(17)
  })

  it('mencari berdasarkan teknologi dan kategori', async () => {
    const wrapper = await mountProjects()

    await wrapper.find('#project-search').setValue('YOLOv8')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(1)
    expect(wrapper.text()).toContain('PAKAR-AIR — Sistem Pakar Klasifikasi Sanitasi Air')

    await wrapper.find('button.cg-clear-btn').trigger('click')

    await wrapper.find('#project-category').setValue('Event Management')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(3)
    expect(wrapper.text()).toContain('Aplikasi Manajemen Acara — Praktikum UI Lanjut')
    expect(wrapper.text()).toContain('Showing 3 of 18 projects')
  })

  it('menampilkan empty state dan tombol reset saat tidak ada hasil', async () => {
    const wrapper = await mountProjects()

    await wrapper.find('#project-search').setValue('zzz-tidak-ada')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(0)
    expect(wrapper.text()).toContain('NOTHING MATCHED. MAYBE TRY ANOTHER VIBE?')

    await wrapper.find('.cg-state-box button').trigger('click')
    expect(wrapper.findAll('.cg-project-card')).toHaveLength(17)
  })

  it('menyediakan opsi sorting FEATURED, LATEST FIRST, dan OLDEST FIRST', async () => {
    const wrapper = await mountProjects()
    const options = wrapper.findAll('#project-sort option').map((option) => option.text())

    expect(options).toEqual(['FEATURED', 'LATEST FIRST', 'OLDEST FIRST'])

    await wrapper.find('#project-sort').setValue('oldest')
    expect(wrapper.find('#project-sort').element.value).toBe('oldest')
  })

  it('mereset pilihan sort meskipun pencarian dan kategori tidak aktif', async () => {
    const wrapper = await mountProjects()

    await wrapper.find('#project-sort').setValue('latest')
    const clearButton = wrapper.find('button.cg-clear-btn')
    expect(clearButton.attributes('disabled')).toBeUndefined()

    await clearButton.trigger('click')
    expect(wrapper.find('#project-sort').element.value).toBe('featured')
  })

  it('membandingkan tahun dan tanggal API secara kronologis, dengan tanggal kosong di akhir', async () => {
    const projects = [
      { slug: 'undated', title: 'Undated' },
      { slug: 'year', title: 'Year', year: '2026' },
      { slug: 'created', title: 'Created', createdAt: '2025-09-01T00:00:00Z' },
    ]
    const spy = vi.spyOn(portfolioData, 'usePortfolioData').mockReturnValue({
      status: ref('ready'),
      data: ref({ projects }),
      error: ref(null),
      retry: vi.fn(),
    })

    try {
      const wrapper = await mountProjects()
      const cardTitles = () => wrapper.findAll('.cg-project-card__title').map((card) => card.text())

      await wrapper.find('#project-sort').setValue('latest')
      expect(cardTitles()).toEqual(['Year', 'Created', 'Undated'])

      await wrapper.find('#project-sort').setValue('oldest')
      expect(cardTitles()).toEqual(['Created', 'Year', 'Undated'])
    } finally {
      spy.mockRestore()
    }
  })
})
