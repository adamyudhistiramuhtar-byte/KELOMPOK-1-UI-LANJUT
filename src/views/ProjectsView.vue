<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import ProjectCard from '../components/ProjectCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import EmptyState from '../components/EmptyState.vue'
import { formatProjectStatus } from '../data/mockPortfolio'

const { status, data, error, retry } = usePortfolioData({ resource: 'projects' })
const projects = computed(() => data.value.projects)

const searchQuery = ref('')
const selectedCategory = ref('')
const sortMode = ref('featured')

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading projects.'
)

const categories = computed(() =>
  [...new Set(projects.value.map((project) => project.category).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  )
)

const hasActiveFilters = computed(() => Boolean(searchQuery.value.trim() || selectedCategory.value))

function dateValue(project) {
  const year = String(project.year ?? '').trim()
  const date = /^\d{4}$/.test(year) ? `${year}-01-01` : project.createdAt
  const timestamp = Date.parse(date ?? '')
  return Number.isNaN(timestamp) ? null : timestamp
}

const filteredProjects = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return projects.value.filter((project) => {
    if (selectedCategory.value && project.category !== selectedCategory.value) {
      return false
    }
    if (!query) return true

    const haystack = [
      project.title,
      project.summary,
      project.category,
      ...(project.technologies ?? []),
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
})

const sortedProjects = computed(() => {
  const list = [...filteredProjects.value]
  if (sortMode.value !== 'featured') {
    return list.sort((a, b) => {
      const first = dateValue(a)
      const second = dateValue(b)
      if (first === second) return a.title.localeCompare(b.title)
      if (first === null) return 1
      if (second === null) return -1
      return sortMode.value === 'latest' ? second - first : first - second
    })
  }
  return list.sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title)
  )
})

const featuredProject = computed(() => {
  const explicit = projects.value.find((project) => project.featured)
  return explicit ?? null
})

const gridProjects = computed(() => {
  if (hasActiveFilters.value || !featuredProject.value) return sortedProjects.value
  return sortedProjects.value.filter((project) => project.slug !== featuredProject.value.slug)
})

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = ''
  sortMode.value = 'featured'
}

function firstLetter(value) {
  return (
    String(value ?? '')
      .trim()
      .charAt(0)
      .toUpperCase() || '✦'
  )
}
</script>

