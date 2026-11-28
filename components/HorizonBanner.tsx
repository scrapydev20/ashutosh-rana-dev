'use client'

import { useEffect, useRef } from 'react'

const H = 200

interface Star {
  x: number
  y: number
  r: number
  baseAlpha: number
  phase: number
  speed: number
  color: string
}

const TRAILS = [
  { offset: -0.44, color: 'rgba(244, 63, 94, 0.42)', width: 1.8 },
  { offset: -0.34, color: 'rgba(244, 63, 94, 0.65)', width: 2.2 },
  { offset: -0.25, color: 'rgba(245, 158, 11, 0.35)', width: 1.2 },
  { offset: -0.14, color: 'rgba(45, 212, 191, 0.55)', width: 1.6 },
  { offset: 0.0, color: 'rgba(45, 212, 191, 0.72)', width: 1.5 },
  { offset: 0.14, color: 'rgba(45, 212, 191, 0.42)', width: 1.4 },
  { offset: 0.26, color: 'rgba(244, 63, 94, 0.62)', width: 2.1 },
  { offset: 0.37, color: 'rgba(244, 63, 94, 0.40)', width: 1.7 },
  { offset: 0.48, color: 'rgba(244, 63, 94, 0.24)', width: 1.2 },
]

/** Night sky (dark theme) or hazy daylight (light theme), pine silhouettes
 *  and light trails converging on the horizon. Decorative only; draws a
 *  single still frame when motion is reduced, and redraws on theme change. */
