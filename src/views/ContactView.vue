<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getLocalMemberContacts } from '../data/mockPortfolio'

const contacts = computed(() => getLocalMemberContacts())
</script>

<template>
  <section>
    <h1>Contact</h1>
    <p>Approved professional links for each member of CommonGround.</p>
    <article v-for="member in contacts" :key="member.slug">
      <h2>{{ member.name }}</h2>
      <p>{{ member.role }}</p>
      <RouterLink :to="`/team/${member.slug}`">View profile</RouterLink>
    </article>
  </section>
</template>
