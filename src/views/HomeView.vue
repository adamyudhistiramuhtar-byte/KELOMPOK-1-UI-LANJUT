<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import EmptyState from '../components/EmptyState.vue'
import { formatProjectStatus } from '../data/mockPortfolio'

const { status, data, error, retry } = usePortfolioData()

const members = computed(() => data.value.members)
const projects = computed(() =>
  [...data.value.projects].sort((a, b) => Number(b.featured) - Number(a.featured))
)
const highlightProjects = computed(() => projects.value.slice(0, 3))
const featuredProject = computed(() => highlightProjects.value[0])
const otherProjects = computed(() => highlightProjects.value.slice(1))

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading data.'
)

function firstLetter(value) {
  return (
    String(value ?? '')
      .trim()
      .charAt(0)
      .toUpperCase() || '✦'
  )
}

function pad(n) {
  return String(n).padStart(2, '0')
}

const capabilities = [
  {
    title: 'UI & UX Design',
    description: 'Editorial layout, design systems, and interfaces that stay readable and calm.',
  },
  {
    title: 'Development',
    description: 'Vue 3, routing, reusable components, and clean front-end architecture.',
  },
  {
    title: 'Product Thinking',
    description: 'Turning vague ideas into scoped, testable problems worth solving.',
  },
  {
    title: 'Innovation',
    description: 'Small experiments that push the work a little further than expected.',
  },
]

const values = [
  {
    title: 'Stay Curious',
    description:
      'Selalu ada hal baru untuk dieksplorasi. Rasa ingin tahu membantu melihat peluang dari sudut pandang yang berbeda.',
  },
  {
    title: 'Build Together',
    description:
      'Ide bisa berkembang lebih jauh ketika perspektif dan kemampuan yang berbeda saling melengkapi.',
  },
  {
    title: 'Details Matter',
    description:
      'Hal kecil juga menentukan kualitas hasil. Perhatian terhadap detail adalah bagian dari proses.',
  },
]
</script>

