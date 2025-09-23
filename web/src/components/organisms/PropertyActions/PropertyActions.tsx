import { HTMLAttributes, forwardRef } from 'react'
import Image from 'next/image'
import { Phone, Mail, Share, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PropertyAgent } from '@/types/property'
import { Button } from '@/components/ui/button'
import ContactActionCard from '@/components/molecules/ContactActionCard'

interface PropertyActionsProps extends HTMLAttributes<HTMLDivElement> {
  agent: PropertyAgent
  onRequestTour?: () => void
  onContactAgent?: () => void
  onShare?: () => void
  onFavoriteToggle?: () => void
  isFavorite?: boolean
}

const PropertyActions = forwardRef<HTMLDivElement, PropertyActionsProps>(
  ({
    className,
    agent,
    onRequestTour,
    onContactAgent,
    onShare,
    onFavoriteToggle,
    isFavorite = false,
    ...props
  }, ref) => {

    const handleRequestTour = () => {
      onRequestTour?.()
    }

    const handleContactAgent = () => {
      onContactAgent?.()
    }

    const handleShare = () => {
      onShare?.()
    }

    const handleFavoriteToggle = () => {
      onFavoriteToggle?.()
    }

    const handleCall = () => {
      if (agent.phone) {
        window.location.href = `tel:${agent.phone}`
      }
    }

    const handleEmail = () => {
      if (agent.email) {
        window.location.href = `mailto:${agent.email}`
      }
    }

    return (
      <div
        className={cn('space-y-6', className)}
        ref={ref}
        {...props}
      >
        {/* Primary Actions */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">
            Interested in this property?
          </h2>

          <ContactActionCard
            primaryAction={{
              label: 'Request a Tour',
              onClick: handleRequestTour,
              variant: 'default'
            }}
            secondaryAction={{
              label: 'Contact Agent',
              onClick: handleContactAgent,
              variant: 'outline'
            }}
            layout="vertical"
          />
        </div>

        {/* Agent Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">
            Contact Agent
          </h3>

          <div className="p-4 rounded-lg border bg-card">
            <div className="flex items-start gap-4">
              {/* Agent Avatar */}
              {agent.avatar && (
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={agent.avatar}
                    alt={agent.name}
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
                    {agent.name}
                  </h4>
                  {agent.company && (
                    <p className="text-sm text-muted-foreground">
                      {agent.company}
                    </p>
                  )}
                </div>

                {/* Direct Contact Actions */}
                <div className="flex flex-wrap gap-2">
                  {agent.phone && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCall}
                      className="text-xs"
                    >
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                  )}

                  {agent.email && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleEmail}
                      className="text-xs"
                    >
                      <Mail className="w-3 h-3 mr-1" />
                      Email
                    </Button>
                  )}
                </div>

                {/* Contact Information */}
                <div className="space-y-1 text-sm text-muted-foreground">
                  {agent.phone && (
                    <p>{agent.phone}</p>
                  )}
                  {agent.email && (
                    <p>{agent.email}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Actions */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-foreground">
            Save & Share
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={handleFavoriteToggle}
              className="flex items-center justify-center gap-2"
            >
              <Heart
                className={cn(
                  'w-4 h-4',
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
                )}
              />
              {isFavorite ? 'Saved' : 'Save'}
            </Button>

            <Button
              variant="outline"
              onClick={handleShare}
              className="flex items-center justify-center gap-2"
            >
              <Share className="w-4 h-4" />
              Share
            </Button>
          </div>
        </div>

        {/* Additional Information */}
        <div className="p-4 bg-muted rounded-lg">
          <div className="space-y-2">
            <h4 className="font-medium text-foreground text-sm">
              Need help with financing?
            </h4>
            <p className="text-xs text-muted-foreground">
              Our team can help you explore mortgage options and connect you with trusted lenders.
            </p>
            <Button variant="link" size="sm" className="h-auto p-0 text-xs">
              Learn about financing options
            </Button>
          </div>
        </div>
      </div>
    )
  }
)

PropertyActions.displayName = 'PropertyActions'

export default PropertyActions