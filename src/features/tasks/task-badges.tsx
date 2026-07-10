import { Badge } from '@/components/ui/badge'
import {
  PRIORITY_BADGE_CLASS,
  PRIORITY_LABELS,
  STATUS_BADGE_CLASS,
  STATUS_LABELS,
} from '@/constants'
import { cn } from '@/lib/utils'
import type { TaskPriority, TaskStatus } from '@/types'

export function StatusBadge({
  status,
  className,
}: {
  status: TaskStatus
  className?: string
}) {
  return (
    <Badge className={cn(STATUS_BADGE_CLASS[status], className)}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}

export function PriorityBadge({
  priority,
  className,
}: {
  priority: TaskPriority
  className?: string
}) {
  return (
    <Badge className={cn(PRIORITY_BADGE_CLASS[priority], className)}>
      {PRIORITY_LABELS[priority]}
    </Badge>
  )
}
