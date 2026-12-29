import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap.js'

/**
 * Smooths discrete mouse-wheel notches via frame-rate-independent interpolation
 * on GSAP's ticker, keeping ScrollTrigger animations fluid.
 */
export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}

  let target = window.scrollY
  let current = window.scrollY
  let animating = false
  let lastWheelAt = 0

  const maxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  const lineHeight = () => {
    const size = parseFloat(getComputedStyle(document.documentElement).fontSize)
    return Number.isFinite(size) ? size : 16
  }

  const normalizeDelta = (event) => {
    if (event.deltaMode === 1) return event.deltaY * lineHeight() * 1.5
    if (event.deltaMode === 2) return event.deltaY * window.innerHeight
    return event.deltaY
  }

  const hasScrollableAncestor = (node) => {
    let el = node instanceof Element ? node : null
    while (el && el !== document.body && el !== document.documentElement) {
      if (el.tagName === 'DIALOG') return true
      const { overflowY } = getComputedStyle(el)
      if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
        return true
      }
      el = el.parentElement
    }
    return false
  }

  const tick = (_, deltaTime) => {
    if (!animating) return
    const dt = Math.min(deltaTime, 64) / 1000
    const alpha = 1 - Math.exp(-10 * dt)
    current += (target - current) * alpha

    if (Math.abs(target - current) < 0.4) {
      current = target
      animating = false
    }

    window.scrollTo(0, current)
    ScrollTrigger.update()
  }

  const onWheel = (event) => {
    if (event.ctrlKey || event.metaKey || event.defaultPrevented) return
    if (hasScrollableAncestor(event.target)) return

    event.preventDefault()
    if (!animating) {
      current = window.scrollY
      target = current
    }
    lastWheelAt = performance.now()
    target = Math.max(0, Math.min(maxScroll(), target + normalizeDelta(event)))
    animating = true
  }

  const onScroll = () => {
    // Sync when scrolled via scrollbar, keyboard, or programmatic window.scrollTo.
    if (!animating || performance.now() - lastWheelAt > 120) {
      const y = window.scrollY
      if (Math.abs(y - current) > 2) {
        current = y
        target = y
        animating = false
      }
    }
  }

  const onResize = () => {
    target = Math.min(target, maxScroll())
    current = Math.min(current, maxScroll())
  }

  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  gsap.ticker.add(tick)

  return () => {
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    gsap.ticker.remove(tick)
  }
}
