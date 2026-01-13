<script setup lang="ts">
const emit = defineEmits<{
  next: []
  recall: []
  skip: []
}>()
</script>

<template>
  <div class="flex gap-4">
    <button
      class="rounded-lg bg-green-500 px-6 py-3 text-white hover:bg-green-600"
      @click="emit('next')"
    >
      下一位
    </button>
    <button
      class="rounded-lg bg-yellow-500 px-6 py-3 text-white hover:bg-yellow-600"
      @click="emit('recall')"
    >
      重複叫號
    </button>
    <button
      class="rounded-lg bg-red-500 px-6 py-3 text-white hover:bg-red-600"
      @click="emit('skip')"
    >
      過號
    </button>
  </div>
</template>
