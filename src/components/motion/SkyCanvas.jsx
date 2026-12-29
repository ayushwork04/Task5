import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/gsap.js'

const COUNTS = { dust: 46, rain: 70, glow: 14, storm: 26, snow: 90 }

function makeParticles(kind) {
  return Array.from({ length: COUNTS[kind] }, () => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.3 + Math.random() * 0.7,
    phase: Math.random() * Math.PI * 2,
  }))
}

function makeBolt(w, h) {
  const points = [[w * (0.5 + Math.random() * 0.12), -10]]
  while (points.at(-1)[1] < h * 0.62) {
    const [x, y] = points.at(-1)
    points.push([x + (Math.random() - 0.42) * w * 0.05, y + h * (0.03 + Math.random() * 0.06)])
  }
  return points
}

const PAINT = {
  dust(c, p, w, h, t) {
    c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 0.7 + p.phase))
    c.beginPath()
    c.arc(((p.x + t * 0.006 * p.z) % 1) * w, ((p.y + 1 - ((t * 0.012 * p.z) % 1)) % 1) * h, 1 + p.z * 1.8, 0, 7)
    c.fill()
  },
  rain(c, p, w, h, t) {
    const y = ((p.y + t * (0.5 + p.z * 0.7)) % 1.1) * h - 40
    const x = p.x * w * 1.1 - y * 0.12
    c.globalAlpha = 0.16 + p.z * 0.26
    c.lineWidth = p.z * 1.6
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x - 5 * p.z, y + 42 * p.z)
    c.stroke()
  },
  glow(c, p, w, h, t) {
    const r = (0.03 + p.z * 0.06) * w
    c.globalAlpha = 0.05 + 0.07 * Math.abs(Math.sin(t * 0.4 + p.phase))
    c.beginPath()
    c.arc(p.x * w + Math.sin(t * 0.2 + p.phase) * 30, p.y * h, r, 0, 7)
    c.fill()
  },
  storm(c, p, w, h, t) {
    PAINT.rain(c, p, w, h, t * 1.3)
  },
  snow(c, p, w, h, t) {
    const y = ((p.y + t * 0.05 * (0.5 + p.z)) % 1.05) * h - 10
    c.globalAlpha = 0.45 + p.z * 0.5
    c.beginPath()
    c.arc(((p.x + Math.sin(t * 0.5 + p.phase) * 0.012 + 1) % 1) * w, y, 1 + p.z * 3.4, 0, 7)
    c.fill()
  },
}

/** Ambient weather behind a scene. It only runs while the canvas is on screen. */
export default function SkyCanvas({ kind }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    const particles = makeParticles(kind)
    const slide = canvas.closest('.slide')
    const still = prefersReducedMotion()
    let frame = 0
    let bolt = null
    let nextBolt = 0.55
    let began = 0
    let color = ''
    let painted = 0

    const paint = (now) => {
      frame = 0
      if (!slide.classList.contains('is-visible')) {
        began = 0
        nextBolt = 0.55
        frame = still ? 0 : requestAnimationFrame(paint)
        return
      }
      began ||= now
      const t = still ? 4 : (now - began) / 1000 + 4
      const { clientWidth: w, clientHeight: h } = canvas
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      // Reading a style is costly mid-scroll, so the theme colour is looked up twice a second.
      if (painted % 30 === 0) color = getComputedStyle(canvas).color
      painted += 1
      context.clearRect(0, 0, w, h)
      context.fillStyle = color
      context.strokeStyle = color
      particles.forEach((p) => PAINT[kind](context, p, w, h, t))

      if (kind === 'storm' && !still) {
        if (t - 4 > nextBolt) {
          bolt = { points: makeBolt(w, h), at: t }
          nextBolt = t - 4 + 3.4 + Math.random() * 3
        }
        const age = bolt ? t - bolt.at : 1
        if (age < 0.5) {
          const power = (1 - age / 0.5) * (Math.sin(age * 60) > -0.4 ? 1 : 0.35)
          context.globalAlpha = power * 0.2
          context.fillRect(0, 0, w, h)
          context.shadowColor = color
          context.shadowBlur = 24
          context.globalAlpha = power
          context.lineWidth = 3
          context.beginPath()
          bolt.points.forEach(([x, y], i) => (i ? context.lineTo(x, y) : context.moveTo(x, y)))
          context.stroke()
          context.shadowBlur = 0
        }
      }
      if (!still) frame = requestAnimationFrame(paint)
    }

    const observer = new IntersectionObserver(([item]) => {
      if (item.isIntersecting && !frame) frame = requestAnimationFrame(paint)
      if (!item.isIntersecting) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [kind])

  return <canvas ref={ref} className={`sky sky-${kind}`} aria-hidden="true" />
}
