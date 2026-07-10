'use client'

import {
  CheckIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  UndoIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { useUpdateTaskMutation } from '@/services/tasks-api'
import { useAppDispatch } from '@/store/hooks'
import { taskDeleteRequested, taskEditRequested } from '@/store/slices/ui-slice'
import type { Task } from '@/types'

interface TaskActionsMenuProps {
  task: Task
  className?: string
}

/** Complete, edit, and delete. Shared by the task card and the task table row. */
export function TaskActionsMenu({ task, className }: TaskActionsMenuProps) {
  const dispatch = useAppDispatch()
  const [updateTask] = useUpdateTaskMutation()

  const isComplete = task.status === 'completed'

  function toggleComplete() {
    updateTask({ id: task.id, status: isComplete ? 'todo' : 'completed' })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Actions for ${task.title}`}
          className={cn('size-8', className)}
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

        <DropdownMenuItem onSelect={() => dispatch(taskEditRequested(task.id))}>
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
  )
}
