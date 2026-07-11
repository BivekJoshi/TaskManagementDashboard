'use client'

import { RefreshCwIcon, TriangleAlertIcon, WifiOffIcon } from 'lucide-react'

import { StatusPanel } from '@/components/common/status-panel'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ErrorStateProps {
  title?: string
  /** Already normalized out of the RTK Query error. */
  description: string
  /** A dropped connection gets a different icon and wording than a 500. */
  variant?: 'error' | 'offline'
  onRetry?: () => void
  isRetrying?: boolean
  className?: string
}

export function ErrorState({
  title,
  description,
  variant = 'error',
  onRetry,
  isRetrying = false,
  className,
}: ErrorStateProps) {
  const isOffline = variant === 'offline'

  return (
    <StatusPanel
      role="alert"
      tone="destructive"
      icon={isOffline ? WifiOffIcon : TriangleAlertIcon}
      title={title ?? (isOffline ? "You're offline" : 'Something went wrong')}
      description={description}
      className={className}
      action={
        onRetry ? (
          <Button variant="outline" onClick={onRetry} disabled={isRetrying}>
            <RefreshCwIcon
              className={cn('size-4', isRetrying && 'animate-spin')}
              aria-hidden
            />
            {isRetrying ? 'Retrying...' : 'Try again'}
          </Button>
        ) : undefined
      }
    />
  )
}
