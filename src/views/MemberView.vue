
<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getLocalMemberBySlug, getLocalMembers } from '../data/mockPortfolio'

const route = useRoute()

const memberSlug = computed(() => String(route.params.slug ?? route.params.id ?? ''))
const member = computed(() => getLocalMemberBySlug(memberSlug.value))
const allMembers = computed(() => getLocalMembers())

const activeTab = ref('about')

watch(
  member,
  (newMember) => {
    if (newMember?.projects?.length || newMember?.works?.length) {
      activeTab.value = 'work'
    } else {
      activeTab.value = 'about'
    }
  },
  { immediate: true }
)

const currentIndex = computed(() =>
  allMembers.value.findIndex((m) => m.slug === memberSlug.value)
)

const prevMember = computed(() => {
  if (currentIndex.value > 0) {
    return allMembers.value[currentIndex.value - 1]
  }
  return null
})

const nextMember = computed(() => {
  if (currentIndex.value !== -1 && currentIndex.value < allMembers.value.length - 1) {
    return allMembers.value[currentIndex.value + 1]
  }
  return null
})

const initials = computed(() => {
  if (!member.value?.name) return '?'
  return member.value.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
})

const imageError = ref(false)

watch(memberSlug, () => {
  imageError.value = false
})

const memberPhoto = computed(
  () => member.value?.photo_url || member.value?.avatar || member.value?.image || member.value?.photo
)

const memberWorks = computed(() => member.value?.projects || member.value?.works || [])
</script>

<template>
  <main class="profile-page">
    <div v-if="!member" class="not-found">
      <span class="not-found-label">404 — MEMBER NOT FOUND</span>
      <h1>Profil tidak ditemukan.</h1>
      <p>
        Maaf, anggota dengan ID "{{ memberSlug }}" tidak tersedia atau telah dihapus.
      </p>
      <RouterLink to="/team" class="btn-outline">
        ← Kembali ke Our Team
      </RouterLink>
    </div>

    <template v-else>
      <section class="hero-section">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <RouterLink to="/team" class="breadcrumb-link">Team</RouterLink>
            <span class="breadcrumb-separator">›</span>
            <span class="breadcrumb-current">{{ member.name }}</span>
          </nav>

          <div class="hero-grid">
            <div class="hero-visual">
              <div class="photo-frame">
                <img
                  v-if="memberPhoto && !imageError"
                  :src="memberPhoto"
                  :alt="`Foto ${member.name}`"
                  class="profile-photo"
                  @error="imageError = true"
                />
                <div v-else class="photo-placeholder">
                  {{ initials }}
                </div>
              </div>
            </div>

            <div class="hero-info">
              <p class="member-role">{{ member.role }}</p>
              <h1 class="member-name">{{ member.name }}</h1>
              <p class="member-summary">
                {{ member.summary || member.bio || 'Belum ada deskripsi profil.' }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="details-section">
        <div class="container">
          <div class="tabs-header" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'work'"
              :class="['tab-btn', { active: activeTab === 'work' }]"
              @click="activeTab = 'work'"
            >
              Selected work
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'about'"
              :class="['tab-btn', { active: activeTab === 'about' }]"
              @click="activeTab = 'about'"
            >
              About &amp; skills
            </button>
          </div>

          <div v-if="activeTab === 'work'" class="tab-panel">
            <div v-if="memberWorks.length" class="works-layout">
              <article class="work-card featured">
                <div class="work-image-wrapper">
                  <img
                    :src="memberWorks[0].image || memberWorks[0].thumbnail"
                    :alt="memberWorks[0].title"
                    class="work-image"
                  />
                </div>
                <div class="work-meta">
                  <span class="work-index">
                    01 · {{ (memberWorks[0].tags || []).join(' / ') }}
                  </span>
                  <h2 class="work-title">{{ memberWorks[0].title }}</h2>
                  <p class="work-desc">{{ memberWorks[0].description }}</p>
                </div>
              </article>

              <div v-if="memberWorks.length > 1" class="works-grid">
                <article
                  v-for="(work, idx) in memberWorks.slice(1)"
                  :key="work.title || idx"
                  class="work-card"
                >
                  <div class="work-image-wrapper">
                    <img
                      :src="work.image || work.thumbnail"
                      :alt="work.title"
                      class="work-image"
                    />
                  </div>
                  <div class="work-meta">
                    <span class="work-index">
                      {{ String(idx + 2).padStart(2, '0') }} ·
                      {{ (work.tags || []).join(' / ') }}
                    </span>
                    <h3 class="work-title">{{ work.title }}</h3>
                    <p class="work-desc">{{ work.description }}</p>
                  </div>
                </article>
              </div>
            </div>

            <div v-else class="empty-state">
              <p>Belum ada portofolio karya yang ditampilkan untuk anggota ini.</p>
              <button type="button" class="link-switch" @click="activeTab = 'about'">
                Lihat About &amp; skills →
              </button>
            </div>
          </div>

          <div v-if="activeTab === 'about'" class="tab-panel about-panel">
            <div class="about-grid">
              <div class="about-block">
                <span class="block-label">ABOUT</span>
                <p class="about-description">
                  {{ member.bio || 'Belum ada deskripsi profil.' }}
                </p>
              </div>

              <div class="skills-block">
                <span class="block-label">SKILLS &amp; EXPERTISE</span>
                <div v-if="member.skills?.length" class="skills-list">
                  <span
                    v-for="skill in member.skills"
                    :key="skill"
                    class="skill-badge"
                  >
                    {{ skill }}
                  </span>
                </div>
                <p v-else class="empty-text">
                  Belum ada skills yang ditambahkan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer class="member-footer">
        <div class="container footer-grid">
          <div class="footer-prev">
            <RouterLink
              v-if="prevMember"
              :to="`/team/${prevMember.slug}`"
              class="member-nav-link"
            >
              <span class="nav-caption">Previous member</span>
              <span class="nav-name">← {{ prevMember.name }}</span>
            </RouterLink>
          </div>

          <div class="footer-center">
            <RouterLink to="/team" class="btn-all-members">
              ALL MEMBERS
            </RouterLink>
          </div>

          <div class="footer-next">
            <RouterLink
              v-if="nextMember"
              :to="`/team/${nextMember.slug}`"
              class="member-nav-link align-right"
            >
              <span class="nav-caption">Next member</span>
              <span class="nav-name">{{ nextMember.name }} →</span>
            </RouterLink>
          </div>
        </div>
      </footer>
    </template>
  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@400;500;600&display=swap');

.profile-page {
  min-height: 85vh;
  background-color: #ffffff;
  color: #0f172a;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.hero-section {
  background-color: #f8fafc;
  padding: 2rem 0 4.5rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  color: #94a3b8;
  margin-bottom: 2.5rem;
}

.breadcrumb-link {
  color: #64748b;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb-link:hover {
  color: #0f172a;
}

.breadcrumb-current {
  color: #94a3b8;
}

.hero-grid {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 4.5rem;
  align-items: center;
}

.photo-frame {
  width: 100%;
  aspect-ratio: 1 / 1.08;
  background-color: #e2e8f0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.photo-placeholder {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 5rem;
  color: #1e293b;
}

.member-role {
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #94a3b8;
  margin: 0 0 1rem;
}

.member-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: clamp(2.75rem, 5vw, 4.25rem);
  font-weight: 500;
  line-height: 1.05;
  color: #0f172a;
  margin: 0 0 1.75rem;
}

