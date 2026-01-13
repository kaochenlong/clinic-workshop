import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ClinicCard from '../ClinicCard.vue'

describe('ClinicCard', () => {
  it('顯示診間名稱', () => {
    const wrapper = mount(ClinicCard, {
      props: {
        name: '診間一',
        currentNumber: 42,
        waitingCount: 10,
      },
    })
    expect(wrapper.text()).toContain('診間一')
  })

  it('顯示目前號碼', () => {
    const wrapper = mount(ClinicCard, {
      props: {
        name: '診間一',
        currentNumber: 42,
        waitingCount: 10,
      },
    })
    expect(wrapper.text()).toContain('42')
  })

  it('顯示等候人數', () => {
    const wrapper = mount(ClinicCard, {
      props: {
        name: '診間一',
        currentNumber: 42,
        waitingCount: 10,
      },
    })
    expect(wrapper.text()).toContain('10')
  })
})
