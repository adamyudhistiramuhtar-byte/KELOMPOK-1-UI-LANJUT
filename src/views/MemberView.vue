<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { createPortfolioApi } from '../services/portfolioApi'
import { getLocalMemberBySlug, getLocalMembers } from '../data/mockPortfolio'

const route = useRoute()

// Parameter rute memakai `:id` demi kompatibilitas repo, dengan nilai berupa slug.
const memberSlug = computed(() => String(route.params.id ?? ''))

const api = createPortfolioApi()

const member = ref(null)
const allMembers = ref([])
const status = ref('loading') // 'loading' | 'ready' | 'error'
const error = ref(null)

const errorMessage = computed(() => {
  if (error.value?.code === 'not_configured') {
    return 'The data service is not configured on the development environment (VITE_API_BASE_URL).'
  }
  return 'Sorry, data failed to load. Please try again.'
})

let loadRequestId = 0

async function loadMemberData() {
  const currentRequest = ++loadRequestId

  if (!api.isConfigured()) {
    allMembers.value = getLocalMembers()
    member.value = getLocalMemberBySlug(memberSlug.value)
    status.value = 'ready'
    return
  }

  status.value = 'loading'
  error.value = null

  try {
    const [list, found] = await Promise.all([api.listMembers(), api.getMember(memberSlug.value)])
    if (currentRequest !== loadRequestId) return
    allMembers.value = list
    member.value = found ?? list.find((item) => item.slug === memberSlug.value)
    status.value = 'ready'
  } catch (e) {
    if (currentRequest !== loadRequestId) return
    status.value = 'error'
    error.value = e
  }
}

watch(memberSlug, loadMemberData, { immediate: true })

const currentIndex = computed(() =>
  allMembers.value.findIndex((item) => item.slug === memberSlug.value)
)
const prevMember = computed(() =>
  currentIndex.value > 0 ? allMembers.value[currentIndex.value - 1] : null
)
const nextMember = computed(() =>
  currentIndex.value !== -1 && currentIndex.value < allMembers.value.length - 1
    ? allMembers.value[currentIndex.value + 1]
    : null
)
const otherMembers = computed(() =>
  allMembers.value.filter((item) => item.slug !== memberSlug.value)
)
</script>

<template>
  <section class="cg-section">
    <nav class="cg-breadcrumb" aria-label="Breadcrumb">
      <RouterLink class="cg-link" to="/team">← Back to Our Team</RouterLink>
    </nav>

    <p class="cg-eyebrow">Member Profile · /team/{{ memberSlug }}</p>

    <StatePanel
      v-if="status === 'loading'"
      title="Loading member"
      message="Loading member data..."
    />

    <StatePanel
      v-else-if="status === 'error'"
      variant="error"
      :title="'Failed to load member'"
      :message="errorMessage"
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--primary" @click="loadMemberData">
          Try Again
        </button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="!member"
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

      <h2 class="cg-section-title">About</h2>
      <p v-if="member.bio" class="cg-lead">{{ member.bio }}</p>
      <p v-else class="cg-muted">This member has not published a biography yet.</p>

      <ul v-if="member.skills?.length" class="cg-tag-list" aria-label="Skills">
        <li v-for="skill in member.skills" :key="skill" class="cg-tag">{{ skill }}</li>
      </ul>

      <div v-if="member.public_links?.length" class="cg-actions">
        <a
          v-for="link in (member.public_links ?? []).filter((item) => Boolean(item?.url))"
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

      <nav
        v-if="prevMember || nextMember"
        class="cg-member-pagination cg-section cg-divider"
        aria-label="Member navigation"
      >
        <RouterLink
          v-if="prevMember"
          class="cg-btn cg-btn--secondary"
          :to="`/team/${prevMember.slug}`"
        >
          ← {{ prevMember.name }}
        </RouterLink>
        <span v-else></span>
        <RouterLink
          v-if="nextMember"
          class="cg-btn cg-btn--secondary"
          :to="`/team/${nextMember.slug}`"
        >
          {{ nextMember.name }} →
        </RouterLink>
      </nav>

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
