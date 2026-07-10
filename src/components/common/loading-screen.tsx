import { Spinner } from '@/components/common/spinner'
import { cn } from '@/lib/utils'

interface LoadingScreenProps {
  /** Announced to screen readers and shown under the spinner. */
  label?: string
  className?: string
}

/** Centered spinner for whole-panel loads where no skeleton shape fits. */
export function LoadingScreen({
  label = 'Loading…',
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
