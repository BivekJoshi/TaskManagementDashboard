import type { Transition, Variants } from 'framer-motion'

/**
 * One shared vocabulary of motion so every surface eases the same way.
 * Distances are small and durations short on purpose — the brief asks for
 * animation that aids orientation, not animation you notice.
 */

export const EASE_OUT: Transition['ease'] = [0.16, 1, 0.3, 1]

export const springy: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
}

/** Route-level fade-and-rise. */
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
  exit: { opacity: 0, y: -4, transition: { duration: 0.15 } },
}

/** Parent of a list; staggers children as they mount. */
export const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.02 },
  },
}

/** A single list item. Pairs with `listVariants` and `AnimatePresence`. */
export const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
}
