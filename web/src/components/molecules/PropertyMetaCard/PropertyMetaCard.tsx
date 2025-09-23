import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { PropertyStats } from '@/types/property'
import PropertyStat from '@/components/atoms/PropertyStat'
import Badge from '@/components/atoms/Badge'

interface PropertyMetaCardProps extends HTMLAttributes<HTMLDivElement> {
  stats: PropertyStats
  propertyType: string
  status?: 'available' | 'pending' | 'sold' | 'rented'
  featured?: boolean
  layout?: 'horizontal' | 'vertical'
}

const PropertyMetaCard = forwardRef<HTMLDivElement, PropertyMetaCardProps>(
  ({
    className,
    stats,
    propertyType,
    status = 'available',
    featured = false,
    layout = 'horizontal',
    ...props
  }, ref) => {

    const formatPropertyType = (type: string) => {
      return type.charAt(0).toUpperCase() + type.slice(1)
    }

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
          'p-4 rounded-lg border bg-card text-card-foreground',
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Header with badges */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {formatPropertyType(propertyType)}
            </Badge>
            <Badge variant={getStatusVariant(status)}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
          </div>
          {featured && (
            <Badge variant="featured">
              Featured
            </Badge>
          )}
        </div>

        {/* Property statistics */}
        <div className={cn(
          'grid gap-4',
          {
            'grid-cols-2 md:grid-cols-4': layout === 'horizontal',
            'grid-cols-1 gap-3': layout === 'vertical',
          }
        )}>
          <PropertyStat
            label="Bedrooms"
            value={stats.bedrooms}
            variant="compact"
            size="sm"
          />
          <PropertyStat
            label="Bathrooms"
            value={stats.bathrooms}
            variant="compact"
            size="sm"
          />
          <PropertyStat
            label="Area"
            value={`${stats.area.toLocaleString()} ${stats.areaUnit}`}
            variant="compact"
            size="sm"
          />
          {stats.floor && (
            <PropertyStat
              label="Floor"
              value={`${stats.floor}${stats.totalFloors ? `/${stats.totalFloors}` : ''}`}
              variant="compact"
              size="sm"
            />
          )}
        </div>

        {/* Additional info */}
        {(stats.yearBuilt || stats.parkingSpaces) && (
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {stats.yearBuilt && (
                <span>Built in {stats.yearBuilt}</span>
              )}
              {stats.parkingSpaces && (
                <span>{stats.parkingSpaces} Parking Space{stats.parkingSpaces > 1 ? 's' : ''}</span>
              )}
            </div>
          </div>
        )}
      </div>
    )
  }
)

PropertyMetaCard.displayName = 'PropertyMetaCard'

export default PropertyMetaCard