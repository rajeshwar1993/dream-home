import type { Meta, StoryObj } from '@storybook/react'
import PriceDisplay from '@/components/atoms/PriceDisplay'

const meta: Meta<typeof PriceDisplay> = {
  title: 'Atoms/PriceDisplay',
  component: PriceDisplay,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'compact', 'highlighted'],
    },
    currency: {
      control: { type: 'select' },
      options: ['USD', 'EUR', 'GBP'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    amount: 5500,
    currency: 'USD',
    period: 'month',
    size: 'md',
    variant: 'default',
  },
}

export const Highlighted: Story = {
  args: {
    amount: 850000,
    currency: 'USD',
    size: 'xl',
    variant: 'highlighted',
  },
}

export const WithPeriod: Story = {
  args: {
    amount: 2500,
    currency: 'USD',
    period: 'week',
    size: 'lg',
    variant: 'default',
  },
}

export const Compact: Story = {
  args: {
    amount: 1200,
    currency: 'USD',
    period: 'month',
    size: 'sm',
    variant: 'compact',
  },
}

export const NoCurrency: Story = {
  args: {
    amount: 1500,
    showCurrency: false,
    period: 'month',
    size: 'md',
    variant: 'default',
  },
}