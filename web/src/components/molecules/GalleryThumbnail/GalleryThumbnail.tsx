import { HTMLAttributes, forwardRef } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { PropertyImage } from '@/types/property'

interface GalleryThumbnailProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  image: PropertyImage
  isActive?: boolean
  size?: 'sm' | 'md' | 'lg'
  onSelect?: (image: PropertyImage) => void
}

const GalleryThumbnail = forwardRef<HTMLDivElement, GalleryThumbnailProps>(
  ({
    className,
    image,
    isActive = false,
    size = 'md',
    onSelect,
    ...props
  }, ref) => {

    const sizeClasses = {
      sm: 'h-16 w-16',
      md: 'h-20 w-20',
      lg: 'h-24 w-24'
    }

    const handleClick = () => {
      onSelect?.(image)
    }

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onSelect?.(image)
      }
    }

    return (
      <div
        className={cn(
          'relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200',
          'border-2 hover:border-primary/50',
          sizeClasses[size],
          {
            'border-primary shadow-md': isActive,
            'border-border': !isActive,
          },
          className
        )}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`View ${image.alt}`}
        ref={ref}
        {...props}
      >
        <Image
          src={image.url}
          alt={image.alt}
          fill
          className="object-cover"
          sizes={`(max-width: 768px) ${size === 'sm' ? '64px' : size === 'md' ? '80px' : '96px'}, ${size === 'sm' ? '64px' : size === 'md' ? '80px' : '96px'}`}
        />

        {/* Overlay for active state */}
        {isActive && (
          <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
            <div className="w-3 h-3 bg-primary rounded-full" />
          </div>
        )}

        {/* Focus ring */}
        <div className="absolute inset-0 rounded-lg ring-2 ring-transparent focus-within:ring-ring focus-within:ring-offset-2" />
      </div>
    )
  }
)

GalleryThumbnail.displayName = 'GalleryThumbnail'

export default GalleryThumbnail