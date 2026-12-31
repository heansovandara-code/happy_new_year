export type SceneId =
  | 'opening'
  | 'countdown'
  | 'memories'
  | 'reveal'
  | 'message'
  | 'finale'
  | 'closing'

export type TeamPhoto = {
  id: string
  src: string | null
  alt: string
  caption?: string
}

export type AudioAssetPaths = {
  background: string
  countdown: string
  firework: string
  chime: string
}
