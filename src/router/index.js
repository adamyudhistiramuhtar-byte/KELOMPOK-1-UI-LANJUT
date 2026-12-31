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
 * Definisi rute KELOMPOK 1.
 * Parameter `:id` pada `/team/:id` dan `/projects/:id` membawa nilai **slug** unik.
 */
export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'KELOMPOK 1 — We Make “What If?” Happen',
      description:
        'Kenalan dengan Kelompok 1, a creative tech collective yang menggabungkan kreativitas, desain, dan teknologi untuk membangun pengalaman digital.',
    },
  },
  {
    path: '/team',
    name: 'team',
    component: TeamView,
    meta: {
      title: 'Our Team — Meet KELOMPOK 1',
      description: 'Kenali karakter, minat, dan cerita orang-orang di balik Kelompok 1.',
    },
  },
  {
    path: '/team/:id',
    name: 'member-detail',
    component: MemberView,
    props: true,
    meta: {
      title: 'Our Team — KELOMPOK 1',
      description: 'Kenali karakter, minat, dan cerita orang-orang di balik Kelompok 1.',
    },
  },
  {
    path: '/projects',
    name: 'projects',
    component: ProjectsView,
    meta: {
      title: 'Projects — KELOMPOK 1',
      description:
        'Jelajahi karya dan project digital Kelompok 1, lengkap dengan cerita dan dokumentasi setiap project.',
    },
  },
  {
    path: '/projects/:id',
    name: 'project-detail',
    component: ProjectView,
    props: true,
    meta: {
      title: 'Projects — KELOMPOK 1',
      description:
        'Kenali latar belakang, tantangan, proses, teknologi, dan hasil project KELOMPOK 1.',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: {
      title: 'Contact — KELOMPOK 1',
      description:
        'Punya ide, pertanyaan, atau peluang kolaborasi? Hubungi Kelompok 1 dan mulai percakapan.',
    },
  },
  {
    path: '/admin',
    name: 'content-editor',
    component: () => import('../views/ContentEditorView.vue'),
    meta: {
      title: 'Kelola Konten — KELOMPOK 1',
      description: 'Kelola anggota dan proyek portofolio KELOMPOK 1.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      title: 'Not Found — KELOMPOK 1',
      description: 'Halaman yang kamu cari tidak ditemukan di website KELOMPOK 1.',
    },
  },
]

/**
 * Memperbarui judul dokumen dan meta description untuk SEO dasar.
 * Dipakai oleh router setelah navigasi dan oleh detail view untuk metadata dinamis.
 */
export function applyPageMeta({ title, description } = {}) {
  if (typeof document === 'undefined') return
  if (title) document.title = title
  if (description) {
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', description)
  }
}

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
        const targetEl =
          typeof document !== 'undefined' ? document.getElementById(to.hash.slice(1)) : null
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

  router.beforeEach((to) => {
    if (to.name !== 'home' || !to.hash) return
    const params = new URLSearchParams(to.hash.slice(1))
    const identityKeys = [
      'invite_token',
      'recovery_token',
      'confirmation_token',
      'email_change_token',
      'access_token',
    ]
    if (identityKeys.some((key) => params.has(key))) {
      return { name: 'content-editor', hash: to.hash, replace: true }
    }
  })

  router.afterEach((to) => {
    applyPageMeta({
      title: to.meta?.title || 'KELOMPOK 1',
      description: to.meta?.description,
    })
  })

  return router
}

const router = createAppRouter()

export default router
