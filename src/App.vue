<script setup>
import { RouterLink, RouterView } from 'vue-router'
import AppNavbar from './components/AppNavbar.vue'
import { isContentEditorEnabled } from './data/contentEditor'

const repoUrl = 'https://github.com/adamyudhistiramuhtar-byte/KELOMPOK-1-UI-LANJUT'
const showContentEditor = isContentEditorEnabled()

function backToTop() {
  if (typeof window === 'undefined') return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <div class="cg-shell">
    <a class="cg-skip-link" href="#main-content">Skip to main content</a>

    <AppNavbar />

    <main id="main-content" class="cg-main" tabindex="-1">
      <RouterView />
    </main>

    <footer class="cg-footer">
      <div class="cg-container">
        <div class="cg-footer__grid">
          <div>
            <p class="cg-footer__brand">KELOMPOK 1</p>
            <p class="cg-footer__descriptor">Creative Tech Collective</p>
            <p class="cg-footer__tagline">
              Made with curiosity, creativity, and probably too many browser tabs.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 class="cg-footer__heading">Explore</h2>
            <ul class="cg-footer__links">
              <li><RouterLink class="cg-footer__link" to="/">Home</RouterLink></li>
              <li><RouterLink class="cg-footer__link" to="/team">Our Team</RouterLink></li>
              <li><RouterLink class="cg-footer__link" to="/projects">Projects</RouterLink></li>
              <li><RouterLink class="cg-footer__link" to="/contact">Contact</RouterLink></li>
              <li v-if="showContentEditor">
                <RouterLink class="cg-footer__link" to="/admin">Kelola Konten</RouterLink>
              </li>
            </ul>
          </nav>

          <div>
            <h2 class="cg-footer__heading">Find Us</h2>
            <ul class="cg-footer__links">
              <li>
                <a
                  class="cg-footer__link"
                  :href="repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <RouterLink class="cg-footer__link" to="/contact">Start a conversation</RouterLink>
              </li>
            </ul>
          </div>
        </div>

        <div class="cg-footer__bottom">
          <p class="cg-footer__meta">
            © {{ new Date().getFullYear() }} KELOMPOK 1. We make “what if?” happen.
          </p>
          <button type="button" class="cg-backtop" @click="backToTop">Back to top ↑</button>
        </div>
      </div>
    </footer>
  </div>
</template>
