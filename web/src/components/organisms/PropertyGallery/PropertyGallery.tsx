'use client'

import { HTMLAttributes, forwardRef, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { PropertyImage } from '@/types/property'
import GalleryThumbnail from '@/components/molecules/GalleryThumbnail'

interface PropertyGalleryProps extends HTMLAttributes<HTMLDivElement> {
  images: PropertyImage[]
  title?: string
  showTitle?: boolean
  thumbnailSize?: 'sm' | 'md' | 'lg'
  mainImageHeight?: string
}

const PropertyGallery = forwardRef<HTMLDivElement, PropertyGalleryProps>(
  ({
    className,
    images,
    title = 'Gallery',
    showTitle = true,
    thumbnailSize = 'md',
    mainImageHeight = 'h-96',
    ...props
  }, ref) => {

    const [selectedImageIndex, setSelectedImageIndex] = useState(0)

    if (!images || images.length === 0) {
      return (
        <div
          className={cn(
            'text-center p-8 text-muted-foreground',
            className
          )}
          ref={ref}
          {...props}
        >
          No images available
        </div>
      )
    }

    const selectedImage = images[selectedImageIndex]

    if (!selectedImage) {
      return (
        <div
          className={cn(
            'text-center p-8 text-muted-foreground',
            className
          )}
          ref={ref}
          {...props}
        >
          No image selected
        </div>
      )
    }

    const handleThumbnailSelect = (image: PropertyImage) => {
      const index = images.findIndex(img => img.id === image.id)
      if (index !== -1) {
        setSelectedImageIndex(index)
      }
    }

    return (
      <div
        className={cn('space-y-6', className)}
        ref={ref}
        {...props}
      >
        {/* Gallery Title */}
        {showTitle && (
          <h2 className="text-xl font-semibold text-foreground">
            {title}
          </h2>
        )}

        {/* Main Image Display */}
        <div className={cn(
          'relative w-full rounded-lg overflow-hidden bg-muted',
          mainImageHeight
        )}>
          <Image
            src={selectedImage.url}
            alt={selectedImage.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
            priority={selectedImageIndex === 0}
          />

          {/* Image Caption */}
          {selectedImage.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-sm">
                {selectedImage.caption}
              </p>
            </div>
          )}

          {/* Image Counter */}
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
            {selectedImageIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnail Grid */}
        {images.length > 1 && (
          <div className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">
              All Photos ({images.length})
            </h3>

            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {images.map((image, index) => (
                <GalleryThumbnail
                  key={image.id}
                  image={image}
                  isActive={index === selectedImageIndex}
                  size={thumbnailSize}
                  onSelect={handleThumbnailSelect}
                />
              ))}
            </div>
          </div>
        )}

        {/* Grid Layout for Mobile */}
        <div className="block md:hidden">
          <div className="grid grid-cols-2 gap-3">
            {images.slice(1, 5).map((image) => (
              <div
                key={image.id}
                className="relative aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer"
                onClick={() => handleThumbnailSelect(image)}
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>

          {images.length > 5 && (
            <div className="mt-3 text-center">
              <p className="text-sm text-muted-foreground">
                +{images.length - 5} more photos
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }
)

PropertyGallery.displayName = 'PropertyGallery'

export default PropertyGallery