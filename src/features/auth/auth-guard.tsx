'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { Loading } from '@/components/common/loading'
import { ROUTES } from '@/constants'
import { useAppSelector } from '@/store/hooks'

/**
 * Client-side route guard.
 *
 * Auth lives in `localStorage` via redux-persist, which the server cannot read,
 * so middleware could not make this decision. `PersistGate` has already
 * rehydrated by the time this renders, meaning `isAuthenticated` is settled and
 * we never redirect an authenticated user on a hard refresh.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) router.replace(ROUTES.login)
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return <Loading label="Checking your session…" className="min-h-screen" />
  }

  return <>{children}</>
}

/** Inverse guard: bounces an already-authenticated user away from /login. */
export function GuestGuard({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) router.replace(ROUTES.dashboard)
  }, [isAuthenticated, router])

  if (isAuthenticated) {
    return (
      <Loading label="Taking you to your dashboard…" className="min-h-screen" />
    )
  }

  return <>{children}</>
}
