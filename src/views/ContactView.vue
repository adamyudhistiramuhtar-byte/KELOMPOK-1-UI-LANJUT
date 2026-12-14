<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import ArrowRightIcon from '../components/ArrowRightIcon.vue'
import { useCommonGroundData } from '../composables/useCommonGroundData'

const { status, data, error, retry } = useCommonGroundData()
const contacts = computed(() => data.value.contacts)

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String((error.value && error.value.message) || error.value)
    : ''
)
</script>

<template>
  <section class="cg-section">
    <div class="cg-navy-band cg-navy-band--centered">
      <div class="cg-container cg-section">
        <p class="cg-eyebrow">Contact · /contact</p>
        <h1 class="cg-navy-band__display">
          Connect with the team.
          <em>One shared direction.</em>
        </h1>
        <p class="cg-lead">
          Approved professional links for each member of CommonGround. No contact form or shared
          inbox is used.
        </p>
        <div class="cg-actions">
          <RouterLink class="cg-btn cg-btn--inverted" to="/team">
            <span>Browse Member Profiles</span>
            <ArrowRightIcon />
          </RouterLink>
        </div>
      </div>
    </div>

    <StatePanel
      v-if="status === 'loading'"
      title="Loading contacts"
      message="Loading approved contact links from the data source."
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="status === 'error'"
      variant="error"
      title="Failed to load contacts"
      :message="errorMessage"
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="contacts.length === 0"
      title="No contacts available"
      message="No approved professional links are available yet."
    />

    <div v-else class="cg-grid cg-grid--2">
      <SummaryCard
        v-for="member in contacts"
        :key="member.slug"
        :title="member.name"
        :meta="member.role"
      >
        <template #actions>
          <a
            v-for="link in member.public_links"
            :key="link.url"
            class="cg-link"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ link.label }}
          </a>
          <RouterLink class="cg-link" :to="`/team/${member.slug}`">View profile</RouterLink>
        </template>
      </SummaryCard>
    </div>
  </section>
</template>
