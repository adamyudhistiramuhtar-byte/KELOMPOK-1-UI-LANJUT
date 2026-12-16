<script setup>
import StatePanel from './StatePanel.vue'

defineProps({
  title: { type: String, default: 'NOTHING HERE. YET.' },
  message: { type: String, default: '' },
})
</script>

<template>
  <StatePanel :title="title" :message="message">
    <template v-if="$slots.actions" #actions>
      <slot name="actions" />
    </template>
  </StatePanel>
</template>
