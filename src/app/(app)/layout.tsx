import { AppShell } from '@/components/layout/app-shell'
import { AuthGuard } from '@/features/auth/route-guards'

/**
 * Wraps every signed-in surface. The parentheses keep `(app)` out of the URL, so
 * this covers `/dashboard` and `/tasks` without nesting them under a path
 * segment.
 */
export default function AppLayout({ children }: LayoutProps<'/'>) {
  return (
    <AuthGuard>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  )
}
