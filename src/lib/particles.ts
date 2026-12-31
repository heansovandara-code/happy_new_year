export type DriftParticle = {
  x: number
  y: number
  radius: number
  speed: number
  drift: number
  alpha: number
  twinkle: number
  phase: number
}

export function createDriftParticles(
  count: number,
  width: number,
  height: number,
): DriftParticle[] {
  return Array.from({ length: count }, () => spawnParticle(width, height, true))
}

export function spawnParticle(
  width: number,
  height: number,
  anywhere = false,
): DriftParticle {
  return {
    x: Math.random() * width,
    y: anywhere ? Math.random() * height : height + Math.random() * 40,
    radius: Math.random() > 0.82 ? 1.8 + Math.random() * 2.2 : 0.6 + Math.random() * 1.6,
    speed: 0.12 + Math.random() * 0.28,
    drift: (Math.random() - 0.5) * 0.18,
    alpha: 0.18 + Math.random() * 0.55,
    twinkle: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
  }
}

export function particleCountForViewport(width: number): number {
  if (width < 480) return 54
  if (width < 900) return 78
  return 108
}
