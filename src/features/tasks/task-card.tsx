'use client'

import { motion } from 'framer-motion'
import {
  CalendarIcon,
  CheckIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  UndoIcon,
} from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ROUTES } from '@/constants'
import { PriorityBadge, StatusBadge } from '@/features/tasks/task-badges'
import { listItemVariants, springy } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { useUpdateTaskMutation } from '@/services/tasksApi'
import { useAppDispatch } from '@/store/hooks'
import { taskDeleteRequested, taskEditRequested } from '@/store/slices/uiSlice'
import type { Task } from '@/types'
import { describeDueDate, formatDueDate, isOverdue } from '@/utils'

export function TaskCard({ task }: { task: Task }) {
  const dispatch = useAppDispatch()
  const [updateTask] = useUpdateTaskMutation()

  const isComplete = task.status === 'completed'
  const overdue = !isComplete && isOverdue(task.dueDate)

  function toggleComplete() {
    updateTask({
      id: task.id,
      status: isComplete ? 'todo' : 'completed',
    })
  }

  return (
    <motion.div
      layout
      variants={listItemVariants}
      exit="exit"
      whileHover={{ y: -3 }}
      transition={springy}
      className="h-full"
    >
      <Card
        className={cn(
          'group relative h-full gap-4 transition-shadow hover:shadow-md',
          isComplete && 'opacity-70',
        )}
      >
        <CardHeader className="gap-1.5 pr-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base leading-snug">
              {/* The link spans the card via ::after so the whole surface is
                  clickable, while the menu below stays independently focusable. */}
              <Link
                href={ROUTES.task(task.id)}
                className={cn(
                  'after:absolute after:inset-0 after:rounded-xl',
                  'focus-visible:ring-ring rounded-sm focus-visible:ring-2 focus-visible:outline-none',
                  isComplete && 'text-muted-foreground line-through',
                )}
              >
                {task.title}
              </Link>
            </CardTitle>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Actions for ${task.title}`}
                  className="relative z-10 -mt-1 size-8 shrink-0"
                >
                  <MoreHorizontalIcon className="size-4" aria-hidden />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem onSelect={toggleComplete}>
                  {isComplete ? (
                    <UndoIcon className="size-4" aria-hidden />
                  ) : (
                    <CheckIcon className="size-4" aria-hidden />
                  )}
                  {isComplete ? 'Mark as to do' : 'Mark complete'}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => dispatch(taskEditRequested(task.id))}
                >
                  <PencilIcon className="size-4" aria-hidden />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => dispatch(taskDeleteRequested(task.id))}
                >
                  <Trash2Icon className="size-4" aria-hidden />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <p
            className={cn(
              'text-muted-foreground flex items-center gap-1.5 text-xs',
              overdue && 'text-destructive font-medium',
            )}
          >
            <CalendarIcon className="size-3.5" aria-hidden />
            <time dateTime={task.dueDate}>{formatDueDate(task.dueDate)}</time>
            <span className="text-muted-foreground/60" aria-hidden>
              ·
            </span>
            <span>
              {isComplete ? 'Completed' : describeDueDate(task.dueDate)}
            </span>
          </p>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          {task.description ? (
            <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
              {task.description}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
