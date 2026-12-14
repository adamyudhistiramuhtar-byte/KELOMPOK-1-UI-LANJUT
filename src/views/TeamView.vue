<script setup>
import { computed } from 'vue'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { useCommonGroundData } from '../composables/useCommonGroundData'

const { status, data, error, retry } = useCommonGroundData()
const members = computed(() => data.value.members)

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String((error.value && error.value.message) || error.value)
    : ''
)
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
      title="Loading team members"
      message="Loading team members from the data source."
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="status === 'error'"
      variant="error"
      title="Failed to load team members"
      :message="errorMessage"
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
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
