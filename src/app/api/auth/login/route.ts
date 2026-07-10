import { NextResponse } from 'next/server'

import { credentialsSchema } from '@/lib/validation'

const LATENCY_MS = 600

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Mock authentication: any well-formed email and a password of at least six
 * characters succeeds. The token is decorative — nothing verifies it.
 */
export async function POST(request: Request) {
  await sleep(LATENCY_MS)

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { message: 'Malformed JSON body' },
      { status: 400 },
    )
  }

  const parsed = credentialsSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: 'Enter a valid email and a password of at least 6 characters',
      },
      { status: 401 },
    )
  }

  const { email } = parsed.data
  const handle = email.split('@')[0]
  const name = handle
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ')

  return NextResponse.json({
    user: { id: 'usr_01', name: name || 'Demo User', email },
    token: `mock.${btoa(email)}.token`,
  })
}
