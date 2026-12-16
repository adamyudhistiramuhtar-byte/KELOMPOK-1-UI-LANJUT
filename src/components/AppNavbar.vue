<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const isMenuOpen = ref(false)
const menuButtonRef = ref(null)

const navItems = [
  { to: '/', label: 'Home', match: (path) => path === '/' },
  {
    to: '/team',
    label: 'Our Team',
    match: (path) => path === '/team' || path.startsWith('/team/'),
  },
  {
    to: '/projects',
    label: 'Projects',
    match: (path) => path === '/projects' || path.startsWith('/projects/'),
  },
]

const contactItem = { to: '/contact', label: 'Contact', match: (path) => path === '/contact' }

function isActive(item) {
  return item.match(route.path)
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

async function closeMenu({ restoreFocus = false } = {}) {
  if (!isMenuOpen.value) return
  isMenuOpen.value = false
  await nextTick()
  if (restoreFocus) menuButtonRef.value?.focus()
}

function handleKeydown(event) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    event.preventDefault()
    closeMenu({ restoreFocus: true })
  }
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="cg-header" data-cg-header>
    <div class="cg-container cg-header__inner">
      <RouterLink class="cg-wordmark" to="/">
        <span>KELOMPOK 1</span>
      </RouterLink>

      <button
        ref="menuButtonRef"
        type="button"
        class="cg-nav-toggle"
        :aria-expanded="String(isMenuOpen)"
        aria-controls="primary-nav-menu"
        :aria-label="isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
        @click="toggleMenu"
      >
        <span>{{ isMenuOpen ? 'Close' : 'Menu' }}</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            v-if="!isMenuOpen"
            d="M3 5.5H17M3 10H17M3 14.5H17"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
          <path
            v-else
            d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
      </button>

      <nav
        id="primary-nav-menu"
        class="cg-nav"
        :class="{ 'cg-nav--open': isMenuOpen }"
        aria-label="Navigasi utama"
      >
        <ul class="cg-nav__list">
          <li v-for="item in navItems" :key="item.to">
            <RouterLink
              class="cg-nav__link"
              :class="{ 'cg-nav__link--active': isActive(item) }"
              :aria-current="isActive(item) ? 'page' : undefined"
              :to="item.to"
              @click="closeMenu()"
            >
              {{ item.label }}
            </RouterLink>
          </li>
          <li>
            <RouterLink
              class="cg-nav__link"
              :class="{ 'cg-nav__link--active': isActive(contactItem) }"
              :aria-current="isActive(contactItem) ? 'page' : undefined"
              :to="contactItem.to"
              @click="closeMenu()"
            >
              {{ contactItem.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="cg-header__actions">
        <RouterLink class="cg-header__cta" to="/projects">
          <span>Explore Our Work</span>
          <span aria-hidden="true">↗</span>
        </RouterLink>
      </div>
    </div>
  </header>
</template>
