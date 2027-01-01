type Spark = {
  x: number
  y: number
  px: number
  py: number
  vx: number
  vy: number
  life: number
  maxLife: number
  size: number
  hue: number
  hueShift: number
  sat: number
  light: number
  drag: number
  gravity: number
  trail: boolean
  crackle: boolean
  glitter: boolean
}

type Rocket = {
  x: number
  y: number
  px: number
  py: number
  vx: number
  vy: number
  targetY: number
  pattern: number
  palette: Palette
}

type Flash = {
  x: number
  y: number
  life: number
  maxLife: number
  radius: number
  hue: number
  sat: number
}

type Palette = {
  hue: number
  sat: number
  light: number
  hueShift: number
  accentHue: number
  accentSat: number
}

const PALETTES: Palette[] = [
  { hue: 46, sat: 98, light: 74, hueShift: -14, accentHue: 18, accentSat: 94 },
  { hue: 2, sat: 96, light: 68, hueShift: 8, accentHue: 42, accentSat: 92 },
  { hue: 128, sat: 88, light: 66, hueShift: -8, accentHue: 52, accentSat: 90 },
  { hue: 212, sat: 94, light: 70, hueShift: 8, accentHue: 188, accentSat: 86 },
  { hue: 284, sat: 86, light: 72, hueShift: 10, accentHue: 322, accentSat: 88 },
  { hue: 328, sat: 92, light: 72, hueShift: -8, accentHue: 48, accentSat: 92 },
  { hue: 24, sat: 98, light: 68, hueShift: -10, accentHue: 6, accentSat: 92 },
  { hue: 174, sat: 90, light: 70, hueShift: 8, accentHue: 198, accentSat: 84 },
  { hue: 50, sat: 55, light: 88, hueShift: -6, accentHue: 42, accentSat: 78 },
]

const PATTERN_COUNT = 6

function pickPalette() {
  if (Math.random() > 0.86) return PALETTES[PALETTES.length - 1]
  return PALETTES[Math.floor(Math.random() * (PALETTES.length - 1))]
}

function starHue(spark: Spark) {
  const age = 1 - Math.max(0, spark.life / spark.maxLife)
  return spark.hue + spark.hueShift * age
}

function starLight(spark: Spark, fade: number) {
  const ember = fade < 0.22 ? fade / 0.22 : 1
  return Math.min(98, spark.light + fade * 18) * (0.62 + ember * 0.38)
}

export class FireworksShow {
  private sparks: Spark[] = []
  private rockets: Rocket[] = []
  private flashes: Flash[] = []
  private launchTimer = 0
  private width = 0
  private height = 0
  private maxSparks: number
  private intensity: number

  constructor(intensity = 1) {
    this.intensity = intensity
    this.maxSparks = intensity > 0.8 ? 860 : 420
  }

  resize(width: number, height: number) {
    this.width = width
    this.height = height
    this.maxSparks = width < 640 ? 640 : 1280
  }

  update(delta: number, energy = 0.35) {
    const dt = delta / 16.67
    const beat = 0.72 + Math.min(0.7, energy) * 0.9
    this.launchTimer -= delta * beat

    if (this.launchTimer <= 0 && this.rockets.length < 9) {
      this.launch()
      if (Math.random() > 0.42 - energy * 0.18) this.launch()
      if (this.intensity > 1.3 && Math.random() > 0.55) this.launch()
      this.launchTimer =
        (this.width < 640 ? 320 : 190) / this.intensity + Math.random() * 130
    }

    this.rockets = this.rockets.filter((rocket) => {
      rocket.px = rocket.x
      rocket.py = rocket.y
      rocket.x += rocket.vx * dt
      rocket.y += rocket.vy * dt
      rocket.vy += 0.02 * dt
      this.pushSpark({
        x: rocket.x + (Math.random() - 0.5) * 1.4,
        y: rocket.y,
        px: rocket.x,
        py: rocket.y + 10,
        vx: (Math.random() - 0.5) * 0.35,
        vy: 0.45 + Math.random() * 0.7,
        life: 16 + Math.random() * 8,
        maxLife: 24,
        size: 1.15 + Math.random() * 0.7,
        hue: 34 + Math.random() * 16,
        hueShift: -12,
        sat: 88,
        light: 72,
        drag: 0.98,
        gravity: 0.03,
        trail: true,
        crackle: false,
        glitter: false,
      })

      if (rocket.y <= rocket.targetY || rocket.vy >= 0) {
        this.explode(rocket.x, rocket.y, rocket.palette, rocket.pattern)
        return false
      }
      return rocket.y > -20
    })

    const born: Spark[] = []
    this.sparks = this.sparks.filter((spark) => {
      spark.px = spark.x
      spark.py = spark.y
      spark.x += spark.vx * dt
      spark.y += spark.vy * dt
      spark.vy += spark.gravity * dt
      spark.vx *= spark.drag
      spark.vy *= spark.drag
      spark.life -= dt

      if (spark.crackle && spark.life < spark.maxLife * 0.42 && spark.life + dt >= spark.maxLife * 0.42) {
        this.spawnCrackle(spark, born)
      }

      if (spark.glitter && Math.random() > 0.72) {
        spark.light = 70 + Math.random() * 28
      }

      return spark.life > 0
    })

    for (const spark of born) this.pushSpark(spark)

    if (this.sparks.length > this.maxSparks) {
      this.sparks.splice(0, this.sparks.length - this.maxSparks)
    }

    this.flashes = this.flashes.filter((flash) => {
      flash.life -= dt
      flash.radius += 3.1 * dt
      return flash.life > 0
    })
  }

