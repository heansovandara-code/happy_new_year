import { useEffect } from 'react'

export function useAutoAdvance(
  enabled: boolean,
  delayMs: number,
  onComplete: () => void,
) {
  useEffect(() => {
    if (!enabled) return
    const timer = window.setTimeout(onComplete, delayMs)
    return () => window.clearTimeout(timer)
  }, [delayMs, enabled, onComplete])
}
