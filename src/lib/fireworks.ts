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
  sat: number
  light: number
  trail: boolean
}

type Rocket = {
  x: number
  y: number
  px: number
  py: number
  vx: number
  vy: number
  targetY: number
  hue: number
  pattern: number
}

type Flash = {
  x: number
  y: number
  life: number
  maxLife: number
  radius: number
}

const SILVER_HUES = [208, 214, 200, 220, 196, 42]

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
    this.maxSparks = intensity > 0.8 ? 720 : 360
  }

  resize(width: number, height: number) {
    this.width = width
    this.height = height
    this.maxSparks = width < 640 ? 460 : 920
  }

  update(delta: number, energy = 0.35) {
    const dt = delta / 16.67
    const beat = 0.72 + Math.min(0.7, energy) * 0.9
    this.launchTimer -= delta * beat

    if (this.launchTimer <= 0 && this.rockets.length < 8) {
      this.launch()
      if (this.intensity > 1 && Math.random() > 0.35 - energy * 0.2) this.launch()
      this.launchTimer =
        (this.width < 640 ? 340 : 210) / this.intensity + Math.random() * 140
    }

    this.rockets = this.rockets.filter((rocket) => {
      rocket.px = rocket.x
      rocket.py = rocket.y
      rocket.x += rocket.vx * dt
      rocket.y += rocket.vy * dt
      rocket.vy += 0.018 * dt
      this.pushSpark({
        x: rocket.x,
        y: rocket.y,
        px: rocket.x,
        py: rocket.y + 8,
        vx: (Math.random() - 0.5) * 0.25,
        vy: 0.35 + Math.random() * 0.45,
        life: 18,
        maxLife: 18,
        size: 1.4,
        hue: rocket.hue,
        sat: 16,
        light: 90,
        trail: true,
      })

      if (rocket.y <= rocket.targetY || rocket.vy >= 0) {
        this.explode(rocket.x, rocket.y, rocket.hue, rocket.pattern)
        return false
      }
      return rocket.y > -20
    })

    this.sparks = this.sparks.filter((spark) => {
      spark.px = spark.x
      spark.py = spark.y
      spark.x += spark.vx * dt
      spark.y += spark.vy * dt
      spark.vy += (spark.trail ? 0.01 : 0.028) * dt
      spark.vx *= 0.985
      spark.vy *= 0.985
      spark.life -= dt
      return spark.life > 0
    })

    if (this.sparks.length > this.maxSparks) {
      this.sparks.splice(0, this.sparks.length - this.maxSparks)
    }

    this.flashes = this.flashes.filter((flash) => {
      flash.life -= dt
      flash.radius += 2.4 * dt
      return flash.life > 0
    })
  }

  draw(context: CanvasRenderingContext2D) {
    context.save()
    context.globalCompositeOperation = 'lighter'
    context.lineCap = 'round'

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
      gradient.addColorStop(0, `rgba(255, 255, 255, ${0.55 * fade})`)
      gradient.addColorStop(0.35, `rgba(186, 214, 255, ${0.22 * fade})`)
      gradient.addColorStop(1, 'rgba(126, 176, 235, 0)')
      context.fillStyle = gradient
      context.beginPath()
      context.arc(flash.x, flash.y, flash.radius, 0, Math.PI * 2)
      context.fill()
    }

    for (const rocket of this.rockets) {
      context.beginPath()
      context.strokeStyle = `hsla(${rocket.hue}, 18%, 92%, 0.85)`
      context.lineWidth = 1.6
      context.moveTo(rocket.px, rocket.py)
      context.lineTo(rocket.x, rocket.y)
      context.stroke()
    }

    for (const spark of this.sparks) {
      const fade = Math.max(0, spark.life / spark.maxLife)
      context.beginPath()
      context.strokeStyle = `hsla(${spark.hue}, ${spark.sat}%, ${spark.light}%, ${fade})`
      context.lineWidth = spark.size * (0.45 + fade * 0.7)
      context.moveTo(spark.px, spark.py)
      context.lineTo(spark.x, spark.y)
      context.stroke()

      if (!spark.trail) {
        context.beginPath()
        context.fillStyle = `hsla(${spark.hue}, ${spark.sat}%, ${Math.min(98, spark.light + 6)}%, ${fade})`
        context.arc(spark.x, spark.y, spark.size * 0.45 * fade, 0, Math.PI * 2)
        context.fill()
      }
    }

    context.restore()
  }

  burst(count = 3) {
    for (let i = 0; i < count; i += 1) {
      const x = this.width * (0.18 + Math.random() * 0.64)
      const y = this.height * (0.16 + Math.random() * 0.3)
      this.explode(x, y, SILVER_HUES[i % SILVER_HUES.length], i % 4)
    }
  }

  private launch() {
    if (this.width === 0 || this.height === 0) return
    const x = this.width * (0.12 + Math.random() * 0.76)
    const y = this.height + 8
    this.rockets.push({
      x,
      y,
      px: x,
      py: y,
      vx: (Math.random() - 0.5) * 1.15,
      vy: -(8.8 + Math.random() * 3.1),
      targetY: this.height * (0.12 + Math.random() * 0.28),
      hue: SILVER_HUES[Math.floor(Math.random() * SILVER_HUES.length)],
      pattern: Math.floor(Math.random() * 4),
    })
  }

  private explode(x: number, y: number, hue: number, pattern: number) {
    this.flashes.push({
      x,
      y,
      life: 16,
      maxLife: 16,
      radius: this.width < 640 ? 28 : 42,
    })

    const sizeScale = 0.78 + Math.random() * 0.9
    const base = Math.round((this.width < 640 ? 62 : 104) * sizeScale)
    const willow = pattern === 3
    const count = pattern === 1 ? base + 28 : pattern === 2 ? base - 6 : willow ? base + 18 : base
    const speedBoost = (pattern === 2 ? 1.55 : willow ? 0.95 : 1.28) * sizeScale

    for (let i = 0; i < count; i += 1) {
      const angle =
        pattern === 1
          ? (Math.PI * 2 * i) / count
          : (Math.PI * 2 * i) / count + Math.random() * 0.28
      const speed = (3.1 + Math.random() * 5.6) * speedBoost
      const vx = Math.cos(angle) * speed
      const vy = willow
        ? Math.sin(angle) * speed * 0.42 + 1.1
        : pattern === 2
          ? Math.sin(angle) * speed * 0.55 + 0.8
          : Math.sin(angle) * speed
      this.pushSpark({
        x,
        y,
        px: x,
        py: y,
        vx,
        vy,
        life: (willow ? 70 : 52) + Math.random() * 34,
        maxLife: willow ? 110 : 86,
        size: 1.2 + Math.random() * 1.6,
        hue: hue + (Math.random() * 10 - 5),
        sat: hue < 80 ? 28 + Math.random() * 18 : 8 + Math.random() * 16,
        light: 82 + Math.random() * 16,
        trail: willow,
      })
    }

    for (let i = 0; i < 22; i += 1) {
      this.pushSpark({
        x,
        y,
        px: x,
        py: y,
        vx: (Math.random() - 0.5) * 1.6,
        vy: (Math.random() - 0.5) * 1.6,
        life: 20 + Math.random() * 16,
        maxLife: 36,
        size: 1,
        hue: 210,
        sat: 14,
        light: 96,
        trail: true,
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
