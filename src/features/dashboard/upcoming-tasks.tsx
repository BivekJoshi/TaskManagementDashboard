'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRightIcon, PartyPopperIcon } from 'lucide-react'
import Link from 'next/link'

import { EmptyState } from '@/components/common/empty-state'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ROUTES } from '@/constants'
import { PriorityBadge } from '@/features/tasks/task-badges'
import { listItemVariants, listVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'
import type { Task } from '@/types'
import { describeDueDate, formatDueDate, isOverdue } from '@/utils'

const PREVIEW_COUNT = 5

interface UpcomingTasksProps {
  tasks: readonly Task[]
  isLoading?: boolean
}

/** The five soonest incomplete tasks — the dashboard's "what's next". */
export function UpcomingTasks({
  tasks,
  isLoading = false,
}: UpcomingTasksProps) {
  const upcoming = [...tasks]
    .filter((task) => task.status !== 'completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, PREVIEW_COUNT)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Up next</CardTitle>
        <CardDescription>
          Your soonest incomplete tasks, ordered by due date.
        </CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" asChild>
            <Link href={ROUTES.tasks}>
              View all
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="flex flex-col gap-1">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="flex items-center gap-3 py-2.5">
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="hidden h-4 w-24 sm:block" />
              </div>
            ))}
          </div>
        ) : upcoming.length === 0 ? (
          <EmptyState
            icon={PartyPopperIcon}
            title="Nothing outstanding"
            description="Every task is complete. Enjoy the quiet."
            className="border-0 py-10"
          />
        ) : (
          <motion.ul
            variants={listVariants}
            initial="hidden"
            animate="visible"
            className="divide-y"
          >
            <AnimatePresence initial={false}>
              {upcoming.map((task) => {
                const overdue = isOverdue(task.dueDate)

                return (
                  <motion.li
                    key={task.id}
                    layout
                    variants={listItemVariants}
                    exit="exit"
                    className="group"
                  >
                    <Link
                      href={ROUTES.task(task.id)}
                      className="focus-visible:ring-ring hover:bg-muted/60 -mx-2 flex items-center gap-3 rounded-md px-2 py-2.5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">
                        {task.title}
                      </span>
                      <PriorityBadge priority={task.priority} />
                      <span
                        className={cn(
                          'text-muted-foreground hidden w-32 shrink-0 text-right text-xs sm:block',
                          overdue && 'text-destructive font-medium',
                        )}
                      >
                        <time dateTime={task.dueDate}>
                          {overdue
                            ? describeDueDate(task.dueDate)
                            : formatDueDate(task.dueDate)}
                        </time>
                      </span>
                    </Link>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </motion.ul>
        )}
      </CardContent>
    </Card>
  )
}
