import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface FormFieldProps {
  /** Must match the `id` of the control rendered as a child. */
  id: string
  label: string
  error?: string
  className?: string
  children: React.ReactNode
}

/**
 * Label, control, and error message in the layout every form here uses. The
 * control wires itself up with `id` and `aria-describedby={errorId(id)}`.
 */
export function FormField({
  id,
  label,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn('grid gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={errorId(id)} role="alert" className="text-destructive text-xs">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function errorId(fieldId: string): string {
  return `${fieldId}-error`
}
