<script setup lang="ts">
import { ref } from 'vue'
import DisplayView from './views/DisplayView.vue'
import ControlView from './views/ControlView.vue'

const currentView = ref<'display' | 'control'>('display')
</script>

<template>
  <div>
    <nav class="bg-gray-800 p-4">
      <button
        class="mr-4 rounded px-4 py-2 text-white"
        :class="currentView === 'display' ? 'bg-blue-600' : 'bg-gray-600'"
        @click="currentView = 'display'"
      >
        候診區
      </button>
      <button
        class="rounded px-4 py-2 text-white"
        :class="currentView === 'control' ? 'bg-blue-600' : 'bg-gray-600'"
        @click="currentView = 'control'"
      >
        護理站
      </button>
    </nav>

    <DisplayView v-if="currentView === 'display'" />
    <ControlView v-else />
  </div>
</template>
