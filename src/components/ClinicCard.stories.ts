import type { Meta, StoryObj } from '@storybook/vue3'
import ClinicCard from './ClinicCard.vue'

const meta: Meta<typeof ClinicCard> = {
  component: ClinicCard,
}

export default meta
type Story = StoryObj<typeof ClinicCard>

export const Default: Story = {
  args: {
    name: '診間一',
    currentNumber: 42,
    waitingCount: 15,
  },
}

export const Empty: Story = {
  args: {
    name: '診間二',
    currentNumber: 0,
    waitingCount: 0,
  },
}
