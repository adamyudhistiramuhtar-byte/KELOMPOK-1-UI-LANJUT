<script setup>
import StatePanel from './StatePanel.vue'

defineProps({
  title: { type: String, default: "OOPS. THAT WASN'T PART OF THE PLAN." },
  message: { type: String, default: 'Something went wrong while loading data.' },
})

defineEmits(['retry'])
</script>

<template>
  <StatePanel variant="error" :title="title" :message="message">
    <template #actions>
      <button type="button" class="cg-btn cg-btn--secondary" @click="$emit('retry')">
        GIVE IT ANOTHER SHOT ↗
      </button>
    </template>
  </StatePanel>
</template>
