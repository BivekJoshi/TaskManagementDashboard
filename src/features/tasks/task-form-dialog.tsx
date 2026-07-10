'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import type { Control } from 'react-hook-form'
import { toast } from 'sonner'

import { Spinner } from '@/components/common/loading'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { PRIORITY_LABELS, STATUS_LABELS } from '@/constants'
import { useCachedTask } from '@/hooks'
import { taskDraftSchema } from '@/lib/validation'
import type { TaskDraftInput } from '@/lib/validation'
import {
  useCreateTaskMutation,
  useUpdateTaskMutation,
} from '@/services/tasksApi'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { taskFormClosed } from '@/store/slices/uiSlice'
import { TASK_PRIORITIES, TASK_STATUSES } from '@/types'
import { normaliseError, todayAsInputValue } from '@/utils'

const EMPTY_DRAFT: TaskDraftInput = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: todayAsInputValue(),
}

/**
 * A `Select` bound to a form field. `Controller` subscribes to this field alone,
 * which keeps the rest of the form from re-rendering on every keystroke — and
 * avoids `watch()`, whose returned function cannot be safely memoized.
 */
function SelectField<Name extends 'status' | 'priority'>({
  control,
  name,
  label,
  options,
  labels,
}: {
  control: Control<TaskDraftInput>
  name: Name
  label: string
  options: readonly TaskDraftInput[Name][]
  labels: Record<TaskDraftInput[Name], string>
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger id={name} className="w-full" ref={field.ref}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option} value={option}>
                  {labels[option]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  )
}

/**
 * Single dialog for both create and edit. `selectedTaskId` in the ui slice
 * decides which: null means create.
 */
export function TaskFormDialog() {
  const dispatch = useAppDispatch()
  const open = useAppSelector((state) => state.ui.taskFormOpen)
  const selectedTaskId = useAppSelector((state) => state.ui.selectedTaskId)

  const task = useCachedTask(selectedTaskId)
  const isEditing = Boolean(selectedTaskId && task)

  const [createTask, { isLoading: isCreating }] = useCreateTaskMutation()
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation()
  const isPending = isCreating || isUpdating

  const { register, handleSubmit, reset, control, formState } =
    useForm<TaskDraftInput>({
      resolver: zodResolver(taskDraftSchema),
      defaultValues: EMPTY_DRAFT,
    })

  // Reset on open so a reopened dialog never shows the previous task's values.
  useEffect(() => {
    if (!open) return
    reset(
      task
        ? {
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate,
          }
        : { ...EMPTY_DRAFT, dueDate: todayAsInputValue() },
    )
  }, [open, task, reset])

  async function onSubmit(values: TaskDraftInput) {
    try {
      if (isEditing && selectedTaskId) {
        await updateTask({ id: selectedTaskId, ...values }).unwrap()
        toast.success('Task updated')
      } else {
        await createTask(values).unwrap()
        toast.success('Task created')
      }
      dispatch(taskFormClosed())
    } catch (error) {
      toast.error(
        isEditing ? 'Could not update task' : 'Could not create task',
        {
          description: normaliseError(
            error as Parameters<typeof normaliseError>[0],
          ).message,
        },
      )
    }
  }

  const errors = formState.errors

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next && !isPending) dispatch(taskFormClosed())
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit task' : 'New task'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the details below. Changes apply immediately.'
              : 'Give the task a title and a due date. The rest can wait.'}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid gap-4"
        >
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Ship the release notes"
              aria-invalid={Boolean(errors.title)}
              {...register('title')}
            />
            {errors.title ? (
              <p role="alert" className="text-destructive text-xs">
                {errors.title.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              rows={3}
              placeholder="Optional context, links, acceptance criteria…"
              aria-invalid={Boolean(errors.description)}
              {...register('description')}
            />
            {errors.description ? (
              <p role="alert" className="text-destructive text-xs">
                {errors.description.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              control={control}
              name="status"
              label="Status"
              options={TASK_STATUSES}
              labels={STATUS_LABELS}
            />
            <SelectField
              control={control}
              name="priority"
              label="Priority"
              options={TASK_PRIORITIES}
              labels={PRIORITY_LABELS}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="dueDate">Due date</Label>
            <Input
              id="dueDate"
              type="date"
              aria-invalid={Boolean(errors.dueDate)}
              {...register('dueDate')}
            />
            {errors.dueDate ? (
              <p role="alert" className="text-destructive text-xs">
                {errors.dueDate.message}
              </p>
            ) : null}
          </div>

          <DialogFooter className="mt-2">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => dispatch(taskFormClosed())}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Spinner label="Saving" /> : null}
              {isEditing ? 'Save changes' : 'Create task'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
