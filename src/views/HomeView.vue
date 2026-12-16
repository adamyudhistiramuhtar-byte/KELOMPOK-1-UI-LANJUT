<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import SectionHeading from '../components/SectionHeading.vue'
import CapabilityCard from '../components/CapabilityCard.vue'
import MemberCard from '../components/MemberCard.vue'
import ValueCard from '../components/ValueCard.vue'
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

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading data.'
)

function initialsFor(member) {
  return String(member?.name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
}

function firstLetter(value) {
  return (
    String(value ?? '')
      .trim()
      .charAt(0)
      .toUpperCase() || '✦'
  )
}

const capabilities = [
  {
    index: '01',
    title: 'UI & UX Design',
    description: 'Editorial layout, design systems, and interfaces that stay readable and calm.',
  },
  {
    index: '02',
    title: 'Development',
    description: 'Vue 3, routing, reusable components, and clean front-end architecture.',
  },
  {
    index: '03',
    title: 'Product Thinking',
    description: 'Turning vague ideas into scoped, testable problems worth solving.',
  },
  {
    index: '04',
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
  <div class="cg-home">
    <section class="cg-band cg-band--hero cg-band--white" aria-labelledby="hero-title">
      <div class="cg-container">
        <div class="cg-home-hero">
          <div class="cg-home-hero__copy">
            <p class="cg-eyebrow">Creative Tech Collective</p>
            <h1 id="hero-title" class="cg-home-hero__title">WE MAKE <em>“WHAT IF?”</em> HAPPEN.</h1>
            <p class="cg-home-hero__lead">
              Ideas are cheap. Making them real? That's the fun part. Kami menggabungkan ide,
              desain, dan teknologi untuk mengubah hal-hal yang awalnya cuma ada di kepala menjadi
              karya digital yang bisa dinikmati.
            </p>
            <div class="cg-actions">
              <RouterLink class="cg-btn cg-btn--primary" to="/projects">
                EXPLORE THE WORK
                <span class="cg-btn__arrow" aria-hidden="true">↗</span>
              </RouterLink>
              <RouterLink class="cg-btn cg-btn--secondary" to="/team">
                MEET THE TEAM
                <span class="cg-btn__arrow" aria-hidden="true">↗</span>
              </RouterLink>
            </div>
          </div>

          <aside class="cg-matrix" aria-label="The collective">
            <div class="cg-matrix__head">
              <p class="cg-matrix__label">The Collective</p>
              <span class="cg-matrix__badge">{{ members.length || 6 }} minds</span>
            </div>

            <div class="cg-matrix__grid">
              <RouterLink
                v-for="member in members"
                :key="member.slug"
                class="cg-matrix__tile"
                :to="`/team/${member.slug}`"
              >
                <span class="cg-matrix__initials" aria-hidden="true">{{
                  initialsFor(member)
                }}</span>
                <span class="cg-matrix__name">{{ member.preferred_name || member.name }}</span>
                <span class="cg-matrix__role">{{ member.role }}</span>
              </RouterLink>
            </div>

            <div class="cg-matrix__foot">
              <span>DESIGN / DEVELOP / EXPERIMENT</span>
              <span>KELOMPOK 1</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="cg-band cg-band--subtle" aria-labelledby="capabilities-title">
      <div class="cg-container">
        <SectionHeading
          eyebrow="Capabilities"
          title="WE'RE INTO MAKING COOL THINGS."
          description="Dari desain sampai development, ini hal-hal yang paling sering kami eksplorasi."
          title-id="capabilities-title"
        />
        <div class="cg-cap-grid">
          <CapabilityCard
            v-for="capability in capabilities"
            :key="capability.title"
            :index="capability.index"
            :title="capability.title"
            :description="capability.description"
          />
        </div>
      </div>
    </section>

    <section
      id="team"
      class="cg-landing-section cg-band cg-band--white"
      aria-labelledby="team-preview-title"
    >
      <div class="cg-container">
        <SectionHeading
          eyebrow="Our Team"
          title="THE PEOPLE. THE BRAINS. THE PERSONALITIES."
          description="Di balik setiap ide, ada orang-orang dengan karakter, kebiasaan, dan perspektif yang berbeda."
          title-id="team-preview-title"
        >
          <template #actions>
            <RouterLink class="cg-link" to="/team">MEET THE WHOLE TEAM</RouterLink>
          </template>
        </SectionHeading>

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
        <div v-else class="cg-team-grid">
          <MemberCard v-for="member in members" :key="member.slug" :member="member" show-role />
        </div>
      </div>
    </section>

    <section
      id="projects"
      class="cg-landing-section cg-band cg-band--subtle"
      aria-labelledby="highlights-title"
    >
      <div class="cg-container">
        <SectionHeading
          eyebrow="Projects"
          title="OKAY, ENOUGH ABOUT US. LOOK AT THIS."
          description="Nggak perlu banyak kata. Ini beberapa karya yang ingin kami tunjukkan."
          title-id="highlights-title"
        >
          <template #actions>
            <RouterLink class="cg-link" to="/projects">View all projects</RouterLink>
          </template>
        </SectionHeading>

        <LoadingState
          v-if="status === 'loading'"
          title="LOADING THE GOOD STUFF..."
          message="Fetching projects from the data source."
        />
        <ErrorState v-else-if="status === 'error'" :message="errorMessage" @retry="retry" />
        <EmptyState
          v-else-if="!highlightProjects.length"
          title="NOTHING HERE. YET."
          message="There are no published projects yet."
        />
        <div v-else class="cg-bento">
          <div class="cg-bento__main">
            <RouterLink class="cg-bento-main" :to="`/projects/${highlightProjects[0].slug}`">
              <div class="cg-bento-main__media">
                <img
                  v-if="highlightProjects[0].cover_url"
                  :src="highlightProjects[0].cover_url"
                  :alt="`Preview of ${highlightProjects[0].title}`"
                  loading="lazy"
                />
                <div
                  v-else
                  class="cg-cover-placeholder"
                  role="img"
                  :aria-label="`${highlightProjects[0].title} preview`"
                >
                  <span class="cg-cover-placeholder__mark" aria-hidden="true">{{
                    firstLetter(highlightProjects[0].title)
                  }}</span>
                  <span class="cg-cover-placeholder__label">No preview yet</span>
                </div>
              </div>

              <div class="cg-bento-main__body">
                <div class="cg-bento-main__badges">
                  <span v-if="highlightProjects[0].featured" class="cg-badge cg-badge--featured"
                    >Featured</span
                  >
                  <span
                    class="cg-badge cg-badge--status"
                    :data-status="highlightProjects[0].status"
                    >{{ formatProjectStatus(highlightProjects[0].status) }}</span
                  >
                  <span v-if="highlightProjects[0].category" class="cg-pill">{{
                    highlightProjects[0].category
                  }}</span>
                </div>
                <h3 class="cg-bento-main__title">{{ highlightProjects[0].title }}</h3>
                <p class="cg-bento-main__text">{{ highlightProjects[0].summary }}</p>
                <ul
                  v-if="highlightProjects[0].technologies?.length"
                  class="cg-tag-list"
                  aria-label="Technologies"
                >
                  <li v-for="tech in highlightProjects[0].technologies" :key="tech" class="cg-tag">
                    {{ tech }}
                  </li>
                </ul>
                <span class="cg-bento-main__cta">
                  <span>VIEW THE FULL STORY</span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </RouterLink>
          </div>

          <div
            v-for="(project, index) in highlightProjects.slice(1)"
            :key="project.slug"
            class="cg-bento__side"
            :class="index === 0 ? 'cg-bento__side--wide' : 'cg-bento__side--narrow'"
          >
            <RouterLink class="cg-bento-card" :to="`/projects/${project.slug}`">
              <div class="cg-bento-card__media">
                <img
                  v-if="project.cover_url"
                  :src="project.cover_url"
                  :alt="`Preview of ${project.title}`"
                  loading="lazy"
                />
                <div
                  v-else
                  class="cg-cover-placeholder"
                  role="img"
                  :aria-label="`${project.title} preview`"
                >
                  <span class="cg-cover-placeholder__mark" aria-hidden="true">{{
                    firstLetter(project.title)
                  }}</span>
                  <span class="cg-cover-placeholder__label">No preview yet</span>
                </div>
              </div>

              <div class="cg-bento-card__body">
                <div class="cg-project-card__meta">
                  <span>{{ project.category }}</span>
                  <span class="cg-badge cg-badge--status" :data-status="project.status">{{
                    formatProjectStatus(project.status)
                  }}</span>
                </div>
                <h3 class="cg-bento-card__title">{{ project.title }}</h3>
                <p class="cg-bento-card__text">{{ project.summary }}</p>
              </div>

              <div class="cg-bento-card__foot">
                <span>EXPLORE THIS PROJECT</span>
                <span aria-hidden="true">→</span>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="cg-band cg-band--white" aria-labelledby="values-title">
      <div class="cg-container">
        <SectionHeading
          eyebrow="How we work"
          title="WE HAVE OUR OWN KIND OF CRAZY."
          title-id="values-title"
        />
        <div class="cg-values">
          <ValueCard
            v-for="(value, index) in values"
            :key="value.title"
            :index="`0${index + 1}`"
            :title="value.title"
            :description="value.description"
          />
        </div>
      </div>
    </section>

    <section class="cg-band cg-band--dark" aria-label="What we believe">
      <div class="cg-container">
        <div class="cg-kinetic">
          <p class="cg-pill cg-pill--dark">Built on curiosity</p>
          <h2 class="cg-kinetic__title">WE MAKE <em>“WHAT IF?”</em> HAPPEN.</h2>
          <div class="cg-kinetic__pills">
            <span class="cg-kinetic__pill">DESIGN</span>
            <span class="cg-kinetic__pill">DEVELOP</span>
            <span class="cg-kinetic__pill">EXPERIMENT</span>
            <span class="cg-kinetic__pill">STAY CURIOUS</span>
            <span class="cg-kinetic__pill">BUILD TOGETHER</span>
            <span class="cg-kinetic__pill">DETAILS MATTER</span>
          </div>
        </div>
      </div>
    </section>

    <section class="cg-landing-section cg-band cg-band--white" aria-labelledby="closing-title">
      <div class="cg-container">
        <div class="cg-cta">
          <p class="cg-eyebrow">Closing</p>
          <h2 id="closing-title" class="cg-cta__title">YOU MADE IT THIS FAR. SAY HI?</h2>
          <p class="cg-cta__text">
            Sudah lihat karya kami? Siapa tahu ada sesuatu yang seru untuk dikerjakan bersama.
          </p>
          <RouterLink class="cg-btn cg-btn--primary" to="/contact">
            LET'S TALK
            <span class="cg-btn__arrow" aria-hidden="true">↗</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
