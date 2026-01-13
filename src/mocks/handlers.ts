import { http, HttpResponse } from 'msw'

interface Clinic {
  id: number
  name: string
  currentNumber: number
  waitingCount: number
}

const STORAGE_KEY = 'clinic-queue-data'

const defaultClinics: Clinic[] = [
  { id: 1, name: '診間一', currentNumber: 0, waitingCount: 15 },
  { id: 2, name: '診間二', currentNumber: 0, waitingCount: 12 },
  { id: 3, name: '診間三', currentNumber: 0, waitingCount: 8 },
]

function getClinics(): Clinic[] {
  const data = localStorage.getItem(STORAGE_KEY)
  if (data) {
    return JSON.parse(data)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultClinics))
  return defaultClinics
}

function saveClinics(clinics: Clinic[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clinics))
}

export const handlers = [
  // 取得所有診間狀態
  http.get('/api/clinics', () => {
    return HttpResponse.json(getClinics())
  }),

  // 叫下一號：號碼 +1，等候人數 -1
  http.post('/api/clinics/:id/next', ({ params }) => {
    const clinics = getClinics()
    const clinic = clinics.find((c) => c.id === Number(params.id))
    if (clinic) {
      clinic.currentNumber++
      clinic.waitingCount = Math.max(0, clinic.waitingCount - 1)
      saveClinics(clinics)
    }
    return HttpResponse.json(clinic)
  }),

  // 重複叫號：不改變狀態，只回傳目前資料
  http.post('/api/clinics/:id/recall', ({ params }) => {
    const clinics = getClinics()
    const clinic = clinics.find((c) => c.id === Number(params.id))
    return HttpResponse.json(clinic)
  }),

  // 過號：號碼 +1，但不扣等候人數
  http.post('/api/clinics/:id/skip', ({ params }) => {
    const clinics = getClinics()
    const clinic = clinics.find((c) => c.id === Number(params.id))
    if (clinic) {
      clinic.currentNumber++
      saveClinics(clinics)
    }
    return HttpResponse.json(clinic)
  }),
]
