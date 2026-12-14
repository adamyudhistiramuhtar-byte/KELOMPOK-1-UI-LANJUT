<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import StatePanel from '../components/StatePanel.vue'
import { formatProjectStatus, getLocalProjectBySlug, getLocalProjects } from '../data/mockPortfolio'

const route = useRoute()

// Parameter rute memakai `:id` demi kompatibilitas repo, dengan nilai berupa slug.
const projectSlug = computed(() => String(route.params.id ?? ''))
const project = computed(() => getLocalProjectBySlug(projectSlug.value))
const otherProjects = computed(() =>
  getLocalProjects().filter((item) => item.slug !== projectSlug.value)
)
</script>

<template>
  <section class="cg-section">
    <nav class="cg-breadcrumb" aria-label="Breadcrumb">
      <RouterLink class="cg-link" to="/projects">← Back to Projects</RouterLink>
    </nav>

    <p class="cg-eyebrow">Project Detail · /projects/{{ projectSlug }}</p>

    <StatePanel
      v-if="!project"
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
