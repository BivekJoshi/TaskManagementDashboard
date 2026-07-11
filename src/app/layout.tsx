import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import { Providers } from '@/components/providers'
import { APP_NAME } from '@/constants'

import './globals.css'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} · Task Management Dashboard`,
    template: `%s · ${APP_NAME}`,
  },
  description:
    'Browse, create, and manage tasks across status, priority, and due date.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* `suppressHydrationWarning` on <body> too: browser extensions
          (ColorZilla, Grammarly, …) inject attributes like `cz-shortcut-listen`
          onto it before React hydrates, which would otherwise be reported as a
          hydration mismatch. */}
      <body
        suppressHydrationWarning
        className="bg-background text-foreground flex min-h-full flex-col"
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
