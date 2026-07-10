'use client'

import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'

import { ConfirmDialog } from '@/components/common/confirm-dialog'
import { ROUTES } from '@/constants'
import { useCachedTask } from '@/hooks'
import { useDeleteTaskMutation } from '@/services/tasksApi'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { taskDeleteDialogClosed } from '@/store/slices/uiSlice'
import { normaliseError } from '@/utils'

export function TaskDeleteDialog() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const pathname = usePathname()

  const open = useAppSelector((state) => state.ui.deleteDialogOpen)
  const selectedTaskId = useAppSelector((state) => state.ui.selectedTaskId)

  const task = useCachedTask(selectedTaskId)

  const [deleteTask, { isLoading }] = useDeleteTaskMutation()

  async function handleConfirm() {
    if (!selectedTaskId) return

    // Captured before the request: navigating away after deletion would
    // otherwise race the optimistic cache removal and flash a 404 detail page.
    const onDetailPage = pathname === ROUTES.task(selectedTaskId)

    try {
      await deleteTask(selectedTaskId).unwrap()
      dispatch(taskDeleteDialogClosed())
      toast.success('Task deleted')
      if (onDetailPage) router.replace(ROUTES.tasks)
    } catch (error) {
      toast.error('Could not delete task', {
        description: normaliseError(
          error as Parameters<typeof normaliseError>[0],
        ).message,
      })
    }
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={(next) => {
        if (!next && !isLoading) dispatch(taskDeleteDialogClosed())
      }}
      title="Delete this task?"
      description={
        task ? (
          <>
            <span className="text-foreground font-medium">{task.title}</span>{' '}
            will be permanently removed. This cannot be undone.
          </>
        ) : (
          'This task will be permanently removed. This cannot be undone.'
        )
      }
      confirmLabel="Delete"
      destructive
      isPending={isLoading}
      onConfirm={handleConfirm}
    />
  )
}
