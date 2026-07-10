'use client'

import { Header } from '@/components/layout/header'
import { PageTransition } from '@/components/layout/page-transition'
import { NewTaskButton } from '@/features/tasks/new-task-button'
import { TaskFiltersBar } from '@/features/tasks/task-filters-bar'
import { TaskList } from '@/features/tasks/task-list'
import { useFilteredTasks } from '@/hooks'

function countLabel(
  total: number,
  visible: number,
  isLoading: boolean,
): string {
  if (isLoading) return 'Loading your tasks…'
  if (visible === total) return `${total} ${total === 1 ? 'task' : 'tasks'}`
  return `${visible} of ${total} tasks`
}

export function TasksView() {
  const { tasks, visibleTasks, isLoading } = useFilteredTasks()

  return (
    <>
      <Header
        title="Tasks"
        description={countLabel(tasks.length, visibleTasks.length, isLoading)}
        action={<NewTaskButton />}
      />

      <PageTransition className="flex flex-col gap-5">
        <TaskFiltersBar />
        <TaskList />
      </PageTransition>
    </>
  )
}
