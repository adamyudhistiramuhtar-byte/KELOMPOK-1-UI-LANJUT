<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import StatePanel from '../components/StatePanel.vue'
import { formatProjectStatus } from '../data/mockPortfolio'
import { useCommonGroundData } from '../composables/useCommonGroundData'

const route = useRoute()

// Parameter rute memakai `:id` demi kompatibilitas repo, dengan nilai berupa slug.
const { status, data, error, retry } = useCommonGroundData()
const projectSlug = computed(() => String(route.params.id ?? ''))
const projects = computed(() => data.value.projects)
const project = computed(
  () => projects.value.find((item) => item.slug === projectSlug.value) ?? null
)
const otherProjects = computed(() =>
  projects.value.filter((item) => item.slug !== projectSlug.value)
)

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String((error.value && error.value.message) || error.value)
    : ''
)

function galleryImageUrl(item) {
  return item?.image_url || item?.screenshot_url || item?.cover_url || null
}

function galleryLinkUrl(item) {
  return item?.external_url || item?.link || item?.url || null
}
</script>

<template>
  <section class="cg-section">
    <nav class="cg-breadcrumb" aria-label="Breadcrumb">
      <RouterLink class="cg-link" to="/projects">← Back to Projects</RouterLink>
    </nav>

    <p class="cg-eyebrow">Project Detail · /projects/{{ projectSlug }}</p>

    <StatePanel
      v-if="status === 'loading'"
      title="Loading project detail"
      message="Loading project detail from the data source."
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="status === 'error'"
      variant="error"
      title="Failed to load project detail"
      :message="errorMessage"
    >
      <template #actions>
        <button type="button" class="cg-btn cg-btn--secondary" @click="retry">Retry</button>
      </template>
    </StatePanel>

    <StatePanel
      v-else-if="!project"
      heading-tag="h1"
      title="Proyek tidak ditemukan"
      :message="`Proyek dengan slug '${projectSlug}' tidak ditemukan.`"
    >
      <template #actions>
        <RouterLink class="cg-btn cg-btn--primary" to="/projects">Back to Projects</RouterLink>
      </template>
    </StatePanel>

    <article v-else class="cg-detail cg-section">
      <p class="cg-card__meta">
        {{ project.category }} · {{ formatProjectStatus(project.status) }}
      </p>
      <h1 class="cg-page-title">{{ project.title }}</h1>
      <p class="cg-lead">{{ project.summary }}</p>

      <ul v-if="project.technologies?.length" class="cg-tag-list" aria-label="Technologies">
        <li v-for="tech in project.technologies" :key="tech" class="cg-tag">{{ tech }}</li>
      </ul>

      <section v-if="project.background" class="cg-section cg-divider">
        <h2 class="cg-section-title">Background</h2>
        <p>{{ project.background }}</p>
      </section>

      <section v-if="project.objectives?.length" class="cg-section cg-divider">
        <h2 class="cg-section-title">Objectives</h2>
        <ul class="cg-list">
          <li v-for="objective in project.objectives" :key="objective">{{ objective }}</li>
        </ul>
      </section>

      <section v-if="project.features?.length" class="cg-section cg-divider">
        <h2 class="cg-section-title">Key Features</h2>
        <ul class="cg-list">
          <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
        </ul>
      </section>

      <section v-if="project.gallery?.length" class="cg-section cg-divider">
        <h2 class="cg-section-title">Visual</h2>
        <div class="cg-grid cg-grid--2">
          <div v-for="(item, index) in project.gallery" :key="index" class="cg-card">
            <div v-if="galleryImageUrl(item)" class="cg-card__media">
              <img
                class="cg-card__image"
                :src="galleryImageUrl(item)"
                :alt="item.title || `Visual ${index + 1} for ${project.title}`"
                loading="lazy"
              />
            </div>
            <h3 class="cg-card__title">{{ item.title || `Visual ${index + 1}` }}</h3>
            <p v-if="item.description" class="cg-card__text">{{ item.description }}</p>
            <ul
              v-if="item.technologies?.length"
              class="cg-tag-list"
              :aria-label="`Technologies for ${item.title || 'visual'}`"
            >
              <li v-for="tech in item.technologies" :key="tech" class="cg-tag">{{ tech }}</li>
            </ul>
            <div v-if="galleryLinkUrl(item)" class="cg-card__links">
              <a
                class="cg-link"
                :href="galleryLinkUrl(item)"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open visual link
              </a>
            </div>
          </div>
        </div>
      </section>

      <section v-if="project.project_contributors?.length" class="cg-section cg-divider">
        <h2 class="cg-section-title">Contributors</h2>
        <ul class="cg-list">
          <li
            v-for="entry in project.project_contributors"
            :key="entry.members?.slug || entry.role"
          >
            <RouterLink
              v-if="entry.members?.slug"
              class="cg-link"
              :to="`/team/${entry.members.slug}`"
            >
              {{ entry.members.name }}
            </RouterLink>
            <span v-else>{{ entry.role }}</span>
            — {{ entry.role }}<span v-if="entry.contribution"> ({{ entry.contribution }})</span>
          </li>
        </ul>
      </section>

      <section v-if="otherProjects.length" class="cg-section cg-divider">
        <h2 class="cg-section-title">More Projects</h2>
        <div class="cg-actions">
          <RouterLink
            v-for="item in otherProjects"
            :key="item.slug"
            class="cg-btn cg-btn--secondary"
            :to="`/projects/${item.slug}`"
          >
            {{ item.title }}
          </RouterLink>
        </div>
      </section>
    </article>
  </section>
</template>
