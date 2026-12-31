<script setup>
import { computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import { getMemberPortfolioItems } from '../services/portfolioData'
import { applyPageMeta } from '../router'
import SocialIcon from '../components/SocialIcon.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import StatePanel from '../components/StatePanel.vue'

const route = useRoute()
const { status, data, error, retry } = usePortfolioData({ resource: 'members' })
const {
  status: projectsStatus,
  data: projectData,
  error: projectsError,
  retry: retryProjects,
} = usePortfolioData({ resource: 'projects' })

const memberSlug = computed(() => String(route.params.id ?? ''))
const allMembers = computed(() => data.value.members)
const member = computed(
  () => allMembers.value.find((item) => item.slug === memberSlug.value) ?? null
)
const portfolioItems = computed(() =>
  getMemberPortfolioItems(
    member.value,
    projectsStatus.value === 'ready' ? projectData.value.projects : null
  )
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

function pad(n) {
  return String(n).padStart(2, '0')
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
  <div class="mp">
    <nav class="mp-crumbs" aria-label="Breadcrumb">
      <div class="mp-wrap mp-crumbs__inner">
        <RouterLink to="/">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink to="/team">Our Team</RouterLink>
        <span aria-hidden="true">/</span>
        <span class="mp-crumbs__current" aria-current="page">{{ displayName || memberSlug }}</span>
      </div>
    </nav>

    <!-- PROFILE -->
    <section class="mp-profile-section">
      <div class="mp-wrap">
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
            <RouterLink class="mp-btn mp-btn--solid" to="/team">
              Back to our team
              <span class="mp-btn__arrow" aria-hidden="true">↗</span>
            </RouterLink>
          </template>
        </StatePanel>

        <article v-else class="mp-profile cg-member-profile">
          <figure class="mp-media">
            <img
              v-if="member.photo_url"
              :src="member.photo_url"
              :alt="`Portrait of ${member.name}`"
            />
            <div
              v-else
              class="mp-media__ph"
              role="img"
              :aria-label="`${member.name} portrait placeholder`"
            >
              <span aria-hidden="true">{{ initials }}</span>
            </div>
          </figure>

          <div class="mp-body">
            <p class="mp-kicker">
              <span class="mp-dot" aria-hidden="true"></span>
              Member profile<template v-if="member.role"> · {{ member.role }}</template>
            </p>

            <h1 class="mp-name">{{ displayName }}</h1>
            <p v-if="member.name && member.preferred_name" class="mp-subname">{{ member.name }}</p>

            <p v-if="member.personality" class="mp-lead">{{ member.personality }}</p>

            <dl
              v-if="member.bio || member.skills?.length || member.experience || facts.length"
              class="mp-rows"
            >
              <div v-if="member.bio" class="mp-row cg-member-profile__bio">
                <dt>The short version</dt>
                <dd class="mp-row__text">{{ member.bio }}</dd>
              </div>

              <div v-if="member.skills?.length" class="mp-row cg-member-profile__toolkit">
                <dt>What they bring</dt>
                <dd>
                  <ul class="mp-slash cg-tag-list" :aria-label="`Keahlian ${displayName}`">
                    <li v-for="skill in member.skills" :key="skill" class="cg-tag">{{ skill }}</li>
                  </ul>
                </dd>
              </div>

              <div v-if="member.experience" class="mp-row">
                <dt>Experience</dt>
                <dd class="mp-row__text">{{ member.experience }}</dd>
              </div>

              <div v-for="fact in facts" :key="fact.label" class="mp-row">
                <dt>{{ fact.label }}</dt>
                <dd class="mp-row__text">{{ fact.value }}</dd>
              </div>
            </dl>

            <blockquote v-if="member.quote" class="mp-quote">“{{ member.quote }}”</blockquote>

            <p v-if="!hasPersonalContent" class="mp-empty">
              Personal notes for this member are still being written. Check back soon.
            </p>

            <div v-if="member.public_links?.length" class="mp-actions">
              <a
                v-for="link in member.public_links"
                :key="link.url"
                class="mp-btn mp-btn--line"
                :href="link.url"
                :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
                :rel="link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
              >
                <SocialIcon :label="link.label" :url="link.url" :size="18" />
                {{ link.label }}
                <span class="mp-btn__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- PORTFOLIO -->
    <section
      v-if="member && (portfolioItems.length || projectsStatus !== 'ready')"
      class="mp-section mp-section--tint"
      aria-labelledby="member-projects-title"
    >
      <div class="mp-wrap">
        <header class="mp-head">
          <h2 id="member-projects-title" class="mp-h2">
            THINGS <em>{{ displayName || 'they' }}</em> BUILT.
          </h2>
          <p class="mp-sub">Beberapa hal yang dikerjakan sepanjang perjalanan.</p>
        </header>

        <LoadingState v-if="projectsStatus === 'loading'" title="Loading projects…" />
        <ErrorState
          v-else-if="projectsStatus === 'error'"
          :message="projectsError?.message || 'Projects could not be loaded.'"
          @retry="retryProjects"
        />
        <div v-if="portfolioItems.length" class="mp-work cg-portfolio-grid">
          <article
            v-for="(item, index) in portfolioItems"
            :key="item.projectSlug || item.title || index"
            class="mp-card cg-portfolio-card"
          >
            <div class="mp-card__media">
              <img
                v-if="item.thumbnail_url || item.image_url"
                :src="item.thumbnail_url || item.image_url"
                :alt="`Cover for ${item.title}`"
                loading="lazy"
              />
              <div v-else class="mp-card__ph" role="img" :aria-label="`${item.title} preview`">
                <span aria-hidden="true">{{
                  String(item.title ?? '✦')
                    .trim()
                    .charAt(0)
                    .toUpperCase() || '✦'
                }}</span>
              </div>
            </div>
            <div class="mp-card__body">
              <p class="mp-index">{{ pad(index + 1) }}</p>
              <h3 class="mp-card__title cg-portfolio-card__title">{{ item.title }}</h3>
              <p v-if="item.description" class="mp-card__text">{{ item.description }}</p>
              <ul
                v-if="item.technologies?.length"
                class="mp-slash"
                :aria-label="`Teknologi ${item.title}`"
              >
                <li v-for="tech in item.technologies" :key="tech">{{ tech }}</li>
              </ul>
              <div
                v-if="
                  item.projectSlug || item.external_url || (item.thumbnail_url && item.image_url)
                "
                class="mp-card__foot"
              >
                <RouterLink
                  v-if="item.projectSlug"
                  class="mp-link"
                  :to="`/projects/${item.projectSlug}`"
                >
                  View project <span aria-hidden="true">↗</span>
                </RouterLink>
                <a
                  v-if="item.external_url"
                  class="mp-link"
                  :href="item.external_url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View the source ↗
                </a>
                <a
                  v-if="item.thumbnail_url && item.image_url"
                  class="mp-link"
                  :href="item.image_url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View screenshot ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <template v-if="member">
      <!-- PREV / NEXT -->
      <section v-if="previousMember || nextMember" class="mp-section mp-section--tight">
        <div class="mp-wrap">
          <nav class="mp-pager" aria-label="More members">
            <RouterLink
              v-if="previousMember"
              class="mp-pager__link"
              :to="`/team/${previousMember.slug}`"
            >
              <span class="mp-pager__label">← Previous</span>
              <span class="mp-pager__name">{{
                previousMember.preferred_name || previousMember.name
              }}</span>
            </RouterLink>
            <span v-else></span>

            <RouterLink class="mp-pager__link mp-pager__link--mid" to="/team">
              <span class="mp-pager__label">Everyone</span>
              <span class="mp-pager__name">All crew</span>
            </RouterLink>

            <RouterLink
              v-if="nextMember"
              class="mp-pager__link mp-pager__link--next"
              :to="`/team/${nextMember.slug}`"
            >
              <span class="mp-pager__label">Next →</span>
              <span class="mp-pager__name">{{ nextMember.preferred_name || nextMember.name }}</span>
            </RouterLink>
            <span v-else></span>
          </nav>
        </div>
      </section>

      <!-- THE REST -->
      <section
        v-if="otherMembers.length"
        class="mp-section mp-section--tint"
        aria-labelledby="other-members-title"
      >
        <div class="mp-wrap">
          <header class="mp-head">
            <h2 id="other-members-title" class="mp-h2">MORE OF THE <em>CREW.</em></h2>
            <p class="mp-sub">Kenalan juga dengan anggota lainnya.</p>
          </header>

          <ul class="mp-people">
            <li v-for="(peer, index) in otherMembers" :key="peer.slug" class="mp-people__item">
              <RouterLink class="mp-person" :to="`/team/${peer.slug}`">
                <span class="mp-person__top">
                  <span class="mp-index">{{ pad(index + 1) }}</span>
                  <span class="mp-person__arrow" aria-hidden="true">↗</span>
                </span>
                <span class="mp-person__bottom">
                  <span class="mp-person__name">{{ peer.preferred_name || peer.name }}</span>
                  <span v-if="peer.role" class="mp-person__role">{{ peer.role }}</span>
                </span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.mp {
  --ink: var(--color-brand);
  --paper: var(--color-bg);
  --tint: var(--color-surface);
  --muted: var(--color-text-secondary);
  --line: var(--color-border);
  --accent: var(--color-interactive);
  --sans: var(--font-body);
  --serif: var(--font-display);
  --radius: 28px;
  --gutter: clamp(20px, 4vw, 48px);

  font-family: var(--sans);
  color: var(--ink);
  background: var(--paper);
  -webkit-font-smoothing: antialiased;
}

.mp *,
.mp *::before,
.mp *::after {
  box-sizing: border-box;
}

.mp a {
  color: inherit;
  text-decoration: none;
}

.mp :focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 4px;
  border-radius: 6px;
}

.mp-wrap {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding-inline: var(--gutter);
}

/* ---------- shared type ---------- */
.mp em {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  text-transform: none;
  letter-spacing: -0.015em;
  font-size: 1.1em;
}

.mp-h2 {
  margin: 0;
  font-size: clamp(32px, 4.6vw, 64px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.mp-sub {
  margin: 0;
  max-width: 38ch;
  font-size: 17px;
  line-height: 1.5;
  color: var(--muted);
}

.mp-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  align-self: flex-start;
  padding-bottom: 0.15rem;
  border-bottom: 1px solid transparent;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}
.mp-link:hover {
  color: var(--accent);
  border-bottom-color: currentColor;
}

.mp-index {
  margin: 0;
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}

.mp-section {
  padding-block: clamp(72px, 10vw, 144px);
}
.mp-section--tint {
  background: var(--tint);
}
.mp-section--tight {
  padding-block: clamp(40px, 6vw, 80px);
}

.mp-head {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  gap: clamp(24px, 5vw, 80px);
  align-items: end;
  margin-bottom: clamp(40px, 6vw, 80px);
}

/* slash-separated list (skills, technologies) */
.mp-slash {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 0;
  font-size: 16px;
  line-height: 1.5;
  color: var(--ink);
}
.mp-slash li + li::before {
  content: '/';
  margin-inline: 10px;
  color: var(--muted);
}

/* ---------- buttons ---------- */
.mp-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 0 26px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
  border: 1px solid transparent;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}
.mp-btn__arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}
.mp-btn:hover .mp-btn__arrow {
  transform: translate(2px, -2px);
}
.mp-btn--solid {
  background: var(--ink);
  color: #fff !important;
}
.mp-btn--solid:hover {
  background: var(--color-accent-hover);
}
.mp-btn--line {
  border-color: var(--ink);
}
.mp-btn--line:hover {
  background: var(--ink);
  color: #fff !important;
}

/* ---------- breadcrumb ---------- */
.mp-crumbs {
  padding-top: 28px;
}
.mp-crumbs__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  font-size: 14px;
  color: var(--muted);
}
.mp-crumbs a {
  transition: color 0.2s ease;
}
.mp-crumbs a:hover {
  color: var(--ink);
}
.mp-crumbs__current {
  color: var(--ink);
}

