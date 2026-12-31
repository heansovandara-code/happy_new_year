import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { PlaybackContext } from './playback'

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false)

  const togglePause = useCallback(() => {
    setPaused((value) => !value)
  }, [])

  const value = useMemo(
    () => ({
      paused,
      togglePause,
      setPaused,
    }),
    [paused, togglePause],
  )

  return <PlaybackContext.Provider value={value}>{children}</PlaybackContext.Provider>
}
