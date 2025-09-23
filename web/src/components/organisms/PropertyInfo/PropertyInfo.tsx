import { HTMLAttributes, forwardRef } from 'react'
import { MapPin, Building, Calendar, Car } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Property } from '@/types/property'
import PropertyDetailCard from '@/components/molecules/PropertyDetailCard'

interface PropertyInfoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'property'> {
  property: Property
}

const PropertyInfo = forwardRef<HTMLDivElement, PropertyInfoProps>(
  ({ className, property, ...props }, ref) => {

    const {
      title,
      description,
      location,
      stats,
      amenities,
      type
    } = property


    const getFurnishingDisplay = (furnished: string) => {
      switch (furnished) {
        case 'fully':
          return 'Fully Furnished'
        case 'partially':
          return 'Partially Furnished'
        case 'unfurnished':
          return 'Unfurnished'
        default:
          return 'Not Specified'
      }
    }

    return (
      <div
        className={cn('space-y-6', className)}
        ref={ref}
        {...props}
      >
        {/* Property Title and Description */}
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {title}
          </h1>

          {description && (
            <p className="text-base text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Property Details Grid */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Property Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <PropertyDetailCard
              label="Location"
              value={`${location.neighborhood || location.city}, ${location.state}`}
              icon={<MapPin className="w-4 h-4" />}
              variant="compact"
            />

            <PropertyDetailCard
              label="Area"
              value={`${stats.area.toLocaleString()} ${stats.areaUnit}`}
              icon={<Building className="w-4 h-4" />}
              variant="compact"
            />

            {stats.floor && (
              <PropertyDetailCard
                label="Floor"
                value={`${stats.floor}${stats.totalFloors ? `/${stats.totalFloors}` : ''}`}
                icon={<Building className="w-4 h-4" />}
                variant="compact"
              />
            )}

            <PropertyDetailCard
              label="Property Type"
              value={type.charAt(0).toUpperCase() + type.slice(1)}
              variant="compact"
            />

            <PropertyDetailCard
              label="Beds"
              value={stats.bedrooms}
              variant="compact"
            />

            <PropertyDetailCard
              label="Baths"
              value={stats.bathrooms}
              variant="compact"
            />

            <PropertyDetailCard
              label="Furnishing"
              value={getFurnishingDisplay(amenities.furnished)}
              variant="compact"
            />

            {stats.yearBuilt && (
              <PropertyDetailCard
                label="Year Built"
                value={stats.yearBuilt}
                icon={<Calendar className="w-4 h-4" />}
                variant="compact"
              />
            )}

            {stats.parkingSpaces && (
              <PropertyDetailCard
                label="Parking"
                value={`${stats.parkingSpaces} Space${stats.parkingSpaces > 1 ? 's' : ''}`}
                icon={<Car className="w-4 h-4" />}
                variant="compact"
              />
            )}
          </div>
        </div>

        {/* Amenities */}
        {amenities.features && amenities.features.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">
              Amenities & Features
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {amenities.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center text-sm text-muted-foreground"
                >
                  <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Utilities */}
        {amenities.utilities && amenities.utilities.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">
              Utilities Included
            </h2>

            <div className="flex flex-wrap gap-2">
              {amenities.utilities.map((utility, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                >
                  {utility}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Address */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Address
          </h2>

          <div className="p-4 bg-muted rounded-lg">
            <p className="text-foreground font-medium">
              {location.address}
            </p>
            <p className="text-muted-foreground">
              {location.city}, {location.state} {location.zipCode}
            </p>
          </div>
        </div>
      </div>
    )
  }
)

PropertyInfo.displayName = 'PropertyInfo'

export default PropertyInfo