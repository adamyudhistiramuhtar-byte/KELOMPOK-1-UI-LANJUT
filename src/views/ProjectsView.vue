<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatProjectStatus, getLocalProjects } from '../data/mockPortfolio'

const projects = computed(() => getLocalProjects())
</script>

<template>
  <section>
    <h1>Projects</h1>
    <article v-for="project in projects" :key="project.slug">
      <p>{{ project.category }} · {{ formatProjectStatus(project.status) }}</p>
      <h2>{{ project.title }}</h2>
      <p>{{ project.summary }}</p>
      <RouterLink :to="`/projects/${project.slug}`">View project</RouterLink>
    </article>
  </section>
</template>
