import type { Task, TaskFilters, TaskStats } from '@/types'

export function filterAndSortTasks(
  tasks: readonly Task[],
  filters: TaskFilters,
): Task[] {
  const search = filters.search.trim().toLowerCase()

  const matched = tasks.filter((task) => {
    if (search && !task.title.toLowerCase().includes(search)) return false
    if (filters.status !== 'all' && task.status !== filters.status) return false
    if (filters.priority !== 'all' && task.priority !== filters.priority) {
      return false
    }
    return true
  })

  const direction = filters.sortOrder === 'asc' ? 1 : -1
  return matched.sort((a, b) => direction * a.dueDate.localeCompare(b.dueDate))
}

export function computeTaskStats(tasks: readonly Task[]): TaskStats {
  return tasks.reduce<TaskStats>(
    (stats, task) => {
      stats.total += 1
      if (task.status === 'completed') stats.completed += 1
      else stats.pending += 1
      if (task.priority === 'high') stats.highPriority += 1
      return stats
    },
    { total: 0, completed: 0, pending: 0, highPriority: 0 },
  )
}
