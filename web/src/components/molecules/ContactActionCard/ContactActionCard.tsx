import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface ContactActionCardProps extends HTMLAttributes<HTMLDivElement> {
  primaryAction: {
    label: string
    onClick: () => void
    variant?: 'default' | 'secondary' | 'outline'
  }
  secondaryAction?: {
    label: string
    onClick: () => void
    variant?: 'default' | 'secondary' | 'outline'
  }
  agentName?: string
  agentCompany?: string
  layout?: 'vertical' | 'horizontal'
}

const ContactActionCard = forwardRef<HTMLDivElement, ContactActionCardProps>(
  ({
    className,
    primaryAction,
    secondaryAction,
    agentName,
    agentCompany,
    layout = 'vertical',
    ...props
  }, ref) => {
    return (
      <div
        className={cn(
          'p-4 rounded-lg border bg-card text-card-foreground',
          className
        )}
        ref={ref}
        {...props}
      >
        {(agentName || agentCompany) && (
          <div className="mb-4">
            {agentName && (
              <p className="font-semibold text-foreground">{agentName}</p>
            )}
            {agentCompany && (
              <p className="text-sm text-muted-foreground">{agentCompany}</p>
            )}
          </div>
        )}

        <div className={cn(
          'flex gap-3',
          {
            'flex-col': layout === 'vertical',
            'flex-row': layout === 'horizontal',
          }
        )}>
          <Button
            onClick={primaryAction.onClick}
            variant={primaryAction.variant || 'default'}
            className={cn(
              'flex-1',
              {
                'w-full': layout === 'vertical',
              }
            )}
          >
            {primaryAction.label}
          </Button>

          {secondaryAction && (
            <Button
              onClick={secondaryAction.onClick}
              variant={secondaryAction.variant || 'outline'}
              className={cn(
                'flex-1',
                {
                  'w-full': layout === 'vertical',
                }
              )}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    )
  }
)

ContactActionCard.displayName = 'ContactActionCard'

export default ContactActionCard