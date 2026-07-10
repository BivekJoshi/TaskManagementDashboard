import type { TaskFilters } from '@/types'
import type { TaskPriority, TaskStatus } from '@/types'

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  completed: 'Completed',
}

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

/**
 * Badge classes are hand-picked rather than derived from the shadcn palette:
 * status and priority need to stay distinguishable in both themes, and the
 * neutral base color would collapse them into the same grey.
 */
export const STATUS_BADGE_CLASS: Record<TaskStatus, string> = {
  todo: 'border-transparent bg-slate-500/15 text-slate-700 dark:text-slate-300',
  'in-progress':
    'border-transparent bg-blue-500/15 text-blue-700 dark:text-blue-300',
  completed:
    'border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
}

export const PRIORITY_BADGE_CLASS: Record<TaskPriority, string> = {
  low: 'border-transparent bg-zinc-500/15 text-zinc-700 dark:text-zinc-300',
  medium:
    'border-transparent bg-amber-500/15 text-amber-700 dark:text-amber-300',
  high: 'border-transparent bg-rose-500/15 text-rose-700 dark:text-rose-300',
}

export const DEFAULT_FILTERS: TaskFilters = {
  search: '',
  status: 'all',
  priority: 'all',
  sortOrder: 'asc',
}

/** Delay before the search box commits a keystroke to the filters slice. */
export const SEARCH_DEBOUNCE_MS = 300
