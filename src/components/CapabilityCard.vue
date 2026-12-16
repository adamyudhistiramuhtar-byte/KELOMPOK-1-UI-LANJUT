<script setup>
defineProps({
  index: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <article class="cg-cap-card">
    <p v-if="index" class="cg-cap-card__index">{{ index }}</p>
    <h3 class="cg-cap-card__title">{{ title }}</h3>
    <p v-if="description" class="cg-cap-card__text">{{ description }}</p>
  </article>
</template>
