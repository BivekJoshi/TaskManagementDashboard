'use client'

import { MenuIcon } from 'lucide-react'

import { ThemeToggle } from '@/components/layout/theme-toggle'
import { UserMenu } from '@/components/layout/user-menu'
import { Button } from '@/components/ui/button'
import { useAppDispatch } from '@/store/hooks'
import { mobileNavToggled } from '@/store/slices/ui-slice'

interface HeaderProps {
  title: string
  description?: string
  /** Page-specific control, such as the "New task" button. */
  action?: React.ReactNode
}

export function Header({ title, description, action }: HeaderProps) {
  const dispatch = useAppDispatch()

  return (
    <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur-sm">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation"
          onClick={() => dispatch(mobileNavToggled())}
        >
          <MenuIcon className="size-5" aria-hidden />
        </Button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-semibold tracking-tight">
            {title}
          </h1>
          {description ? (
            <p className="text-muted-foreground hidden truncate text-sm sm:block">
              {description}
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {action}
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>
    </header>
  )
}
