import type { TaskPriority, TaskStatus } from './task'

export type SortOrder = 'asc' | 'desc'

export const TASK_VIEWS = ['grid', 'table'] as const
export type TaskView = (typeof TASK_VIEWS)[number]

export interface TaskFilters {
  /** Free-text match against the task title. */
  search: string
  status: TaskStatus | 'all'
  priority: TaskPriority | 'all'
  /** Tasks always sort by due date; this picks the direction. */
  sortOrder: SortOrder
}
