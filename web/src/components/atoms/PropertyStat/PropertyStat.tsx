import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface PropertyStatProps extends HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode
  label: string
  value: string | number
  variant?: 'default' | 'compact'
  size?: 'sm' | 'md' | 'lg'
}

const PropertyStat = forwardRef<HTMLDivElement, PropertyStatProps>(
  ({ className, icon, label, value, variant = 'default', size = 'md', ...props }, ref) => {
    return (
      <div
        className={cn(
          'flex items-center gap-2',
          {
            'flex-col text-center': variant === 'default',
            'flex-row': variant === 'compact',
            'text-sm': size === 'sm',
            'text-base': size === 'md',
            'text-lg': size === 'lg',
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
              'mb-1': variant === 'default',
              'mr-1': variant === 'compact',
            }
          )}>
            {icon}
          </div>
        )}
        <div className={cn(
          'flex flex-col',
          {
            'items-center': variant === 'default',
            'items-start': variant === 'compact',
          }
        )}>
          <span className={cn(
            'font-semibold text-foreground',
            {
              'text-lg': (size === 'sm' && variant === 'default') || (size === 'lg' && variant === 'compact'),
              'text-xl': size === 'md' && variant === 'default',
              'text-2xl': size === 'lg' && variant === 'default',
              'text-sm': size === 'sm' && variant === 'compact',
              'text-base': size === 'md' && variant === 'compact',
            }
          )}>
            {value}
          </span>
          <span className={cn(
            'text-muted-foreground',
            {
              'text-xs': size === 'sm',
              'text-sm': size === 'md',
              'text-base': size === 'lg',
            }
          )}>
            {label}
          </span>
        </div>
      </div>
    )
  }
)

PropertyStat.displayName = 'PropertyStat'

export default PropertyStat