<template>
  <div class="cg-projects-view">
    <section class="cg-band cg-band--hero cg-band--white">
      <div class="cg-container">
        <header class="cg-page-hero">
          <p class="cg-eyebrow">Projects</p>
          <h1 class="cg-page-hero__title">THE RECEIPTS. NOT JUST THE PROMISES.</h1>
          <p class="cg-page-hero__lead">
            A COLLECTION OF IDEAS, FINALLY OUT IN THE WORLD. Daripada cuma cerita apa yang bisa kami
            lakukan, mending lihat hasil yang sudah kami buat.
          </p>
          <div class="cg-page-hero__meta" aria-label="Projects overview">
            <span>Search / Filter / Sort</span>
            <span v-if="projects.length">
              {{ projects.length }} projects · {{ categories.length }} categories
            </span>
          </div>
        </header>
      </div>
    </section>

    <section v-if="status === 'loading'" class="cg-band cg-band--tight cg-band--subtle">
      <div class="cg-container">
        <LoadingState
          title="LOADING THE GOOD STUFF..."
          message="Fetching projects from the data source."
        />
      </div>
    </section>

    <section v-else-if="status === 'error'" class="cg-band cg-band--tight cg-band--subtle">
      <div class="cg-container">
        <ErrorState :message="errorMessage" @retry="retry" />
      </div>
    </section>

    <template v-else>
      <section class="cg-band cg-band--tight cg-band--subtle" aria-labelledby="filter-title">
        <div class="cg-container cg-projects-toolbar__inner">
          <SectionHeading
            eyebrow="Find your vibe"
            title="WHAT'S YOUR KIND OF PROJECT?"
            description="Jelajahi karya berdasarkan kategori. Atau langsung cari sesuatu yang menarik perhatian."
            title-id="filter-title"
          />

          <div class="cg-filter-bar" role="search" aria-label="Filter projects">
            <div class="cg-filter-bar__field">
              <label class="cg-filter-bar__label" for="project-search">Search</label>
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
                  id="project-search"
                  v-model="searchQuery"
                  type="search"
                  class="cg-search-input__control"
                  placeholder="Search projects, technologies, or categories..."
                  autocomplete="off"
                />
              </div>
            </div>

            <div class="cg-filter-bar__field">
              <label class="cg-filter-bar__label" for="project-category">Category</label>
              <select id="project-category" v-model="selectedCategory" class="cg-select">
                <option value="">ALL PROJECTS</option>
                <option v-for="category in categories" :key="category" :value="category">
                  {{ category }}
                </option>
              </select>
            </div>

            <div class="cg-filter-bar__field">
              <label class="cg-filter-bar__label" for="project-sort">Sort</label>
              <select id="project-sort" v-model="sortMode" class="cg-select">
                <option value="featured">FEATURED</option>
                <option value="latest">LATEST FIRST</option>
                <option value="oldest">OLDEST FIRST</option>
              </select>
            </div>

            <div class="cg-filter-bar__actions">
              <button
                type="button"
                class="cg-clear-btn"
                :disabled="!hasActiveFilters && sortMode === 'featured'"
                @click="clearFilters"
              >
                <span>Clear filter</span>
                <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>

          <p class="cg-filter-summary" aria-live="polite">
            Showing {{ sortedProjects.length }} of {{ projects.length }} projects
          </p>
        </div>
      </section>

      <section v-if="projects.length === 0" class="cg-band cg-band--white">
        <div class="cg-container">
          <EmptyState
            title="NOTHING HERE. YET."
            message="There are currently no published projects available."
          />
        </div>
      </section>

      <section v-else-if="sortedProjects.length === 0" class="cg-band cg-band--white">
        <div class="cg-container">
          <EmptyState
            title="NOTHING MATCHED. MAYBE TRY ANOTHER VIBE?"
            message="No projects match your current search or filter criteria."
          >
            <template #actions>
              <button type="button" class="cg-btn cg-btn--primary" @click="clearFilters">
                GIVE IT ANOTHER SHOT ↗
              </button>
            </template>
          </EmptyState>
        </div>
      </section>

      <template v-else>
        <section
          v-if="featuredProject && !hasActiveFilters"
          class="cg-band cg-band--white"
          aria-labelledby="featured-title"
        >
          <div class="cg-container">
            <SectionHeading
              eyebrow="Featured"
              title="MAIN CHARACTER ENERGY."
              title-id="featured-title"
            />
            <article class="cg-featured">
              <div class="cg-featured__media">
                <img
                  v-if="featuredProject.cover_url"
                  :src="featuredProject.cover_url"
                  :alt="`Cover for ${featuredProject.title}`"
                  loading="lazy"
                />
                <div
                  v-else
                  class="cg-cover-placeholder"
                  role="img"
                  :aria-label="`${featuredProject.title} preview`"
                >
                  <span class="cg-cover-placeholder__mark" aria-hidden="true">{{
                    firstLetter(featuredProject.title)
                  }}</span>
                  <span class="cg-cover-placeholder__label">No preview yet</span>
                </div>
              </div>
              <div class="cg-featured__body">
                <div class="cg-featured__meta">
                  <span class="cg-badge cg-badge--featured">Featured</span>
                  <span class="cg-badge cg-badge--status" :data-status="featuredProject.status">{{
                    formatProjectStatus(featuredProject.status)
                  }}</span>
                </div>
                <h3 class="cg-featured__title">{{ featuredProject.title }}</h3>
                <p class="cg-featured__hook">{{ featuredProject.summary }}</p>
                <div class="cg-featured__meta">
                  <span><strong>Category:</strong> {{ featuredProject.category }}</span>
                  <span
                    ><strong>Status:</strong>
                    {{ formatProjectStatus(featuredProject.status) }}</span
                  >
                  <span v-if="featuredProject.year"
                    ><strong>Year:</strong> {{ featuredProject.year }}</span
                  >
                </div>
                <ul
                  v-if="featuredProject.technologies?.length"
                  class="cg-tag-list"
                  aria-label="Technologies"
                >
                  <li v-for="tech in featuredProject.technologies" :key="tech" class="cg-tag">
                    {{ tech }}
                  </li>
                </ul>
                <RouterLink class="cg-link" :to="`/projects/${featuredProject.slug}`">
                  GET THE FULL STORY
                </RouterLink>
              </div>
            </article>
          </div>
        </section>

        <section
          class="cg-band cg-band--subtle"
          :class="{ 'cg-band--white': !featuredProject || hasActiveFilters }"
          aria-labelledby="all-projects-title"
        >
          <div class="cg-container">
            <SectionHeading
              eyebrow="All projects"
              title="THE REST OF THE GOOD STUFF."
              description="Scroll aja. Siapa tahu ada karya yang bikin kamu berhenti lebih lama."
              title-id="all-projects-title"
            />
            <div class="cg-grid cg-grid--3">
              <ProjectCard v-for="project in gridProjects" :key="project.slug" :project="project" />
            </div>
          </div>
        </section>
      </template>
    </template>
  </div>
</template>
