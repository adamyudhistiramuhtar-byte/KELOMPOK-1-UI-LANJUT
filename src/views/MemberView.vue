<script setup>
import { computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import { applyPageMeta } from '../router'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import StatePanel from '../components/StatePanel.vue'

const route = useRoute()
const { status, data, error, retry } = usePortfolioData()

const memberSlug = computed(() => String(route.params.id ?? ''))
const allMembers = computed(() => data.value.members)
const member = computed(
  () => allMembers.value.find((item) => item.slug === memberSlug.value) ?? null
)
const otherMembers = computed(() =>
  allMembers.value.filter((item) => item.slug !== memberSlug.value)
)
const memberIndex = computed(() =>
  allMembers.value.findIndex((item) => item.slug === memberSlug.value)
)
const previousMember = computed(() => {
  if (allMembers.value.length < 2 || memberIndex.value < 0) return null
  const index = (memberIndex.value - 1 + allMembers.value.length) % allMembers.value.length
  return allMembers.value[index]
})
const nextMember = computed(() => {
  if (allMembers.value.length < 2 || memberIndex.value < 0) return null
  const index = (memberIndex.value + 1) % allMembers.value.length
  return allMembers.value[index]
})

const displayName = computed(() => member.value?.preferred_name || member.value?.name || '')

const initials = computed(() =>
  String(member.value?.name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
)

function initialsFor(person) {
  return String(person?.name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
}

const facts = computed(() => {
  const current = member.value
  if (!current) return []
  const list = []
  if (current.hobbies?.length) list.push({ label: 'Into', value: current.hobbies.join(', ') })
  if (current.favorites) list.push({ label: 'Favorites', value: current.favorites })
  if (current.fun_fact) list.push({ label: 'Fun fact', value: current.fun_fact })
  return list
})

const hasPersonalContent = computed(() =>
  Boolean(
    member.value?.personality ||
    member.value?.bio ||
    member.value?.skills?.length ||
    member.value?.quote ||
    facts.value.length
  )
)

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading this profile.'
)

watch(
  member,
  (value) => {
    if (value) {
      applyPageMeta({
        title: `${value.name} — KELOMPOK 1`,
        description: `Kenali karakter, minat, dan cerita ${value.name} dari KELOMPOK 1.`,
      })
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="cg-member-view">
    <nav class="cg-breadcrumb-bar" aria-label="Breadcrumb">
      <div class="cg-container cg-breadcrumb-bar__inner">
        <RouterLink to="/">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink to="/team">Our Team</RouterLink>
        <span aria-hidden="true">/</span>
        <span class="cg-breadcrumb-bar__current">{{ displayName || memberSlug }}</span>
      </div>
    </nav>

    <section class="cg-band cg-band--hero cg-band--white">
      <div class="cg-container">
        <LoadingState
          v-if="status === 'loading'"
          title="GETTING THE CREW READY..."
          message="Loading member profile from the data source."
        />
        <ErrorState v-else-if="status === 'error'" :message="errorMessage" @retry="retry" />
        <StatePanel
          v-else-if="!member"
          heading-tag="h1"
          title="NOTHING HERE. YET."
          :message="`Anggota dengan slug '${memberSlug}' tidak ditemukan.`"
        >
          <template #actions>
            <RouterLink class="cg-btn cg-btn--primary" to="/team">BACK TO OUR TEAM ↗</RouterLink>
          </template>
        </StatePanel>

        <article v-else class="cg-member-profile">
          <div class="cg-member-profile__media" aria-hidden="true">
            <img
              v-if="member.photo_url"
              :src="member.photo_url"
              :alt="`Portrait of ${member.name}`"
            />
            <span v-else class="cg-member-profile__initials">{{ initials }}</span>
          </div>

          <div class="cg-member-profile__details">
            <div class="cg-member-profile__badges">
              <span class="cg-pill">Member Profile</span>
              <span v-if="member.role" class="cg-pill cg-pill--role">{{ member.role }}</span>
            </div>
            <h1 class="cg-member-profile__name">{{ displayName }}</h1>
            <p v-if="member.name && member.preferred_name" class="cg-member-profile__subname">
              {{ member.name }}
            </p>

            <div v-if="member.personality" class="cg-member-profile__note">
              <p class="cg-panel__label">Personal note</p>
              <p class="cg-lead">{{ member.personality }}</p>
            </div>

            <div v-if="member.bio" class="cg-member-profile__bio">
              <p class="cg-panel__label">The short version</p>
              <p class="cg-lead">{{ member.bio }}</p>
            </div>

            <div v-if="member.skills?.length" class="cg-member-profile__toolkit">
              <p class="cg-panel__label">What they bring</p>
              <ul class="cg-tag-list" :aria-label="`Keahlian ${displayName}`">
                <li v-for="skill in member.skills" :key="skill" class="cg-tag">{{ skill }}</li>
              </ul>
            </div>

            <div v-if="member.experience" class="cg-member-profile__experience">
              <p class="cg-panel__label">Experience</p>
              <p class="cg-member-profile__experience-value">{{ member.experience }}</p>
            </div>

            <blockquote v-if="member.quote" class="cg-member-profile__quote">
              “{{ member.quote }}”
            </blockquote>

            <ul v-if="facts.length" class="cg-member-facts">
              <li v-for="fact in facts" :key="fact.label" class="cg-member-facts__item">
                <span class="cg-member-facts__label">{{ fact.label }}:</span>
                <span>{{ fact.value }}</span>
              </li>
            </ul>

            <p v-if="!hasPersonalContent" class="cg-member-card__empty">
              Personal notes for this member are still being written. Check back soon.
            </p>

            <div v-if="member.public_links?.length" class="cg-actions">
              <a
                v-for="link in member.public_links"
                :key="link.url"
                class="cg-btn cg-btn--secondary"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ link.label }} ↗
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section
      v-if="member?.portfolio_items?.length"
      class="cg-band cg-band--white"
      aria-labelledby="member-projects-title"
    >
      <div class="cg-container cg-detail-block">
        <p class="cg-eyebrow">Made along the way</p>
        <h2 id="member-projects-title" class="cg-section-title">
          THINGS {{ (displayName || 'THEY').toUpperCase() }} BUILT.
        </h2>
        <div class="cg-portfolio-grid">
          <article
            v-for="(item, index) in member.portfolio_items"
            :key="item.title || index"
            class="cg-portfolio-card"
          >
            <div class="cg-portfolio-card__media">
              <img
                v-if="item.image_url"
                :src="item.image_url"
                :alt="`Preview of ${item.title}`"
                loading="lazy"
              />
              <div
                v-else
                class="cg-cover-placeholder"
                role="img"
                :aria-label="`${item.title} preview`"
              >
                <span class="cg-cover-placeholder__mark" aria-hidden="true">{{
                  String(item.title ?? '✦')
                    .trim()
                    .charAt(0)
                    .toUpperCase()
                }}</span>
                <span class="cg-cover-placeholder__label">Preview coming soon</span>
              </div>
            </div>
            <div class="cg-portfolio-card__body">
              <h3 class="cg-portfolio-card__title">{{ item.title }}</h3>
              <p class="cg-portfolio-card__text">{{ item.description }}</p>
              <ul
                v-if="item.technologies?.length"
                class="cg-tag-list"
                :aria-label="`Teknologi ${item.title}`"
              >
                <li v-for="tech in item.technologies" :key="tech" class="cg-tag">{{ tech }}</li>
              </ul>
              <a
                v-if="item.external_url"
                class="cg-link"
                :href="item.external_url"
                target="_blank"
                rel="noopener noreferrer"
              >
                VIEW THE SOURCE ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <template v-if="member">
      <section v-if="previousMember || nextMember" class="cg-band cg-band--tight cg-band--subtle">
        <div class="cg-container">
          <nav class="cg-member-nav" aria-label="More members">
            <RouterLink
              v-if="previousMember"
              class="cg-member-nav__link"
              :to="`/team/${previousMember.slug}`"
            >
              <span class="cg-member-nav__arrow" aria-hidden="true">←</span>
              <span class="cg-member-nav__meta">
                <span class="cg-member-nav__label">Previous</span>
                <span class="cg-member-nav__name">{{
                  previousMember.preferred_name || previousMember.name
                }}</span>
              </span>
            </RouterLink>
            <span v-else></span>

            <RouterLink class="cg-member-nav__link cg-member-nav__link--back" to="/team">
              ALL CREW
            </RouterLink>

            <RouterLink
              v-if="nextMember"
              class="cg-member-nav__link cg-member-nav__link--next"
              :to="`/team/${nextMember.slug}`"
            >
              <span class="cg-member-nav__meta">
                <span class="cg-member-nav__label">Next</span>
                <span class="cg-member-nav__name">{{
                  nextMember.preferred_name || nextMember.name
                }}</span>
              </span>
              <span class="cg-member-nav__arrow" aria-hidden="true">→</span>
            </RouterLink>
            <span v-else></span>
          </nav>
        </div>
      </section>

      <section
        v-if="otherMembers.length"
        class="cg-band cg-band--white"
        aria-labelledby="other-members-title"
      >
        <div class="cg-container cg-member-more">
          <div class="cg-stack" style="gap: var(--space-2)">
            <p class="cg-eyebrow">The rest of the crew</p>
            <h2 id="other-members-title" class="cg-section-title">MORE OF THE CREW</h2>
          </div>
          <div class="cg-peer-grid">
            <RouterLink
              v-for="peer in otherMembers"
              :key="peer.slug"
              class="cg-peer-card"
              :to="`/team/${peer.slug}`"
            >
              <span class="cg-peer-card__person">
                <span class="cg-peer-card__avatar" aria-hidden="true">{{ initialsFor(peer) }}</span>
                <span class="cg-peer-card__name">{{ peer.preferred_name || peer.name }}</span>
              </span>
              <span class="cg-peer-card__arrow" aria-hidden="true">↗</span>
            </RouterLink>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
