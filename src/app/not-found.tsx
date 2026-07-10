import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-muted-foreground text-sm font-medium">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground max-w-sm text-sm text-balance">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-2">
        <Link href={ROUTES.dashboard}>Back to dashboard</Link>
      </Button>
    </div>
  )
}
