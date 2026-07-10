import createWebStorage from 'redux-persist/lib/storage/createWebStorage'
import type { WebStorage } from 'redux-persist/lib/types'

/**
 * `redux-persist` reaches for `localStorage` at import time, which throws during
 * server rendering. This no-op storage stands in on the server; the real one
 * takes over in the browser. Without it the App Router build fails outright.
 */
function createNoopStorage(): WebStorage {
  return {
    getItem: () => Promise.resolve(null),
    setItem: () => Promise.resolve(),
    removeItem: () => Promise.resolve(),
  }
}

export const storage =
  typeof window === 'undefined'
    ? createNoopStorage()
    : createWebStorage('local')
