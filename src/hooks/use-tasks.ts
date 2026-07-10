'use client'

import { useMemo } from 'react'

import { tasksApi, useGetTasksQuery } from '@/services/tasksApi'
import { useAppSelector } from '@/store/hooks'
import type { Task, TaskFilters } from '@/types'
import { computeTaskStats, filterAndSortTasks, normaliseError } from '@/utils'

/**
 * Reads the task list straight from the RTK Query cache and derives the visible
 * subset from the filters slice.
 *
 * Server data is never copied into a slice. Filters are the only thing Redux
 * owns here, which is what keeps the two from drifting out of sync.
 */
export function useFilteredTasks() {
  const filters = useAppSelector((state) => state.filters)
  const query = useGetTasksQuery()

  const tasks = useMemo<readonly Task[]>(() => query.data ?? [], [query.data])

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters],
  )

  return {
    ...query,
    filters: filters as TaskFilters,
    tasks,
    visibleTasks,
    /** True when tasks exist but every one was filtered away. */
    isFilteredEmpty: tasks.length > 0 && visibleTasks.length === 0,
    error: query.error ? normaliseError(query.error) : undefined,
  }
}

/**
 * Reads a task out of whichever cache already holds it, without subscribing to
 * a new request. The dialogs use this: they render over a list or a detail page
 * that has already fetched the task, so firing another query to learn its title
 * would be wasted work. Returns undefined if neither cache has it.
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

/** Dashboard stats are derived from the same cache, never fetched separately. */
export function useTaskStats() {
  const query = useGetTasksQuery()
  const stats = useMemo(() => computeTaskStats(query.data ?? []), [query.data])

  return {
    stats,
    isLoading: query.isLoading,
    error: query.error ? normaliseError(query.error) : undefined,
    refetch: query.refetch,
  }
}
