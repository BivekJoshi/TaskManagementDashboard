'use client'

import { ErrorState } from '@/components/common/error-state'
import { NewTaskButton } from '@/components/layout/app-shell'
import { Header } from '@/components/layout/header'
import { PageTransition } from '@/components/layout/page-transition'
import { SummaryCards } from '@/features/dashboard/summary-cards'
import { UpcomingTasks } from '@/features/dashboard/upcoming-tasks'
import { useFilteredTasks, useTaskStats } from '@/hooks'
import { useAppSelector } from '@/store/hooks'

export function DashboardView() {
  const user = useAppSelector((state) => state.auth.user)
  const { stats, isLoading, error, refetch } = useTaskStats()
  const { tasks, isFetching } = useFilteredTasks()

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
