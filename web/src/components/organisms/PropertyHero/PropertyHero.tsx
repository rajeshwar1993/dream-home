'use client'

import { HTMLAttributes, forwardRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PropertyImage } from '@/types/property'
import IconButton from '@/components/atoms/IconButton'
import PriceDisplay from '@/components/atoms/PriceDisplay'
import Badge from '@/components/atoms/Badge'

interface PropertyHeroProps extends HTMLAttributes<HTMLDivElement> {
  images: PropertyImage[]
  price: number
  currency?: string
  period?: string | undefined
  status?: 'available' | 'pending' | 'sold' | 'rented'
  featured?: boolean
  onFavoriteToggle?: () => void
  isFavorite?: boolean
}

const PropertyHero = forwardRef<HTMLDivElement, PropertyHeroProps>(
  ({
    className,
    images,
    price,
    currency = 'USD',
    period,
    status = 'available',
    featured = false,
    onFavoriteToggle,
    isFavorite = false,
    ...props
  }, ref) => {

    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const nextImage = () => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }

    const prevImage = () => {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
    }

    const currentImage = images[currentImageIndex]

    const getStatusVariant = (status: string) => {
      switch (status) {
        case 'available':
          return 'available'
        case 'pending':
          return 'pending'
        case 'sold':
          return 'sold'
        case 'rented':
          return 'rented'
        default:
          return 'default'
      }
    }

    return (
      <div
        className={cn(
          'relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden bg-muted',
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Main Image */}
        {currentImage && (
          <Image
            src={currentImage.url}
            alt={currentImage.alt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
          />
        )}

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <IconButton
              icon={<ChevronLeft className="w-5 h-5" />}
              variant="navigation"
              size="md"
              className="absolute left-4 top-1/2 -translate-y-1/2"
              onClick={prevImage}
              aria-label="Previous image"
            />
            <IconButton
              icon={<ChevronRight className="w-5 h-5" />}
              variant="navigation"
              size="md"
              className="absolute right-4 top-1/2 -translate-y-1/2"
              onClick={nextImage}
              aria-label="Next image"
            />
          </>
        )}

        {/* Top overlay with badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex gap-2">
            <Badge variant={getStatusVariant(status)}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
            {featured && (
              <Badge variant="featured">
                Featured
              </Badge>
            )}
          </div>

          {/* Favorite button */}
          <IconButton
            icon={
              <Heart
                className={cn(
                  'w-5 h-5',
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
                )}
              />
            }
            variant="navigation"
            size="md"
            onClick={onFavoriteToggle}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          />
        </div>

        {/* Bottom overlay with price */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
            <PriceDisplay
              amount={price}
              currency={currency}
              period={period}
              size="lg"
              variant="highlighted"
            />
          </div>
        </div>

        {/* Image counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4">
            <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
              {currentImageIndex + 1} / {images.length}
            </div>
          </div>
        )}

        {/* Image indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  index === currentImageIndex
                    ? 'bg-white'
                    : 'bg-white/50 hover:bg-white/75'
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    )
  }
)

PropertyHero.displayName = 'PropertyHero'

export default PropertyHero