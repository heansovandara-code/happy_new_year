import { useEffect, useRef } from 'react'

type CanvasSurface = {
  canvas: HTMLCanvasElement
  context: CanvasRenderingContext2D
  width: number
  height: number
  dpr: number
}

export function useCanvasSurface(
  onFrame: (surface: CanvasSurface, delta: number, time: number) => void,
  active = true,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const frameRef = useRef(onFrame)

  useEffect(() => {
    frameRef.current = onFrame
  }, [onFrame])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return

    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return

    let raf = 0
    let running = true
    let last = performance.now()
    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      const parent = canvas.parentElement ?? canvas
      width = parent.clientWidth
      height = parent.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const draw = (time: number, delta: number) => {
      frameRef.current({ canvas, context, width, height, dpr }, delta, time)
    }

    const loop = (time: number) => {
      if (!running) return
      const delta = Math.min(32, time - last)
      last = time
      if (document.hidden) {
        raf = requestAnimationFrame(loop)
        return
      }
      draw(time, delta)
      raf = requestAnimationFrame(loop)
    }

    const observer = new ResizeObserver(() => {
      resize()
      if (reducedMotion) draw(performance.now(), 16)
    })
    observer.observe(canvas.parentElement ?? canvas)
    resize()
    if (reducedMotion) {
      draw(performance.now(), 16)
    } else {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      running = false
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [active])

  return canvasRef
}
