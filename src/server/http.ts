import { NextResponse } from 'next/server'
import type { ZodType } from 'zod'

/** Long enough for loading states to be visible without feeling broken. */
export const LATENCY_MS = 400

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function jsonError(message: string, status: number) {
  return NextResponse.json({ message }, { status })
}

type BodyResult<T> =
  { data: T; error?: undefined } | { data?: undefined; error: NextResponse }

/**
 * Reads and validates a JSON request body, returning either the parsed value or
 * a ready-to-return error response. Callers with a different error contract
 * (the login route answers 401) parse the body themselves.
 */
export async function readJsonBody<T>(
  request: Request,
  schema: ZodType<T>,
): Promise<BodyResult<T>> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return { error: jsonError('Malformed JSON body', 400) }
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return {
      error: NextResponse.json(
        {
          message: 'Invalid task payload',
          issues: parsed.error.issues.map((issue) => issue.message),
        },
        { status: 422 },
      ),
    }
  }

  return { data: parsed.data }
}
