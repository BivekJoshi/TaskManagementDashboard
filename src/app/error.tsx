'use client'

import { useEffect } from 'react'

import { ErrorState } from '@/components/common/error-state'

/**
 * Last resort for render-time crashes. Data-fetching failures are handled
 * locally by `ErrorState` inside each feature.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <ErrorState
        title="Something broke"
        description={
          error.message ||
          'An unexpected error stopped this page from rendering.'
        }
        onRetry={reset}
        className="max-w-md"
      />
    </div>
  )
}
