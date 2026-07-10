'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { LoadingScreen } from '@/components/common/loading-screen'
import { ROUTES } from '@/constants'
import { useAppSelector } from '@/store/hooks'

interface RouteGuardProps {
  allowed: boolean
  redirectTo: string
  /** Shown while the redirect is in flight. */
  label: string
  children: React.ReactNode
}

/**
 * Auth lives in `localStorage` via redux-persist, which the server cannot read,
 * so middleware could not make this decision. `PersistGate` has already
 * rehydrated by the time this renders, meaning `allowed` is settled and an
 * authenticated user is never bounced on a hard refresh.
 */
function RouteGuard({ allowed, redirectTo, label, children }: RouteGuardProps) {
  const router = useRouter()

  useEffect(() => {
    if (!allowed) router.replace(redirectTo)
  }, [allowed, redirectTo, router])

  if (!allowed) return <LoadingScreen label={label} className="min-h-screen" />

  return <>{children}</>
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

  return (
    <RouteGuard
      allowed={isAuthenticated}
      redirectTo={ROUTES.login}
      label="Checking your session…"
    >
      {children}
    </RouteGuard>
  )
}

/** Inverse of `AuthGuard`: keeps a signed-in user off the login page. */
export function GuestGuard({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

  return (
    <RouteGuard
      allowed={!isAuthenticated}
      redirectTo={ROUTES.dashboard}
      label="Taking you to your dashboard…"
    >
      {children}
    </RouteGuard>
  )
}
