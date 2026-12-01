<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section>
    <h1>Halaman tidak ditemukan</h1>
    <p>Alamat '{{ route.fullPath }}' tidak cocok dengan halaman mana pun di CommonGround.</p>
    <RouterLink to="/">Back to Home</RouterLink>
  </section>
</template>
