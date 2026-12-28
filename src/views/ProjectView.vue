<script setup>
import { computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import { applyPageMeta } from '../router'
import { formatProjectStatus, groupTechnologies } from '../data/mockPortfolio'
import ProjectCard from '../components/ProjectCard.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import StatePanel from '../components/StatePanel.vue'

const route = useRoute()
const { status, data, error, retry } = usePortfolioData({ resource: 'projects' })

const projectSlug = computed(() => String(route.params.id ?? ''))
const projects = computed(() => data.value.projects)
const project = computed(
  () => projects.value.find((item) => item.slug === projectSlug.value) ?? null
)
const relatedProjects = computed(() =>
  projects.value.filter((item) => item.slug !== projectSlug.value).slice(0, 3)
)

const techGroups = computed(() => groupTechnologies(project.value?.technologies ?? []))

const contributorNames = computed(() =>
  (project.value?.project_contributors ?? [])
    .map((entry) => entry.members?.name || entry.role)
    .filter(Boolean)
)

const problemText = computed(() => project.value?.problem || project.value?.background || '')
const solutionText = computed(() => project.value?.solution || '')
const hasObjectives = computed(() => Boolean(project.value?.objectives?.length))

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading this project.'
)

const coverInitial = computed(
  () =>
    String(project.value?.title ?? '')
      .trim()
      .charAt(0)
      .toUpperCase() || '✦'
)

watch(
  project,
  (value) => {
    if (value) {
      applyPageMeta({
        title: `${value.title} — KELOMPOK 1`,
        description: `Kenali latar belakang, tantangan, proses, teknologi, dan hasil project ${value.title}.`,
      })
    }
  },
  { immediate: true }
)
</script>