<template>
  <div class="hm">
    <!-- HERO -->
    <section class="hm-hero" aria-labelledby="hero-title">
      <div class="hm-wrap">
        <p class="hm-kicker">
          <span class="hm-dot" aria-hidden="true"></span>
          Creative Tech Collective · Kelompok 1
        </p>

        <h1 id="hero-title" class="hm-hero__title">WE MAKE <em>“what if?”</em> HAPPEN.</h1>

        <div class="hm-hero__foot">
          <p class="hm-hero__lead">
            Ideas are cheap. Making them real? That's the fun part. Kami menggabungkan ide, desain,
            dan teknologi untuk mengubah hal-hal yang awalnya cuma ada di kepala menjadi karya
            digital yang bisa dinikmati.
          </p>
          <div class="hm-actions">
            <RouterLink class="hm-btn hm-btn--solid" to="/projects">
              EXPLORE THE WORK
              <span class="hm-btn__arrow" aria-hidden="true">↗</span>
            </RouterLink>
            <RouterLink class="hm-btn hm-btn--line" to="/team">
              MEET THE TEAM
              <span class="hm-btn__arrow" aria-hidden="true">↗</span>
            </RouterLink>
          </div>
        </div>

        <div class="hm-meta" aria-label="Ringkasan">
          <span>DESIGN / DEVELOP / EXPERIMENT</span>
          <span v-if="members.length">
            {{ members.length }} members · {{ projects.length }} projects
          </span>
        </div>
      </div>
    </section>

    <!-- CAPABILITIES -->
    <section class="hm-section" aria-labelledby="capabilities-title">
      <div class="hm-wrap hm-split">
        <div class="hm-split__lead">
          <h2 id="capabilities-title" class="hm-h2">WE'RE INTO MAKING <em>COOL</em> THINGS.</h2>
          <p class="hm-sub">
            Dari desain sampai development, ini hal-hal yang paling sering kami eksplorasi.
          </p>
        </div>

        <ol class="hm-rows">
          <li v-for="(capability, index) in capabilities" :key="capability.title" class="hm-row">
            <span class="hm-row__index">{{ pad(index + 1) }}</span>
            <h3 class="hm-row__title">{{ capability.title }}</h3>
            <p class="hm-row__text">{{ capability.description }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- TEAM -->
    <section id="team" class="hm-section hm-section--tint" aria-labelledby="team-preview-title">
      <div class="hm-wrap">
        <header class="hm-head">
          <h2 id="team-preview-title" class="hm-h2">
            THE PEOPLE. THE BRAINS. THE <em>PERSONALITIES.</em>
          </h2>
          <div class="hm-head__side">
            <p class="hm-sub">
              Di balik setiap ide, ada orang-orang dengan karakter, kebiasaan, dan perspektif yang
              berbeda.
            </p>
            <RouterLink class="hm-link" to="/team">Meet the whole team</RouterLink>
          </div>
        </header>

        <LoadingState
          v-if="status === 'loading'"
          title="GETTING THE CREW READY..."
          message="Fetching members from the data source."
        />
        <ErrorState v-else-if="status === 'error'" :message="errorMessage" @retry="retry" />
        <EmptyState
          v-else-if="!members.length"
          title="NOTHING HERE. YET."
          message="No team members published yet."
        />
        <ul v-else class="hm-people">
          <li v-for="(member, index) in members" :key="member.slug" class="hm-people__item">
            <RouterLink class="hm-person" :to="`/team/${member.slug}`">
              <span class="hm-person__top">
                <span class="hm-person__index">{{ pad(index + 1) }}</span>
                <span class="hm-person__arrow" aria-hidden="true">↗</span>
              </span>
              <span class="hm-person__bottom">
                <span class="hm-person__name">{{ member.preferred_name || member.name }}</span>
                <span class="hm-person__role">{{ member.role }}</span>
              </span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- PROJECTS -->
    <section id="projects" class="hm-section" aria-labelledby="highlights-title">
      <div class="hm-wrap">
        <header class="hm-head">
          <h2 id="highlights-title" class="hm-h2">OKAY, ENOUGH ABOUT US. <em>LOOK</em> AT THIS.</h2>
          <div class="hm-head__side">
            <p class="hm-sub">
              Nggak perlu banyak kata. Ini beberapa karya yang ingin kami tunjukkan.
            </p>
            <RouterLink class="hm-link" to="/projects">View all projects</RouterLink>
          </div>
        </header>

        <LoadingState
          v-if="status === 'loading'"
          title="LOADING THE GOOD STUFF..."
          message="Fetching projects from the data source."
        />
        <ErrorState v-else-if="status === 'error'" :message="errorMessage" @retry="retry" />
        <EmptyState
          v-else-if="!featuredProject"
          title="NOTHING HERE. YET."
          message="There are no published projects yet."
        />
        <div v-else class="hm-work">
          <!-- featured -->
          <RouterLink class="hm-feature" :to="`/projects/${featuredProject.slug}`">
            <div class="hm-feature__media">
              <img
                v-if="featuredProject.cover_url"
                :src="featuredProject.cover_url"
                :alt="`Preview of ${featuredProject.title}`"
                loading="lazy"
              />
              <div v-else class="hm-ph" role="img" :aria-label="`${featuredProject.title} preview`">
                <span class="hm-ph__mark" aria-hidden="true">{{
                  firstLetter(featuredProject.title)
                }}</span>
              </div>
            </div>

            <div class="hm-feature__body">
              <p class="hm-tagline">
                <span v-if="featuredProject.category">{{ featuredProject.category }}</span>
                <span class="hm-status" :data-status="featuredProject.status">{{
                  formatProjectStatus(featuredProject.status)
                }}</span>
                <span v-if="featuredProject.featured">Featured</span>
              </p>
              <h3 class="hm-feature__title">{{ featuredProject.title }}</h3>
              <p class="hm-feature__text">{{ featuredProject.summary }}</p>

              <ul
                v-if="featuredProject.technologies?.length"
                class="hm-tech"
                aria-label="Technologies"
              >
                <li v-for="tech in featuredProject.technologies" :key="tech">{{ tech }}</li>
              </ul>

              <span class="hm-cta">
                View the full story
                <span class="hm-cta__arrow" aria-hidden="true">→</span>
              </span>
            </div>
          </RouterLink>

          <!-- the rest -->
          <div v-if="otherProjects.length" class="hm-work__grid">
            <RouterLink
              v-for="project in otherProjects"
              :key="project.slug"
              class="hm-card"
              :to="`/projects/${project.slug}`"
            >
              <div class="hm-card__media">
                <img
                  v-if="project.cover_url"
                  :src="project.cover_url"
                  :alt="`Preview of ${project.title}`"
                  loading="lazy"
                />
                <div v-else class="hm-ph" role="img" :aria-label="`${project.title} preview`">
                  <span class="hm-ph__mark" aria-hidden="true">{{
                    firstLetter(project.title)
                  }}</span>
                </div>
              </div>
              <div class="hm-card__body">
                <p class="hm-tagline">
                  <span v-if="project.category">{{ project.category }}</span>
                  <span class="hm-status" :data-status="project.status">{{
                    formatProjectStatus(project.status)
                  }}</span>
                </p>
                <h3 class="hm-card__title">{{ project.title }}</h3>
                <p class="hm-card__text">{{ project.summary }}</p>
                <span class="hm-cta">
                  Explore this project
                  <span class="hm-cta__arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- VALUES -->
    <section class="hm-section hm-section--tight" aria-labelledby="values-title">
      <div class="hm-wrap">
        <h2 id="values-title" class="hm-h2 hm-h2--solo">WE HAVE OUR OWN KIND OF <em>CRAZY.</em></h2>
        <div class="hm-values">
          <article v-for="(value, index) in values" :key="value.title" class="hm-value">
            <span class="hm-value__index">{{ pad(index + 1) }}</span>
            <h3 class="hm-value__title">{{ value.title }}</h3>
            <p class="hm-value__text">{{ value.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- CLOSING -->
    <section class="hm-closing" aria-labelledby="closing-title">
      <div class="hm-wrap">
        <div class="hm-closing__panel">
          <h2 id="closing-title" class="hm-closing__title">
            YOU MADE IT THIS FAR. <em>SAY HI?</em>
          </h2>
          <div class="hm-closing__foot">
            <p class="hm-closing__text">
              Sudah lihat karya kami? Siapa tahu ada sesuatu yang seru untuk dikerjakan bersama.
            </p>
            <RouterLink class="hm-btn hm-btn--light" to="/contact">
              LET'S TALK
              <span class="hm-btn__arrow" aria-hidden="true">↗</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hm {
  --ink: var(--color-brand);
  --paper: var(--color-bg);
  --tint: var(--color-surface);
  --muted: var(--color-text-secondary);
  --line: var(--color-border);
  --accent: var(--color-interactive);
  --sans: var(--font-body);
  --serif: var(--font-display);
  --radius: 28px;
  --gutter: clamp(20px, 4vw, 48px);

  font-family: var(--sans);
  color: var(--ink);
  background: var(--paper);
  -webkit-font-smoothing: antialiased;
}

.hm *,
.hm *::before,
.hm *::after {
  box-sizing: border-box;
}

.hm a {
  color: inherit;
  text-decoration: none;
}

.hm :focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 4px;
  border-radius: 6px;
}

.hm-wrap {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding-inline: var(--gutter);
}

/* ---------- shared type ---------- */
.hm em {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  text-transform: none;
  letter-spacing: -0.015em;
  font-size: 1.1em;
}

.hm-h2 {
  margin: 0;
  font-size: clamp(32px, 4.6vw, 64px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.hm-h2--solo {
  max-width: 16ch;
}

.hm-sub {
  margin: 0;
  max-width: 38ch;
  font-size: 17px;
  line-height: 1.5;
  color: var(--muted);
}

.hm-link {
  display: inline-block;
  font-size: 15px;
  font-weight: 500;
  padding-bottom: 2px;
  border-bottom: 1px solid currentColor;
  transition: opacity 0.2s ease;
}
.hm-link:hover {
  opacity: 0.55;
}

.hm-section {
  padding-block: clamp(72px, 10vw, 144px);
}
.hm-section--tint {
  background: var(--tint);
}
.hm-section--tight {
  padding-bottom: clamp(48px, 6vw, 88px);
}

.hm-head {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  gap: clamp(24px, 5vw, 80px);
  align-items: end;
  margin-bottom: clamp(40px, 6vw, 80px);
}
.hm-head__side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
}

/* ---------- buttons ---------- */
.hm-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 0 26px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;
  border: 1px solid transparent;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}
.hm-btn__arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}
.hm-btn:hover .hm-btn__arrow {
  transform: translate(2px, -2px);
}
.hm-btn--solid {
  background: var(--ink);
  color: #fff !important;
}
.hm-btn--solid:hover {
  background: var(--color-accent-hover);
}
.hm-btn--line {
  border-color: var(--ink);
}
.hm-btn--line:hover {
  background: var(--ink);
  color: #fff !important;
}
.hm-btn--light {
  background: #fff;
  color: var(--ink) !important;
}
.hm-btn--light:hover {
  background: var(--tint);
}

/* ---------- hero ---------- */
.hm-hero {
  padding-top: clamp(56px, 9vw, 128px);
  padding-bottom: clamp(32px, 4vw, 56px);
}

.hm-kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 clamp(24px, 4vw, 48px);
  font-size: 14px;
  color: var(--muted);
}
.hm-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ink);
}

