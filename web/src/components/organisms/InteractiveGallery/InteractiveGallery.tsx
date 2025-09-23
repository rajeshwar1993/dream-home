'use client'

import { useState } from 'react'
import { PropertyImage } from '@/types/property'
import PropertyGallery from '@/components/organisms/PropertyGallery'

interface InteractiveGalleryProps {
  images: PropertyImage[]
  title?: string
  showTitle?: boolean
  thumbnailSize?: 'sm' | 'md' | 'lg'
  mainImageHeight?: string
  initialSelectedIndex?: number
}

export default function InteractiveGallery({
  images,
  title = 'Gallery',
  showTitle = true,
  thumbnailSize = 'md',
  mainImageHeight = 'h-96',
  initialSelectedIndex = 0
}: InteractiveGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(initialSelectedIndex)

  const handleThumbnailSelect = (imageIndex: number) => {
    setSelectedImageIndex(imageIndex)
  }

  return (
    <div className="space-y-6">
      {/* Server-rendered gallery */}
      <PropertyGallery
        images={images}
        title={title}
        showTitle={showTitle}
        thumbnailSize={thumbnailSize}
        mainImageHeight={mainImageHeight}
        selectedImageIndex={selectedImageIndex}
      />

      {/* Client-side interactive thumbnails overlay for desktop */}
      {images.length > 1 && (
        <div className="hidden md:block">
          <div className="grid grid-cols-6 lg:grid-cols-8 gap-3">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => handleThumbnailSelect(index)}
                className="relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 border-2 hover:border-primary/50 h-20 w-20 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                style={{
                  borderColor: index === selectedImageIndex ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                  position: 'absolute',
                  top: '0',
                  left: `${(index % 8) * 12.5}%`,
                  zIndex: 10
                }}
                aria-label={`View ${image.alt}`}
              >
                {/* Invisible overlay for click handling */}
                <div className="absolute inset-0 bg-transparent" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}