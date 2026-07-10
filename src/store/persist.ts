import createWebStorage from 'redux-persist/lib/storage/createWebStorage'
import type { WebStorage } from 'redux-persist/lib/types'

/**
 * `redux-persist` reaches for `localStorage` at import time, which throws during
 * server rendering and fails the build. This no-op stands in on the server; the
 * real storage takes over in the browser.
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
