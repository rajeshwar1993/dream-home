import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPropertyById } from '@/data/mockProperty'
import PropertyHero from '@/components/organisms/PropertyHero'
import PropertyInfo from '@/components/organisms/PropertyInfo'
import PropertyGallery from '@/components/organisms/PropertyGallery'
import PropertyActionsClient from '@/components/organisms/PropertyActionsClient'
import FavoriteButton from '@/components/atoms/FavoriteButton'

interface PropertyPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const resolvedParams = await params
  const property = getPropertyById(resolvedParams.id)

  if (!property) {
    notFound()
  }

  // Get the primary image for the hero
  const primaryImage = property.images.find(img => img.isPrimary) || property.images[0]

  if (!primaryImage) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Container */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">

          {/* Hero Section - Server Rendered */}
          <div className="mb-8 relative">
            <PropertyHero
              image={primaryImage}
              price={property.pricing.price}
              currency={property.pricing.currency}
              period={property.pricing.period}
              status={property.status}
              featured={property.featured}
            />

            {/* Client-side favorite button as overlay */}
            <div className="absolute top-4 right-4">
              <FavoriteButton />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column - Property Information (Server Rendered) */}
            <div className="lg:col-span-2 space-y-8">

              {/* Property Details - Server Rendered */}
              <PropertyInfo property={property} />

              {/* Gallery Section - Server Rendered with Static Display */}
              <PropertyGallery
                images={property.images}
                title="Gallery"
                showTitle={true}
                thumbnailSize="md"
                selectedImageIndex={0}
              />
            </div>

            {/* Right Column - Agent Info (Server Rendered) + Actions (Client Rendered) */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">

                {/* Agent Information - Server Rendered */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-foreground">
                    Contact Agent
                  </h3>

                  <div className="p-4 rounded-lg border bg-card">
                    <div className="flex items-start gap-4">
                      {/* Agent Avatar */}
                      {property.agent.avatar && (
                        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                          <Image
                            src={property.agent.avatar}
                            alt={property.agent.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      )}

                      {/* Agent Details */}
                      <div className="flex-1 space-y-2">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {property.agent.name}
                          </h4>
                          {property.agent.company && (
                            <p className="text-sm text-muted-foreground">
                              {property.agent.company}
                            </p>
                          )}
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-1 text-sm text-muted-foreground">
                          {property.agent.phone && (
                            <p>{property.agent.phone}</p>
                          )}
                          {property.agent.email && (
                            <p>{property.agent.email}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Actions - Client-side Island */}
                <PropertyActionsClient agent={property.agent} />

                {/* Additional Information - Server Rendered */}
                <div className="p-4 bg-muted rounded-lg">
                  <div className="space-y-2">
                    <h4 className="font-medium text-foreground text-sm">
                      Need help with financing?
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Our team can help you explore mortgage options and connect you with trusted lenders.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Generate metadata for SEO - Server-side
export async function generateMetadata({ params }: PropertyPageProps) {
  const resolvedParams = await params
  const property = getPropertyById(resolvedParams.id)

  if (!property) {
    return {
      title: 'Property Not Found',
    }
  }

  return {
    title: `${property.title} - Dream Home`,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: property.images.map(img => ({
        url: img.url,
        alt: img.alt,
      })),
    },
  }
}