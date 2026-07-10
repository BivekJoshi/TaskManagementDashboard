'use client'

import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  UndoIcon,
} from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ROUTES } from '@/constants'
import { PriorityBadge, StatusBadge } from '@/features/tasks/task-badges'
import { cn } from '@/lib/utils'
import { useUpdateTaskMutation } from '@/services/tasksApi'
import { useAppDispatch } from '@/store/hooks'
import { taskDeleteRequested, taskEditRequested } from '@/store/slices/uiSlice'
import type { Task } from '@/types'
import { formatDueDate, isOverdue } from '@/utils'

function TaskRow({ task }: { task: Task }) {
  const dispatch = useAppDispatch()
  const [updateTask] = useUpdateTaskMutation()

  const isComplete = task.status === 'completed'
  const overdue = !isComplete && isOverdue(task.dueDate)

  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.18 }}
      className="hover:bg-muted/50 border-b transition-colors last:border-b-0"
    >
      <TableCell className="max-w-0 py-3">
        <Link
          href={ROUTES.task(task.id)}
          className={cn(
            'focus-visible:ring-ring block truncate rounded-sm font-medium focus-visible:ring-2 focus-visible:outline-none',
            isComplete && 'text-muted-foreground line-through',
          )}
        >
          {task.title}
        </Link>
        <span className="text-muted-foreground line-clamp-1 text-xs sm:hidden">
          {formatDueDate(task.dueDate)}
        </span>
      </TableCell>

      <TableCell className="hidden sm:table-cell">
        <StatusBadge status={task.status} />
      </TableCell>

      <TableCell className="hidden md:table-cell">
        <PriorityBadge priority={task.priority} />
      </TableCell>

      <TableCell
        className={cn(
          'text-muted-foreground hidden whitespace-nowrap sm:table-cell',
          overdue && 'text-destructive font-medium',
        )}
      >
        <time dateTime={task.dueDate}>{formatDueDate(task.dueDate)}</time>
      </TableCell>

      <TableCell className="w-12 text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8"
              aria-label={`Actions for ${task.title}`}
            >
              <MoreHorizontalIcon className="size-4" aria-hidden />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              onSelect={() =>
                updateTask({
                  id: task.id,
                  status: isComplete ? 'todo' : 'completed',
                })
              }
            >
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
      </TableCell>
    </motion.tr>
  )
}

export function TaskTable({ tasks }: { tasks: readonly Task[] }) {
  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Task</TableHead>
            <TableHead className="hidden sm:table-cell">Status</TableHead>
            <TableHead className="hidden md:table-cell">Priority</TableHead>
            <TableHead className="hidden sm:table-cell">Due date</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence initial={false}>
            {tasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  )
}
