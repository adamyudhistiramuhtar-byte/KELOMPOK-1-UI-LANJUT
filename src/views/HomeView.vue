<script setup>
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import SummaryCard from '../components/SummaryCard.vue'
import ArrowRightIcon from '../components/ArrowRightIcon.vue'
import { formatProjectStatus } from '../data/mockPortfolio'
import { useCommonGroundData } from '../composables/useCommonGroundData'
import {
  LANDING_SECTION_IDS,
  createLandingSectionObserver,
  setActiveLandingSection,
} from '../composables/useLandingSectionSpy'

const route = useRoute()

const { data } = useCommonGroundData()
const members = computed(() => data.value.members)
const selectedWorks = computed(() => data.value.projects)

const teamPrinciples = [
  {
    number: '01',
    icon: 'collaboration',
    title: 'Collaboration',
    description: 'We build stronger ideas by making room for every perspective.',
  },
  {
    number: '02',
    icon: 'creativity',
    title: 'Creativity',
    description: 'We connect craft and curiosity to find meaningful new directions.',
  },
  {
    number: '03',
    icon: 'learning',
    title: 'Continuous Learning',
    description: 'Every project is an opportunity to question, test, and grow.',
  },
  {
    number: '04',
    icon: 'problem-solving',
    title: 'Problem Solving',
    description: 'We turn complexity into focused, useful, and human outcomes.',
  },
]

const sectionObserver = createLandingSectionObserver(LANDING_SECTION_IDS)

onMounted(() => {
  sectionObserver.start(route.hash)
})

onBeforeUnmount(() => {
  sectionObserver.stop()
})

