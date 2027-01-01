import { useEffect, useRef } from 'react'
import { useCanvasSurface } from '../hooks/useCanvasSurface'
import { FireworksShow } from '../lib/fireworks'
import { useExperienceAudio } from '../hooks/useExperienceAudio'
import { usePlayback } from '../hooks/usePlayback'

type FireworksCanvasProps = {
  active?: boolean
  intensity?: number
}

export function FireworksCanvas({
  active = true,
  intensity = 1,
}: FireworksCanvasProps) {
  const showRef = useRef<FireworksShow | null>(null)
  const primedRef = useRef(false)
  const audio = useExperienceAudio()
  const { paused } = usePlayback()
  const pausedRef = useRef(paused)
  const lastBurstSound = useRef(0)
  const lastEnergyBurst = useRef(0)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    showRef.current = new FireworksShow(intensity)
    primedRef.current = false
    return () => {
      showRef.current = null
      primedRef.current = false
    }
  }, [intensity])

  const canvasRef = useCanvasSurface(({ context, width, height }, delta, time) => {
    const show = showRef.current
    if (!show) return
    show.resize(width, height)
    if (!primedRef.current && width > 0 && height > 0) {
      primedRef.current = true
      show.burst(intensity > 1 ? 5 : 4)
    }

    const energy = pausedRef.current ? 0 : audio.getEnergy()
    if (pausedRef.current) {
      return
    }

    show.update(delta, energy)
    if (energy > 0.38 && time - lastEnergyBurst.current > 720) {
      lastEnergyBurst.current = time
      show.burst(energy > 0.52 ? 2 : 1)
    }

    context.save()
    context.globalCompositeOperation = 'destination-out'
    context.fillStyle = 'rgba(0, 0, 0, 0.13)'
    context.fillRect(0, 0, width, height)
    context.restore()
    show.draw(context)

    if (!pausedRef.current && time - lastBurstSound.current > 900) {
      lastBurstSound.current = time
      audio.playFirework()
    }
  }, active)

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
