'use client'

import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { useEffect } from 'react'

import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { EASE_OUT, springy } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Tints are per-metric so the four cards stay scannable at a glance. */
export type StatTone = 'neutral' | 'positive' | 'info' | 'critical'

const TONE_CLASS: Record<StatTone, string> = {
  neutral: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-300',
  positive: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  info: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  critical: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
}

function AnimatedCount({ value }: { value: number }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    const controls = animate(count, value, { duration: 0.6, ease: EASE_OUT })
    return () => controls.stop()
  }, [count, value])

  // The live region reads the settled number; the motion span is decorative.
  return (
    <>
      <motion.span aria-hidden>{rounded}</motion.span>
      <span className="sr-only">{value}</span>
    </>
  )
}

interface StatCardProps {
  label: string
  value: number
  icon: LucideIcon
  tone?: StatTone
  /** Rendered under the value, e.g. "of 12 tasks". */
  hint?: string
  isLoading?: boolean
  className?: string
}

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = 'neutral',
  hint,
  isLoading = false,
  className,
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={springy}
      className={cn('h-full', className)}
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardContent className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-muted-foreground text-sm font-medium">{label}</p>
            <div className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
              {isLoading ? (
                <Skeleton className="h-9 w-14" />
              ) : (
                <AnimatedCount value={value} />
              )}
            </div>
            {/* The skeleton is a <div>, so it replaces the <p> rather than
                nesting inside it — a <div> in a <p> is invalid HTML and the
                browser's parser fix-up shows up as a hydration mismatch. */}
            {hint ? (
              isLoading ? (
                <Skeleton className="mt-1 h-4 w-24" />
              ) : (
                <p className="text-muted-foreground mt-1 truncate text-xs">
                  {hint}
                </p>
              )
            ) : null}
          </div>
          <div
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-lg',
              TONE_CLASS[tone],
            )}
          >
            <Icon className="size-5" aria-hidden />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
