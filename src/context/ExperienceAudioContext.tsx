import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { AudioEngine } from '../lib/audioEngine'
import {
  ExperienceAudioContext,
  type ExperienceAudioValue,
} from './experienceAudio'

export function ExperienceAudioProvider({ children }: { children: ReactNode }) {
  const engine = useMemo(() => new AudioEngine(), [])
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolumeState] = useState(engine.currentVolume)

  useEffect(() => {
    return () => engine.destroy()
  }, [engine])

  const start = useCallback(async () => {
    await engine.start()
    setStarted(true)
  }, [engine])

  const toggleMute = useCallback(() => {
    const next = !engine.isMuted
    engine.setMuted(next)
    setMuted(next)
  }, [engine])

  const setVolume = useCallback((nextVolume: number) => {
    engine.setVolume(nextVolume)
    setVolumeState(engine.currentVolume)
    if (engine.isMuted && nextVolume > 0) {
      engine.setMuted(false)
      setMuted(false)
    }
  }, [engine])

  const playCountdown = useCallback(() => engine.playCountdown(), [engine])
  const playFirework = useCallback(() => engine.playFirework(), [engine])
  const playChime = useCallback(() => engine.playChime(), [engine])
  const highlight = useCallback(() => engine.highlight(), [engine])
  const reset = useCallback(() => {
    engine.reset()
    setStarted(false)
  }, [engine])

  const value = useMemo<ExperienceAudioValue>(
    () => ({
      started,
      muted,
      volume,
      start,
      toggleMute,
      setVolume,
      playCountdown,
      playFirework,
      playChime,
      highlight,
      reset,
    }),
    [
      highlight,
      muted,
      playChime,
      playCountdown,
      playFirework,
      reset,
      setVolume,
      start,
      started,
      toggleMute,
      volume,
    ],
  )

  return (
    <ExperienceAudioContext.Provider value={value}>
      {children}
    </ExperienceAudioContext.Provider>
  )
}
