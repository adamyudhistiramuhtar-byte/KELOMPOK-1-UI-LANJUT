<script setup>
import { RouterLink, useRoute } from 'vue-router'
import StatePanel from '../components/StatePanel.vue'

const route = useRoute()
</script>

<template>
  <section class="cg-section">
    <p class="cg-eyebrow">404 · Unknown Route</p>
    <StatePanel
      heading-tag="h1"
      title="Halaman tidak ditemukan"
      :message="`Alamat '${route.fullPath}' tidak cocok dengan halaman mana pun di CommonGround.`"
    >
      <template #actions>
        <RouterLink class="cg-btn cg-btn--primary" to="/">Back to Home</RouterLink>
        <RouterLink class="cg-btn cg-btn--secondary" to="/team">Open Our Team</RouterLink>
      </template>
    </StatePanel>
  </section>
</template>
