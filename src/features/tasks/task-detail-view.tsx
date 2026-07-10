'use client'

import { motion } from 'framer-motion'
import {
  ArrowLeftIcon,
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  SearchXIcon,
  Trash2Icon,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Link from 'next/link'

import { EmptyState } from '@/components/common/empty-state'
import { ErrorState } from '@/components/common/error-state'
import { Header } from '@/components/layout/header'
import { PageTransition } from '@/components/layout/page-transition'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { ROUTES } from '@/constants'
import { PriorityBadge, StatusBadge } from '@/features/tasks/task-badges'
import {
  describeDueDate,
  formatDueDate,
  formatTimestamp,
  isOverdue,
} from '@/lib/date'
import { isNotFoundError, normalizeError } from '@/lib/errors'
import { listItemVariants, listVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { useGetTaskQuery } from '@/services/tasks-api'
import { useAppDispatch } from '@/store/hooks'
import { taskDeleteRequested, taskEditRequested } from '@/store/slices/ui-slice'

function DetailSkeleton() {
  return (
    <Card>
      <CardHeader className="gap-3">
        <Skeleton className="h-7 w-2/3" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardContent>
    </Card>
  )
}

function MetaRow({
  icon: Icon,
  label,
  children,
  emphasis = false,
}: {
  icon: LucideIcon
  label: string
  children: React.ReactNode
  emphasis?: boolean
}) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <Icon className="text-muted-foreground size-4 shrink-0" aria-hidden />
      <span className="text-muted-foreground w-28 shrink-0 text-sm">
        {label}
      </span>
      <span
        className={cn('text-sm font-medium', emphasis && 'text-destructive')}
      >
        {children}
      </span>
    </div>
  )
}

const BackButton = () => (
  <Button variant="ghost" size="sm" asChild>
    <Link href={ROUTES.tasks}>
      <ArrowLeftIcon className="size-4" aria-hidden />
      <span className="hidden sm:inline">All tasks</span>
    </Link>
  </Button>
)

/** Header plus a single panel, shared by the loading and error branches. */
function DetailShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header title="Task" action={<BackButton />} />
      <PageTransition className="mx-auto w-full max-w-3xl">
        {children}
      </PageTransition>
    </>
  )
}

export function TaskDetailView({ taskId }: { taskId: string }) {
  const dispatch = useAppDispatch()
  const {
    data: task,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetTaskQuery(taskId)

  if (isLoading) {
    return (
      <DetailShell>
        <DetailSkeleton />
      </DetailShell>
    )
  }

  if (error) {
    // A 404 means the task was deleted or the id was mistyped: a dead end rather
    // than a failure, so it reads as an empty state instead of an alarm.
    if (isNotFoundError(error)) {
      return (
        <DetailShell>
          <EmptyState
            icon={SearchXIcon}
            title="That task no longer exists"
            description="It may have been deleted. Head back to the task list to see what's left."
          />
        </DetailShell>
      )
    }

    const { message, variant } = normalizeError(error)
    return (
      <DetailShell>
        <ErrorState
          description={message}
          variant={variant}
          onRetry={refetch}
          isRetrying={isFetching}
        />
      </DetailShell>
    )
  }

  if (!task) return null

  const isComplete = task.status === 'completed'
  const overdue = !isComplete && isOverdue(task.dueDate)

  return (
    <>
      <Header title="Task" action={<BackButton />} />

      <PageTransition className="mx-auto w-full max-w-3xl">
        <motion.div variants={listVariants} initial="hidden" animate="visible">
          <motion.div variants={listItemVariants}>
            <Card>
              <CardHeader className="gap-3">
                <CardTitle
                  className={cn(
                    'text-2xl leading-tight tracking-tight text-balance',
                    isComplete && 'text-muted-foreground line-through',
                  )}
                >
                  {task.title}
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={task.status} />
                  <PriorityBadge priority={task.priority} />
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-6">
                <section>
                  <h2 className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">
                    Description
                  </h2>
                  {task.description ? (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {task.description}
                    </p>
                  ) : (
                    <p className="text-muted-foreground text-sm italic">
                      No description was added.
                    </p>
                  )}
                </section>

                <Separator />

                <section>
                  <h2 className="text-muted-foreground mb-1 text-xs font-semibold tracking-wide uppercase">
                    Details
                  </h2>
                  <div className="divide-y">
                    <MetaRow icon={CalendarIcon} label="Due" emphasis={overdue}>
                      <time dateTime={task.dueDate}>
                        {formatDueDate(task.dueDate)}
                      </time>
                      {isComplete ? null : (
                        <span className="text-muted-foreground ml-2 font-normal">
                          · {describeDueDate(task.dueDate)}
                        </span>
                      )}
                    </MetaRow>
                    <MetaRow icon={ClockIcon} label="Last updated">
                      <time dateTime={task.updatedAt}>
                        {formatTimestamp(task.updatedAt)}
                      </time>
                    </MetaRow>
                  </div>
                </section>

                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => dispatch(taskEditRequested(task.id))}>
                    <PencilIcon className="size-4" aria-hidden />
                    Edit task
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => dispatch(taskDeleteRequested(task.id))}
                  >
                    <Trash2Icon className="size-4" aria-hidden />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </PageTransition>
    </>
  )
}
