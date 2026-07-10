'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

const TONE_CLASS = {
  muted: {
    panel: 'border-border/70 border-dashed',
    badge: 'bg-muted text-muted-foreground',
  },
  destructive: {
    panel: 'border-destructive/30 bg-destructive/5',
    badge: 'bg-destructive/10 text-destructive',
  },
} as const

export type StatusTone = keyof typeof TONE_CLASS

interface StatusPanelProps {
  icon: LucideIcon
  title: string
  description: string
  tone?: StatusTone
  action?: React.ReactNode
  role?: React.AriaRole
  className?: string
}

/** The centered icon-title-description panel shared by empty and error states. */
export function StatusPanel({
  icon: Icon,
  title,
  description,
  tone = 'muted',
  action,
  role,
  className,
}: StatusPanelProps) {
  const tones = TONE_CLASS[tone]

  return (
    <motion.div
      role={role}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border px-6 py-16 text-center',
        tones.panel,
        className,
      )}
    >
      <div
        className={cn(
          'mb-4 flex size-12 items-center justify-center rounded-full',
          tones.badge,
        )}
      >
        <Icon className="size-5" aria-hidden />
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-muted-foreground mt-1.5 max-w-sm text-sm text-balance">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </motion.div>
  )
}
