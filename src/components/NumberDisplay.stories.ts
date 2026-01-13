import type { Meta, StoryObj } from '@storybook/vue3'
import NumberDisplay from './NumberDisplay.vue'

const meta: Meta<typeof NumberDisplay> = {
  component: NumberDisplay,
}

export default meta
type Story = StoryObj<typeof NumberDisplay>

export const Default: Story = {
  args: {
    number: 42,
  },
}

export const Zero: Story = {
  args: {
    number: 0,
  },
}

export const LargeNumber: Story = {
  args: {
    number: 999,
  },
}
