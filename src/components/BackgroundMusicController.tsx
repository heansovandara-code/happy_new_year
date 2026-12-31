import { Volume2, VolumeX } from 'lucide-react'
import { useExperienceAudio } from '../hooks/useExperienceAudio'

export function BackgroundMusicController() {
  const { started, muted, volume, toggleMute, setVolume } = useExperienceAudio()

  if (!started) return null

  return (
    <div className="music-dock absolute bottom-[max(0.65rem,env(safe-area-inset-bottom))] left-[max(0.65rem,env(safe-area-inset-left))] z-30 flex items-center gap-1 rounded-full border border-silver/25 bg-[#07111f]/75 px-1.5 py-1 backdrop-blur-md sm:left-4 sm:gap-2 sm:px-2 sm:py-1.5">
      <button
        type="button"
        onClick={toggleMute}
        className="flex h-11 w-11 items-center justify-center rounded-full text-silver-light transition hover:bg-white/5"
        aria-label={muted ? 'Unmute music' : 'Mute music'}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      <label className="sr-only" htmlFor="music-volume">
        Music volume
      </label>
      <input
        id="music-volume"
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={muted ? 0 : volume}
        onChange={(event) => setVolume(Number(event.target.value))}
        className="music-volume mr-1.5 hidden h-1 w-14 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#DCE5F0] min-[380px]:block sm:mr-2 sm:w-24"
      />
    </div>
  )
}
