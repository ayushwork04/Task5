import { gsap, prefersReducedMotion } from './gsap.js'

const ribbons = new WeakMap()

/** Each ribbon keeps the visible stretch [start, end] of its path, 0..1. */
export function registerRibbon(element) {
  const entry = { start: 0, end: 0, render: null }
  ribbons.set(element, entry)
  return entry
}

export function ribbonTo(element, vars) {
  const entry = element && ribbons.get(element)
  if (!entry) return gsap.to({}, { duration: 0 })
  const draw = () => entry.render?.()
  return gsap.to(entry, {
    ...vars,
    duration: prefersReducedMotion() ? 0 : vars.duration,
    onUpdate: draw,
    onComplete: draw,
  })
}

export function ribbonSet(element, start, end) {
  const entry = element && ribbons.get(element)
  if (!entry || (entry.start === start && entry.end === end)) return
  entry.start = start
  entry.end = end
  entry.render?.()
}
