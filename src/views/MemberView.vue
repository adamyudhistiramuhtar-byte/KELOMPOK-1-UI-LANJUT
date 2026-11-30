<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getLocalMemberBySlug } from '../data/mockPortfolio'

const route = useRoute()
const memberSlug = computed(() => String(route.params.id ?? ''))
const member = computed(() => getLocalMemberBySlug(memberSlug.value))
</script>

<template>
  <section>
    <RouterLink to="/team">← Back to Our Team</RouterLink>
    <div v-if="!member">
      <h1>Profil tidak ditemukan</h1>
      <p>Anggota dengan slug '{{ memberSlug }}' tidak ditemukan.</p>
    </div>
    <article v-else>
      <h1>{{ member.name }}</h1>
      <p>{{ member.role }}</p>
      <p v-if="member.bio">{{ member.bio }}</p>
      <div v-for="item in member.portfolio_items" :key="item.title">
        <h2>{{ item.title }}</h2>
        <p>{{ item.description }}</p>
      </div>
    </article>
  </section>
</template>
