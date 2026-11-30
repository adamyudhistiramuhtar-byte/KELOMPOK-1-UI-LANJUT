<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getLocalMembers } from '../data/mockPortfolio'

const members = computed(() => getLocalMembers())
</script>

<template>
  <section>
    <h1>Our Team</h1>
    <article v-for="member in members" :key="member.slug">
      <h2>{{ member.name }}</h2>
      <p>{{ member.role }}</p>
      <RouterLink :to="`/team/${member.slug}`">View profile</RouterLink>
    </article>
  </section>
</template>
