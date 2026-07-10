import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

export type ApiError = FetchBaseQueryError | SerializedError

export interface NormalizedError {
  message: string
  variant: 'error' | 'offline'
}

function readServerMessage(data: unknown): string | null {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const { message } = data as { message: unknown }
    if (typeof message === 'string') return message
  }
  return null
}

/**
 * RTK Query rejects with a union of a transport error, an HTTP error, and a
 * serialized thrown error. Takes `unknown` rather than that union because
 * `unwrap()` rejections arrive untyped at the call site.
 */
export function normalizeError(error: unknown): NormalizedError {
  if (!error || typeof error !== 'object') {
    return { message: 'An unknown error occurred.', variant: 'error' }
  }

  if ('status' in error) {
    const { status, data } = error as FetchBaseQueryError & { data?: unknown }

    switch (status) {
      case 'FETCH_ERROR':
        return {
          message:
            'We could not reach the server. Check your connection and try again.',
          variant: 'offline',
        }
      case 'PARSING_ERROR':
        return {
          message: 'The server sent a response we could not read.',
          variant: 'error',
        }
      case 'TIMEOUT_ERROR':
        return {
          message: 'The request took too long. Try again in a moment.',
          variant: 'error',
        }
      default:
        return {
          message:
            readServerMessage(data) ??
            `The server responded with status ${status}.`,
          variant: 'error',
        }
    }
  }

  const { message } = error as SerializedError
  return {
    message: message ?? 'An unexpected error occurred.',
    variant: 'error',
  }
}

export function isNotFoundError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'status' in error &&
    error.status === 404
  )
}
