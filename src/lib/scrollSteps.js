import { gsap, prefersReducedMotion } from './gsap.js'

/** Share of each step's scroll distance during which the finished scene stands still. */
const HOLD = 0.3
/** Seconds the picture takes to settle on the scroll position, so wheel notches do not jerk. */
const SMOOTHING = 0.4

/**
 * Lazy images wait until they are near the window, but entrances keep them
 * outside it. Fetch the coming scenes' images while the current one is shown.
 */
export function loadAhead(scenes, index) {
  scenes.slice(Math.max(0, index), Math.max(0, index + 3)).forEach((scene) => {
    scene.querySelectorAll('img[loading="lazy"]').forEach((image) => {
      image.loading = 'eager'
    })
  })
}

/**
 * Makes the scroll position the playhead of a pinned section. Scene `i` rests
 * at the start of its stretch and turns into scene `i + 1` over the remainder,
 * so the motion stops, resumes and reverses with the visitor's scrolling.
 *
 * rest(i)            puts the stage into the finished state of scene i
 * build(i)           returns the timeline from scene i to i + 1; `data` holds
 *                    the time at which the new scene counts as the current one
 * place(i, amount, switched)  shows and hides the two scenes involved
 */
export function createScrollSteps({ root, last, tail, rest, build, place, onIndex, onToggle }) {
  const still = prefersReducedMotion()
  const units = last + tail
  const playhead = { at: 0 }
  let step = -1
  let index = -1
  let timeline = null

  const report = (next) => {
    if (next === index) return
    index = next
    onIndex(index)
  }

  const show = () => {
    const at = Math.min(last, Math.floor(playhead.at))
    const amount = at === last ? 0 : gsap.utils.clamp(0, 1, (playhead.at - at - HOLD) / (1 - HOLD))
    if (still) {
      const target = amount > 0.5 ? at + 1 : at
      if (target !== step) rest(target)
      step = target
      report(target)
      return
    }
    if (at !== step) {
      timeline?.kill()
      step = at
      rest(at)
      // One silent run records every start value, so jumping into the middle is exact.
      timeline = at < last ? build(at).pause().progress(1, true).progress(0, true) : null
    }
    timeline?.progress(amount)
    const switched = Boolean(timeline) && timeline.time() > timeline.data
    if (timeline) place(at, amount, switched)
    report(switched ? at + 1 : at)
  }

  const scrub = gsap.to(playhead, {
    at: units,
    ease: 'none',
    onUpdate: show,
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      scrub: still ? true : SMOOTHING,
      onToggle: ({ isActive }) => isActive && onToggle(index),
      // Distances depend on the window size: measure the current step again.
      onRefresh: () => {
        step = -1
        show()
      },
    },
  })
  show()

  return {
    /** Scroll offset at which scene i stands finished. */
    offsetOf(i) {
      const { start, end } = scrub.scrollTrigger
      return i === 0 ? start : start + ((i + HOLD / 2) / units) * (end - start)
    },
    kill() {
      timeline?.kill()
      scrub.scrollTrigger?.kill()
      scrub.kill()
    },
  }
}
