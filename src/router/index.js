import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import TeamView from '../views/TeamView.vue'
import MemberView from '../views/MemberView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ProjectView from '../views/ProjectView.vue'
import ContactView from '../views/ContactView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import { getStickyHeaderHeight, prefersReducedMotion } from '../composables/useLandingSectionSpy'

/**
 * Definisi rute CommonGround (#3).
 * Catatan kompatibilitas: parameter `:id` pada `/team/:id` dan `/projects/:id`
 * membawa nilai **slug** unik (bukan UUID) agar URL stabil dan ramah dibaca,
 * selaras dengan README dan docs/requirements.md.
 */
export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Beranda' },
  },
  {
    path: '/team',
    name: 'team',
    component: TeamView,
    meta: { title: 'Tim' },
  },
  {
    path: '/team/:id',
    name: 'member-detail',
    component: MemberView,
    props: true,
    meta: { title: 'Profil Anggota' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: ProjectsView,
    meta: { title: 'Proyek' },
  },
  {
    path: '/projects/:id',
    name: 'project-detail',
    component: ProjectView,
    props: true,
    meta: { title: 'Detail Proyek' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: { title: 'Kontak' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: 'Halaman Tidak Ditemukan' },
  },
]

export function createAppRouter(history = createWebHistory(import.meta.env.BASE_URL)) {
  const router = createRouter({
    history,
    routes,
    async scrollBehavior(to, from, savedPosition) {
      if (savedPosition) {
        return savedPosition
      }

      const behavior = prefersReducedMotion() ? 'auto' : 'smooth'

      if (to.hash) {
        await nextTick()
        const targetEl = typeof document !== 'undefined' ? document.querySelector(to.hash) : null
        if (targetEl) {
          return {
            el: to.hash,
            top: getStickyHeaderHeight() + 16,
            behavior,
          }
        }
      }

      return {
        top: 0,
        behavior: to.path === from.path ? behavior : 'auto',
      }
    },
  })

  router.afterEach((to) => {
    const pageTitle = to.meta?.title
    if (typeof document !== 'undefined') {
      document.title = pageTitle ? `${pageTitle} — CommonGround` : 'CommonGround'
    }
  })

  return router
}

const router = createAppRouter()

export default router
