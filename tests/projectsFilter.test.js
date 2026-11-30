import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import ProjectsView from '../src/views/ProjectsView.vue'
import HomeView from '../src/views/HomeView.vue'
import { createAppRouter } from '../src/router'

async function mountView(Component, path) {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  await router.isReady()

  return mount(Component, {
    global: {
      plugins: [router],
    },
  })
}

describe('ProjectsView search & filter + CTA tunggal Explore our work', () => {
  it('HomeView hanya memiliki satu tombol aksi Explore our work', async () => {
    const wrapper = await mountView(HomeView, '/')
    const exploreButtons = wrapper
      .findAll('a')
      .filter((link) => link.text().trim() === 'Explore our work')

    expect(exploreButtons).toHaveLength(1)
    expect(exploreButtons[0].attributes('href')).toBe('/projects')
  })

  it('menyaring proyek berdasarkan kueri pencarian, kategori, dan status serta mereset lewat Clear filters', async () => {
    const wrapper = await mountView(ProjectsView, '/projects')

    expect(wrapper.findAll('article.cg-card')).toHaveLength(3)
    expect(wrapper.find('button.cg-clear-btn').attributes('disabled')).toBeDefined()

    // Cari berdasarkan kata kunci
    await wrapper.find('#project-search').setValue('Contrast')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(1)
    expect(wrapper.text()).toContain('Design Token Contrast Auditor')
    expect(wrapper.find('button.cg-clear-btn').attributes('disabled')).toBeUndefined()

    // Reset filter
    await wrapper.find('button.cg-clear-btn').trigger('click')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(3)

    // Filter kategori + status
    await wrapper.find('#project-category').setValue('Web Application')
    await wrapper.find('#project-status').setValue('in_progress')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(1)
    expect(wrapper.text()).toContain('CommonGround Team Portfolio')

    // Kombinasi tanpa hasil -> tampilkan StatePanel kosong dengan tombol reset
    await wrapper.find('#project-status').setValue('completed')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(0)
    expect(wrapper.text()).toContain('No matching projects')

    await wrapper.find('.cg-state-box button').trigger('click')
    expect(wrapper.findAll('article.cg-card')).toHaveLength(3)
  })
})