<template>
  <div class="cg-project-view">
    <nav class="cg-breadcrumb-bar" aria-label="Breadcrumb">
      <div class="cg-container cg-breadcrumb-bar__inner">
        <RouterLink to="/">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink to="/projects">Projects</RouterLink>
        <span aria-hidden="true">/</span>
        <span class="cg-breadcrumb-bar__current">{{ project?.title || projectSlug }}</span>
      </div>
    </nav>

    <div v-if="status === 'loading'" class="cg-band cg-band--hero cg-band--white">
      <div class="cg-container">
        <LoadingState
          title="LOADING THE GOOD STUFF..."
          message="Loading project detail from the data source."
        />
      </div>
    </div>

    <div v-else-if="status === 'error'" class="cg-band cg-band--hero cg-band--white">
      <div class="cg-container">
        <ErrorState :message="errorMessage" @retry="retry" />
      </div>
    </div>

    <div v-else-if="!project" class="cg-band cg-band--hero cg-band--white">
      <div class="cg-container">
        <StatePanel
          heading-tag="h1"
          title="NOTHING HERE. YET."
          :message="`Proyek dengan slug '${projectSlug}' tidak ditemukan.`"
        >
          <template #actions>
            <RouterLink class="cg-btn cg-btn--primary" to="/projects"
              >BACK TO ALL PROJECTS ↗</RouterLink
            >
          </template>
        </StatePanel>
      </div>
    </div>

    <article v-else class="cg-detail">
      <header class="cg-band cg-band--hero cg-band--white">
        <div class="cg-container">
          <div class="cg-detail-hero">
            <div class="cg-detail-hero__head">
              <div class="cg-detail-hero__badges">
                <span v-if="project.featured" class="cg-badge cg-badge--featured">Featured</span>
                <span class="cg-pill">{{ project.category }}</span>
                <span class="cg-badge cg-badge--status" :data-status="project.status">{{
                  formatProjectStatus(project.status)
                }}</span>
              </div>
              <p class="cg-eyebrow">The lore behind the build</p>
              <h1 class="cg-detail-hero__title">{{ project.title }}</h1>
              <p class="cg-lead">{{ project.summary }}</p>
              <ul v-if="project.technologies?.length" class="cg-tag-list" aria-label="Technologies">
                <li v-for="tech in project.technologies" :key="tech" class="cg-tag">{{ tech }}</li>
              </ul>
              <div v-if="project.source_url" class="cg-actions">
                <a
                  class="cg-link"
                  :href="project.source_url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VIEW THE SOURCE
                </a>
              </div>
            </div>

            <div class="cg-detail-hero__cover">
              <img
                v-if="project.cover_url"
                :src="project.cover_url"
                :alt="`Cover for ${project.title}`"
              />
              <div
                v-else
                class="cg-cover-placeholder"
                role="img"
                :aria-label="`${project.title} preview`"
              >
                <span class="cg-cover-placeholder__mark" aria-hidden="true">{{
                  coverInitial
                }}</span>
                <span class="cg-cover-placeholder__label">No preview yet</span>
              </div>
            </div>

            <div class="cg-meta-grid">
              <div class="cg-meta-item">
                <p class="cg-meta-item__label">Category</p>
                <p class="cg-meta-item__value">{{ project.category }}</p>
              </div>
              <div class="cg-meta-item">
                <p class="cg-meta-item__label">Status</p>
                <p class="cg-meta-item__value">{{ formatProjectStatus(project.status) }}</p>
              </div>
              <div class="cg-meta-item">
                <p class="cg-meta-item__label">Year</p>
                <p class="cg-meta-item__value">{{ project.year || '—' }}</p>
              </div>
              <div class="cg-meta-item">
                <p class="cg-meta-item__label">Contributors</p>
                <p class="cg-meta-item__value">{{ contributorNames.length || '—' }}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section class="cg-band cg-band--subtle" aria-labelledby="overview-title">
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Overview</p>
          <h2 id="overview-title" class="cg-section-title">SO, WHAT ARE WE LOOKING AT?</h2>
          <div class="cg-prose">
            <p>{{ project.summary }}</p>
            <p v-if="project.background">{{ project.background }}</p>
          </div>
        </div>
      </section>

      <section
        v-if="problemText || solutionText || hasObjectives"
        class="cg-band cg-band--white"
        aria-labelledby="challenge-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">The challenge</p>
          <h2 id="challenge-title" class="cg-section-title">
            HERE'S WHERE THINGS GOT INTERESTING.
          </h2>
          <div class="cg-two-col">
            <div v-if="problemText" class="cg-panel">
              <p class="cg-panel__label">The Problem</p>
              <p class="cg-panel__text">{{ problemText }}</p>
            </div>
            <div v-if="hasObjectives || solutionText" class="cg-panel">
              <p class="cg-panel__label">Our Take</p>
              <p v-if="solutionText" class="cg-panel__text">{{ solutionText }}</p>
              <ul v-if="hasObjectives" class="cg-list" style="margin-top: var(--space-3)">
                <li v-for="objective in project.objectives" :key="objective">{{ objective }}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        v-if="project.process?.length"
        class="cg-band cg-band--subtle"
        aria-labelledby="process-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Process</p>
          <h2 id="process-title" class="cg-section-title">WE HAD A PLAN. THEN WE BUILT IT.</h2>
          <ol class="cg-process">
            <li v-for="(step, index) in project.process" :key="index" class="cg-process__step">
              <p class="cg-process__step-title">{{ step.title || step }}</p>
              <p v-if="step.description" class="cg-process__step-text">
                {{ step.description }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section
        v-if="project.features?.length"
        class="cg-band cg-band--white"
        aria-labelledby="features-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Features</p>
          <h2 id="features-title" class="cg-section-title">
            THE FEATURES THAT DO THE HEAVY LIFTING.
          </h2>
          <ul class="cg-feature-list">
            <li v-for="(feature, index) in project.features" :key="index" class="cg-feature-item">
              <p class="cg-feature-item__title">{{ feature.title || feature }}</p>
              <p v-if="feature.description" class="cg-feature-item__text">
                {{ feature.description }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        v-if="techGroups.length"
        class="cg-band cg-band--subtle"
        aria-labelledby="tech-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Tech stack</p>
          <h2 id="tech-title" class="cg-section-title">A LITTLE TECH NEVER HURT.</h2>
          <div class="cg-tech-groups">
            <div v-for="group in techGroups" :key="group.category" class="cg-tech-group">
              <p class="cg-tech-group__label">{{ group.category }}</p>
              <ul class="cg-tag-list">
                <li v-for="tech in group.items" :key="tech" class="cg-tag">{{ tech }}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="cg-band cg-band--white" aria-labelledby="gallery-title">
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Gallery</p>
          <h2 id="gallery-title" class="cg-section-title">NO FILTER. JUST THE WORK.</h2>
          <div v-if="project.gallery?.length" class="cg-gallery">
            <div v-for="(item, index) in project.gallery" :key="index" class="cg-gallery__item">
              <img
                v-if="item.image_url || item.cover_url || item.screenshot_url"
                :src="item.image_url || item.cover_url || item.screenshot_url"
                :alt="item.title || `Visual ${index + 1} for ${project.title}`"
                loading="lazy"
              />
              <div v-else class="cg-gallery__placeholder">
                {{ item.title || `Visual ${index + 1}` }}
              </div>
            </div>
          </div>
          <div v-else class="cg-gallery">
            <div class="cg-gallery__placeholder">
              <span>
                Project screenshots for <strong>{{ project.title }}</strong> haven't been uploaded
                yet. Documentation will live here once available.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        v-if="project.project_contributors?.length"
        class="cg-band cg-band--subtle"
        aria-labelledby="contributors-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Contributors</p>
          <h2 id="contributors-title" class="cg-section-title">WHO COOKED THIS UP?</h2>
          <ul class="cg-contributors">
            <li
              v-for="entry in project.project_contributors"
              :key="entry.members?.slug || entry.role"
              class="cg-contributor"
            >
              <RouterLink
                v-if="entry.members?.slug"
                class="cg-contributor__name"
                :to="`/team/${entry.members.slug}`"
              >
                {{ entry.members.name }}
              </RouterLink>
              <p v-else class="cg-contributor__name">{{ entry.role }}</p>
              <p class="cg-contributor__role">{{ entry.role }}</p>
              <p v-if="entry.contribution" class="cg-contributor__contribution">
                {{ entry.contribution }}
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        v-if="project.results?.length || project.learnings?.length"
        class="cg-band cg-band--white"
        aria-labelledby="results-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Results &amp; learnings</p>
          <h2 id="results-title" class="cg-section-title">DID WE ACTUALLY PULL IT OFF?</h2>
          <div class="cg-two-col">
            <div v-if="project.results?.length" class="cg-panel">
              <p class="cg-panel__label">What Worked</p>
              <ul class="cg-list" style="margin-top: var(--space-3)">
                <li v-for="item in project.results" :key="item">{{ item }}</li>
              </ul>
            </div>
            <div v-if="project.learnings?.length" class="cg-panel">
              <p class="cg-panel__label">What We Learned</p>
              <ul class="cg-list" style="margin-top: var(--space-3)">
                <li v-for="item in project.learnings" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        v-if="relatedProjects.length"
        class="cg-band cg-band--subtle"
        aria-labelledby="related-title"
      >
        <div class="cg-container cg-detail-block">
          <p class="cg-eyebrow">Keep exploring</p>
          <h2 id="related-title" class="cg-section-title">ONE DOWN. MORE TO GO.</h2>
          <div class="cg-grid cg-grid--3">
            <ProjectCard v-for="item in relatedProjects" :key="item.slug" :project="item" />
          </div>
          <div class="cg-actions">
            <RouterLink class="cg-btn cg-btn--secondary" to="/projects">
              BACK TO ALL PROJECTS ↗
            </RouterLink>
          </div>
        </div>
      </section>
    </article>
  </div>
</template>
