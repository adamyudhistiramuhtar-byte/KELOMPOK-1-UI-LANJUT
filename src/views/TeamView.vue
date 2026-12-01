
<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getLocalMembers } from '../data/mockPortfolio'

const members = computed(() => getLocalMembers())
</script>

<template>
  <section class="team-page">
    <div class="team-container">
      <div class="team-grid">
        <article
          v-for="member in members"
          :key="member.slug"
          class="member-card"
        >
          <div class="image-wrapper">
            <img
              :src="member.avatar || member.image || member.photo"
              :alt="member.name"
              class="member-image"
            />
          </div>

          <div class="member-content">
            <p class="member-role">{{ member.role }}</p>
            <h2 class="member-name">{{ member.name }}</h2>

            <p class="member-bio">
              {{
                member.bio ||
                member.description ||
                `A multidisciplinary team member focused on ${
                  member.skills?.[0]?.toLowerCase() || 'design'
                } and thoughtful collaboration.`
              }}
            </p>

            <div
              v-if="member.skills && member.skills.length"
              class="member-skills"
            >
              <span
                v-for="skill in member.skills"
                :key="skill"
                class="skill-badge"
              >
                {{ skill }}
              </span>
            </div>

            <RouterLink :to="`/team/${member.slug}`" class="profile-link">
              <span>View profile</span>
              <span class="arrow">→</span>
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600&display=swap');

.team-page {
  background-color: #ffffff;
  padding: 2rem 1.5rem 4rem;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #1e293b;
}

.team-container {
  max-width: 1200px;
  margin: 0 auto;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.member-card {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.member-card:hover {
  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.06);
}

.image-wrapper {
  width: 100%;
  aspect-ratio: 1 / 1.02;
  overflow: hidden;
  background-color: #f1f5f9;
}

.member-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.member-content {
  padding: 1.75rem 1.5rem 1.75rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.member-role {
  font-size: 0.6875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #94a3b8;
  margin: 0 0 0.5rem;
}

.member-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.5rem;
  font-weight: 500;
  color: #0f172a;
  margin: 0 0 1rem;
  line-height: 1.25;
}

.member-bio {
  font-size: 0.875rem;
  line-height: 1.65;
  color: #64748b;
  margin: 0 0 1.5rem;
}

.member-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.75rem;
}

.skill-badge {
  font-size: 0.625rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 0.35rem 0.6rem;
  border-radius: 2px;
}

.profile-link {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #0f172a;
  text-decoration: none;
  width: fit-content;
}

.profile-link .arrow {
  transition: transform 0.2s ease;
}

.profile-link:hover .arrow {
  transform: translateX(4px);
}

@media (max-width: 960px) {
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .team-grid {
    grid-template-columns: 1fr;
  }
}
</style>
