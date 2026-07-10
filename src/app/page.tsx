import { redirect } from 'next/navigation'

import { ROUTES } from '@/constants'

/**
 * The root has no content of its own. Auth lives in `localStorage`, which the
 * server cannot read, so every visitor goes to the dashboard and `AuthGuard`
 * bounces them to login if their session is missing.
 */
export default function RootPage() {
  redirect(ROUTES.dashboard)
}
