<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useClinicStore } from '../stores/clinicStore'
import ControlPanel from '../components/ControlPanel.vue'

const store = useClinicStore()
const selectedClinicId = ref(1)

onMounted(() => {
  store.loadClinics()
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-8">
    <h1 class="mb-8 text-center text-4xl font-bold text-gray-800">護理站控制台</h1>

    <div class="mb-8">
      <label class="mr-4 text-lg">選擇診間：</label>
      <select v-model="selectedClinicId" class="rounded border p-2">
        <option v-for="clinic in store.clinics" :key="clinic.id" :value="clinic.id">
          {{ clinic.name }}
        </option>
      </select>
    </div>

    <ControlPanel
      @next="store.callNext(selectedClinicId)"
      @recall="store.recall(selectedClinicId)"
      @skip="store.skip(selectedClinicId)"
    />
  </div>
</template>
