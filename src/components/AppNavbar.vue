<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  activeLandingSection,
  getStickyHeaderHeight,
  prefersReducedMotion,
  setActiveLandingSection,
} from '../composables/useLandingSectionSpy'

const route = useRoute()
const router = useRouter()

const isMenuOpen = ref(false)
const menuButtonRef = ref(null)

const navItems = [
  { sectionId: 'home', routePath: '/', hashTarget: '/', label: 'Home' },
  { sectionId: 'team', routePath: '/team', hashTarget: '/#team', label: 'Our Team' },
  { sectionId: 'projects', routePath: '/projects', hashTarget: '/#projects', label: 'Projects' },
  { sectionId: 'contact', routePath: '/contact', hashTarget: '/#contact', label: 'Contact' },
]

const isOnLanding = computed(() => route.name === 'home')

function getLinkTarget(item) {
  return isOnLanding.value ? item.hashTarget : item.routePath
}

function isItemActive(item) {
  if (isOnLanding.value) {
    return activeLandingSection.value === item.sectionId
  }
  if (item.sectionId === 'home') {
    return false
  }
  return route.path === item.routePath || route.path.startsWith(`${item.routePath}/`)
}

function getAriaCurrent(item) {
  if (!isItemActive(item)) return undefined
  if (isOnLanding.value && item.sectionId !== 'home') {
    return 'location'
  }
  return 'page'
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

async function closeMenu({ restoreFocus = false } = {}) {
  if (!isMenuOpen.value) return
  isMenuOpen.value = false
  await nextTick()
  if (restoreFocus) {
    menuButtonRef.value?.focus()
  }
}

function scrollDirectlyToSection(sectionId) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth'

  if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior })
    return
  }

  const targetEl = document.getElementById(sectionId)
  if (!targetEl) return
  const top = targetEl.getBoundingClientRect().top + window.scrollY - (getStickyHeaderHeight() + 16)
  window.scrollTo({ top: Math.max(0, top), behavior })
}

async function handleNavClick(event, item) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return
  }
  event.preventDefault()

  // Tutup panel mobile terlebih dahulu agar tinggi header kembali ringkas sebelum scroll
  await closeMenu()

  const target = getLinkTarget(item)

  if (isOnLanding.value) {
    setActiveLandingSection(item.sectionId)
    if (route.fullPath === target) {
      scrollDirectlyToSection(item.sectionId)
      return
    }
    await router.push(target)
    return
  }

  await router.push(target)
}

async function handleWordmarkClick(event) {
  await handleNavClick(event, navItems[0])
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
      <RouterLink class="cg-wordmark" to="/" @click="handleWordmarkClick($event)">
        Common<em>Ground</em>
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
        <span class="cg-nav-toggle__label">{{ isMenuOpen ? 'Close' : 'Menu' }}</span>
        <svg
          class="cg-nav-toggle__icon"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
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
          <li v-for="item in navItems" :key="item.sectionId">
            <RouterLink
              class="cg-nav__link"
              :class="{ 'cg-nav__link--active': isItemActive(item) }"
              :aria-current="getAriaCurrent(item)"
              :to="getLinkTarget(item)"
              @click="handleNavClick($event, item)"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
