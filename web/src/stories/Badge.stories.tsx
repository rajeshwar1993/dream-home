import type { Meta, StoryObj } from '@storybook/react'
import Badge from '@/components/atoms/Badge'

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: [
        'default',
        'secondary',
        'success',
        'warning',
        'destructive',
        'outline',
        'featured',
        'available',
        'pending',
        'sold',
        'rented',
      ],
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
    children: 'Default',
    variant: 'default',
    size: 'md',
  },
}

export const Available: Story = {
  args: {
    children: 'Available',
    variant: 'available',
    size: 'md',
  },
}

export const Featured: Story = {
  args: {
    children: 'Featured',
    variant: 'featured',
    size: 'md',
  },
}

export const Pending: Story = {
  args: {
    children: 'Pending',
    variant: 'pending',
    size: 'md',
  },
}

export const Sold: Story = {
  args: {
    children: 'Sold',
    variant: 'sold',
    size: 'md',
  },
}

export const Rented: Story = {
  args: {
    children: 'Rented',
    variant: 'rented',
    size: 'md',
  },
}

export const Outline: Story = {
  args: {
    children: 'Apartment',
    variant: 'outline',
    size: 'md',
  },
}

export const Small: Story = {
  args: {
    children: 'Small Badge',
    variant: 'default',
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    children: 'Large Badge',
    variant: 'default',
    size: 'lg',
  },
}