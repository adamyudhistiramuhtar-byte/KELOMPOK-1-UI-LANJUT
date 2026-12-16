import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import { ref } from 'vue'
import { createAppRouter } from '../src/router'

const state = vi.hoisted(() => ({
  status: 'ready',
  data: { members: [], projects: [], contacts: [] },
  error: null,
  retry: vi.fn(),
}))

vi.mock('../src/composables/usePortfolioData', () => ({
  usePortfolioData: () => ({
    status: ref(state.status),
    source: ref('api'),
    data: ref(state.data),
    error: ref(state.error),
    retry: state.retry,
  }),
}))

async function mountTeam() {
  const router = createAppRouter(createMemoryHistory())
  await router.push('/team')
  await router.isReady()
  const { default: TeamView } = await import('../src/views/TeamView.vue')
  return mount(TeamView, { global: { plugins: [router] } })
}

describe('State UI di view (loading, error, retry, ready)', () => {
  it('menampilkan panel loading saat status loading', async () => {
    state.status = 'loading'
    state.error = null
    const wrapper = await mountTeam()

    expect(wrapper.text()).toContain('GETTING THE CREW READY...')
  })

  it('menampilkan panel error dengan tombol retry saat status error', async () => {
    state.status = 'error'
    state.error = { message: 'API tidak tersedia' }
    const wrapper = await mountTeam()

    expect(wrapper.text()).toContain("OOPS. THAT WASN'T PART OF THE PLAN.")
    expect(wrapper.text()).toContain('API tidak tersedia')

    const retryButton = wrapper
      .findAll('button')
      .find((b) => b.text().includes('GIVE IT ANOTHER SHOT'))
    expect(retryButton).toBeTruthy()
    await retryButton.trigger('click')
    expect(state.retry).toHaveBeenCalled()
  })

  it('menampilkan data saat status ready', async () => {
    state.status = 'ready'
    state.error = null
    state.data = {
      members: [
        {
          slug: 'adam',
          name: 'Adam Yudhistira Muhtar',
          preferred_name: 'Adam',
          personality: null,
          hobbies: [],
          public_links: [],
        },
      ],
      projects: [],
      contacts: [],
    }
    const wrapper = await mountTeam()

    expect(wrapper.text()).toContain('Adam')
    expect(wrapper.text()).not.toContain('GETTING THE CREW READY...')
  })
})
