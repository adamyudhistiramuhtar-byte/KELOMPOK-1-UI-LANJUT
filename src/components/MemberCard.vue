<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import SocialIcon from './SocialIcon.vue'

const props = defineProps({
  member: { type: Object, required: true },
  linkLabel: { type: String, default: 'GET TO KNOW THEM' },
  showRole: { type: Boolean, default: false },
})

const displayName = computed(() => props.member.preferred_name || props.member.name)

const initials = computed(() => {
  return String(props.member.name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
})

const facts = computed(() => {
  const list = []
  if (props.member.hobbies?.length) {
    list.push({ label: 'Into', value: props.member.hobbies.join(', ') })
  }
  if (props.member.favorites) {
    list.push({ label: 'Favorites', value: props.member.favorites })
  }
  if (props.member.fun_fact) {
    list.push({ label: 'Fun fact', value: props.member.fun_fact })
  }
  return list
})

const hasPersonalContent = computed(() =>
  Boolean(props.member.personality || props.member.quote || facts.value.length)
)
</script>

<template>
  <article class="cg-member-card">
    <div class="cg-member-card__media" aria-hidden="true">
      <img
        v-if="member.photo_url"
        :src="member.photo_url"
        :alt="`Portrait of ${member.name}`"
        loading="lazy"
      />
      <span v-else class="cg-member-card__initials">{{ initials }}</span>
    </div>

    <div class="cg-member-card__body">
      <div class="cg-member-card__head">
        <div>
          <h3 class="cg-member-card__name">{{ displayName }}</h3>
          <p v-if="showRole && member.role" class="cg-member-card__role">{{ member.role }}</p>
        </div>
      </div>

      <p v-if="member.personality" class="cg-member-card__vibe">{{ member.personality }}</p>

      <p v-if="showRole && member.experience" class="cg-member-card__experience">
        <span class="cg-member-card__experience-label">Experience</span>
        <span>{{ member.experience }}</span>
      </p>

      <ul v-if="facts.length" class="cg-member-facts">
        <li v-for="fact in facts" :key="fact.label" class="cg-member-facts__item">
          <span class="cg-member-facts__label">{{ fact.label }}:</span>
          <span>{{ fact.value }}</span>
        </li>
      </ul>

      <p v-if="!hasPersonalContent && !member.personality" class="cg-member-card__empty">
        Still writing this one — personal notes coming soon.
      </p>

      <div class="cg-member-card__links">
        <div class="cg-member-card__socials" :aria-label="`Kontak ${displayName}`">
          <a
            v-for="link in member.public_links"
            :key="link.url"
            class="cg-social-btn"
            :href="link.url"
            :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
            :rel="link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
            :aria-label="`${link.label} ${displayName}`"
            :title="link.label"
          >
            <SocialIcon :label="link.label" :url="link.url" :size="17" />
          </a>
        </div>
        <RouterLink class="cg-link" :to="`/team/${member.slug}`">{{ linkLabel }}</RouterLink>
      </div>
    </div>
  </article>
</template>
