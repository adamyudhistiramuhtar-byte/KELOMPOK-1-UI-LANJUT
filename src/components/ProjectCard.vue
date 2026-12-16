<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatProjectStatus } from '../data/mockPortfolio'

const props = defineProps({
  project: { type: Object, required: true },
  showTags: { type: Boolean, default: true },
})

const statusLabel = computed(() => formatProjectStatus(props.project.status))
const metaLine = computed(() => {
  const parts = [props.project.category]
  if (props.project.year) parts.push(String(props.project.year))
  return parts.filter(Boolean).join(' · ')
})
const initial = computed(
  () =>
    String(props.project.title ?? '')
      .trim()
      .charAt(0)
      .toUpperCase() || '✦'
)
</script>

<template>
  <article class="cg-project-card">
    <div class="cg-project-card__media">
      <img
        v-if="project.cover_url"
        :src="project.cover_url"
        :alt="`Preview of ${project.title}`"
        loading="lazy"
      />
      <div
        v-else
        class="cg-project-card__placeholder cg-cover-placeholder"
        role="img"
        :aria-label="`${project.title} preview`"
      >
        <span class="cg-cover-placeholder__mark" aria-hidden="true">{{ initial }}</span>
        <span class="cg-cover-placeholder__label">No preview yet</span>
      </div>
    </div>

    <div class="cg-project-card__body">
      <div class="cg-project-card__meta">
        <span v-if="project.featured" class="cg-badge cg-badge--featured">Featured</span>
        <span>{{ metaLine }}</span>
        <span class="cg-badge cg-badge--status" :data-status="project.status">{{
          statusLabel
        }}</span>
      </div>

      <h3 class="cg-project-card__title">{{ project.title }}</h3>
      <p class="cg-project-card__hook">{{ project.summary }}</p>

      <ul
        v-if="showTags && project.technologies?.length"
        class="cg-tag-list"
        aria-label="Technologies"
      >
        <li v-for="tech in project.technologies" :key="tech" class="cg-tag">{{ tech }}</li>
      </ul>

      <div class="cg-project-card__links">
        <RouterLink class="cg-link" :to="`/projects/${project.slug}`">
          EXPLORE THIS PROJECT ↗
        </RouterLink>
      </div>
    </div>
  </article>
</template>
