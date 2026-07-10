'use client'

import { useEffect, useState } from 'react'

/**
 * Trailing-edge debounce. Returns `value` only after it has stopped changing
 * for `delay` ms, so a fast typist dispatches one filter update instead of one
 * per keystroke.
 */
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
