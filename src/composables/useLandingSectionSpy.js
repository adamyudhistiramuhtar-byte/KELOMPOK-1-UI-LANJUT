import { ref } from 'vue'

export const LANDING_SECTION_IDS = ['home', 'team', 'projects', 'contact']

const DEFAULT_HEADER_HEIGHT = 72
const READING_OFFSET_EXTRA = 24

/**
 * State reaktif bersama untuk section aktif pada landing page (`/`).
 * Hanya diperbarui ketika HomeView terpasang; di luar `/`, AppNavbar memakai state rute.
 */
export const activeLandingSection = ref('home')

export function setActiveLandingSection(sectionId) {
  if (LANDING_SECTION_IDS.includes(sectionId)) {
    activeLandingSection.value = sectionId
  }
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function getStickyHeaderHeight() {
  if (typeof document === 'undefined') return DEFAULT_HEADER_HEIGHT
  const header = document.querySelector('[data-cg-header]')
  if (!header) return DEFAULT_HEADER_HEIGHT
  const measured = header.getBoundingClientRect().height
  return measured > 0 ? Math.ceil(measured) : DEFAULT_HEADER_HEIGHT
}

/**
 * Menghitung satu section aktif berdasarkan batas baca tepat di bawah sticky header.
 * Pada posisi paling bawah halaman, memastikan `contact` tetap aktif meski section penutup pendek.
 */
export function resolveActiveSectionFromViewport(sectionIds = LANDING_SECTION_IDS) {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return 'home'
  }

  const docEl = document.documentElement
  const scrollTop = window.scrollY ?? docEl.scrollTop ?? 0
  if (scrollTop <= 0) {
    return sectionIds[0]
  }

  const viewportHeight = window.innerHeight || docEl.clientHeight || 0
  const scrollHeight = docEl.scrollHeight || 0

  if (scrollHeight > 0 && scrollTop > 0 && viewportHeight + scrollTop >= scrollHeight - 4) {
    return sectionIds[sectionIds.length - 1]
  }

  const headerOffset = getStickyHeaderHeight() + READING_OFFSET_EXTRA
  let current = sectionIds[0]

  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.top <= headerOffset) {
      current = id
    }
  }

  return current
}

/**
 * Mengaktifkan pengamatan scroll/IntersectionObserver hanya selama landing page terpasang.
 * Tidak mengubah history browser dan tidak memindahkan fokus keyboard.
 */
export function createLandingSectionObserver(sectionIds = LANDING_SECTION_IDS) {
  let intersectionObserver = null
  let rafId = null

  function syncActiveSection() {
    rafId = null
    activeLandingSection.value = resolveActiveSectionFromViewport(sectionIds)
  }

  function scheduleSync() {
    if (typeof window === 'undefined') return
    if (rafId !== null) return
    if (typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(syncActiveSection)
    } else {
      syncActiveSection()
    }
  }

  function start(initialHash = '') {
    if (typeof document === 'undefined' || typeof window === 'undefined') return

    const hashId = initialHash.replace(/^#/, '')
    if (LANDING_SECTION_IDS.includes(hashId)) {
      activeLandingSection.value = hashId
    } else {
      activeLandingSection.value = resolveActiveSectionFromViewport(sectionIds)
    }

    if (typeof window.IntersectionObserver === 'function') {
      intersectionObserver = new window.IntersectionObserver(() => scheduleSync(), {
        root: null,
        rootMargin: `-${getStickyHeaderHeight()}px 0px -45% 0px`,
        threshold: [0, 0.1, 0.5],
      })

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) intersectionObserver.observe(el)
      }
    }

    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync, { passive: true })
  }

  function stop() {
    if (intersectionObserver) {
      intersectionObserver.disconnect()
      intersectionObserver = null
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
      if (rafId !== null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }
  }

  return { start, stop, syncNow: syncActiveSection }
}
