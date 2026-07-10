import type { Metadata } from 'next'

import { ThemeToggle } from '@/components/layout/theme-toggle'
import { LoginForm } from '@/features/auth/login-form'
import { GuestGuard } from '@/features/auth/route-guards'

export const metadata: Metadata = {
  title: 'Sign in',
}

export default function LoginPage() {
  return (
    <GuestGuard>
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <LoginForm />
      </div>
    </GuestGuard>
  )
}
