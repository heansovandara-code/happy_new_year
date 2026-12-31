import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const SPARKLES = [
  { left: '12%', top: '18%', delay: '0s', size: 3 },
  { left: '22%', top: '72%', delay: '0.8s', size: 2 },
  { left: '78%', top: '16%', delay: '1.4s', size: 4 },
  { left: '86%', top: '64%', delay: '0.4s', size: 2 },
  { left: '8%', top: '46%', delay: '1.8s', size: 3 },
  { left: '92%', top: '38%', delay: '1.1s', size: 3 },
  { left: '34%', top: '12%', delay: '2.2s', size: 2 },
  { left: '64%', top: '82%', delay: '0.6s', size: 3 },
  { left: '48%', top: '8%', delay: '1.6s', size: 2 },
  { left: '18%', top: '88%', delay: '2.5s', size: 2 },
] as const

export function SparkleField() {
  const reducedMotion = usePrefersReducedMotion()
  if (reducedMotion) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {SPARKLES.map((sparkle) => (
        <span
          key={`${sparkle.left}-${sparkle.top}`}
          className="sparkle-dot"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            width: sparkle.size,
            height: sparkle.size,
            animationDelay: sparkle.delay,
          }}
        />
      ))}
    </div>
  )
}
