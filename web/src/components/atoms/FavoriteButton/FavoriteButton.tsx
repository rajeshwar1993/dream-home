'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'
import IconButton from '@/components/atoms/IconButton'

interface FavoriteButtonProps {
  initialIsFavorite?: boolean
  onToggle?: (isFavorite: boolean) => void
  className?: string
}

export default function FavoriteButton({
  initialIsFavorite = false,
  onToggle,
  className
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite)

  const handleToggle = () => {
    const newIsFavorite = !isFavorite
    setIsFavorite(newIsFavorite)
    onToggle?.(newIsFavorite)
  }

  return (
    <IconButton
      icon={
        <Heart
          className={cn(
            'w-5 h-5',
            isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
          )}
        />
      }
      variant="navigation"
      size="md"
      onClick={handleToggle}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      className={className}
    />
  )
}