  draw(context: CanvasRenderingContext2D) {
    context.save()
    context.lineCap = 'round'
    context.globalCompositeOperation = 'lighter'

    for (const flash of this.flashes) {
      const fade = Math.max(0, flash.life / flash.maxLife)
      const gradient = context.createRadialGradient(
        flash.x,
        flash.y,
        0,
        flash.x,
        flash.y,
        flash.radius,
      )
      gradient.addColorStop(0, `rgba(255, 252, 245, ${0.72 * fade})`)
      gradient.addColorStop(0.22, `hsla(${flash.hue}, ${flash.sat}%, 72%, ${0.38 * fade})`)
      gradient.addColorStop(1, `hsla(${flash.hue}, ${flash.sat}%, 50%, 0)`)
      context.fillStyle = gradient
      context.beginPath()
      context.arc(flash.x, flash.y, flash.radius, 0, Math.PI * 2)
      context.fill()
    }

    for (const rocket of this.rockets) {
      context.beginPath()
      context.strokeStyle = 'hsla(42, 90%, 86%, 0.9)'
      context.lineWidth = 1.8
      context.moveTo(rocket.px, rocket.py)
      context.lineTo(rocket.x, rocket.y)
      context.stroke()

      context.beginPath()
      context.fillStyle = 'rgba(255, 248, 230, 0.95)'
      context.arc(rocket.x, rocket.y, 2.1, 0, Math.PI * 2)
      context.fill()
    }

    context.globalCompositeOperation = 'source-over'

    for (const spark of this.sparks) {
      const fade = Math.max(0, spark.life / spark.maxLife)
      const hue = starHue(spark)
      const light = starLight(spark, fade)
      const alpha = spark.glitter ? fade * (0.45 + Math.random() * 0.55) : fade
      const trailWidth = spark.size * (spark.trail ? 0.62 + fade * 0.95 : 0.4 + fade * 0.6)
      const trailScale = spark.trail ? 7.5 : 3.2
      const tailX = spark.x - spark.vx * trailScale
      const tailY = spark.y - spark.vy * trailScale
      const trail = context.createLinearGradient(tailX, tailY, spark.x, spark.y)
      trail.addColorStop(0, `hsla(${hue}, ${spark.sat}%, ${light}%, 0)`)
      trail.addColorStop(0.55, `hsla(${hue}, ${spark.sat}%, ${light}%, ${alpha * 0.45})`)
      trail.addColorStop(1, `hsla(${hue}, ${spark.sat}%, ${Math.min(86, light + 4)}%, ${alpha})`)

      context.beginPath()
      context.strokeStyle = trail
      context.lineWidth = trailWidth
      context.moveTo(tailX, tailY)
      context.lineTo(spark.x, spark.y)
      context.stroke()

      context.globalCompositeOperation = 'lighter'
      context.beginPath()
      context.fillStyle = `hsla(${hue}, ${spark.sat}%, ${Math.min(92, light + 2)}%, ${alpha * 0.28})`
      context.arc(spark.x, spark.y, spark.size * (1.15 + fade * 0.7), 0, Math.PI * 2)
      context.fill()

      context.globalCompositeOperation = 'source-over'
      context.beginPath()
      context.fillStyle = `hsla(${hue}, ${spark.sat}%, ${Math.min(88, light + 6)}%, ${alpha})`
      context.arc(spark.x, spark.y, spark.size * (0.42 + fade * 0.46), 0, Math.PI * 2)
      context.fill()

      if (fade > 0.62) {
        context.beginPath()
        context.fillStyle = `rgba(255, 255, 255, ${0.22 * fade})`
        context.arc(spark.x, spark.y, spark.size * 0.16, 0, Math.PI * 2)
        context.fill()
      }
    }

    context.restore()
  }

