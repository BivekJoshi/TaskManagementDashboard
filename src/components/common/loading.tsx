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

interface LoadingProps {
  /** Announced to screen readers and shown under the spinner. */
  label?: string
  className?: string
}

/** Centred spinner for whole-panel loads where no skeleton shape fits. */
export function Loading({ label = 'Loading…', className }: LoadingProps) {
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
