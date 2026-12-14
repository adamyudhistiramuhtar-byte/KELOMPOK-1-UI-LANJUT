import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'
import { ref } from 'vue'

const state = vi.hoisted(() => ({
  status: 'ready',
  data: { members: [], projects: [], contacts: [] },
  error: null,
  retry: vi.fn(),
}))

vi.mock('../src/composables/useCommonGroundData', () => ({
  useCommonGroundData: () => ({
    status: ref(state.status),
    source: ref('api'),
    data: ref(state.data),
    error: ref(state.error),
    retry: state.retry,
  }),
}))

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', component: { template: '<div />' } }],
})

describe('State UI di view (#22: loading, empty, error, retry)', () => {
  it('menampilkan panel loading dan tombol retry saat status loading', async () => {
    state.status = 'loading'
    const { default: TeamView } = await import('../src/views/TeamView.vue')
    const wrapper = mount(TeamView, { global: { plugins: [router] } })

    expect(wrapper.text()).toContain('Loading team members')
    expect(wrapper.find('button.cg-btn--secondary').text()).toContain('Retry')
  })

  it('menampilkan panel error dan tombol retry saat status error', async () => {
    state.status = 'error'
    state.error = { message: 'API tidak tersedia' }
    const { default: TeamView } = await import('../src/views/TeamView.vue')
    const wrapper = mount(TeamView, { global: { plugins: [router] } })

    expect(wrapper.text()).toContain('Failed to load team members')
    expect(wrapper.text()).toContain('API tidak tersedia')
    expect(wrapper.find('button.cg-btn--secondary').text()).toContain('Retry')
  })

  it('menampilkan data lokal saat status ready', async () => {
    state.status = 'ready'
    state.error = null
    state.data = {
      members: [
        {
          slug: 'adam',
          name: 'Adam Yudhistira Muhtar',
          role: 'Project Manager',
          skills: ['Project Management'],
          public_links: [],
          portfolio_items: [],
        },
      ],
      projects: [],
      contacts: [],
    }
    const { default: TeamView } = await import('../src/views/TeamView.vue')
    const wrapper = mount(TeamView, { global: { plugins: [router] } })

    expect(wrapper.text()).toContain('Adam Yudhistira Muhtar')
    expect(wrapper.text()).not.toContain('Loading team members')
  })
})
