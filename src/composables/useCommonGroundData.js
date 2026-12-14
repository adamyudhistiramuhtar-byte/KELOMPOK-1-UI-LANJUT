import { computed, ref } from 'vue'
import { fetchAllData, getApiClient, loadLocalData } from '../services/portfolioData'

const EMPTY_DATA = () => ({ members: [], projects: [], contacts: [] })

export function useCommonGroundData({ apiClient } = {}) {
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
  let initialized = false

  async function ensureData() {
    if (initialized) return status.value !== 'error'
    initialized = true
    if (!useApi) {
      data.value = loadLocalData()
      status.value = 'ready'
      return true
    }
    status.value = 'loading'
    try {
      data.value = await fetchAllData(client)
      status.value = 'ready'
    } catch (e) {
      status.value = 'error'
      error.value = e
    }
    return status.value === 'ready'
  }

  if (useApi) {
    ensureData()
  }

  function retry() {
    status.value = 'loading'
    data.value = EMPTY_DATA()
    error.value = null
    initialized = false
    ensureData()
  }

  return {
    status: computed(() => status.value),
    source: computed(() => (useApi ? 'api' : 'local')),
    data: computed(() => data.value),
    error: computed(() => error.value),
    retry,
  }
}
