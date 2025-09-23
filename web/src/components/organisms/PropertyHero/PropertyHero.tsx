import { HTMLAttributes, forwardRef } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { PropertyImage } from '@/types/property'
import PriceDisplay from '@/components/atoms/PriceDisplay'
import Badge from '@/components/atoms/Badge'

interface PropertyHeroProps extends HTMLAttributes<HTMLDivElement> {
  image: PropertyImage
  price: number
  currency?: string
  period?: string | undefined
  status?: 'available' | 'pending' | 'sold' | 'rented'
  featured?: boolean
  showFavoriteButton?: boolean
}

const PropertyHero = forwardRef<HTMLDivElement, PropertyHeroProps>(
  ({
    className,
    image,
    price,
    currency = 'USD',
    period,
    status = 'available',
    featured = false,
    showFavoriteButton = false,
    ...props
  }, ref) => {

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
        <Image
          src={image.url}
          alt={image.alt}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
        />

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

          {/* Optional space for favorite button - would be added as client island */}
          {showFavoriteButton && (
            <div className="w-10 h-10" /> // Placeholder for client-side favorite button
          )}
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

        {/* Image caption overlay */}
        {image.caption && (
          <div className="absolute bottom-20 left-4 right-4">
            <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 text-white text-sm">
              {image.caption}
            </div>
          </div>
        )}
      </div>
    )
  }
)

PropertyHero.displayName = 'PropertyHero'

export default PropertyHero