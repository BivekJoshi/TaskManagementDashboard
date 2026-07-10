'use client'

import { useMemo } from 'react'

import { normalizeError } from '@/lib/errors'
import { computeTaskStats, filterAndSortTasks } from '@/lib/tasks'
import { tasksApi, useGetTasksQuery } from '@/services/tasks-api'
import { useAppSelector } from '@/store/hooks'
import type { Task } from '@/types'

/**
 * The task list, read straight from the RTK Query cache. Server data is never
 * copied into a slice, which is what keeps the two from drifting out of sync.
 */
export function useTasks() {
  const query = useGetTasksQuery()
  const tasks = useMemo<readonly Task[]>(() => query.data ?? [], [query.data])

  return {
    ...query,
    tasks,
    error: query.error ? normalizeError(query.error) : undefined,
  }
}

/** The task list narrowed to whatever the filters slice currently allows. */
export function useFilteredTasks() {
  const filters = useAppSelector((state) => state.filters)
  const { tasks, ...query } = useTasks()

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters],
  )

  return {
    ...query,
    tasks,
    filters,
    visibleTasks,
    /** True when tasks exist but every one was filtered away. */
    isFilteredEmpty: tasks.length > 0 && visibleTasks.length === 0,
  }
}

/** Dashboard stats, derived from the same cache rather than fetched separately. */
export function useTaskStats() {
  const { tasks, ...query } = useTasks()
  const stats = useMemo(() => computeTaskStats(tasks), [tasks])

  return { ...query, tasks, stats }
}

/**
 * Reads a task from whichever cache already holds it, without subscribing to a
 * new request. The dialogs render over a list or detail page that has already
 * fetched the task, so a second query to learn its title would be wasted work.
 */
export function useCachedTask(id: string | null): Task | undefined {
  return useAppSelector((state) => {
    if (!id) return undefined

    const fromDetail = tasksApi.endpoints.getTask.select(id)(state).data
    if (fromDetail) return fromDetail

    return tasksApi.endpoints.getTasks
      .select()(state)
      .data?.find((task) => task.id === id)
  })
}
