<script setup lang="ts">
defineProps<{
  number: number
}>()
</script>

<template>
  <div class="text-9xl font-bold text-blue-600">
    {{ number }}
  </div>
</template>
