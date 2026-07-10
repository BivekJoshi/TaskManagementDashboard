export const TASK_STATUSES = ['todo', 'in-progress', 'completed'] as const
export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const

export type TaskStatus = (typeof TASK_STATUSES)[number]
export type TaskPriority = (typeof TASK_PRIORITIES)[number]

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  /** ISO-8601 date, `yyyy-mm-dd`. */
  dueDate: string
  createdAt: string
  updatedAt: string
}

/** Fields a user supplies when creating a task. */
export type TaskDraft = Pick<
  Task,
  'title' | 'description' | 'status' | 'priority' | 'dueDate'
>

/** A partial draft plus the id identifying which task to patch. */
export type TaskUpdate = Partial<TaskDraft> & { id: string }

export interface TaskStats {
  total: number
  completed: number
  pending: number
  highPriority: number
}
