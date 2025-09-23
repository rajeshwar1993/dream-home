import type { Meta, StoryObj } from '@storybook/react'
import PropertyHero from '@/components/organisms/PropertyHero'
import { mockProperty } from '@/data/mockProperty'

// Extract primary image safely
const primaryImage = mockProperty.images.find(img => img.isPrimary) || mockProperty.images[0]!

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
    image: primaryImage,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: false,
  },
}

export const Featured: Story = {
  args: {
    image: primaryImage,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: true,
  },
}

export const Favorited: Story = {
  args: {
    image: primaryImage,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: false,
    showFavoriteButton: true,
  },
}

export const Sold: Story = {
  args: {
    image: primaryImage,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: 'sold',
    featured: false,
  },
}

export const SingleImage: Story = {
  args: {
    image: primaryImage,
    price: mockProperty.pricing.price,
    currency: mockProperty.pricing.currency,
    period: mockProperty.pricing.period,
    status: mockProperty.status,
    featured: false,
  },
}