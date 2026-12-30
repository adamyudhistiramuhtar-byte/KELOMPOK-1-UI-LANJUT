<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import MemberCard from '../components/MemberCard.vue'
import ProjectCard from '../components/ProjectCard.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import EmptyState from '../components/EmptyState.vue'

const memberState = usePortfolioData({ resource: 'members' })
const projectState = usePortfolioData({ resource: 'projects' })
const members = computed(() => memberState.data.value.members ?? [])
const projects = computed(() => projectState.data.value.projects ?? [])

const searchQuery = ref('')
const activeFilter = ref('all') // 'all' | 'members' | 'projects'

const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'members', label: 'Members' },
  { value: 'projects', label: 'Projects' },
]

const includesMembers = computed(() => activeFilter.value !== 'projects')
const includesProjects = computed(() => activeFilter.value !== 'members')
const selectedStates = computed(() =>
  [includesMembers.value && memberState, includesProjects.value && projectState].filter(Boolean)
)
const loadingResults = computed(() =>
  selectedStates.value.some((state) => state.status.value === 'loading')
)
const failedStates = computed(() =>
  selectedStates.value.filter((state) => state.status.value === 'error')
)
const errorMessage = computed(() =>
  [...new Set(failedStates.value.map((state) => state.error.value?.message).filter(Boolean))].join(
    ' '
  )
)
const resultsReady = computed(() => !loadingResults.value && failedStates.value.length === 0)

function retryResults() {
  failedStates.value.forEach((state) => state.retry())
}

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

