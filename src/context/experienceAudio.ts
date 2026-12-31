import { createContext } from 'react'

export type ExperienceAudioValue = {
  started: boolean
  muted: boolean
  volume: number
  start: () => Promise<void>
  preload: () => void
  pause: () => void
  resume: () => Promise<void>
  toggleMute: () => void
  setVolume: (volume: number) => void
  playCountdown: () => void
  playFirework: () => void
  playChime: () => void
  highlight: () => void
  getEnergy: () => number
  reset: () => void
}

export const ExperienceAudioContext = createContext<ExperienceAudioValue | null>(
  null,
)
