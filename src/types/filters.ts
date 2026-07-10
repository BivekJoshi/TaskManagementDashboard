import type { TaskPriority, TaskStatus } from './task'

export const SORT_ORDERS = ['asc', 'desc'] as const
export type SortOrder = (typeof SORT_ORDERS)[number]

export interface TaskFilters {
  /** Free-text match against the task title. */
  search: string
  status: TaskStatus | 'all'
  priority: TaskPriority | 'all'
  /** Tasks are always sorted by due date; this picks the direction. */
  sortOrder: SortOrder
}
