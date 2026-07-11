import { Loader2Icon } from 'lucide-react'

import { cn } from '@/lib/utils'

interface SpinnerProps extends React.SVGProps<SVGSVGElement> {
  label?: string
}

export function Spinner({
  className,
  label = 'Loading',
  ...props
}: SpinnerProps) {
  return (
    <Loader2Icon
      role="status"
      aria-label={label}
      className={cn('size-4 animate-spin', className)}
      {...props}
    />
  )
}

interface LoadingScreenProps {
  /** Announced to screen readers and shown under the spinner. */
  label?: string
  className?: string
}

/** Centered spinner for whole-panel loads where no skeleton shape fits. */
export function LoadingScreen({
  label = 'Loading...',
  className,
}: LoadingScreenProps) {
  return (
    <div
      className={cn(
        'text-muted-foreground flex flex-col items-center justify-center gap-3 py-16',
        className,
      )}
    >
      <Spinner className="size-6" label={label} />
      <p className="text-sm">{label}</p>
    </div>
  )
}