export default function HorizonBanner() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars: Star[] = []
    let width = 0
    let frame = 0
    let light = !document.documentElement.classList.contains('dark')

    /** One row of pines either side of the road. `shift` and `scale` give a
     *  second, offset row for the hazy back layer in daylight. */
    const trees = (horizonY: number, fill: string | CanvasGradient, shift = 0, scale = 1) => {
      ctx.fillStyle = fill
      const tree = (x: number, h: number, w: number) => {
        ctx.beginPath()
        ctx.moveTo(x, horizonY + 12)
        ctx.lineTo(x + w * 0.5, horizonY - h * scale)
        ctx.lineTo(x + w, horizonY + 12)
        ctx.closePath()
        ctx.fill()
      }
      const leftEnd = width * 0.44
      for (let x = -10 + shift; x < leftEnd; x += 14) {
        const d = Math.max(0, x / leftEnd)
        tree(x, (1 - d * 0.78) * 62 + ((x * 17) % 16), 10 + (1 - d) * 9)
      }
      const rightStart = width * 0.56
      for (let x = rightStart + shift; x < width + 10; x += 14) {
        const d = (x - rightStart) / (width - rightStart)
        tree(x, (0.22 + d * 0.78) * 62 + ((x * 13) % 16), 10 + d * 9)
      }
    }

    const trails = (vpX: number, horizonY: number, w: number, time: number, alpha: number) => {
      ctx.save()
      ctx.lineCap = 'round'
      ctx.globalAlpha = alpha
      const pulse = 0.88 + Math.sin(time * 0.0015) * 0.12
      for (const t of TRAILS) {
        const endX = vpX + w * t.offset
        const grad = ctx.createLinearGradient(vpX, horizonY, endX, H)
        grad.addColorStop(0, 'rgba(45, 212, 191, 0.05)')
        grad.addColorStop(0.25, t.color)
        grad.addColorStop(1, 'rgba(45, 212, 191, 0)')
        ctx.strokeStyle = grad
        ctx.lineWidth = t.width * pulse
        ctx.beginPath()
        ctx.moveTo(vpX, horizonY)
        ctx.quadraticCurveTo(vpX + w * t.offset * 0.28, horizonY + (H - horizonY) * 0.42, endX, H + 10)
        ctx.stroke()
      }
      ctx.restore()
    }

    const drawDay = (time: number) => {
      const w = width
      const vpX = w * 0.5
      const horizonY = H * 0.62

      const sky = ctx.createLinearGradient(0, 0, 0, horizonY + 12)
      sky.addColorStop(0, '#CFE6F1')
      sky.addColorStop(1, '#E6F1F3')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, H)

      // Cyan haze either side, warm sun glow on the horizon.
      for (const [cx, r] of [
        [vpX - w * 0.2, w * 0.22],
        [vpX + w * 0.2, w * 0.22],
      ]) {
        const haze = ctx.createRadialGradient(cx, horizonY * 0.35, 4, cx, horizonY * 0.35, r)
        haze.addColorStop(0, 'rgba(160, 228, 236, 0.55)')
        haze.addColorStop(1, 'rgba(160, 228, 236, 0)')
        ctx.fillStyle = haze
        ctx.fillRect(0, 0, w, H)
      }
      const sun = ctx.createRadialGradient(vpX, horizonY, 4, vpX, horizonY, w * 0.3)
      sun.addColorStop(0, 'rgba(252, 240, 185, 0.95)')
      sun.addColorStop(0.4, 'rgba(244, 238, 200, 0.5)')
      sun.addColorStop(1, 'rgba(244, 238, 200, 0)')
      ctx.fillStyle = sun
      ctx.fillRect(0, 0, w, H)

      // Hazy back row, then darker front row fading to mist at the base.
      trees(horizonY, 'rgba(168, 190, 198, 0.55)', 7, 0.8)
      const front = ctx.createLinearGradient(0, horizonY - 60, 0, horizonY + 12)
      front.addColorStop(0, '#2B4652')
      front.addColorStop(0.55, '#5F7A84')
      front.addColorStop(1, '#B4C5CB')
      trees(horizonY, front)

      ctx.fillStyle = '#F2F5F7'
      ctx.fillRect(0, horizonY + 12, w, H)

      trails(vpX, horizonY, w, time, 0.6)
    }

    const draw = (time: number) => {
      if (light) return drawDay(time)
      const w = width
      const vpX = w * 0.5
      const horizonY = H * 0.62

      const sky = ctx.createLinearGradient(0, 0, 0, H)
      sky.addColorStop(0, '#06080D')
      sky.addColorStop(0.58, '#0B121D')
      sky.addColorStop(1, '#090C12')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, H)

      const nx = vpX - w * 0.06
      const ny = horizonY * 0.45
      const nebula = ctx.createRadialGradient(nx, ny, 5, nx, ny, w * 0.28)
      nebula.addColorStop(0, 'rgba(244, 63, 94, 0.16)')
      nebula.addColorStop(0.55, 'rgba(244, 63, 94, 0.05)')
      nebula.addColorStop(1, 'rgba(9, 12, 18, 0)')
      ctx.fillStyle = nebula
      ctx.fillRect(0, 0, w, H)

      const glow = ctx.createRadialGradient(vpX, horizonY, 4, vpX, horizonY, w * 0.34)
      glow.addColorStop(0, 'rgba(45, 212, 191, 0.24)')
      glow.addColorStop(0.45, 'rgba(45, 212, 191, 0.07)')
      glow.addColorStop(1, 'rgba(9, 12, 18, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, H)

      for (const s of stars) {
        const a = s.baseAlpha + Math.sin(time * s.speed + s.phase) * 0.22
        ctx.globalAlpha = Math.max(0.08, Math.min(0.9, a))
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      trees(horizonY, '#070A10')
      trails(vpX, horizonY, w, time, 1)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.getBoundingClientRect().width || window.innerWidth
      canvas.width = width * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(130, Math.floor(width * 0.1))
      stars = Array.from({ length: count }, () => {
        const roll = Math.random()
        return {
          x: Math.random() * width,
          y: Math.random() * (H * 0.68),
          r: Math.random() * 1.25 + 0.35,
          baseAlpha: Math.random() * 0.55 + 0.2,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.012 + 0.004,
          color: roll > 0.84 ? '#2DD4BF' : roll > 0.72 ? '#F43F5E' : '#E6EDF3',
        }
      })
      if (still) draw(0)
    }

    const loop = (time: number) => {
      draw(time)
      frame = requestAnimationFrame(loop)
    }

    // Follow the theme toggle (it flips the `dark` class on <html>).
    const observer = new MutationObserver(() => {
      light = !document.documentElement.classList.contains('dark')
      if (still) draw(0)
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    resize()
    window.addEventListener('resize', resize)
    if (!still) frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="horizon-banner" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  )
}
