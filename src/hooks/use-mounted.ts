'use client'

import { useSyncExternalStore } from 'react'

/** Nothing to subscribe to: the value flips once, at hydration, and never again. */
const noopSubscribe = () => () => {}

/**
 * False during server render and the hydration pass, true afterwards. Guards UI
 * whose markup depends on browser-only state (resolved theme, media queries)
 * that the server cannot know.
 *
 * `useSyncExternalStore` gives React separate server and client snapshots, so
 * this needs no effect and no cascading re-render — unlike the `useState` +
 * `useEffect` idiom it replaces.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}
