export function LightRays({ active = true }: { active?: boolean }) {
  if (!active) return null
  return <div className="light-rays" aria-hidden="true" />
}
