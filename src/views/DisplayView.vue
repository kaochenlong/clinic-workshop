<script setup lang="ts">
import { onMounted } from 'vue'
import { useClinicStore } from '../stores/clinicStore'
import ClinicCard from '../components/ClinicCard.vue'

const store = useClinicStore()

onMounted(() => {
  store.loadClinics()
  setInterval(() => store.loadClinics(), 3000)
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-8">
    <h1 class="mb-8 text-center text-4xl font-bold text-gray-800">候診區</h1>
    <div class="grid grid-cols-3 gap-6">
      <ClinicCard
        v-for="clinic in store.clinics"
        :key="clinic.id"
        :name="clinic.name"
        :current-number="clinic.currentNumber"
        :waiting-count="clinic.waitingCount"
      />
    </div>
  </div>
</template>
