import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ControlPanel from '../ControlPanel.vue'

describe('ControlPanel', () => {
  it('點擊下一位按鈕觸發 next 事件', async () => {
    const wrapper = mount(ControlPanel)
    await wrapper.find('button:first-child').trigger('click')
    expect(wrapper.emitted('next')).toHaveLength(1)
  })

  it('點擊重複叫號按鈕觸發 recall 事件', async () => {
    const wrapper = mount(ControlPanel)
    const buttons = wrapper.findAll('button')
    await buttons[1]!.trigger('click')
    expect(wrapper.emitted('recall')).toHaveLength(1)
  })

  it('點擊過號按鈕觸發 skip 事件', async () => {
    const wrapper = mount(ControlPanel)
    const buttons = wrapper.findAll('button')
    await buttons[2]!.trigger('click')
    expect(wrapper.emitted('skip')).toHaveLength(1)
  })
})
