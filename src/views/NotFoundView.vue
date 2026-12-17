<script setup>
import { RouterLink, useRoute } from 'vue-router'
import StatePanel from '../components/StatePanel.vue'

const route = useRoute()
</script>

<template>
  <section class="cg-band cg-band--hero cg-band--white">
    <div class="cg-container">
      <div class="cg-stack">
        <p class="cg-eyebrow">404 · Unknown Route</p>
        <StatePanel
          heading-tag="h1"
          title="NOTHING HERE. YET."
          :message="`Alamat '${route.fullPath}' tidak cocok dengan halaman mana pun di KELOMPOK 1.`"
        >
          <template #actions>
            <RouterLink class="cg-btn cg-btn--primary" to="/">TAKE ME BACK</RouterLink>
            <RouterLink class="cg-btn cg-btn--secondary" to="/projects">SEE THE WORK ↗</RouterLink>
          </template>
        </StatePanel>
      </div>
    </div>
  </section>
</template>