const filteredMembers = computed(() => {
  const query = normalizedQuery.value
  if (!query) return members.value

  return members.value.filter((member) => {
    const haystack = [
      member.name,
      member.preferred_name,
      member.personality,
      member.bio,
      member.role,
      member.experience,
      ...(member.hobbies ?? []),
      ...(member.portfolio_items ?? []).flatMap((item) => [item.title, item.description]),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
})

const filteredProjects = computed(() => {
  const query = normalizedQuery.value
  if (!query) return projects.value

  return projects.value.filter((project) => {
    const contributorText = (project.project_contributors ?? []).flatMap((entry) => [
      entry.members?.name,
      entry.members?.slug,
      entry.role,
      entry.contribution,
    ])

    const linkedMembersText = members.value
      .filter((member) =>
        (member.portfolio_items ?? []).some(
          (item) =>
            (project.source_url && item.external_url === project.source_url) ||
            (project.title && item.title === project.title)
        )
      )
      .flatMap((member) => [member.name, member.preferred_name, member.slug])

    const haystack = [
      project.title,
      project.summary,
      project.background,
      project.category,
      ...(project.technologies ?? []),
      ...contributorText,
      ...linkedMembersText,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
})

const showMembers = computed(() => includesMembers.value && filteredMembers.value.length > 0)
const showProjects = computed(() => includesProjects.value && filteredProjects.value.length > 0)
const hasResults = computed(() => showMembers.value || showProjects.value)

const resultSummary = computed(() => {
  if (activeFilter.value === 'members') {
    return `${filteredMembers.value.length} member${filteredMembers.value.length === 1 ? '' : 's'}`
  }
  if (activeFilter.value === 'projects') {
    return `${filteredProjects.value.length} project${filteredProjects.value.length === 1 ? '' : 's'}`
  }
  return `${filteredMembers.value.length} members · ${filteredProjects.value.length} projects`
})

function clearSearch() {
  searchQuery.value = ''
  activeFilter.value = 'all'
}
</script>

<template>
  <div class="cg-team-view">
    <section class="cg-band cg-band--hero cg-band--white cg-team-hero">
      <div class="cg-container">
        <header class="cg-page-hero">
          <p class="cg-eyebrow">Our Team</p>
          <h1 class="cg-page-hero__title">A BUNCH OF DIFFERENT MINDS. ONE SHARED VIBE.</h1>
          <p class="cg-page-hero__lead">
            Setiap orang punya karakter, kebiasaan, minat, dan cara pandang yang berbeda. Justru
            perbedaan itulah yang membuat Kelompok 1 punya cerita sendiri.
          </p>
        </header>

        <div class="cg-team-controls" role="search" aria-label="Cari anggota dan project">
          <div class="cg-team-controls__search">
            <label class="cg-filter-bar__label" for="team-search">Search</label>
            <div class="cg-search-input">
              <svg
                class="cg-search-input__icon"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="7.25" cy="7.25" r="4.75" stroke="currentColor" stroke-width="1.5" />
                <path
                  d="M11 11L14 14"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
              <input
                id="team-search"
                v-model="searchQuery"
                type="search"
                class="cg-search-input__control"
                placeholder="Cari nama anggota, kepribadian, nama project, atau deskripsi..."
                autocomplete="off"
              />
            </div>
          </div>

          <div class="cg-team-controls__filter">
            <div class="cg-filter-pills" role="group" aria-label="Filter hasil pencarian">
              <button
                v-for="option in filterOptions"
                :key="option.value"
                type="button"
                class="cg-filter-pill"
                :class="{ 'cg-filter-pill--active': activeFilter === option.value }"
                :aria-pressed="activeFilter === option.value"
                @click="activeFilter = option.value"
              >
                {{ option.label }}
              </button>
            </div>
            <p class="cg-team-controls__summary" aria-live="polite">{{ resultSummary }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cg-band cg-band--subtle cg-team-results">
      <div class="cg-container cg-team-results__stack">
        <LoadingState
          v-if="loadingResults"
          title="GETTING THE CREW READY..."
          message="Fetching search results from the data source."
        />
        <ErrorState
          v-if="failedStates.length"
          :message="errorMessage || undefined"
          @retry="retryResults"
        />
        <EmptyState
          v-if="resultsReady && members.length === 0 && projects.length === 0"
          title="NOTHING HERE. YET."
          message="There are no published results yet."
        />
        <EmptyState
          v-else-if="resultsReady && !hasResults"
          title="TIDAK ADA HASIL YANG COCOK."
          message="Coba ubah kata kunci pencarian atau pilih filter lain."
        >
          <template #actions>
            <button type="button" class="cg-btn cg-btn--primary" @click="clearSearch">
              RESET PENCARIAN ↗
            </button>
          </template>
        </EmptyState>

        <template v-if="hasResults">
          <div v-if="showMembers" class="cg-team-results-group">
            <h2 v-if="activeFilter === 'all' && showProjects" class="cg-team-results-label">
              Members ({{ filteredMembers.length }})
            </h2>
            <div class="cg-team-grid">
              <MemberCard v-for="member in filteredMembers" :key="member.slug" :member="member" />
            </div>
          </div>

          <div v-if="showProjects" class="cg-team-results-group">
            <h2 v-if="activeFilter === 'all' && showMembers" class="cg-team-results-label">
              Projects ({{ filteredProjects.length }})
            </h2>
            <div class="cg-grid cg-grid--3">
              <ProjectCard
                v-for="project in filteredProjects"
                :key="project.slug"
                :project="project"
              />
            </div>
          </div>
        </template>
      </div>
    </section>

    <section v-if="memberState.status.value === 'ready'" class="cg-band cg-band--white">
      <div class="cg-container">
        <div class="cg-closing-panel">
          <h2 class="cg-closing-panel__title">GOOD PEOPLE. <em>Better together.</em></h2>
          <div class="cg-closing-panel__foot">
            <p class="cg-closing-panel__text">
              Enam karakter berbeda dengan satu rasa ingin tahu yang sama. Lihat apa yang sudah kami
              bangun atau mulai percakapan berikutnya.
            </p>
            <div class="cg-actions">
              <RouterLink class="cg-btn cg-btn--inverted" to="/projects">
                SEE OUR WORK
                <span class="cg-btn__arrow" aria-hidden="true">↗</span>
              </RouterLink>
              <RouterLink class="cg-btn cg-btn--outline-light" to="/contact">
                SAY HELLO
                <span class="cg-btn__arrow" aria-hidden="true">↗</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
