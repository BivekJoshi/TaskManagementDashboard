const DAY_MS = 86_400_000

/**
 * Due dates are stored as bare `yyyy-mm-dd`. `new Date(iso)` would read that as
 * UTC midnight and shift the calendar day for anyone west of Greenwich, so build
 * the date from its parts instead.
 */
function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function startOfToday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

/** Rounded, so a DST transition never turns a whole day into 23 hours. */
function daysUntil(isoDate: string): number {
  const diff = parseLocalDate(isoDate).getTime() - startOfToday().getTime()
  return Math.round(diff / DAY_MS)
}

export function formatDueDate(isoDate: string): string {
  return parseLocalDate(isoDate).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatTimestamp(isoTimestamp: string): string {
  return new Date(isoTimestamp).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function isOverdue(isoDate: string): boolean {
  return daysUntil(isoDate) < 0
}

/** "Due today", "Due in 3 days", "Overdue by 2 days". */
export function describeDueDate(isoDate: string): string {
  const days = daysUntil(isoDate)

  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  if (days === -1) return 'Overdue by 1 day'
  if (days < 0) return `Overdue by ${Math.abs(days)} days`
  return `Due in ${days} days`
}

/** `yyyy-mm-dd` for today, in the user's local timezone. */
export function todayAsInputValue(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}
