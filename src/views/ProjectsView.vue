<script setup>
import { computed, ref } from 'vue'
import SummaryCard from '../components/SummaryCard.vue'
import StatePanel from '../components/StatePanel.vue'
import { formatProjectStatus } from '../data/mockPortfolio'
import { useCommonGroundData } from '../composables/useCommonGroundData'

const { status, data, error, retry } = useCommonGroundData()
const projects = computed(() => data.value.projects)

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String((error.value && error.value.message) || error.value)
    : ''
)

const searchQuery = ref('')
const selectedCategory = ref('')
const selectedStatus = ref('')

const categories = computed(() =>
  [...new Set(projects.value.map((project) => project.category))].sort((a, b) => a.localeCompare(b))
)

const statusOptions = [
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
]

const hasActiveFilters = computed(() =>
  Boolean(searchQuery.value.trim() || selectedCategory.value || selectedStatus.value)
)

const filteredProjects = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return projects.value.filter((project) => {
    if (selectedCategory.value && project.category !== selectedCategory.value) {
      return false
    }
    if (selectedStatus.value && project.status !== selectedStatus.value) {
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

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = ''
  selectedStatus.value = ''
}
</script>

<template>
  <section class="cg-section">
    <p class="cg-eyebrow">Projects · /projects</p>
    <h1 class="cg-page-title">Projects</h1>
    <p class="cg-lead">
      Collaborative projects built by CommonGround. Search by keyword or filter by category and
      status to inspect project details and contributors.
    </p>

    <StatePanel
      v-if="status === 'loading'"
      title="Loading projects"
      message="Loading projects from the data source."
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="status === 'error'"
      variant="error"
      title="Failed to load projects"
      :message="errorMessage"
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <div class="cg-filter-bar" role="search" aria-label="Filter projects">
      <div class="cg-filter-bar__field cg-filter-bar__field--search">
        <label class="cg-sr-only" for="project-search">Search projects</label>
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
            placeholder="Search projects..."
            autocomplete="off"
          />
        </div>
      </div>

      <div class="cg-filter-bar__field">
        <label class="cg-filter-bar__label" for="project-category">Category</label>
        <select id="project-category" v-model="selectedCategory" class="cg-select">
          <option value="">All categories</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>

      <div class="cg-filter-bar__field">
        <label class="cg-filter-bar__label" for="project-status">Status</label>
        <select id="project-status" v-model="selectedStatus" class="cg-select">
          <option value="">All statuses</option>
          <option v-for="option in statusOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </div>

      <div class="cg-filter-bar__actions">
        <button
          type="button"
          class="cg-clear-btn"
          :disabled="!hasActiveFilters"
          @click="clearFilters"
        >
          <span>Clear filters</span>
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>

    <p class="cg-filter-summary" aria-live="polite">
      Showing {{ filteredProjects.length }} of {{ projects.length }} projects
    </p>

    <StatePanel
      v-if="status !== 'loading' && status !== 'error' && projects.length === 0"
      title="No projects available"
      message="There are currently no published projects available."
    />

    <StatePanel
      v-else-if="filteredProjects.length === 0"
      title="No matching projects"
      message="No projects match your current search or filter criteria."
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="clearFilters">
          Clear filters
        </button>
      </template>
    </StatePanel>

    <div v-else class="cg-grid cg-grid--2">
      <SummaryCard
        v-for="project in filteredProjects"
        :key="project.slug"
        :meta="`${project.category} · ${formatProjectStatus(project.status)}`"
        :title="project.title"
        :summary="project.summary"
        :image-url="project.cover_url"
        :image-alt="`Cover for ${project.title}`"
        :tags="project.technologies"
        tags-label="Technologies"
        :to="`/projects/${project.slug}`"
        link-label="View project"
      />
    </div>
  </section>
</template>
