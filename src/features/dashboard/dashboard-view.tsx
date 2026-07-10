'use client'

import { ErrorState } from '@/components/common/error-state'
import { Header } from '@/components/layout/header'
import { PageTransition } from '@/components/layout/page-transition'
import { SummaryCards } from '@/features/dashboard/summary-cards'
import { UpcomingTasks } from '@/features/dashboard/upcoming-tasks'
import { NewTaskButton } from '@/features/tasks/new-task-button'
import { useTaskStats } from '@/hooks'
import { useAppSelector } from '@/store/hooks'

export function DashboardView() {
  const user = useAppSelector((state) => state.auth.user)
  const { tasks, stats, isLoading, isFetching, error, refetch } = useTaskStats()

  const firstName = user?.name.split(' ')[0] ?? 'there'

  return (
    <>
      <Header
        title={`Welcome back, ${firstName}`}
        description="Here's where everything stands today."
        action={<NewTaskButton />}
      />

      <PageTransition className="flex flex-col gap-6">
        {error ? (
          <ErrorState
            title="We couldn't load your tasks"
            description={error.message}
            variant={error.variant}
            onRetry={refetch}
            isRetrying={isFetching}
          />
        ) : (
          <>
            <SummaryCards stats={stats} isLoading={isLoading} />
            <UpcomingTasks tasks={tasks} isLoading={isLoading} />
          </>
        )}
      </PageTransition>
    </>
  )
}
