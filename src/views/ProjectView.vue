<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { formatProjectStatus, getLocalProjectBySlug } from '../data/mockPortfolio'

const route = useRoute()
const projectSlug = computed(() => String(route.params.id ?? ''))
const project = computed(() => getLocalProjectBySlug(projectSlug.value))
</script>

<template>
  <section>
    <RouterLink to="/projects">← Back to Projects</RouterLink>
    <div v-if="!project">
      <h1>Proyek tidak ditemukan</h1>
      <p>Proyek dengan slug '{{ projectSlug }}' tidak ditemukan.</p>
    </div>
    <article v-else>
      <p>{{ project.category }} · {{ formatProjectStatus(project.status) }}</p>
      <h1>{{ project.title }}</h1>
      <p>{{ project.summary }}</p>
      <section v-if="project.project_contributors?.length">
        <h2>Contributors</h2>
        <ul>
          <li
            v-for="entry in project.project_contributors"
            :key="entry.members?.slug || entry.role"
          >
            <RouterLink v-if="entry.members?.slug" :to="`/team/${entry.members.slug}`">
              {{ entry.members.name }}
            </RouterLink>
            — {{ entry.role }}
          </li>
        </ul>
      </section>
    </article>
  </section>
</template>
