import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/gsap.js'
import { registerRibbon } from '../../lib/ribbonState.js'

// Colours arrive as theme variable names so the palette stays in one place.
const CHROME = '--ribbon-chrome'
const finish = (element, name) => ({
  color: getComputedStyle(element).getPropertyValue(name || CHROME).trim(),
  metal: !name || name === CHROME,
})

/**
 * Wraps an image (or a row of them) in a polished ribbon. three.js is loaded
 * the first time a ribbon comes near the viewport. Without WebGL the children
 * simply render without the ribbon.
 */
export default function Ribbon({ variant, color = '', className = '', children }) {
  const root = useRef(null)
  const api = useRef(null)
  const latestColor = useRef(color)

  // Layout effect: section timelines look the ribbon up in their own layout effects.
  useLayoutEffect(() => {
    const element = root.current
    const entry = registerRibbon(element)
    const [back, front] = [':scope > .ribbon-back', ':scope > .ribbon-front'].map((s) => element.querySelector(s))
    let cancelled = false
    let fade = null

    const visibility = new IntersectionObserver(
      ([item]) => {
        if (!item.isIntersecting) return
        visibility.disconnect()
        import('../../lib/ribbonScene.js')
          .then(({ createRibbon }) => {
            if (cancelled) return
            api.current = createRibbon({ variant, back, front, finish: finish(element, latestColor.current) })
            entry.render = () => api.current?.render(entry.start, entry.end)
            entry.render()
            // three.js can arrive after the scene is on screen: fade the ribbon in like a late image.
            if (!prefersReducedMotion()) fade = gsap.from([back, front], { opacity: 0, duration: 0.3 })
          })
          .catch(() => element.classList.add('ribbon-unavailable'))
      },
      { rootMargin: '60%' },
    )
    visibility.observe(element)

    const resize = new ResizeObserver(() => entry.render?.())
    resize.observe(element)

    return () => {
      cancelled = true
      fade?.kill()
      visibility.disconnect()
      resize.disconnect()
      entry.render = null
      api.current?.dispose()
      api.current = null
    }
  }, [variant])

  useEffect(() => {
    latestColor.current = color
    api.current?.setFinish(finish(root.current, color))
  }, [color])

  return (
    <div ref={root} className={`ribbon ribbon-${variant} ${className}`}>
      <canvas className="ribbon-back" aria-hidden="true" />
      {children}
      <canvas className="ribbon-front" aria-hidden="true" />
    </div>
  )
}
