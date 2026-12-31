import { Pause, Play } from 'lucide-react'
import { usePlayback } from '../hooks/usePlayback'

export function PauseControl({ visible }: { visible: boolean }) {
  const { paused, togglePause } = usePlayback()

  if (!visible) return null

  return (
    <div className="pause-dock absolute top-[max(0.7rem,env(safe-area-inset-top))] right-[max(0.7rem,env(safe-area-inset-right))] z-40 flex items-center gap-2">
      {paused ? (
        <span className="rounded-full border border-silver/25 bg-[#07111f]/80 px-3 py-1 font-display text-[0.62rem] tracking-[0.22em] text-silver-light backdrop-blur-md">
          PAUSED
        </span>
      ) : null}
      <button
        type="button"
        onClick={togglePause}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-silver/25 bg-[#07111f]/75 text-silver-light backdrop-blur-md"
        aria-label={paused ? 'Resume experience' : 'Pause experience'}
        aria-pressed={paused}
      >
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </div>
  )
}
