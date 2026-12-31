import { useRef } from 'react'
import { useCanvasSurface } from '../hooks/useCanvasSurface'

type Star = {
  x: number
  y: number
  radius: number
  alpha: number
  twinkle: number
  phase: number
  bokeh: boolean
  drift: number
}

type Shoot = {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

function createStars(width: number, height: number): Star[] {
  const count = width < 480 ? 110 : width < 900 ? 170 : 230
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() > 0.88 ? 1.8 + Math.random() * 2.6 : 0.4 + Math.random() * 1.15,
    alpha: 0.28 + Math.random() * 0.7,
    twinkle: 0.4 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    bokeh: Math.random() > 0.9,
    drift: 0.02 + Math.random() * 0.06,
  }))
}

export function StarfieldBackground() {
  const starsRef = useRef<Star[]>([])
  const shootsRef = useRef<Shoot[]>([])
  const sizeRef = useRef({ width: 0, height: 0 })
  const nextShoot = useRef(1800)

  const canvasRef = useCanvasSurface(({ context, width, height }, delta, time) => {
    if (width !== sizeRef.current.width || height !== sizeRef.current.height) {
      sizeRef.current = { width, height }
      starsRef.current = createStars(width, height)
    }

    context.clearRect(0, 0, width, height)
    const dt = delta / 16.67

    for (const star of starsRef.current) {
      star.y += star.drift * dt
      if (star.y > height + 4) star.y = -4
      const twinkle = 0.55 + 0.45 * Math.sin(time * 0.001 * star.twinkle + star.phase)
      context.beginPath()
      if (star.bokeh) {
        context.fillStyle = `rgba(168, 204, 255, ${star.alpha * twinkle * 0.24})`
        context.arc(star.x, star.y, star.radius * 5.4, 0, Math.PI * 2)
        context.fill()
        context.strokeStyle = `rgba(220, 229, 240, ${star.alpha * twinkle * 0.28})`
        context.lineWidth = 0.7
        context.beginPath()
        context.moveTo(star.x - star.radius * 7, star.y)
        context.lineTo(star.x + star.radius * 7, star.y)
        context.moveTo(star.x, star.y - star.radius * 7)
        context.lineTo(star.x, star.y + star.radius * 7)
        context.stroke()
      } else {
        context.fillStyle = `rgba(220, 229, 240, ${star.alpha * twinkle})`
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        context.fill()
      }
    }

    nextShoot.current -= delta
    if (nextShoot.current <= 0) {
      shootsRef.current.push({
        x: Math.random() * width * 0.7,
        y: Math.random() * height * 0.35,
        vx: 7.2 + Math.random() * 4.2,
        vy: 2.4 + Math.random() * 1.8,
        life: 34,
      })
      nextShoot.current = 1800 + Math.random() * 2400
    }

    shootsRef.current = shootsRef.current.filter((shoot) => {
      shoot.x += shoot.vx * dt
      shoot.y += shoot.vy * dt
      shoot.life -= dt
      const fade = Math.max(0, shoot.life / 34)
      const gradient = context.createLinearGradient(
        shoot.x,
        shoot.y,
        shoot.x - shoot.vx * 7,
        shoot.y - shoot.vy * 7,
      )
      gradient.addColorStop(0, `rgba(255, 255, 255, ${0.92 * fade})`)
      gradient.addColorStop(1, 'rgba(126, 176, 235, 0)')
      context.beginPath()
      context.strokeStyle = gradient
      context.lineWidth = 1.7
      context.moveTo(shoot.x, shoot.y)
      context.lineTo(shoot.x - shoot.vx * 7, shoot.y - shoot.vy * 7)
      context.stroke()
      return shoot.life > 0 && shoot.x < width + 40
    })
  })

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
