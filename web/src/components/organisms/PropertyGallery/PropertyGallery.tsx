import { HTMLAttributes, forwardRef } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { PropertyImage } from '@/types/property'

interface PropertyGalleryProps extends HTMLAttributes<HTMLDivElement> {
  images: PropertyImage[]
  title?: string
  showTitle?: boolean
  thumbnailSize?: 'sm' | 'md' | 'lg'
  mainImageHeight?: string
  selectedImageIndex?: number
}

const PropertyGallery = forwardRef<HTMLDivElement, PropertyGalleryProps>(
  ({
    className,
    images,
    title = 'Gallery',
    showTitle = true,
    thumbnailSize = 'md',
    mainImageHeight = 'h-96',
    selectedImageIndex = 0,
    ...props
  }, ref) => {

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

    const selectedImage = images[selectedImageIndex] || images[0]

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

        {/* Main Image Display - Server Rendered */}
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

        {/* Thumbnail Grid - Server Rendered with Client Interaction */}
        {images.length > 1 && (
          <div className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">
              All Photos ({images.length})
            </h3>

            {/* Desktop Thumbnail Grid */}
            <div className="hidden md:grid grid-cols-6 lg:grid-cols-8 gap-3">
              {images.map((image, index) => (
                <div
                  key={image.id}
                  className={cn(
                    'relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200',
                    'border-2 hover:border-primary/50',
                    thumbnailSize === 'sm' ? 'h-16 w-16' :
                    thumbnailSize === 'md' ? 'h-20 w-20' : 'h-24 w-24',
                    {
                      'border-primary shadow-md': index === selectedImageIndex,
                      'border-border': index !== selectedImageIndex,
                    }
                  )}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes={`${thumbnailSize === 'sm' ? '64px' : thumbnailSize === 'md' ? '80px' : '96px'}`}
                  />

                  {/* Active state indicator */}
                  {index === selectedImageIndex && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Grid Layout */}
            <div className="block md:hidden">
              <div className="grid grid-cols-2 gap-3">
                {images.slice(1, 5).map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-square rounded-lg overflow-hidden bg-muted"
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
        )}
      </div>
    )
  }
)

PropertyGallery.displayName = 'PropertyGallery'

export default PropertyGallery