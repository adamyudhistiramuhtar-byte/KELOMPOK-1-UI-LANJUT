import { computed, ref } from 'vue'
import {
  fetchAllData,
  fetchMemberData,
  fetchProjectData,
  getApiClient,
  loadLocalData,
} from '../services/portfolioData'

const EMPTY_DATA = () => ({ members: [], projects: [], contacts: [] })
const resourceLoaders = new Map([
  ['members', fetchMemberData],
  ['projects', fetchProjectData],
])
const pendingRequests = new Map()

export function usePortfolioData({ apiClient, resource } = {}) {
  const client = apiClient || getApiClient()
  const env = import.meta.env || {}
  const forced = env.VITE_FORCE_API === 'true'
  const injected = Boolean(apiClient)
  const useApi =
    typeof client?.isConfigured === 'function' &&
    client.isConfigured() &&
    (forced || injected || env.MODE !== 'test')

  const status = ref(useApi ? 'loading' : 'ready')
  const data = ref(useApi ? EMPTY_DATA() : loadLocalData())
  const error = ref(null)

  function requestData() {
    const load = resourceLoaders.get(resource) ?? fetchAllData
    if (injected || !resource) return load(client)
    if (!pendingRequests.has(resource)) {
      pendingRequests.set(
        resource,
        load(client).finally(() => pendingRequests.delete(resource))
      )
    }
    return pendingRequests.get(resource)
  }

  async function load() {
    status.value = 'loading'
    error.value = null
    try {
      data.value = { ...EMPTY_DATA(), ...(await requestData()) }
      status.value = 'ready'
    } catch (e) {
      status.value = 'error'
      error.value = e
    }
  }

  if (useApi) load()

  function retry() {
    if (useApi && status.value !== 'loading') return load()
  }

  return {
    status: computed(() => status.value),
    source: computed(() => (useApi ? 'api' : 'local')),
    data: computed(() => data.value),
    error: computed(() => error.value),
    retry,
  }
}
