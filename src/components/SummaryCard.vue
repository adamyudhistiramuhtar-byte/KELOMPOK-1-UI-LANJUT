<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  meta: {
    type: String,
    default: '',
  },
  summary: {
    type: String,
    default: '',
  },
  to: {
    type: [String, Object],
    default: null,
  },
  linkLabel: {
    type: String,
    default: 'View details',
  },
  imageUrl: {
    type: String,
    default: null,
  },
  imageAlt: {
    type: String,
    default: '',
  },
  tags: {
    type: Array,
    default: () => [],
  },
  tagsLabel: {
    type: String,
    default: 'Tags',
  },
  headingTag: {
    type: String,
    default: 'h2',
    validator: (value) => ['h2', 'h3', 'h4'].includes(value),
  },
  placeholder: {
    type: Boolean,
    default: false,
  },
})

const initials = computed(() => {
  const parts = String(props.title ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return '?'
  return parts
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
})
</script>

<template>
  <article class="cg-card">
    <slot name="media">
      <div v-if="imageUrl" class="cg-card__media">
        <img class="cg-card__image" :src="imageUrl" :alt="imageAlt || title" loading="lazy" />
      </div>
      <div
        v-else-if="placeholder"
        class="cg-card__media cg-card__media--placeholder"
        role="img"
        :aria-label="imageAlt || `${title} avatar`"
      >
        <span class="cg-card__initials" aria-hidden="true">{{ initials }}</span>
      </div>
    </slot>

    <p v-if="meta" class="cg-card__meta">{{ meta }}</p>

    <component :is="headingTag" class="cg-card__title">{{ title }}</component>

    <p v-if="summary" class="cg-card__text">{{ summary }}</p>

    <slot />

    <ul v-if="tags.length" class="cg-tag-list" :aria-label="tagsLabel">
      <li v-for="tag in tags" :key="tag" class="cg-tag">{{ tag }}</li>
    </ul>

    <div v-if="to || $slots.actions" class="cg-card__links">
      <slot name="actions">
        <RouterLink v-if="to" class="cg-link" :to="to">{{ linkLabel }}</RouterLink>
      </slot>
    </div>
  </article>
</template>
