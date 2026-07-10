/**
 * Dates are stored as bare `yyyy-mm-dd` strings. Parsing one with `new Date()`
 * treats it as UTC midnight, which shifts the calendar day for anyone west of
 * Greenwich. Splitting the parts and using the local-time constructor keeps the
 * day the user typed.
 */
function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatDueDate(isoDate: string): string {
  return parseLocalDate(isoDate).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function startOfToday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function isOverdue(isoDate: string): boolean {
  return parseLocalDate(isoDate).getTime() < startOfToday().getTime()
}

export function isDueToday(isoDate: string): boolean {
  return parseLocalDate(isoDate).getTime() === startOfToday().getTime()
}

/** `Mar 4` → "Due in 3 days" / "Overdue by 2 days" / "Due today". */
export function describeDueDate(isoDate: string): string {
  const dayMs = 86_400_000
  const diffDays = Math.round(
    (parseLocalDate(isoDate).getTime() - startOfToday().getTime()) / dayMs,
  )

  if (diffDays === 0) return 'Due today'
  if (diffDays === 1) return 'Due tomorrow'
  if (diffDays === -1) return 'Overdue by 1 day'
  if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} days`
  return `Due in ${diffDays} days`
}

/** `yyyy-mm-dd` for today, in the user's local timezone. */
export function todayAsInputValue(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
