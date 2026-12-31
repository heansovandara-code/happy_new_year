import type { AudioAssetPaths } from '../types/experience'

const audioModules = import.meta.glob(
  '../assets/audio/*.{mp3,wav,ogg,MP3,WAV,OGG}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, string>

function findAsset(candidates: string[]): string | null {
  for (const name of candidates) {
    const match = Object.entries(audioModules).find(([path]) =>
      path.endsWith(`/${name}`),
    )
    if (match) return match[1]
  }
  return null
}

/**
 * Preferred files live in src/assets/audio.
 * Public fallbacks remain available if those assets are missing.
 * Missing files never crash the experience; synthesized audio is used instead.
 */
export const AUDIO_PATHS: AudioAssetPaths = {
  background:
    findAsset(['cinematic-background.mp3', 'cinematic-background.wav']) ??
    '/audio/background.mp3',
  countdown:
    findAsset(['countdown.mp3', 'countdown.wav']) ?? '/audio/countdown.wav',
  firework:
    findAsset(['fireworks.mp3', 'fireworks.wav']) ?? '/audio/firework.wav',
  chime: findAsset(['chime.wav', 'chime.mp3']) ?? '/audio/chime.wav',
}

export const AUDIO_DEFAULTS = {
  musicVolume: 0.62,
  sfxVolume: 0.42,
  fadeInMs: 1800,
  fadeOutMs: 900,
} as const
