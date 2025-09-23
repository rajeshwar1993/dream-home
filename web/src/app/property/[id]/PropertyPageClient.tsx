'use client'

import { useState } from 'react'
import { Property } from '@/types/property'
import PropertyHero from '@/components/organisms/PropertyHero'
import PropertyInfo from '@/components/organisms/PropertyInfo'
import PropertyGallery from '@/components/organisms/PropertyGallery'
import PropertyActions from '@/components/organisms/PropertyActions'

interface PropertyPageClientProps {
  property: Property
}

export default function PropertyPageClient({ property }: PropertyPageClientProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite)
  }

  const handleRequestTour = () => {
    // TODO: Implement tour request functionality
    console.log('Request tour for property:', property.id)
  }

  const handleContactAgent = () => {
    // TODO: Implement contact agent functionality
    console.log('Contact agent for property:', property.id)
  }

  const handleShare = () => {
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.description,
        url: window.location.href,
      })
    } else {
      // Fallback to copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Container */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">

          {/* Hero Section */}
          <div className="mb-8">
            <PropertyHero
              images={property.images}
              price={property.pricing.price}
              currency={property.pricing.currency}
              period={property.pricing.period}
              status={property.status}
              featured={property.featured}
              onFavoriteToggle={handleFavoriteToggle}
              isFavorite={isFavorite}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column - Property Information */}
            <div className="lg:col-span-2 space-y-8">

              {/* Property Details */}
              <PropertyInfo property={property} />

              {/* Gallery Section */}
              <PropertyGallery
                images={property.images}
                title="Gallery"
                showTitle={true}
                thumbnailSize="md"
              />
            </div>

            {/* Right Column - Actions & Contact */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <PropertyActions
                  agent={property.agent}
                  onRequestTour={handleRequestTour}
                  onContactAgent={handleContactAgent}
                  onShare={handleShare}
                  onFavoriteToggle={handleFavoriteToggle}
                  isFavorite={isFavorite}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}