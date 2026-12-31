import { usePausableTimeout } from './usePausableTimeout'

export function useAutoAdvance(
  enabled: boolean,
  delayMs: number,
  onComplete: () => void,
  resetKey: string | number = 0,
) {
  usePausableTimeout(enabled, delayMs, onComplete, resetKey)
}
