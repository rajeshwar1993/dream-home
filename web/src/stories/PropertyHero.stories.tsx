import type { Meta, StoryObj } from '@storybook/react'
import PropertyHero from '@/components/organisms/PropertyHero'
import { mockProperty } from '@/data/mockProperty'

const meta: Meta<typeof PropertyHero> = {
  title: 'Organisms/PropertyHero',
  component: PropertyHero,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    status: {
      control: { type: 'select' },
      options: ['available', 'pending', 'sold', 'rented'],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    images: mockProperty.images,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: false,
    isFavorite: false,
  },
}

export const Featured: Story = {
  args: {
    images: mockProperty.images,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: true,
    isFavorite: false,
  },
}

export const Favorited: Story = {
  args: {
    images: mockProperty.images,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: false,
    isFavorite: true,
  },
}

export const Sold: Story = {
  args: {
    images: mockProperty.images,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: 'sold',
    featured: false,
    isFavorite: false,
  },
}

export const SingleImage: Story = {
  args: {
    images: mockProperty.images.slice(0, 1),
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: false,
    isFavorite: false,
  },
}