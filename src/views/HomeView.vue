<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatProjectStatus, getLocalProjects } from '../data/mockPortfolio'

const selectedWorks = computed(() => getLocalProjects())
</script>

<template>
  <section>
    <h1>Shared craft, introduced through the people behind the work.</h1>
    <RouterLink to="/projects">Explore our work</RouterLink>
    <RouterLink to="/team">View Our Team</RouterLink>
  </section>

  <section>
    <h2>Selected works</h2>
    <article v-for="project in selectedWorks" :key="project.slug">
      <p>{{ project.category }} · {{ formatProjectStatus(project.status) }}</p>
      <h3>{{ project.title }}</h3>
      <p>{{ project.summary }}</p>
      <RouterLink :to="`/projects/${project.slug}`">View project</RouterLink>
    </article>
  </section>
</template>
