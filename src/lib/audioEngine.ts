import { AUDIO_DEFAULTS, AUDIO_PATHS } from '../config/audio'

type SfxName = 'countdown' | 'firework' | 'chime'

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

async function fileExists(path: string): Promise<boolean> {
  try {
    const response = await fetch(path, { method: 'HEAD' })
    if (!response.ok) return false
    const type = response.headers.get('content-type') ?? ''
    return !type.includes('text/html')
  } catch {
    return false
  }
}

export class AudioEngine {
  private music: HTMLAudioElement | null = null
  private preloadAudio: HTMLAudioElement | null = null
  private sfx: Partial<Record<SfxName, HTMLAudioElement>> = {}
  private context: AudioContext | null = null
  private master: GainNode | null = null
  private musicGain: GainNode | null = null
  private musicSource: MediaElementAudioSourceNode | null = null
  private analyser: AnalyserNode | null = null
  private energyData: Uint8Array<ArrayBuffer> | null = null
  private padNodes: OscillatorNode[] = []
  private usingFallbackMusic = false
  private started = false
  private muted = false
  private volume: number = AUDIO_DEFAULTS.musicVolume
  private fadeFrame = 0
  private resetTimer = 0
  private lastEnergy = 0.32

  get isStarted() {
    return this.started
  }

  get isMuted() {
    return this.muted
  }

  get currentVolume() {
    return this.volume
  }

  preload() {
    if (this.preloadAudio) return
    this.preloadAudio = new Audio(AUDIO_PATHS.background)
    this.preloadAudio.preload = 'auto'
    this.preloadAudio.load()
  }

  async start() {
    window.clearTimeout(this.resetTimer)
    if (this.started) {
      await this.resume()
      this.fadeMusic(this.effectiveMusicVolume(), AUDIO_DEFAULTS.fadeInMs)
      return
    }

    this.started = true
    this.ensureContext()

    const hasMusicFile = await fileExists(AUDIO_PATHS.background)
    if (hasMusicFile) {
      if (!this.music) {
        this.music = this.preloadAudio ?? new Audio(AUDIO_PATHS.background)
        this.music.loop = true
        this.music.preload = 'auto'
      }
      this.preloadAudio = this.music
      this.music.volume = 0
      this.connectMusicGraph()
      await this.music.play().catch(() => {
        this.startFallbackMusic()
      })
    } else {
      this.startFallbackMusic()
    }

    await this.prepareSfx()
    this.fadeMusic(this.effectiveMusicVolume(), AUDIO_DEFAULTS.fadeInMs)
    this.playChime()
  }

  async resume() {
    if (this.context?.state === 'suspended') {
      await this.context.resume()
    }
    if (this.music && this.music.paused && this.started) {
      await this.music.play().catch(() => undefined)
    }
  }

  pause() {
    this.music?.pause()
    void this.context?.suspend()
  }

  getEnergy() {
    if (this.analyser && this.energyData) {
      this.analyser.getByteFrequencyData(this.energyData)
      let sum = 0
      const bins = Math.min(28, this.energyData.length)
      for (let i = 1; i < bins; i += 1) sum += this.energyData[i]
      this.lastEnergy = sum / ((bins - 1) * 255)
      return this.lastEnergy
    }
    if (this.usingFallbackMusic) {
      this.lastEnergy = 0.34 + 0.18 * (0.5 + 0.5 * Math.sin(performance.now() / 260))
      return this.lastEnergy
    }
    return this.lastEnergy
  }

  setMuted(muted: boolean) {
    this.muted = muted
    this.applyVolumes()
  }

  setVolume(volume: number) {
    this.volume = clamp(volume, 0, 1)
    this.applyVolumes()
  }

  playCountdown() {
    this.playSfx('countdown', 880, 0.16, 'sine')
  }

  playFirework() {
    this.playSfx('firework', 140, 0.28, 'triangle')
  }

  playChime() {
    this.playSfx('chime', 660, 0.22, 'sine')
  }

  highlight() {
    this.fadeMusic(this.effectiveMusicVolume() * 1.05, 1200)
  }

  fadeOut(duration: number = AUDIO_DEFAULTS.fadeOutMs) {
    this.fadeMusic(0, duration)
  }

  reset() {
    this.fadeOut()
    window.clearTimeout(this.resetTimer)
    this.resetTimer = window.setTimeout(() => {
      this.music?.pause()
      if (this.music) this.music.currentTime = 0
      this.stopFallbackMusic()
      this.started = false
    }, AUDIO_DEFAULTS.fadeOutMs)
  }

  private connectMusicGraph() {
    this.ensureContext()
    if (!this.music || !this.context || !this.master || this.musicSource) return
    try {
      this.musicSource = this.context.createMediaElementSource(this.music)
      this.analyser = this.context.createAnalyser()
      this.analyser.fftSize = 256
      this.analyser.smoothingTimeConstant = 0.72
      this.energyData = new Uint8Array(this.analyser.frequencyBinCount)
      this.musicSource.connect(this.analyser)
      this.analyser.connect(this.master)
    } catch {
      if (this.musicSource && this.master) {
        try {
          this.musicSource.connect(this.master)
        } catch {
          // default element output remains if the graph was never attached
        }
      }
      this.analyser = null
      this.energyData = null
    }
  }