/* ---------- profile ---------- */
.mp-profile-section {
  padding-block: clamp(32px, 5vw, 72px) clamp(72px, 10vw, 144px);
}

.mp-profile {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(32px, 6vw, 96px);
  align-items: start;
}

.mp-media {
  position: sticky;
  top: 96px;
  margin: 0;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--tint);
}
.mp-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mp-media__ph {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.mp-media__ph span {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(120px, 18vw, 280px);
  line-height: 1;
  letter-spacing: -0.03em;
  color: rgba(17, 51, 95, 0.18);
}

.mp-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.mp-kicker {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 10px;
  margin: 0 0 clamp(20px, 3vw, 32px);
  font-size: 14px;
  color: var(--muted);
}
.mp-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ink);
}

.mp-name {
  margin: 0;
  font-size: clamp(52px, 8.4vw, 124px);
  font-weight: 500;
  line-height: 0.9;
  letter-spacing: -0.055em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.mp-subname {
  margin: 14px 0 0;
  font-size: 17px;
  color: var(--muted);
}

.mp-lead {
  margin: clamp(32px, 4vw, 56px) 0 0;
  max-width: 30ch;
  font-size: clamp(22px, 2.3vw, 32px);
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.025em;
  text-wrap: pretty;
}

.mp-rows {
  margin: clamp(36px, 4.5vw, 60px) 0 0;
  padding: 0 clamp(20px, 2.4vw, 32px);
  border: 1px solid var(--line);
  border-radius: calc(var(--radius) + 2px);
  background: var(--tint);
  box-shadow: 0 24px 48px -44px rgba(17, 51, 95, 0.3);
}
.mp-row,
.mp-row.cg-member-profile__bio,
.mp-row.cg-member-profile__toolkit {
  display: grid;
  grid-template-columns: minmax(7.5rem, 0.3fr) minmax(0, 1fr);
  align-items: start;
  gap: 0.5rem 1.75rem;
  width: auto;
  margin: 0;
  padding: 1.35rem 0;
  border: 0;
  border-top: 1px solid var(--line);
  border-radius: 0;
  background: transparent;
}
.mp-row:first-child {
  border-top: 0;
}
.mp-row dt {
  margin: 0;
  padding-top: 0.18rem;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}
.mp-row dd {
  margin: 0;
  min-width: 0;
}
.mp-row__text {
  max-width: 56ch;
  font-size: 1.03rem;
  line-height: 1.6;
  color: var(--ink);
}
.mp-row .cg-tag-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mp-row .cg-tag {
  display: inline-flex;
  align-items: center;
  padding: 0.4rem 0.72rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.01em;
  color: var(--ink);
}
.mp-row .cg-tag + .cg-tag::before {
  content: none;
  margin: 0;
}

.mp-quote {
  margin: clamp(40px, 5vw, 72px) 0 0;
  max-width: 20ch;
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(34px, 4.2vw, 60px);
  line-height: 1.02;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.mp-empty {
  margin: 40px 0 0;
  font-size: 17px;
  color: var(--muted);
}

.mp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: clamp(32px, 4vw, 48px);
}

/* ---------- portfolio ---------- */
.mp-work {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 2.4vw, 32px);
}
.mp-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 11px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: calc(var(--radius) + 2px);
  background: var(--paper);
  box-shadow: 0 20px 44px -40px rgba(17, 51, 95, 0.35);
  transition:
    transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1),
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}
.mp-card:hover {
  border-color: rgba(17, 51, 95, 0.16);
  box-shadow: 0 30px 54px -38px rgba(17, 51, 95, 0.32);
  transform: translateY(-4px);
}
.mp-card__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: calc(var(--radius) - 4px);
  background: var(--tint);
}
.mp-card__media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.mp-card:hover .mp-card__media img {
  transform: scale(1.035);
}
.mp-card__ph {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.mp-card__ph span {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(72px, 10vw, 140px);
  line-height: 1;
  color: rgba(17, 51, 95, 0.18);
}
.mp-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.1rem 0.55rem 0.45rem;
}
.mp-card__title {
  margin: 0;
  font-size: clamp(1.35rem, 2vw, 1.85rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--ink);
}
.mp-card__text {
  margin: 0;
  max-width: 48ch;
  font-size: 0.93rem;
  line-height: 1.55;
  color: var(--muted);
}
.mp-card__foot {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid var(--line);
}
.mp-card__body .mp-slash {
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--muted);
}
.mp-card .mp-index {
  font-size: 0.67rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

/* ---------- pager ---------- */
.mp-pager {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block: 1px solid var(--line);
}
.mp-pager__link {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 24px clamp(0px, 1vw, 16px) 28px 0;
  transition: opacity 0.2s ease;
}
.mp-pager__link--mid {
  align-items: center;
  text-align: center;
  padding-inline: 16px;
  border-inline: 1px solid var(--line);
}
.mp-pager__link--next {
  align-items: flex-end;
  text-align: right;
  padding: 24px 0 28px clamp(0px, 1vw, 16px);
}
.mp-pager:hover .mp-pager__link {
  opacity: 0.45;
}
.mp-pager .mp-pager__link:hover {
  opacity: 1;
}
.mp-pager__label {
  font-size: 13px;
  color: var(--muted);
}
.mp-pager__name {
  font-size: clamp(24px, 3.2vw, 44px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
}

/* ---------- more crew ---------- */
.mp-people {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
}
.mp-people__item {
  border-bottom: 1px solid var(--line);
}
.mp-people__item:not(:nth-child(3n)) {
  border-right: 1px solid var(--line);
}
.mp-person {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 56px;
  min-height: 200px;
  padding: 24px clamp(16px, 2vw, 28px) 28px;
  transition: background-color 0.25s ease;
}
.mp-person:hover {
  background: var(--paper);
}
.mp-person__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.mp-person__bottom {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mp-person__arrow {
  font-size: 20px;
  line-height: 1;
  opacity: 0;
  transform: translate(-4px, 4px);
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.mp-person:hover .mp-person__arrow,
.mp-person:focus-visible .mp-person__arrow {
  opacity: 1;
  transform: none;
}
.mp-person__name {
  font-size: clamp(26px, 2.8vw, 38px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1;
}
.mp-person__role {
  font-size: 15px;
  color: var(--muted);
}

/* ---------- responsive ---------- */
@media (max-width: 960px) {
  .mp-profile,
  .mp-head {
    grid-template-columns: 1fr;
  }
  .mp-media {
    position: static;
    aspect-ratio: 4 / 3;
  }
  .mp-people {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .mp-people__item:not(:nth-child(3n)) {
    border-right: 0;
  }
  .mp-people__item:nth-child(odd) {
    border-right: 1px solid var(--line);
  }
}

@media (max-width: 600px) {
  .mp-work,
  .mp-people {
    grid-template-columns: 1fr;
  }
  .mp-people__item:nth-child(odd) {
    border-right: 0;
  }
  .mp-person {
    min-height: 160px;
  }
  .mp-rows {
    padding: 0 1.1rem;
  }
  .mp-row,
  .mp-row.cg-member-profile__bio,
  .mp-row.cg-member-profile__toolkit {
    grid-template-columns: 1fr;
    gap: 0.3rem;
    padding: 1.05rem 0;
  }
  .mp-pager {
    grid-template-columns: 1fr;
  }
  .mp-pager__link,
  .mp-pager__link--mid,
  .mp-pager__link--next {
    align-items: flex-start;
    text-align: left;
    padding: 20px 0;
    gap: 14px;
    border-inline: 0;
  }
  .mp-pager__link--mid {
    border-block: 1px solid var(--line);
  }
  .mp-btn {
    height: 48px;
    padding: 0 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mp *,
  .mp *::before,
  .mp *::after {
    transition: none !important;
  }
}
</style>
