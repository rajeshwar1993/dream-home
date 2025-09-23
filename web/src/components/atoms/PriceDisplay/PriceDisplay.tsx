import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface PriceDisplayProps extends HTMLAttributes<HTMLDivElement> {
  amount: number
  currency?: string
  period?: string | undefined
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'compact' | 'highlighted'
  showCurrency?: boolean
}

const PriceDisplay = forwardRef<HTMLDivElement, PriceDisplayProps>(
  ({
    className,
    amount,
    currency = 'USD',
    period,
    size = 'md',
    variant = 'default',
    showCurrency = true,
    ...props
  }, ref) => {

    const formatPrice = (amount: number, currency: string) => {
      if (!showCurrency) {
        return amount.toLocaleString()
      }

      const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })
      return formatter.format(amount)
    }

    return (
      <div
        className={cn(
          'flex items-baseline gap-1',
          {
            'flex-col items-start': variant === 'default' && period,
            'flex-row items-baseline': variant === 'compact' || !period,
          },
          className
        )}
        ref={ref}
        {...props}
      >
        <span
          className={cn(
            'font-bold text-foreground',
            {
              'text-lg': size === 'sm',
              'text-xl': size === 'md',
              'text-2xl': size === 'lg',
              'text-3xl': size === 'xl',
              'text-primary': variant === 'highlighted',
            }
          )}
        >
          {formatPrice(amount, currency)}
        </span>
        {period && (
          <span
            className={cn(
              'text-muted-foreground font-normal',
              {
                'text-xs': size === 'sm',
                'text-sm': size === 'md',
                'text-base': size === 'lg',
                'text-lg': size === 'xl',
                'ml-1': variant === 'compact',
              }
            )}
          >
            / {period}
          </span>
        )}
      </div>
    )
  }
)

PriceDisplay.displayName = 'PriceDisplay'

export default PriceDisplay