  destroy() {
    cancelAnimationFrame(this.fadeFrame)
    window.clearTimeout(this.resetTimer)
    this.music?.pause()
    this.music = null
    this.preloadAudio = null
    this.musicSource = null
    this.analyser = null
    this.energyData = null
    this.stopFallbackMusic()
    void this.context?.close()
    this.context = null
    this.started = false
  }

  private async prepareSfx() {
    const entries: Array<[SfxName, string]> = [
      ['countdown', AUDIO_PATHS.countdown],
      ['firework', AUDIO_PATHS.firework],
      ['chime', AUDIO_PATHS.chime],
    ]

    await Promise.all(
      entries.map(async ([name, path]) => {
        if (await fileExists(path)) {
          const audio = new Audio(path)
          audio.preload = 'auto'
          this.sfx[name] = audio
        }
      }),
    )
  }

  private playSfx(
    name: SfxName,
    fallbackFreq: number,
    fallbackDuration: number,
    type: OscillatorType,
  ) {
    if (this.muted || !this.started) return
    const file = this.sfx[name]
    if (file) {
      const instance = file.cloneNode(true) as HTMLAudioElement
      instance.volume = AUDIO_DEFAULTS.sfxVolume * this.volume
      void instance.play().catch(() => undefined)
      return
    }
    this.playTone(fallbackFreq, fallbackDuration, type)
    if (name === 'firework') {
      this.playNoiseBurst()
    }
  }

  private effectiveMusicVolume() {
    return this.muted ? 0 : this.volume
  }

  private applyVolumes() {
    const next = this.effectiveMusicVolume()
    if (this.music) this.music.volume = next
    if (this.musicGain && this.context) {
      this.musicGain.gain.setTargetAtTime(next * 0.18, this.context.currentTime, 0.05)
    }
  }

  private fadeMusic(target: number, duration: number) {
    cancelAnimationFrame(this.fadeFrame)
    const start = this.music?.volume ?? (this.musicGain?.gain.value ?? 0) / 0.18
    const startedAt = performance.now()

    const tick = (now: number) => {
      const progress = clamp((now - startedAt) / duration, 0, 1)
      const value = start + (target - start) * progress
      if (this.music) this.music.volume = this.muted ? 0 : value
      if (this.musicGain && this.context) {
        this.musicGain.gain.setTargetAtTime(
          (this.muted ? 0 : value) * 0.18,
          this.context.currentTime,
          0.03,
        )
      }
      if (progress < 1) {
        this.fadeFrame = requestAnimationFrame(tick)
      }
    }

    this.fadeFrame = requestAnimationFrame(tick)
  }

  private ensureContext() {
    if (this.context) return
    const Context = window.AudioContext || window.webkitAudioContext
    this.context = new Context()
    this.master = this.context.createGain()
    this.master.gain.value = 1
    this.master.connect(this.context.destination)
    this.musicGain = this.context.createGain()
    this.musicGain.gain.value = 0
    this.musicGain.connect(this.master)
  }

  private startFallbackMusic() {
    this.ensureContext()
    if (!this.context || !this.musicGain || this.usingFallbackMusic) return
    this.usingFallbackMusic = true

    const freqs = [110, 164.81, 220, 329.63]
    this.padNodes = freqs.map((freq, index) => {
      const osc = this.context!.createOscillator()
      const gain = this.context!.createGain()
      osc.type = index % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.value = freq
      gain.gain.value = index === 0 ? 0.55 : 0.22
      osc.connect(gain)
      gain.connect(this.musicGain!)
      osc.start()
      return osc
    })
  }

  private stopFallbackMusic() {
    this.padNodes.forEach((node) => {
      try {
        node.stop()
      } catch {
        // already stopped
      }
      node.disconnect()
    })
    this.padNodes = []
    this.usingFallbackMusic = false
  }

  private playTone(frequency: number, duration: number, type: OscillatorType) {
    this.ensureContext()
    if (!this.context || !this.master) return
    const osc = this.context.createOscillator()
    const gain = this.context.createGain()
    osc.type = type
    osc.frequency.value = frequency
    gain.gain.value = AUDIO_DEFAULTS.sfxVolume * this.volume * 0.35
    gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + duration)
    osc.connect(gain)
    gain.connect(this.master)
    osc.start()
    osc.stop(this.context.currentTime + duration)
  }

  private playNoiseBurst() {
    this.ensureContext()
    if (!this.context || !this.master) return
    const length = Math.floor(this.context.sampleRate * 0.28)
    const buffer = this.context.createBuffer(1, length, this.context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length)
    }
    const source = this.context.createBufferSource()
    const filter = this.context.createBiquadFilter()
    const gain = this.context.createGain()
    source.buffer = buffer
    filter.type = 'bandpass'
    filter.frequency.value = 1400
    gain.gain.value = AUDIO_DEFAULTS.sfxVolume * this.volume * 0.28
    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.master)
    source.start()
  }
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext
  }
}
