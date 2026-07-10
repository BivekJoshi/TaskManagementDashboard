'use client'

import { CheckCircle2Icon } from 'lucide-react'
import Link from 'next/link'

import { NavLinks } from '@/components/layout/nav-links'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { APP_NAME, ROUTES } from '@/constants'
import { mobileNavSet } from '@/store/slices/uiSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href={ROUTES.dashboard}
      onClick={onNavigate}
      className="focus-visible:ring-ring flex items-center gap-2 rounded-md px-1 py-1 focus-visible:ring-2 focus-visible:outline-none"
    >
      <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
        <CheckCircle2Icon className="size-4.5" aria-hidden />
      </span>
      <span className="text-base font-semibold tracking-tight">{APP_NAME}</span>
    </Link>
  )
}

/** Persistent rail, desktop only. The mobile equivalent is `MobileSidebar`. */
export function Sidebar() {
  return (
    <aside className="bg-sidebar hidden w-60 shrink-0 flex-col gap-6 border-r p-4 lg:flex">
      <Brand />
      <NavLinks />
    </aside>
  )
}

/** Slide-in drawer for viewports below `lg`, driven by the ui slice. */
export function MobileSidebar() {
  const open = useAppSelector((state) => state.ui.mobileNavOpen)
  const dispatch = useAppDispatch()
  const close = () => dispatch(mobileNavSet(false))

  return (
    <Sheet open={open} onOpenChange={(next) => dispatch(mobileNavSet(next))}>
      <SheetContent side="left" className="w-64 p-4">
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="flex flex-col gap-6">
          <Brand onNavigate={close} />
          <NavLinks onNavigate={close} />
        </div>
      </SheetContent>
    </Sheet>
  )
}