.member-summary {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.1875rem;
  line-height: 1.65;
  color: #475569;
  max-width: 520px;
  margin: 0;
}

.details-section {
  background-color: #ffffff;
  padding: 2.5rem 0 4.5rem;
}

.tabs-header {
  display: flex;
  gap: 2rem;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 2.5rem;
}

.tab-btn {
  background: none;
  border: none;
  padding: 0.85rem 0;
  font-family: 'Inter', sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #94a3b8;
  cursor: pointer;
  position: relative;
  transition: color 0.2s ease;
}

.tab-btn:hover {
  color: #0f172a;
}

.tab-btn.active {
  color: #0f172a;
  font-weight: 600;
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background-color: #0f172a;
}

.works-layout {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.works-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.5rem;
}

.work-card {
  display: flex;
  flex-direction: column;
}

.work-image-wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: #f1f5f9;
  overflow: hidden;
  margin-bottom: 1.25rem;
}

.work-card.featured .work-image-wrapper {
  aspect-ratio: 21 / 10;
}

.work-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.work-index {
  display: block;
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #94a3b8;
  margin-bottom: 0.5rem;
}

.work-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.375rem;
  font-weight: 500;
  color: #0f172a;
  margin: 0 0 0.5rem;
}

.work-desc {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #64748b;
  margin: 0;
}

.about-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 4rem;
  padding: 1rem 0;
}

.block-label {
  display: block;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #94a3b8;
  margin-bottom: 1.25rem;
}

.about-description {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #475569;
  margin: 0;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
}

.skill-badge {
  font-size: 0.6875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #334155;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 0.5rem 0.85rem;
  border-radius: 2px;
}

.empty-state,
.empty-text {
  color: #64748b;
  font-size: 0.875rem;
}

.link-switch {
  margin-top: 0.75rem;
  background: none;
  border: none;
  padding: 0;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #0f172a;
  cursor: pointer;
}

.member-footer {
  border-top: 1px solid #f1f5f9;
  padding: 2.5rem 0 3.5rem;
  background-color: #ffffff;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1.5rem;
}

.footer-next {
  display: flex;
  justify-content: flex-end;
}

.member-nav-link {
  display: inline-flex;
  flex-direction: column;
  gap: 0.35rem;
  text-decoration: none;
}

.member-nav-link.align-right {
  text-align: right;
}

.nav-caption {
  font-size: 0.6875rem;
  color: #94a3b8;
}

.nav-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.125rem;
  color: #0f172a;
  transition: opacity 0.2s ease;
}

.member-nav-link:hover .nav-name {
  opacity: 0.7;
}

.btn-all-members {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: 1px solid #e2e8f0;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #0f172a;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-all-members:hover {
  border-color: #0f172a;
  background-color: #0f172a;
  color: #ffffff;
}

.not-found {
  max-width: 540px;
  margin: 0 auto;
  padding: 6rem 1.5rem;
  text-align: center;
}

.not-found-label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #94a3b8;
}

.not-found h1 {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 2.25rem;
  font-weight: 500;
  margin: 1rem 0 0.75rem;
}

.not-found p {
  color: #64748b;
  font-size: 0.9375rem;
  margin-bottom: 2rem;
}

.btn-outline {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: 1px solid #0f172a;
  color: #0f172a;
  text-decoration: none;
  font-size: 0.8125rem;
  font-weight: 600;
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .photo-frame {
    max-width: 400px;
  }

  .about-grid,
  .works-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

@media (max-width: 640px) {
  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-next {
    justify-content: center;
  }

  .member-nav-link.align-right {
    text-align: center;
  }
}
</style>
