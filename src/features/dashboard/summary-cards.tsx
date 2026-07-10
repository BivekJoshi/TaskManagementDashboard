'use client'

import { motion } from 'framer-motion'
import {
  CircleCheckIcon,
  CircleDashedIcon,
  FlameIcon,
  LayersIcon,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { StatCard } from '@/components/common/stat-card'
import type { StatTone } from '@/components/common/stat-card'
import { listItemVariants, listVariants } from '@/lib/motion'
import type { TaskStats } from '@/types'

interface Metric {
  key: keyof TaskStats
  label: string
  icon: LucideIcon
  tone: StatTone
  hint: (stats: TaskStats) => string
}

function percentOf(part: number, whole: number): string {
  if (whole === 0) return 'No tasks yet'
  return `${Math.round((part / whole) * 100)}% of all tasks`
}

/** Data-driven so the four cards stay one component, not four near-copies. */
const METRICS: Metric[] = [
  {
    key: 'total',
    label: 'Total Tasks',
    icon: LayersIcon,
    tone: 'neutral',
    hint: (stats) =>
      stats.total === 1 ? '1 task tracked' : `${stats.total} tasks tracked`,
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: CircleCheckIcon,
    tone: 'positive',
    hint: (stats) => percentOf(stats.completed, stats.total),
  },
  {
    key: 'pending',
    label: 'Pending',
    icon: CircleDashedIcon,
    tone: 'info',
    hint: (stats) => percentOf(stats.pending, stats.total),
  },
  {
    key: 'highPriority',
    label: 'High Priority',
    icon: FlameIcon,
    tone: 'critical',
    hint: (stats) => percentOf(stats.highPriority, stats.total),
  },
]

interface SummaryCardsProps {
  stats: TaskStats
  isLoading?: boolean
}

export function SummaryCards({ stats, isLoading = false }: SummaryCardsProps) {
  return (
    <motion.div
      variants={listVariants}
      initial="hidden"
      animate="visible"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {METRICS.map((metric) => (
        <motion.div key={metric.key} variants={listItemVariants}>
          <StatCard
            label={metric.label}
            value={stats[metric.key]}
            icon={metric.icon}
            tone={metric.tone}
            // Always pass a hint so the card reserves its height and the
            // skeleton occupies exactly the space the text will.
            hint={metric.hint(stats)}
            isLoading={isLoading}
          />
        </motion.div>
      ))}
    </motion.div>
  )
}
