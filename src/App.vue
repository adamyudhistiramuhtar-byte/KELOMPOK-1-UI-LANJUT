<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <header>
      <RouterLink to="/">CommonGround</RouterLink>
      <nav aria-label="Navigasi utama">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/team">Our Team</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </nav>
    </header>
    <main id="main-content">
      <RouterView />
    </main>
  </div>
</template>
