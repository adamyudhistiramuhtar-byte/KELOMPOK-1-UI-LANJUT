<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  titleId: { type: String, default: undefined },
  headingTag: {
    type: String,
    default: 'h2',
    validator: (value) => ['h1', 'h2', 'h3'].includes(value),
  },
})
</script>

<template>
  <header class="cg-section-header">
    <div>
      <p v-if="eyebrow" class="cg-eyebrow">{{ eyebrow }}</p>
      <component :is="headingTag" :id="titleId" class="cg-section-title">{{ title }}</component>
      <p v-if="description" class="cg-section-intro">{{ description }}</p>
    </div>
    <div v-if="$slots.actions">
      <slot name="actions" />
    </div>
  </header>
</template>
