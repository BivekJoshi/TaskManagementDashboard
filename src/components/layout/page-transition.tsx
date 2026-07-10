'use client'

import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'

import { pageVariants } from '@/lib/motion'
import { cn } from '@/lib/utils'

/**
 * Re-keying on the pathname remounts the subtree on navigation, which replays
 * the enter animation. An `AnimatePresence` exit is deliberately omitted: the
 * App Router swaps the tree before an exit could finish, so it would only add
 * a stutter.
 */
export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const pathname = usePathname()

  return (
    <motion.main
      key={pathname}
      initial="hidden"
      animate="visible"
      variants={pageVariants}
      className={cn('flex-1 px-4 py-6 sm:px-6 lg:py-8', className)}
    >
      {children}
    </motion.main>
  )
}
