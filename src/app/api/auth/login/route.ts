import { NextResponse } from 'next/server'

import { credentialsSchema } from '@/lib/validation'
import { delay, jsonError } from '@/server/http'

const LOGIN_LATENCY_MS = 600

/** "ada.lovelace@example.com" -> "Ada Lovelace" */
function displayNameFrom(email: string): string {
  const name = email
    .split('@')[0]
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ')

  return name || 'Demo User'
}

/**
 * Mock authentication: any well-formed email and a six-character password
 * succeeds. The token is decorative, and nothing verifies it.
 */
export async function POST(request: Request) {
  await delay(LOGIN_LATENCY_MS)

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return jsonError('Malformed JSON body', 400)
  }

  const parsed = credentialsSchema.safeParse(body)
  if (!parsed.success) {
    return jsonError(
      'Enter a valid email and a password of at least 6 characters',
      401,
    )
  }

  const { email } = parsed.data

  return NextResponse.json({
    user: { id: 'usr_01', name: displayNameFrom(email), email },
    token: `mock.${Buffer.from(email).toString('base64url')}.token`,
  })
}
