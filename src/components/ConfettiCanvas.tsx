import { useEffect, useRef } from 'react'
import { useCanvasSurface } from '../hooks/useCanvasSurface'
import { usePlayback } from '../hooks/usePlayback'

type Piece = {
  x: number
  y: number
  w: number
  h: number
  vx: number
  vy: number
  rot: number
  vr: number
  hue: number
  sat: number
  light: number
  alpha: number
}

function spawn(width: number, height: number, fromTop: boolean): Piece {
  return {
    x: Math.random() * width,
    y: fromTop ? -12 - Math.random() * height * 0.35 : Math.random() * height,
    w: 4 + Math.random() * 5,
    h: 7 + Math.random() * 8,
    vx: (Math.random() - 0.5) * 1.4,
    vy: 1.4 + Math.random() * 2.4,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.18,
    hue: Math.random() > 0.78 ? 42 : 208 + Math.random() * 18,
    sat: Math.random() > 0.78 ? 42 : 16 + Math.random() * 14,
    light: 78 + Math.random() * 18,
    alpha: 0.55 + Math.random() * 0.4,
  }
}

export function ConfettiCanvas({ active = true }: { active?: boolean }) {
  const piecesRef = useRef<Piece[]>([])
  const sizeRef = useRef({ width: 0, height: 0 })
  const { paused } = usePlayback()
  const pausedRef = useRef(paused)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  const canvasRef = useCanvasSurface(({ context, width, height }, delta) => {
    if (width !== sizeRef.current.width || height !== sizeRef.current.height) {
      sizeRef.current = { width, height }
      const count = width < 480 ? 36 : width < 900 ? 52 : 70
      piecesRef.current = Array.from({ length: count }, () => spawn(width, height, false))
    }

    context.clearRect(0, 0, width, height)
    const dt = pausedRef.current ? 0 : delta / 16.67

    for (const piece of piecesRef.current) {
      piece.x += (piece.vx + Math.sin(piece.rot) * 0.4) * dt
      piece.y += piece.vy * dt
      piece.rot += piece.vr * dt
      if (piece.y > height + 16 || piece.x < -20 || piece.x > width + 20) {
        Object.assign(piece, spawn(width, height, true))
      }

      context.save()
      context.translate(piece.x, piece.y)
      context.rotate(piece.rot)
      context.globalAlpha = piece.alpha
      context.fillStyle = `hsla(${piece.hue}, ${piece.sat}%, ${piece.light}%, 0.95)`
      context.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h)
      context.restore()
    }
    context.globalAlpha = 1
  }, active)

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      aria-hidden="true"
    />
  )
}