watch(
  () => route.hash,
  (nextHash) => {
    const hashId = nextHash.replace(/^#/, '')
    if (LANDING_SECTION_IDS.includes(hashId)) {
      setActiveLandingSection(hashId)
    } else if (!nextHash) {
      setActiveLandingSection('home')
    }
  }
)
</script>

<template>
  <!-- Titik integrasi #8 (Adam): urutan section landing page & scroll-spy (#7) -->
  <section id="home" class="cg-landing-section cg-section cg-hero" aria-labelledby="hero-title">
    <p class="cg-eyebrow">CommonGround · Kelompok 1</p>
    <h1 id="hero-title" class="cg-display">
      Shared craft, introduced through the people behind the work.
    </h1>
    <p class="cg-lead">
      A collaborative portfolio from six students in Pengembangan UI Lanjut—bringing together
      product planning, system analysis, editorial UI/UX, frontend engineering, backend APIs, and
      quality assurance.
    </p>

    <div class="cg-actions">
      <RouterLink class="cg-btn cg-btn--primary" to="/projects">
        <span>Explore our work</span>
        <ArrowRightIcon />
      </RouterLink>
      <RouterLink class="cg-btn cg-btn--secondary" to="/team">View Our Team</RouterLink>
    </div>

    <div class="cg-navy-band cg-who-we-are" aria-labelledby="who-we-are-title">
      <div class="cg-container cg-who-we-are__grid">
        <p class="cg-eyebrow">Who we are</p>
        <h2 id="who-we-are-title" class="cg-who-we-are__statement">
          We believe the most interesting work happens where different disciplines, experiences, and
          ways of thinking come together.
        </h2>
        <p class="cg-who-we-are__caption">Telkom University · 2026</p>
      </div>
    </div>
  </section>

  <section
    id="team"
    class="cg-landing-section cg-section cg-divider"
    aria-labelledby="home-team-title"
  >
    <div class="cg-section-header">
      <div>
        <p class="cg-eyebrow">Our Team</p>
        <h2 id="home-team-title" class="cg-page-title">The people behind CommonGround</h2>
      </div>
      <RouterLink class="cg-link" to="/team">Open full team directory</RouterLink>
    </div>

    <p class="cg-muted">
      Select any member to read their profile, skills, and selected individual works.
    </p>

    <div class="cg-grid cg-grid--3">
      <SummaryCard
        v-for="member in members"
        :key="member.slug"
        heading-tag="h3"
        :title="member.name"
        :meta="member.role"
        :image-url="member.photo_url"
        :image-alt="`Photo of ${member.name}`"
        :tags="member.skills"
        tags-label="Skills"
        :to="`/team/${member.slug}`"
        link-label="View profile"
        placeholder
      />
    </div>

    <div class="cg-principles-band" aria-labelledby="principles-title">
      <div class="cg-container cg-section">
        <p class="cg-eyebrow">How we work</p>
        <h3 id="principles-title" class="cg-principles-band__title">
          Principles that shape our practice
        </h3>

        <div class="cg-principles-grid">
          <article
            v-for="principle in teamPrinciples"
            :key="principle.number"
            class="cg-principle-cell"
          >
            <div class="cg-principle-cell__icon" aria-hidden="true">
              <svg
                v-if="principle.icon === 'collaboration'"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
              >
                <circle cx="7.5" cy="6.5" r="2.5" stroke="currentColor" stroke-width="1.4" />
                <path
                  d="M3 15.5C3 13.2 5 11.5 7.5 11.5C10 11.5 12 13.2 12 15.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
                <circle cx="13.5" cy="7.5" r="2" stroke="currentColor" stroke-width="1.4" />
                <path
                  d="M13 11.7C15 11.9 17 13.4 17 15.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
              </svg>
              <svg
                v-else-if="principle.icon === 'creativity'"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 3L11.8 8.2L17 10L11.8 11.8L10 17L8.2 11.8L3 10L8.2 8.2L10 3Z"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linejoin="round"
                />
              </svg>
              <svg
                v-else-if="principle.icon === 'learning'"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
              >
                <rect
                  x="4.5"
                  y="3.5"
                  width="11"
                  height="13"
                  rx="1.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                />
                <path d="M4.5 13H15.5" stroke="currentColor" stroke-width="1.4" />
                <path
                  d="M8 7.5H12"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
              </svg>
              <svg v-else width="18" height="18" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="2.2" stroke="currentColor" stroke-width="1.4" />
                <path
                  d="M6.5 4H4.5C4.2 4 4 4.2 4 4.5V6.5M13.5 4H15.5C15.8 4 16 4.2 16 4.5V6.5M16 13.5V15.5C16 15.8 15.8 16 15.5 16H13.5M6.5 16H4.5C4.2 16 4 15.8 4 15.5V13.5"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                />
              </svg>
            </div>

            <p class="cg-principle-cell__number">{{ principle.number }}</p>
            <h4 class="cg-principle-cell__title">{{ principle.title }}</h4>
            <p class="cg-principle-cell__desc">{{ principle.description }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section
    id="projects"
    class="cg-landing-section cg-section cg-divider"
    aria-labelledby="selected-works-title"
  >
    <div class="cg-section-header">
      <div>
        <p class="cg-eyebrow">Projects</p>
        <h2 id="selected-works-title" class="cg-page-title">Selected works</h2>
      </div>
      <RouterLink class="cg-link" to="/projects">View all projects</RouterLink>
    </div>

    <p class="cg-muted">
      A curated selection of collaborative digital works. Open any project card to inspect its
      background, objectives, features, and contributors.
    </p>

    <div class="cg-grid cg-grid--3">
      <SummaryCard
        v-for="project in selectedWorks"
        :key="project.slug"
        heading-tag="h3"
        :meta="`${project.category} · ${formatProjectStatus(project.status)}`"
        :title="project.title"
        :summary="project.summary"
        :tags="project.technologies"
        tags-label="Technologies"
        :to="`/projects/${project.slug}`"
        link-label="View project"
      />
    </div>
  </section>

  <section
    id="contact"
    class="cg-landing-section cg-contact-section"
    aria-labelledby="home-contact-title"
  >
    <div class="cg-navy-band cg-navy-band--centered cg-navy-band--flush-bottom">
      <div class="cg-container cg-section">
        <p class="cg-eyebrow">Let’s make something meaningful</p>
        <h2 id="home-contact-title" class="cg-navy-band__display">
          Different strengths.
          <em>One shared direction.</em>
        </h2>
        <p class="cg-lead">
          Reach out to any CommonGround member through their approved professional links.
        </p>
        <div class="cg-actions">
          <RouterLink class="cg-btn cg-btn--inverted" to="/team">
            <span>Meet our team</span>
            <ArrowRightIcon />
          </RouterLink>
          <RouterLink class="cg-btn cg-btn--outline-light" to="/projects">
            <span>See our work</span>
            <ArrowRightIcon />
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
