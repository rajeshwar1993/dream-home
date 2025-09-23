import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface PropertyDetailCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string
  value: string | number
  icon?: React.ReactNode
  variant?: 'default' | 'compact'
}

const PropertyDetailCard = forwardRef<HTMLDivElement, PropertyDetailCardProps>(
  ({ className, label, value, icon, variant = 'default', ...props }, ref) => {
    return (
      <div
        className={cn(
          'flex items-center gap-3 p-3 rounded-lg bg-muted/50',
          {
            'flex-col text-center': variant === 'default',
            'flex-row': variant === 'compact',
          },
          className
        )}
        ref={ref}
        {...props}
      >
        {icon && (
          <div className={cn(
            'flex items-center justify-center text-muted-foreground',
            {
              'mb-2': variant === 'default',
              'mr-2': variant === 'compact',
            }
          )}>
            {icon}
          </div>
        )}
        <div className={cn(
          'flex flex-col',
          {
            'items-center': variant === 'default',
            'items-start flex-1': variant === 'compact',
          }
        )}>
          <dt className="text-sm font-medium text-muted-foreground mb-1">
            {label}
          </dt>
          <dd className="text-base font-semibold text-foreground">
            {value}
          </dd>
        </div>
      </div>
    )
  }
)

PropertyDetailCard.displayName = 'PropertyDetailCard'

export default PropertyDetailCard