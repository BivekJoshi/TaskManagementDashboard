'use client'

import type { LucideIcon } from 'lucide-react'

import { StatusPanel } from '@/components/common/status-panel'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <StatusPanel
      icon={icon}
      title={title}
      description={description}
      className={className}
      action={
        action ? (
          <Button onClick={action.onClick}>{action.label}</Button>
        ) : undefined
      }
    />
  )
}
