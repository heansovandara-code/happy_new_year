import { useEffect, useRef } from 'react'
import { useCanvasSurface } from '../hooks/useCanvasSurface'
import { usePlayback } from '../hooks/usePlayback'
import {
  createDriftParticles,
  particleCountForViewport,
  spawnParticle,
  type DriftParticle,
} from '../lib/particles'

type ParticleBackgroundProps = {
  active?: boolean
  intensity?: number
}

export function ParticleBackground({
  active = true,
  intensity = 1,
}: ParticleBackgroundProps) {
  const particlesRef = useRef<DriftParticle[]>([])
  const sizeRef = useRef({ width: 0, height: 0 })
  const { paused } = usePlayback()
  const pausedRef = useRef(paused)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  const canvasRef = useCanvasSurface(({ context, width, height }, delta, time) => {
    if (width !== sizeRef.current.width || height !== sizeRef.current.height) {
      sizeRef.current = { width, height }
      particlesRef.current = createDriftParticles(
        Math.round(particleCountForViewport(width) * intensity),
        width,
        height,
      )
    }

    context.clearRect(0, 0, width, height)
    const dt = pausedRef.current ? 0 : delta / 16.67

    for (const particle of particlesRef.current) {
      particle.y -= particle.speed * dt
      particle.x += particle.drift * dt
      if (particle.y < -8 || particle.x < -8 || particle.x > width + 8) {
        Object.assign(particle, spawnParticle(width, height))
      }

      const twinkle =
        0.55 + 0.45 * Math.sin(time * 0.001 * particle.twinkle + particle.phase)
      context.beginPath()
      context.fillStyle = `rgba(186, 214, 255, ${particle.alpha * twinkle * 0.22})`
      context.arc(particle.x, particle.y, particle.radius * 2.6, 0, Math.PI * 2)
      context.fill()
      context.beginPath()
      context.fillStyle = `rgba(236, 242, 250, ${particle.alpha * twinkle})`
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
      context.fill()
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