  burst(count = 3) {
    for (let i = 0; i < count; i += 1) {
      const x = this.width * (0.16 + Math.random() * 0.68)
      const y = this.height * (0.14 + Math.random() * 0.32)
      this.explode(x, y, pickPalette(), i % PATTERN_COUNT)
    }
  }

  private launch() {
    if (this.width === 0 || this.height === 0) return
    const palette = pickPalette()
    const x = this.width * (0.1 + Math.random() * 0.8)
    const y = this.height + 8
    this.rockets.push({
      x,
      y,
      px: x,
      py: y,
      vx: (Math.random() - 0.5) * 1.25,
      vy: -(9.1 + Math.random() * 3.4),
      targetY: this.height * (0.1 + Math.random() * 0.3),
      pattern: Math.floor(Math.random() * PATTERN_COUNT),
      palette,
    })
  }

  private explode(x: number, y: number, palette: Palette, pattern: number) {
    this.flashes.push({
      x,
      y,
      life: 18,
      maxLife: 18,
      radius: this.width < 640 ? 34 : 52,
      hue: palette.hue,
      sat: palette.sat,
    })

    const sizeScale = 0.82 + Math.random() * 0.85
    const mobile = this.width < 640
    const base = Math.round((mobile ? 72 : 128) * sizeScale)
    const willow = pattern === 3
    const palm = pattern === 4
    const ring = pattern === 2
    const chrys = pattern === 1
    const crackle = pattern === 5
    const count = palm
      ? mobile ? 10 : 14
      : ring
        ? base + 10
        : chrys
          ? base + 26
          : willow
            ? base + 16
            : crackle
              ? base + 8
              : base
    const speedBoost = (palm ? 1.7 : ring ? 1.22 : willow ? 0.92 : chrys ? 1.18 : 1.32) * sizeScale

    for (let i = 0; i < count; i += 1) {
      const angle = ring || chrys
        ? (Math.PI * 2 * i) / count
        : palm
          ? -Math.PI / 2 + (i - count / 2) * 0.16 + (Math.random() - 0.5) * 0.08
          : (Math.PI * 2 * i) / count + Math.random() * 0.22
      const speed = palm
        ? (4.4 + Math.random() * 2.4) * speedBoost
        : (3.4 + Math.random() * (ring ? 1.6 : 6.6)) * speedBoost
      const vx = Math.cos(angle) * speed * (palm ? 0.42 : 1)
      const vy = willow
        ? Math.sin(angle) * speed * 0.38 + 0.7
        : palm
          ? Math.sin(angle) * speed
          : Math.sin(angle) * speed
      const useAccent = Math.random() > 0.72
      this.pushSpark({
        x,
        y,
        px: x,
        py: y,
        vx,
        vy,
        life: (willow || palm ? 78 : 50) + Math.random() * 36,
        maxLife: willow || palm ? 118 : 88,
        size: palm ? 2.4 + Math.random() * 1.4 : 1.35 + Math.random() * 1.9,
        hue: useAccent ? palette.accentHue : palette.hue + (Math.random() * 12 - 6),
        hueShift: palette.hueShift,
        sat: useAccent ? palette.accentSat : palette.sat,
        light: palette.light + Math.random() * 10,
        drag: willow ? 0.978 : palm ? 0.986 : 0.982,
        gravity: willow ? 0.034 : palm ? 0.046 : 0.03,
        trail: willow || chrys || palm,
        crackle: crackle && i % 3 === 0,
        glitter: willow || crackle || Math.random() > 0.86,
      })
    }

    const pistil = Math.round((mobile ? 16 : 26) * sizeScale)
    for (let i = 0; i < pistil; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const speed = 0.6 + Math.random() * 2.1
      this.pushSpark({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 28 + Math.random() * 18,
        maxLife: 48,
        size: 1.1 + Math.random() * 0.8,
        hue: palette.accentHue,
        hueShift: -8,
        sat: palette.accentSat,
        light: 86,
        drag: 0.97,
        gravity: 0.018,
        trail: true,
        crackle: false,
        glitter: true,
      })
    }
  }

  private spawnCrackle(spark: Spark, born: Spark[]) {
    const bits = this.width < 640 ? 4 : 6
    for (let i = 0; i < bits; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const speed = 0.8 + Math.random() * 2.4
      born.push({
        x: spark.x,
        y: spark.y,
        px: spark.x,
        py: spark.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 10 + Math.random() * 10,
        maxLife: 20,
        size: 0.8 + Math.random() * 0.7,
        hue: spark.hue + 18,
        hueShift: -20,
        sat: 70,
        light: 92,
        drag: 0.96,
        gravity: 0.02,
        trail: false,
        crackle: false,
        glitter: true,
      })
    }
  }

  private pushSpark(spark: Spark) {
    if (this.sparks.length >= this.maxSparks) {
      this.sparks.shift()
    }
    this.sparks.push(spark)
  }
}
