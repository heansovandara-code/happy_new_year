import { COPY } from '../config/experience'

type SkipButtonProps = {
  onSkip: () => void
  visible?: boolean
}

export function SkipButton({ onSkip, visible = true }: SkipButtonProps) {
  if (!visible) return null

  return (
    <button
      type="button"
      onClick={onSkip}
      className="absolute right-3 top-[max(0.7rem,env(safe-area-inset-top))] z-30 min-h-11 rounded-full border border-white/10 bg-[#07111f]/70 px-4 text-xs tracking-[0.18em] text-silver uppercase backdrop-blur-sm transition hover:border-silver-light/40 hover:text-silver-light sm:right-4"
    >
      {COPY.skip}
    </button>
  )
}
