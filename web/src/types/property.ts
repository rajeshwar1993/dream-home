export interface PropertyImage {
  id: string
  url: string
  alt: string
  caption?: string
  isPrimary?: boolean
}

export interface PropertyLocation {
  address: string
  city: string
  state: string
  zipCode: string
  neighborhood?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface PropertyStats {
  bedrooms: number
  bathrooms: number
  area: number
  areaUnit: 'sqft' | 'sqm'
  floor?: number
  totalFloors?: number
  yearBuilt?: number
  parkingSpaces?: number
}

export interface PropertyPricing {
  price: number
  currency: string
  period?: 'month' | 'year' | 'week'
  pricePerArea?: number
}

export interface PropertyAmenities {
  furnished: 'fully' | 'partially' | 'unfurnished'
  petFriendly: boolean
  smokingAllowed: boolean
  utilities: string[]
  features: string[]
}

export interface PropertyAgent {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  company?: string
}

export interface Property {
  id: string
  title: string
  description: string
  type: 'apartment' | 'house' | 'condo' | 'townhouse' | 'studio'
  status: 'available' | 'pending' | 'sold' | 'rented'
  location: PropertyLocation
  stats: PropertyStats
  pricing: PropertyPricing
  amenities: PropertyAmenities
  images: PropertyImage[]
  agent: PropertyAgent
  featured: boolean
  createdAt: string
  updatedAt: string
}

export interface PropertyListingProps {
  property: Property
}

export type PropertyDetailKey = 'location' | 'floor' | 'beds' | 'baths' | 'furnishing' | 'area' | 'type'

export interface PropertyDetail {
  key: PropertyDetailKey
  label: string
  value: string | number
  icon?: string
}