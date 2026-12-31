import { useEffect, useRef } from 'react'
import { usePlayback } from './usePlayback'

export function usePausableTimeout(
  enabled: boolean,
  delayMs: number,
  onComplete: () => void,
  resetKey: string | number = 0,
) {
  const { paused } = usePlayback()
  const remainingRef = useRef(delayMs)
  const startedAtRef = useRef(0)

  useEffect(() => {
    remainingRef.current = delayMs
  }, [delayMs, enabled, resetKey])

  useEffect(() => {
    if (!enabled || paused) return

    startedAtRef.current = performance.now()
    const timer = window.setTimeout(() => {
      remainingRef.current = delayMs
      onComplete()
    }, Math.max(0, remainingRef.current))

    return () => {
      window.clearTimeout(timer)
      remainingRef.current = Math.max(
        0,
        remainingRef.current - (performance.now() - startedAtRef.current),
      )
    }
  }, [delayMs, enabled, onComplete, paused, resetKey])
}
