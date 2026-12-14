<script setup>
import { computed } from 'vue'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { getLocalMembers } from '../data/mockPortfolio'

const members = computed(() => getLocalMembers())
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
      v-if="members.length === 0"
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
