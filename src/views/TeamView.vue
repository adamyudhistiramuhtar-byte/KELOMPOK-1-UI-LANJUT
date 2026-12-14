<script setup>
import { computed, ref } from 'vue'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { createPortfolioApi } from '../services/portfolioApi'
import { getLocalMembers } from '../data/mockPortfolio'

const api = createPortfolioApi()

const members = ref([])
const status = ref('loading') // 'loading' | 'ready' | 'error'
const error = ref(null)

const errorMessage = computed(() => {
  if (error.value?.code === 'not_configured') {
    return 'The data service is not configured on the development environment (VITE_API_BASE_URL).'
  }
  return 'Sorry, data failed to load. Please try again.'
})

async function loadMembers() {
  if (!api.isConfigured()) {
    members.value = getLocalMembers()
    status.value = 'ready'
    return
  }

  status.value = 'loading'
  error.value = null

  try {
    members.value = await api.listMembers()
    status.value = 'ready'
  } catch (e) {
    status.value = 'error'
    error.value = e
  }
}

loadMembers()

function retryLoad() {
  loadMembers()
}
</script>

<template>
  <section class="cg-section">
    <p class="cg-eyebrow">Our Team · /team</p>
    <h1 class="cg-page-title">Our Team</h1>
    <p class="cg-lead">
      Meet the people behind CommonGround. Select any member card to view their profile, skills, and
      individual works.
    </p>

    <StatePanel
      v-if="status === 'loading'"
      title="Loading members"
      message="Loading member data..."
    />

    <StatePanel
      v-else-if="status === 'error'"
      variant="error"
      :title="'Failed to load members'"
      :message="errorMessage"
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--primary" @click="retryLoad">Try Again</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="members.length === 0"
      title="No team members available"
      message="There are currently no published members available."
    />

    <div v-else class="cg-grid cg-grid--3">
      <SummaryCard
        v-for="member in members"
        :key="member.slug"
        :title="member.name"
        :meta="member.role"
        :image-url="member.photo_url"
        :image-alt="`Photo of ${member.name}`"
        :tags="member.skills"
        tags-label="Skills"
        :to="`/team/${member.slug}`"
        link-label="View profile"
        placeholder
      />
    </div>
  </section>
</template>
