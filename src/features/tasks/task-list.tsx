'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { FilterXIcon, ListTodoIcon } from 'lucide-react'

import { EmptyState } from '@/components/common/empty-state'
import { ErrorState } from '@/components/common/error-state'
import { TaskCard } from '@/features/tasks/task-card'
import {
  TaskGridSkeleton,
  TaskTableSkeleton,
} from '@/features/tasks/task-skeletons'
import { TaskTable } from '@/features/tasks/task-table'
import { useFilteredTasks } from '@/hooks'
import { listVariants } from '@/lib/motion'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { filtersReset } from '@/store/slices/filters-slice'
import { taskCreateRequested } from '@/store/slices/ui-slice'

export function TaskList() {
  const dispatch = useAppDispatch()
  const taskView = useAppSelector((state) => state.preferences.taskView)
  const {
    visibleTasks,
    isLoading,
    isFetching,
    isFilteredEmpty,
    error,
    refetch,
  } = useFilteredTasks()

  if (isLoading) {
    return taskView === 'grid' ? <TaskGridSkeleton /> : <TaskTableSkeleton />
  }

  if (error) {
    return (
      <ErrorState
        description={error.message}
        variant={error.variant}
        onRetry={refetch}
        isRetrying={isFetching}
      />
    )
  }

  if (isFilteredEmpty) {
    return (
      <EmptyState
        icon={FilterXIcon}
        title="No tasks match your filters"
        description="Try a different search term, or widen the status and priority filters."
        action={{
          label: 'Clear filters',
          onClick: () => dispatch(filtersReset()),
        }}
      />
    )
  }

  if (visibleTasks.length === 0) {
    return (
      <EmptyState
        icon={ListTodoIcon}
        title="No tasks yet"
        description="Create your first task to start tracking what needs doing."
        action={{
          label: 'Create a task',
          onClick: () => dispatch(taskCreateRequested()),
        }}
      />
    )
  }

  if (taskView === 'table') {
    return <TaskTable tasks={visibleTasks} />
  }

  return (
    <motion.div
      variants={listVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {/* `popLayout` lets the surviving cards slide into the gap a deleted card
          leaves behind, instead of jumping. */}
      <AnimatePresence mode="popLayout" initial={false}>
        {visibleTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
