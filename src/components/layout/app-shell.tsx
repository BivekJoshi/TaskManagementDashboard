'use client'

import { PlusIcon } from 'lucide-react'

import { MobileSidebar, Sidebar } from '@/components/layout/sidebar'
import { Button } from '@/components/ui/button'
import { TaskDeleteDialog } from '@/features/tasks/task-delete-dialog'
import { TaskFormDialog } from '@/features/tasks/task-form-dialog'
import { useAppDispatch } from '@/store/hooks'
import { taskCreateRequested } from '@/store/slices/uiSlice'

/** Opens the shared create dialog. Placed in each page's header slot. */
export function NewTaskButton() {
  const dispatch = useAppDispatch()

  return (
    <Button size="sm" onClick={() => dispatch(taskCreateRequested())}>
      <PlusIcon className="size-4" aria-hidden />
      <span className="hidden sm:inline">New task</span>
      <span className="sr-only sm:hidden">New task</span>
    </Button>
  )
}

/**
 * Chrome shared by every authenticated route. The task dialogs live here rather
 * than in each page so that a card on the dashboard and a row on the tasks page
 * open the very same instance, driven by the ui slice.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-1">
      <Sidebar />
      <MobileSidebar />

      <div className="flex min-w-0 flex-1 flex-col">{children}</div>

      <TaskFormDialog />
      <TaskDeleteDialog />
    </div>
  )
}
