import { useEffect, useRef } from 'react'
import { useCanvasSurface } from '../hooks/useCanvasSurface'
import { FireworksShow } from '../lib/fireworks'
import { useExperienceAudio } from '../hooks/useExperienceAudio'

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
  const lastBurstSound = useRef(0)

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
    show.update(delta)
    context.clearRect(0, 0, width, height)
    show.draw(context)

    if (time - lastBurstSound.current > 900) {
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
