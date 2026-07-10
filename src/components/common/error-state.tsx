'use client'

import { motion } from 'framer-motion'
import { RefreshCwIcon, TriangleAlertIcon, WifiOffIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface ErrorStateProps {
  title?: string
  /** Human-readable cause, already normalised out of the RTK Query error. */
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
  const Icon = isOffline ? WifiOffIcon : TriangleAlertIcon

  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className={cn(
        'border-destructive/30 bg-destructive/5 flex flex-col items-center justify-center rounded-xl border px-6 py-16 text-center',
        className,
      )}
    >
      <div className="bg-destructive/10 text-destructive mb-4 flex size-12 items-center justify-center rounded-full">
        <Icon className="size-5" aria-hidden />
      </div>
      <h3 className="text-base font-semibold">
        {title ?? (isOffline ? "You're offline" : 'Something went wrong')}
      </h3>
      <p className="text-muted-foreground mt-1.5 max-w-sm text-sm text-balance">
        {description}
      </p>
      {onRetry ? (
        <Button
          variant="outline"
          onClick={onRetry}
          disabled={isRetrying}
          className="mt-6"
        >
          <RefreshCwIcon
            className={cn('size-4', isRetrying && 'animate-spin')}
            aria-hidden
          />
          {isRetrying ? 'Retrying…' : 'Try again'}
        </Button>
      ) : null}
    </motion.div>
  )
}
