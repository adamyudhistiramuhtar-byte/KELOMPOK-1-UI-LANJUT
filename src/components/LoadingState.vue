<script setup>
import StatePanel from './StatePanel.vue'

defineProps({
  title: { type: String, default: 'ALMOST THERE. GOOD STUFF LOADING...' },
  message: { type: String, default: 'Fetching fresh data from the source.' },
})
</script>

<template>
  <StatePanel :title="title" :message="message" />
</template>
