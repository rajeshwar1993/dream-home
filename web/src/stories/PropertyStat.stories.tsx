import type { Meta, StoryObj } from '@storybook/react'
import { Bed, Bath, Home } from 'lucide-react'
import PropertyStat from '@/components/atoms/PropertyStat'

const meta: Meta<typeof PropertyStat> = {
  title: 'Atoms/PropertyStat',
  component: PropertyStat,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'compact'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Bedrooms',
    value: 3,
    variant: 'default',
    size: 'md',
  },
}

export const WithIcon: Story = {
  args: {
    label: 'Bedrooms',
    value: 3,
    icon: <Bed className="w-4 h-4" />,
    variant: 'default',
    size: 'md',
  },
}

export const Compact: Story = {
  args: {
    label: 'Bathrooms',
    value: 2,
    icon: <Bath className="w-4 h-4" />,
    variant: 'compact',
    size: 'md',
  },
}

export const Large: Story = {
  args: {
    label: 'Area',
    value: '1,200 sqft',
    icon: <Home className="w-4 h-4" />,
    variant: 'default',
    size: 'lg',
  },
}

export const Small: Story = {
  args: {
    label: 'Floor',
    value: '15/20',
    variant: 'compact',
    size: 'sm',
  },
}