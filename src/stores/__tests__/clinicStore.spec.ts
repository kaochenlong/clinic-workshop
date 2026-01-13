import { describe, it, expect, beforeAll, afterAll, afterEach, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'

const mockClinics = [
  { id: 1, name: '診間一', currentNumber: 0, waitingCount: 15 },
  { id: 2, name: '診間二', currentNumber: 0, waitingCount: 12 },
  { id: 3, name: '診間三', currentNumber: 0, waitingCount: 8 },
]

const server = setupServer(
  http.get('http://localhost/api/clinics', () => {
    return HttpResponse.json(mockClinics)
  }),
  http.post('http://localhost/api/clinics/:id/next', ({ params }) => {
    const clinic = mockClinics.find((c) => c.id === Number(params.id))
    if (clinic) {
      clinic.currentNumber++
      clinic.waitingCount = Math.max(0, clinic.waitingCount - 1)
    }
    return HttpResponse.json(clinic)
  })
)

beforeAll(() => server.listen())
afterAll(() => server.close())
afterEach(() => server.resetHandlers())

beforeEach(() => {
  setActivePinia(createPinia())
  mockClinics[0]!.currentNumber = 0
  mockClinics[0]!.waitingCount = 15
})

describe('clinicStore', () => {
  it('初始狀態為空陣列', async () => {
    const { useClinicStore } = await import('../clinicStore')
    const store = useClinicStore()
    expect(store.clinics).toEqual([])
  })
})
