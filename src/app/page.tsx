import { redirect } from 'next/navigation'

import { ROUTES } from '@/constants'

/**
 * The root has no content of its own. Authentication lives in `localStorage`,
 * which the server cannot read, so we always send visitors to the dashboard and
 * let `AuthGuard` bounce them to login if their session is missing.
 */
export default function RootPage() {
  redirect(ROUTES.dashboard)
}
