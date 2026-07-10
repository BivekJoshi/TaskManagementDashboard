'use client'

import { useSyncExternalStore } from 'react'

/** Nothing to subscribe to: the value flips once, at hydration, and never again. */
const noopSubscribe = () => () => {}

/**
 * False during the server render and the hydration pass, true afterwards. Guards
 * UI whose markup depends on browser-only state the server cannot know, such as
 * the resolved theme.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}
