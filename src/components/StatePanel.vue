<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'neutral',
    validator: (value) => ['neutral', 'error'].includes(value),
  },
  headingTag: {
    type: String,
    default: 'h2',
    validator: (value) => ['h1', 'h2', 'h3'].includes(value),
  },
})
</script>

<template>
  <div
    class="cg-state-box"
    :class="{ 'cg-state-box--error': variant === 'error' }"
    :role="variant === 'error' ? 'alert' : 'status'"
    :aria-live="variant === 'error' ? 'assertive' : 'polite'"
  >
    <component :is="headingTag" class="cg-state-box__title">{{ title }}</component>
    <p v-if="message" :class="variant === 'error' ? '' : 'cg-muted'">{{ message }}</p>
    <slot />
    <div v-if="$slots.actions" class="cg-actions">
      <slot name="actions" />
    </div>
  </div>
</template>
