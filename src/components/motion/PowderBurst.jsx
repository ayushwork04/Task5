import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/gsap.js'

const GRAINS = 760

/** Ground pistachio puffing out from the middle; the section's timeline sets --spread, 0 to 1. */
export default function PowderBurst() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    const grains = Array.from({ length: GRAINS }, () => {
      const angle = Math.random() * Math.PI * 2
      const reach = Math.sqrt(Math.random())
      return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, r: 1.5 + Math.random() ** 2 * 9, a: 0.18 + Math.random() * 0.5, drift: Math.random() * 6 }
    })
    const step = canvas.closest('.step')
    let frame = 0
    let color = ''
    let painted = 0

    const paint = (now) => {
      frame = requestAnimationFrame(paint)
      if (!step.classList.contains('is-visible')) return
      const spread = Number(canvas.style.getPropertyValue('--spread') || 1)
      if (painted % 30 === 0) color = getComputedStyle(canvas).color
      painted += 1
      const t = prefersReducedMotion() ? 3 : now / 1000
      const { clientWidth: w, clientHeight: h } = canvas
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      context.clearRect(0, 0, w, h)
      context.fillStyle = color
      grains.forEach((g) => {
        context.globalAlpha = g.a * Math.min(1, spread * 3)
        context.beginPath()
        context.arc(w * (0.5 + g.x * 0.26 * spread), h * (0.44 + g.y * 0.33 * spread) + Math.sin(t * 0.8 + g.drift) * 5, g.r, 0, 7)
        context.fill()
      })
    }

    const observer = new IntersectionObserver(([item]) => {
      cancelAnimationFrame(frame)
      frame = item.isIntersecting ? requestAnimationFrame(paint) : 0
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={ref} className="powder" aria-hidden="true" />
}
