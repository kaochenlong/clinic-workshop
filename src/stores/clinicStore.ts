import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface Clinic {
  id: number
  name: string
  currentNumber: number
  waitingCount: number
}

export const useClinicStore = defineStore('clinic', () => {
  const clinics = ref<Clinic[]>([])

  async function loadClinics() {
    const res = await fetch('/api/clinics')
    clinics.value = await res.json()
  }

  async function callNext(id: number) {
    await fetch(`/api/clinics/${id}/next`, { method: 'POST' })
    await loadClinics()
  }

  async function recall(id: number) {
    await fetch(`/api/clinics/${id}/recall`, { method: 'POST' })
    await loadClinics()
  }

  async function skip(id: number) {
    await fetch(`/api/clinics/${id}/skip`, { method: 'POST' })
    await loadClinics()
  }

  return { clinics, loadClinics, callNext, recall, skip }
})
