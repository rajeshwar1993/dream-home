import { Property } from '@/types/property'

export const mockProperty: Property = {
  id: '1',
  title: 'Elegant Penthouse in the Sky',
  description: 'This stunning penthouse offers breathtaking panoramic city views and unparalleled luxury amenities. Located in the heart of the metropolis, it provides seamless access to exclusive shopping, fine dining, and vibrant nightlife.',
  type: 'apartment',
  status: 'available',
  location: {
    address: '123 Downtown City Center',
    city: 'Downtown',
    state: 'CA',
    zipCode: '90210',
    neighborhood: 'City Center',
    coordinates: {
      lat: 34.0522,
      lng: -118.2437
    }
  },
  stats: {
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    areaUnit: 'sqft',
    floor: 15,
    totalFloors: 20,
    yearBuilt: 2020,
    parkingSpaces: 1
  },
  pricing: {
    price: 5500,
    currency: 'USD',
    period: 'month',
    pricePerArea: 4.58
  },
  amenities: {
    furnished: 'fully',
    petFriendly: false,
    smokingAllowed: false,
    utilities: ['Water', 'Electricity', 'Internet', 'Gas'],
    features: [
      'City Views',
      'Modern Kitchen',
      'Hardwood Floors',
      'In-unit Washer/Dryer',
      'Air Conditioning',
      'Dishwasher',
      'Walk-in Closets',
      'Balcony'
    ]
  },
  images: [
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Elegant living room with city views',
      caption: 'Spacious living area with floor-to-ceiling windows',
      isPrimary: true
    },
    {
      id: '2',
      url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Modern kitchen with marble countertops',
      caption: 'Gourmet kitchen with premium appliances'
    },
    {
      id: '3',
      url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Master bedroom with city skyline view',
      caption: 'Master bedroom with panoramic city views'
    },
    {
      id: '4',
      url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Luxurious bathroom with marble finishes',
      caption: 'Spa-like bathroom with premium fixtures'
    },
    {
      id: '5',
      url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Private balcony with outdoor seating',
      caption: 'Private balcony overlooking the city'
    },
    {
      id: '6',
      url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      alt: 'Building exterior with modern architecture',
      caption: 'Modern building facade with premium amenities'
    }
  ],
  agent: {
    id: 'agent-1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@aetheria.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    company: 'Aetheria Estates'
  },
  featured: true,
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-20T14:30:00Z'
}

export const mockProperties: Property[] = [mockProperty]

export const getPropertyById = (id: string): Property | undefined => {
  return mockProperties.find(property => property.id === id)
}