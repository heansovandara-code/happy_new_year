import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'audio')
const SAMPLE_RATE = 22050

mkdirSync(outDir, { recursive: true })

function writeWav(filePath, samples) {
  const dataSize = samples.length * 2
  const buffer = Buffer.alloc(44 + dataSize)
  buffer.write('RIFF', 0)
  buffer.writeUInt32LE(36 + dataSize, 4)
  buffer.write('WAVE', 8)
  buffer.write('fmt ', 12)
  buffer.writeUInt32LE(16, 16)
  buffer.writeUInt16LE(1, 20)
  buffer.writeUInt16LE(1, 22)
  buffer.writeUInt32LE(SAMPLE_RATE, 24)
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28)
  buffer.writeUInt16LE(2, 32)
  buffer.writeUInt16LE(16, 34)
  buffer.write('data', 36)
  buffer.writeUInt32LE(dataSize, 40)

  for (let i = 0; i < samples.length; i += 1) {
    const clipped = Math.max(-1, Math.min(1, samples[i]))
    buffer.writeInt16LE(clipped < 0 ? clipped * 0x8000 : clipped * 0x7fff, 44 + i * 2)
  }

  writeFileSync(filePath, buffer)
}

function fadeLoop(samples, fadeSamples) {
  for (let i = 0; i < fadeSamples; i += 1) {
    const fade = i / fadeSamples
    samples[i] *= fade
    samples[samples.length - 1 - i] *= fade
  }
}

function backgroundTrack() {
  const duration = 24
  const length = SAMPLE_RATE * duration
  const samples = new Float32Array(length)
  const bells = [
    { t: 1.2, f: 659.25 },
    { t: 4.8, f: 523.25 },
    { t: 8.4, f: 783.99 },
    { t: 12.6, f: 587.33 },
    { t: 16.2, f: 698.46 },
    { t: 20.1, f: 523.25 },
  ]

  for (let i = 0; i < length; i += 1) {
    const t = i / SAMPLE_RATE
    const lfo = 0.72 + 0.28 * Math.sin(2 * Math.PI * 0.07 * t)
    let value =
      0.11 * Math.sin(2 * Math.PI * 110 * t) +
      0.07 * Math.sin(2 * Math.PI * 164.81 * t) +
      0.05 * Math.sin(2 * Math.PI * 220 * t) +
      0.03 * Math.sin(2 * Math.PI * 329.63 * t)
    value *= lfo

    for (const bell of bells) {
      const dt = t - bell.t
      if (dt >= 0 && dt < 2.4) {
        const env = Math.exp(-2.4 * dt)
        value +=
          env *
          0.08 *
          (Math.sin(2 * Math.PI * bell.f * dt) +
            0.25 * Math.sin(2 * Math.PI * bell.f * 2 * dt))
      }
    }

    samples[i] = value * 0.85
  }

  fadeLoop(samples, Math.floor(SAMPLE_RATE * 0.35))
  return samples
}

function countdownTick() {
  const length = Math.floor(SAMPLE_RATE * 0.22)
  const samples = new Float32Array(length)
  for (let i = 0; i < length; i += 1) {
    const t = i / SAMPLE_RATE
    const env = Math.exp(-14 * t)
    samples[i] = env * 0.45 * Math.sin(2 * Math.PI * 880 * t)
  }
  return samples
}

function fireworkBurst() {
  const length = Math.floor(SAMPLE_RATE * 0.7)
  const samples = new Float32Array(length)
  for (let i = 0; i < length; i += 1) {
    const t = i / SAMPLE_RATE
    const boom = Math.exp(-6 * t) * 0.55 * Math.sin(2 * Math.PI * (90 - t * 40) * t)
    const noise = (Math.random() * 2 - 1) * Math.exp(-8 * t) * 0.28
    samples[i] = boom + noise
  }
  return samples
}

function chime() {
  const length = Math.floor(SAMPLE_RATE * 1.1)
  const samples = new Float32Array(length)
  for (let i = 0; i < length; i += 1) {
    const t = i / SAMPLE_RATE
    const env = Math.exp(-2.8 * t)
    samples[i] =
      env *
      0.28 *
      (Math.sin(2 * Math.PI * 659.25 * t) + 0.6 * Math.sin(2 * Math.PI * 987.77 * t))
  }
  return samples
}

writeWav(join(outDir, 'background.wav'), backgroundTrack())
writeWav(join(outDir, 'countdown.wav'), countdownTick())
writeWav(join(outDir, 'firework.wav'), fireworkBurst())
writeWav(join(outDir, 'chime.wav'), chime())

console.log('Generated original audio in public/audio')
