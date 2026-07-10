'use client'

import { PlusIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useAppDispatch } from '@/store/hooks'
import { taskCreateRequested } from '@/store/slices/ui-slice'

/** Opens the shared create dialog. Sits in each page's header slot. */
export function NewTaskButton() {
  const dispatch = useAppDispatch()

  return (
    <Button size="sm" onClick={() => dispatch(taskCreateRequested())}>
      <PlusIcon className="size-4" aria-hidden />
      <span className="max-sm:sr-only">New task</span>
    </Button>
  )
}