.hm-hero__title {
  margin: 0;
  max-width: 11.5em;
  font-size: clamp(48px, 9.6vw, 148px);
  font-weight: 500;
  line-height: 0.9;
  letter-spacing: -0.055em;
  text-wrap: balance;
}
.hm-hero__title em {
  font-size: 1.04em;
  letter-spacing: -0.03em;
}

.hm-hero__foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 32px 64px;
  align-items: end;
  margin-top: clamp(40px, 6vw, 88px);
}
.hm-hero__lead {
  margin: 0;
  max-width: 52ch;
  font-size: clamp(17px, 1.5vw, 20px);
  line-height: 1.5;
  color: var(--muted);
}
.hm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hm-meta {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: clamp(48px, 7vw, 96px);
  padding-top: 18px;
  border-top: 1px solid var(--line);
  font-size: 13px;
  color: var(--muted);
}

/* ---------- capabilities ---------- */
.hm-split {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(32px, 6vw, 96px);
  align-items: start;
}
.hm-split__lead {
  position: sticky;
  top: 96px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hm-rows {
  list-style: none;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--line);
}
.hm-row {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr);
  column-gap: 16px;
  row-gap: 10px;
  padding-block: 32px;
  border-top: 1px solid var(--line);
}
.hm-row__index {
  grid-row: span 2;
  padding-top: 8px;
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.hm-row__title {
  margin: 0;
  font-size: clamp(26px, 3vw, 40px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.05;
}
.hm-row__text {
  margin: 0;
  max-width: 46ch;
  font-size: 17px;
  line-height: 1.5;
  color: var(--muted);
}

/* ---------- team ---------- */
.hm-people {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--line);
}
.hm-people__item {
  border-bottom: 1px solid var(--line);
}
.hm-people__item:not(:nth-child(3n)) {
  border-right: 1px solid var(--line);
}

.hm-person {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 56px;
  min-height: 220px;
  padding: 24px clamp(16px, 2vw, 28px) 28px;
  transition: background-color 0.25s ease;
}
.hm-person:hover {
  background: var(--paper);
}
.hm-person__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.hm-person__bottom {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.hm-person__index {
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.hm-person__arrow {
  font-size: 20px;
  line-height: 1;
  opacity: 0;
  transform: translate(-4px, 4px);
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.hm-person:hover .hm-person__arrow,
.hm-person:focus-visible .hm-person__arrow {
  opacity: 1;
  transform: none;
}
.hm-person__name {
  font-size: clamp(26px, 2.8vw, 38px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1;
}
.hm-person__role {
  font-size: 15px;
  color: var(--muted);
}

/* ---------- projects ---------- */
.hm-work {
  display: grid;
  gap: clamp(20px, 2.5vw, 32px);
}

.hm-tagline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  margin: 0;
  font-size: 13px;
  color: var(--muted);
}
.hm-tagline > * + *::before {
  content: '';
  display: inline-block;
  width: 3px;
  height: 3px;
  margin-right: 14px;
  border-radius: 50%;
  background: currentColor;
  vertical-align: middle;
}
.hm-status {
  color: var(--ink);
}

.hm-ph {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: var(--tint);
}
.hm-ph__mark {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(96px, 16vw, 220px);
  line-height: 1;
  color: rgba(17, 51, 95, 0.18);
}

.hm-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  font-size: 15px;
  font-weight: 500;
}
.hm-cta__arrow {
  display: inline-block;
  transition: transform 0.25s ease;
}

/* featured */
.hm-feature {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  background: var(--tint);
  border-radius: var(--radius);
  overflow: hidden;
}
.hm-feature__media {
  min-height: 360px;
  overflow: hidden;
  background: var(--color-bg-secondary);
}
.hm-feature__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.hm-feature:hover .hm-feature__media img {
  transform: scale(1.03);
}
.hm-feature__body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(24px, 3.5vw, 48px);
}
.hm-feature__title {
  margin: 12px 0 0;
  font-size: clamp(30px, 3.6vw, 52px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
}
.hm-feature__text {
  margin: 0;
  max-width: 44ch;
  font-size: 17px;
  line-height: 1.5;
  color: var(--muted);
}
.hm-feature:hover .hm-cta__arrow,
.hm-card:hover .hm-cta__arrow {
  transform: translateX(4px);
}

.hm-tech {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 0;
  font-size: 14px;
  color: var(--ink);
}
.hm-tech li + li::before {
  content: '/';
  margin-inline: 10px;
  color: var(--muted);
}

/* cards */
.hm-work__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 2.5vw, 32px);
}
.hm-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.hm-card__media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--tint);
}
.hm-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.hm-card:hover .hm-card__media img {
  transform: scale(1.03);
}
.hm-card__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}
.hm-card__title {
  margin: 4px 0 0;
  font-size: clamp(24px, 2.4vw, 34px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.hm-card__text {
  margin: 0 0 8px;
  max-width: 46ch;
  font-size: 16px;
  line-height: 1.5;
  color: var(--muted);
}

/* ---------- values ---------- */
.hm-values {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(24px, 4vw, 64px);
  margin-top: clamp(40px, 6vw, 80px);
}
.hm-value {
  padding-top: 20px;
  border-top: 1px solid var(--ink);
}
.hm-value__index {
  font-size: 13px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.hm-value__title {
  margin: 40px 0 14px;
  font-size: clamp(26px, 2.8vw, 40px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1;
}
.hm-value__text {
  margin: 0;
  max-width: 34ch;
  font-size: 16px;
  line-height: 1.55;
  color: var(--muted);
}

/* ---------- closing ---------- */
.hm-closing {
  padding-bottom: clamp(24px, 4vw, 48px);
}
.hm-closing__panel {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(48px, 8vw, 120px);
  min-height: clamp(380px, 46vw, 560px);
  padding: clamp(28px, 4.5vw, 64px);
  border-radius: calc(var(--radius) + 8px);
  background: var(--ink);
  color: #fff;
}
.hm-closing__title {
  margin: 0;
  max-width: 11em;
  color: var(--color-navy-text);
  font-size: clamp(40px, 7.4vw, 112px);
  font-weight: 500;
  line-height: 0.92;
  letter-spacing: -0.05em;
  text-wrap: balance;
}
.hm-closing__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 24px;
}
.hm-closing__text {
  margin: 0;
  max-width: 40ch;
  font-size: 17px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.68);
}

/* ---------- responsive ---------- */
@media (max-width: 960px) {
  .hm-head,
  .hm-split,
  .hm-hero__foot,
  .hm-feature {
    grid-template-columns: 1fr;
  }
  .hm-split__lead {
    position: static;
  }
  .hm-feature__media {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }
  .hm-people {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .hm-people__item:not(:nth-child(3n)) {
    border-right: 0;
  }
  .hm-people__item:nth-child(odd) {
    border-right: 1px solid var(--line);
  }
  .hm-values {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 600px) {
  .hm-work__grid {
    grid-template-columns: 1fr;
  }
  .hm-people {
    grid-template-columns: 1fr;
  }
  .hm-people__item:nth-child(odd) {
    border-right: 0;
  }
  .hm-person {
    min-height: 168px;
  }
  .hm-row {
    grid-template-columns: 40px minmax(0, 1fr);
  }
  .hm-btn {
    height: 48px;
    padding: 0 22px;
  }
  .hm-actions {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hm *,
  .hm *::before,
  .hm *::after {
    transition: none !important;
  }
}
</style>
