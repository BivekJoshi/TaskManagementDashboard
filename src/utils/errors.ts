import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { SerializedError } from '@reduxjs/toolkit'

export type ApiError = FetchBaseQueryError | SerializedError

interface NormalisedError {
  message: string
  /** Distinguishes a dead connection from a server that answered badly. */
  variant: 'error' | 'offline'
}

/** Shape the mock API returns alongside a non-2xx status. */
function readServerMessage(data: unknown): string | null {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const { message } = data as { message: unknown }
    if (typeof message === 'string') return message
  }
  return null
}

/**
 * RTK Query hands back a union of a transport error, an HTTP error, and a
 * serialised thrown error. Collapse all three into one displayable message so
 * components never branch on error internals.
 */
export function normaliseError(error: ApiError | undefined): NormalisedError {
  if (!error) {
    return { message: 'An unknown error occurred.', variant: 'error' }
  }

  if ('status' in error) {
    switch (error.status) {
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
      default: {
        const serverMessage = readServerMessage(error.data)
        if (serverMessage) return { message: serverMessage, variant: 'error' }
        return {
          message: `The server responded with status ${error.status}.`,
          variant: 'error',
        }
      }
    }
  }

  return {
    message: error.message ?? 'An unexpected error occurred.',
    variant: 'error',
  }
}
