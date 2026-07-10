'use client'

import { motion } from 'framer-motion'
import { LayoutDashboardIcon, ListTodoIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ROUTES } from '@/constants'
import { springy } from '@/lib/motion'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: ROUTES.dashboard, label: 'Dashboard', icon: LayoutDashboardIcon },
  { href: ROUTES.tasks, label: 'Tasks', icon: ListTodoIcon },
] as const

interface NavLinksProps {
  /** Mobile drawer passes this to close itself on navigation. */
  onNavigate?: () => void
}

export function NavLinks({ onNavigate }: NavLinksProps) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-1" aria-label="Main">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`)

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              'focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none',
              isActive
                ? 'text-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/60',
            )}
          >
            {isActive ? (
              // One shared layoutId lets the pill slide between items rather
              // than cross-fading in place.
              <motion.span
                layoutId="nav-active"
                transition={springy}
                className="bg-muted absolute inset-0 rounded-lg"
              />
            ) : null}
            <Icon className="relative size-4 shrink-0" aria-hidden />
            <span className="relative">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
