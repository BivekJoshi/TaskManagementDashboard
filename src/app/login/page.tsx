import type { Metadata } from 'next'

import { ThemeToggle } from '@/components/layout/theme-toggle'
import { GuestGuard } from '@/features/auth/auth-guard'
import { LoginForm } from '@/features/auth/login-form'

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
