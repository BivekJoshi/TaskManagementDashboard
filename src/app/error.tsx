'use client'

import { useEffect } from 'react'

import { ErrorState } from '@/components/common/error-state'

/**
 * Catches render-time crashes anywhere below the root layout. Data-fetching
 * failures are handled locally by `ErrorState` inside each feature; this is the
 * last resort for the ones nothing else caught.
 */
export default function GlobalError({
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
