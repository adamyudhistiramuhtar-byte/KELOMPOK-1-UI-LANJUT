<script setup>
import { RouterLink } from 'vue-router'

defineProps({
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
})
</script>

<template>
  <article class="cg-card">
    <slot name="media">
      <div v-if="imageUrl" class="cg-card__media">
        <img class="cg-card__image" :src="imageUrl" :alt="imageAlt || title" loading="lazy" />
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
