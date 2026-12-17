<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'
import MemberCard from '../components/MemberCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
import LoadingState from '../components/LoadingState.vue'
import ErrorState from '../components/ErrorState.vue'
import EmptyState from '../components/EmptyState.vue'

const { status, data, error, retry } = usePortfolioData()
const members = computed(() => data.value.members)

const errorMessage = computed(() =>
  status.value === 'error' && error.value
    ? String(error.value.message || error.value)
    : 'Something went wrong while loading team members.'
)
</script>

<template>
  <div class="cg-team-view">
    <section class="cg-band cg-band--hero cg-band--white">
      <div class="cg-container">
        <header class="cg-page-hero">
          <p class="cg-eyebrow">Our Team</p>
          <h1 class="cg-page-hero__title">A BUNCH OF DIFFERENT MINDS. ONE SHARED VIBE.</h1>
          <p class="cg-page-hero__lead">
            Setiap orang punya karakter, kebiasaan, minat, dan cara pandang yang berbeda. Justru
            perbedaan itulah yang membuat Kelompok 1 punya cerita sendiri.
          </p>
          <div class="cg-page-hero__meta" aria-label="Team overview">
            <span>Design / Develop / Experiment</span>
            <span v-if="members.length">{{ members.length }} people · one collective</span>
          </div>
        </header>
      </div>
    </section>

    <section class="cg-band cg-band--subtle">
      <div class="cg-container">
        <LoadingState
          v-if="status === 'loading'"
          title="GETTING THE CREW READY..."
          message="Fetching members from the data source."
        />
        <ErrorState v-else-if="status === 'error'" :message="errorMessage" @retry="retry" />
        <EmptyState
          v-else-if="members.length === 0"
          title="NOTHING HERE. YET."
          message="There are no published team members yet."
        />

        <template v-else>
          <SectionHeading
            eyebrow="Meet the team"
            title="YOUR NEXT FAVORITE PEOPLE (MAYBE)."
            description="Kenalan dengan orang-orang di balik nama Kelompok 1. Beda karakter, beda kesukaan, dan tentunya punya cerita masing-masing."
          />

          <div class="cg-team-grid">
            <MemberCard v-for="member in members" :key="member.slug" :member="member" />
          </div>
        </template>
      </div>
    </section>

    <section v-if="status === 'ready'" class="cg-band cg-band--white">
      <div class="cg-container">
        <div class="cg-closing-panel">
          <h2 class="cg-closing-panel__title">GOOD PEOPLE. <em>Better together.</em></h2>
          <div class="cg-closing-panel__foot">
            <p class="cg-closing-panel__text">
              Enam karakter berbeda dengan satu rasa ingin tahu yang sama. Lihat apa yang sudah kami
              bangun atau mulai percakapan berikutnya.
            </p>
            <div class="cg-actions">
              <RouterLink class="cg-btn cg-btn--inverted" to="/projects">
                SEE OUR WORK
                <span class="cg-btn__arrow" aria-hidden="true">↗</span>
              </RouterLink>
              <RouterLink class="cg-btn cg-btn--outline-light" to="/contact">
                SAY HELLO
                <span class="cg-btn__arrow" aria-hidden="true">↗</span>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
