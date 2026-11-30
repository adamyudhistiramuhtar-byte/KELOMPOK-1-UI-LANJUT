<script setup>
import { RouterLink, RouterView } from 'vue-router'
import AppNavbar from './components/AppNavbar.vue'
</script>

<template>
  <div class="cg-shell">
    <a class="cg-skip-link" href="#main-content">Skip to main content</a>

    <AppNavbar />

    <main id="main-content" class="cg-main" tabindex="-1">
      <div class="cg-container">
        <RouterView />
      </div>
    </main>

    <footer class="cg-footer">
      <div class="cg-container cg-footer__grid">
        <div>
          <p class="cg-footer__brand">Common<em>Ground</em></p>
          <p class="cg-footer__tagline">Independent minds. Collective impact.</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 class="cg-footer__heading">Explore</h2>
          <ul class="cg-footer__links">
            <li><RouterLink class="cg-footer__link" to="/team">Our Team</RouterLink></li>
            <li><RouterLink class="cg-footer__link" to="/projects">Projects</RouterLink></li>
            <li><RouterLink class="cg-footer__link" to="/contact">Contact</RouterLink></li>
          </ul>
        </nav>

        <div>
          <h2 class="cg-footer__heading">Our Practice</h2>
          <p class="cg-footer__text">
            A multidisciplinary university team creating thoughtful digital work through curiosity
            and collaboration.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>
