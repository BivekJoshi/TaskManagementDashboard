import { AppShell } from '@/components/layout/app-shell'
import { AuthGuard } from '@/features/auth/auth-guard'

/**
 * Route group for every signed-in surface. The parentheses keep `(app)` out of
 * the URL, so this layout wraps `/dashboard` and `/tasks` without nesting them
 * under a path segment.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  )
}
