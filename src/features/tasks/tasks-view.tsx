'use client'

import { NewTaskButton } from '@/components/layout/app-shell'
import { Header } from '@/components/layout/header'
import { PageTransition } from '@/components/layout/page-transition'
import { TaskFiltersBar } from '@/features/tasks/task-filters-bar'
import { TaskList } from '@/features/tasks/task-list'
import { useFilteredTasks } from '@/hooks'

export function TasksView() {
  const { tasks, visibleTasks, isLoading } = useFilteredTasks()

  const countLabel = isLoading
    ? 'Loading your tasks…'
    : visibleTasks.length === tasks.length
      ? `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`
      : `${visibleTasks.length} of ${tasks.length} tasks`

  return (
    <>
      <Header
        title="Tasks"
        description={countLabel}
        action={<NewTaskButton />}
      />

      <PageTransition className="flex flex-col gap-5">
        <TaskFiltersBar />
        <TaskList />
      </PageTransition>
    </>
  )
}
