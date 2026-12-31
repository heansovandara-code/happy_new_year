import { createContext } from 'react'

export type PlaybackValue = {
  paused: boolean
  togglePause: () => void
  setPaused: (paused: boolean) => void
}

export const PlaybackContext = createContext<PlaybackValue | null>(null)
