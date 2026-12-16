<script setup>
defineProps({
  index: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <article class="cg-value">
    <p v-if="index" class="cg-value__index">{{ index }}</p>
    <h3 class="cg-value__title">{{ title }}</h3>
    <p v-if="description" class="cg-value__text">{{ description }}</p>
  </article>
</template>
