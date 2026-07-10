import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import { Providers } from '@/components/providers'
import { APP_NAME } from '@/constants'

import './globals.css'

// `globals.css` maps `--font-sans` into Tailwind's theme, so the variable name
// here has to match it rather than the scaffold's `--font-geist-sans`.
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
    default: `${APP_NAME} — Task Management Dashboard`,
    template: `%s · ${APP_NAME}`,
  },
  description:
    'Browse, create, and manage tasks across status, priority, and due date.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // `suppressHydrationWarning` is required by next-themes: its inline script
    // sets the theme class on <html> before React hydrates, so the server markup
    // and the live DOM legitimately differ on this one element.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
