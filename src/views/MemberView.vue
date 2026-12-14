<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { getLocalMemberBySlug, getLocalMembers } from '../data/mockPortfolio'

const route = useRoute()

// Parameter rute memakai `:id` demi kompatibilitas repo, dengan nilai berupa slug.
const memberSlug = computed(() => String(route.params.id ?? ''))
const member = computed(() => getLocalMemberBySlug(memberSlug.value))
const otherMembers = computed(() =>
  getLocalMembers().filter((item) => item.slug !== memberSlug.value)
)
</script>

<template>
  <section class="cg-section">
    <nav class="cg-breadcrumb" aria-label="Breadcrumb">
      <RouterLink class="cg-link" to="/team">← Back to Our Team</RouterLink>
    </nav>

    <p class="cg-eyebrow">Member Profile · /team/{{ memberSlug }}</p>

    <StatePanel
      v-if="!member"
      heading-tag="h1"
      title="Profil tidak ditemukan"
      :message="`Anggota dengan slug '${memberSlug}' tidak ditemukan.`"
    >
      <template #actions>
        <RouterLink class="cg-btn cg-btn--primary" to="/team">Back to Our Team</RouterLink>
      </template>
    </StatePanel>

    <article v-else class="cg-detail cg-section">
      <h1 class="cg-page-title">{{ member.name }}</h1>
      <p class="cg-card__meta">{{ member.role }}</p>
      <p v-if="member.bio" class="cg-lead">{{ member.bio }}</p>

      <ul v-if="member.skills?.length" class="cg-tag-list" aria-label="Skills">
        <li v-for="skill in member.skills" :key="skill" class="cg-tag">{{ skill }}</li>
      </ul>

      <div v-if="member.public_links?.length" class="cg-actions">
        <a
          v-for="link in member.public_links"
          :key="link.url"
          class="cg-btn cg-btn--secondary"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ link.label }}
        </a>
      </div>

      <section class="cg-section cg-divider" aria-labelledby="member-works-title">
        <h2 id="member-works-title" class="cg-section-title">Selected Works</h2>

        <StatePanel
          v-if="!member.portfolio_items?.length"
          title="No portfolio items yet"
          message="This member has not published individual portfolio works yet."
        />

        <div v-else class="cg-grid cg-grid--2">
          <SummaryCard
            v-for="item in member.portfolio_items"
            :key="item.title"
            heading-tag="h3"
            :title="item.title"
            :summary="item.description || ''"
            :image-url="item.image_url"
            :image-alt="item.title"
            :tags="item.technologies"
            tags-label="Technologies"
          >
            <template v-if="item.external_url" #actions>
              <a
                class="cg-link"
                :href="item.external_url"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open external link
              </a>
            </template>
          </SummaryCard>
        </div>
      </section>

      <section
        v-if="otherMembers.length"
        class="cg-section cg-divider"
        aria-labelledby="other-members-title"
      >
        <h2 id="other-members-title" class="cg-section-title">Other Team Members</h2>
        <div class="cg-actions">
          <RouterLink
            v-for="peer in otherMembers"
            :key="peer.slug"
            class="cg-btn cg-btn--secondary"
            :to="`/team/${peer.slug}`"
          >
            {{ peer.name }}
          </RouterLink>
        </div>
      </section>
    </article>
  </section>
</template>
