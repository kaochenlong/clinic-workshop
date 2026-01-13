import type { Meta, StoryObj } from '@storybook/vue3'
import ControlPanel from './ControlPanel.vue'

const meta: Meta<typeof ControlPanel> = {
  component: ControlPanel,
}

export default meta
type Story = StoryObj<typeof ControlPanel>

export const Default: Story = {}
