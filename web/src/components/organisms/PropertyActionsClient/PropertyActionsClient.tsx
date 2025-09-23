'use client'

import { useState } from 'react'
import { Phone, Mail, Share, Heart } from 'lucide-react'
import { PropertyAgent } from '@/types/property'
import { Button } from '@/components/ui/button'
import ContactActionCard from '@/components/molecules/ContactActionCard'

interface PropertyActionsClientProps {
  agent: PropertyAgent
}

export default function PropertyActionsClient({ agent }: PropertyActionsClientProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleRequestTour = () => {
    console.log('Request tour - this would open a modal or form')
  }

  const handleContactAgent = () => {
    console.log('Contact agent - this would open a contact form')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Property Listing',
        text: 'Check out this amazing property!',
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite)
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
    <div className="space-y-6">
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

      {/* Direct Contact Actions */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-foreground">
          Quick Contact
        </h3>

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
              className={`w-4 h-4 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
              }`}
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
    </div>
  )
}