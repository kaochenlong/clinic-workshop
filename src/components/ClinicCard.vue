<script setup lang="ts">
import NumberDisplay from './NumberDisplay.vue'

defineProps<{
  name: string
  currentNumber: number
  waitingCount: number
}>()
</script>

<template>
  <div class="rounded-lg bg-white p-6 shadow-lg">
    <h2 class="mb-4 text-2xl font-semibold text-gray-800">{{ name }}</h2>
    <NumberDisplay :number="currentNumber" />
    <p class="mt-4 text-gray-600">等候人數：{{ waitingCount }}</p>
  </div>
</template>
