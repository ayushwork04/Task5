import { gsap } from '../../../../lib/gsap.js'
import { loadAhead } from '../../../../lib/scrollSteps.js'
import { scatter, scatterDelay } from '../../../../lib/scatter.js'
import { ribbonSet, ribbonTo } from '../../../../lib/ribbonState.js'

const INTRO = 2
const scenesOf = (stage) => [...stage.querySelectorAll('.step')]

function setVisible(element, visible) {
  element.classList.toggle('is-visible', visible)
  element.inert = !visible
}

/** Steps a timeline has moved since they were last put back. */
const used = new Set()

/** Read in one go before anything is moved, so the browser lays the page out once. */
const fromCentre = (floaters) => floaters.map((el) => {
  const { clientWidth, clientHeight } = el.offsetParent
  return {
    x: (clientWidth / 2 - el.offsetLeft - el.offsetWidth / 2) * 0.8,
    y: (clientHeight / 2 - el.offsetTop - el.offsetHeight / 2) * 0.8,
  }
})

/** Loads the label wrap on demand; without WebGL the finished bottle simply fades in. */
function createLabel(stage) {
  const canvas = stage.querySelector('.label-wrap')
  const sheet = stage.querySelector('.label-sheet')
  const bottle = stage.querySelector('.label-finished')
  const state = { wrap: 0, place: 0, spin: 0 }
  let wrapper = null
  let disposed = false

  const render = () => wrapper?.render(state)
  const load = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    load.disconnect()
    import('../../../../lib/labelScene.js')
      .then(({ createLabelWrap }) => {
        if (disposed) return
        wrapper = createLabelWrap(canvas, sheet, bottle)
        render()
      })
      .catch(() => stage.classList.add('label-unavailable'))
  })
  load.observe(stage)

  const resize = new ResizeObserver(render)
  resize.observe(canvas)
  return {
    state,
    render,
    dispose() {
      disposed = true
      load.disconnect()
      resize.disconnect()
      wrapper?.dispose()
      wrapper = null
    },
  }
}

export const prepareChurnhouse = createLabel

function clear(step) {
  gsap.set(step.querySelectorAll('.floater, .mask-line, .step-copy > *, [data-motion], .drop-shadow, .drop img, .droplet, .splash, .half'), { clearProps: 'transform,opacity,visibility' })
  ribbonSet(step.querySelector('.ribbon'), 0, 0)
  step.querySelector('.step-scene').style.clipPath = ''
  step.classList.remove('is-top')
}

/** Shows one scene finished. Indexes 0 and 1 are the intro lines, 2..9 the eight steps. */
export function restChurn(stage, index) {
  loadAhead(scenesOf(stage), index - INTRO)
  scenesOf(stage).forEach((step, i) => {
    const current = i === index - INTRO
    if (used.delete(step)) clear(step)
    setVisible(step, current)
    if (!current) return
    used.add(step)
    ribbonSet(step.querySelector('.ribbon'), 0, 1)
    if (step.dataset.motion === 'label') gsap.set(step.querySelectorAll('.label-sheet, .label-wrap, .label-plain'), { autoAlpha: 0 })
    if (step.dataset.motion === 'powder') gsap.set(step.querySelector('.powder'), { '--spread': 1 })
  })
  stage.querySelector('.churn-ring').style.visibility = 'hidden'
  gsap.set(stage.querySelectorAll('.churn-opening .mask-line'), { yPercent: index === 0 ? 0 : 112 })
  gsap.set(stage.querySelectorAll('.churn-welcome-scoop, .churn-welcome-kicker, .churn-welcome .mask-line'), { clearProps: 'transform,opacity,visibility' })
  gsap.set(stage.querySelector('.churn-welcome'), { autoAlpha: index === 1 ? 1 : 0 })
}

/** During a change both steps are on stage, but only one can be used. */
export function placeChurn(stage, index, amount, switched) {
  const steps = scenesOf(stage)
  const [outgoing, incoming] = [steps[index - INTRO], steps[index + 1 - INTRO]]
  if (outgoing) outgoing.inert = switched
  if (!incoming) return
  setVisible(incoming, amount > 0)
  incoming.inert = !switched
}

/** The part of each entrance that is specific to one step. */
const ENTER = {
  burst() {},
  splash(tl, step, at) {
    tl.from(step.querySelector('.splash'), { scale: 0.25, yPercent: 24, duration: 0.95, ease: 'back.out(1.5)' }, at)
    tl.from(step.querySelectorAll('.droplet'), { y: 260, scale: 0.2, autoAlpha: 0, duration: 1.1, ease: 'power2.out', stagger: 0.025 }, at + 0.15)
  },
  ribbon(tl, step, at) {
    tl.add(ribbonTo(step.querySelector('.ribbon'), { end: 1, duration: 1.7, ease: 'power2.inOut' }), at)
  },
  split(tl, step, at) {
    const [left, right] = step.querySelectorAll('.half')
    tl.from(left, { x: () => window.innerWidth * 0.12, rotation: 50, scale: 0.5, duration: 1.1, ease: 'power2.out' }, at)
    tl.from(right, { x: () => window.innerWidth * -0.12, rotation: -50, scale: 0.5, duration: 1.1, ease: 'power2.out' }, at)
  },
  drop(tl, step, at) {
    step.querySelectorAll('.drop').forEach((drop, i) => {
      const scoop = drop.querySelector('img')
      const land = at + 0.12 + i * 0.11
      tl.from(scoop, { y: () => -window.innerHeight * 0.8, duration: 0.42, ease: 'power2.in' }, land)
      tl.from(drop.querySelector('.drop-shadow'), { scaleX: 0.3, autoAlpha: 0, duration: 0.42, ease: 'power2.in' }, land)
      tl.to(scoop, { scaleY: 0.84, scaleX: 1.09, duration: 0.09, ease: 'power1.out' }, land + 0.42)
      tl.to(scoop, { scaleY: 1, scaleX: 1, duration: 0.35, ease: 'back.out(3)' }, land + 0.51)
    })
  },
  powder(tl, step, at) {
    tl.fromTo(step.querySelector('.powder'), { '--spread': 0 }, { '--spread': 1, duration: 1.4, ease: 'power2.out' }, at)
  },
  label(tl, step, at, label) {
    const sheet = step.querySelector('.label-sheet')
    const canvas = step.querySelector('.label-wrap')
    const plain = step.querySelector('.label-plain')
    const finished = step.querySelector('.label-finished')
    Object.assign(label.state, { wrap: 0, place: 0, spin: 0 })
    gsap.set([canvas, finished], { autoAlpha: 0 })
    gsap.set(sheet, { '--trim': 0 })
    tl.from(sheet, { scale: 0.25, rotation: -50, duration: 0.7, ease: 'power2.out' }, at - 0.4)
    tl.to(sheet, { '--trim': 1, duration: 0.45, ease: 'power2.inOut' }, at + 0.36)
    tl.set(sheet, { autoAlpha: 0 }, at + 0.82)
    tl.set(canvas, { autoAlpha: 1 }, at + 0.82)
    tl.to(label.state, { spin: -0.3, duration: 0.3, ease: 'power2.out', onUpdate: label.render }, at + 0.82)
    tl.fromTo(plain, { y: () => window.innerHeight * 0.95 }, { y: 0, duration: 0.6, ease: 'power2.out' }, at + 0.7)
    tl.to(label.state, { wrap: 1, place: 1, spin: 0, duration: 0.8, ease: 'power2.inOut', onUpdate: label.render }, at + 1.08)
    tl.to(finished, { autoAlpha: 1, duration: 0.18 }, at + 1.86)
    tl.to(canvas, { autoAlpha: 0, duration: 0.12 }, at + 2.02)
    tl.set(plain, { autoAlpha: 0 }, at + 2.04)
    tl.from(step.querySelector('.drop-shadow'), { autoAlpha: 0, scaleX: 0.3, duration: 0.5 }, at + 0.9)
  },
  row(tl, step, at) {
    tl.from(step.querySelectorAll('.encore-cone'), { y: () => window.innerHeight * 0.75, rotation: 14, duration: 1.05, ease: 'back.out(1.25)', stagger: 0.07 }, at - 0.1)
  },
}

function enter(tl, step, at, label) {
  const floaters = [...step.querySelectorAll('.floater')]
  const centre = fromCentre(floaters)
  if (floaters.length) {
    tl.from(floaters, {
      x: (i) => centre[i].x,
      y: (i) => centre[i].y,
      scale: 0.2,
      autoAlpha: 0,
      rotation: (i) => scatter(i) * 140,
      duration: 1,
      ease: 'power2.out',
      stagger: scatterDelay(0.02),
    }, at)
  }
  ENTER[step.dataset.motion]?.(tl, step, at, label)
  const copyAt = at + 0.5
  tl.from(step.querySelector('.kicker'), { autoAlpha: 0, duration: 0.4 }, copyAt)
  tl.from(step.querySelectorAll('.mask-line'), { yPercent: 112, duration: 0.8, ease: 'power2.out', stagger: 0.09 }, copyAt)
  tl.from(step.querySelector('.step-text'), { autoAlpha: 0, y: 12, duration: 0.5, ease: 'power2.out' }, copyAt + 0.35)
}

function leaveCopy(tl, step) {
  tl.to(step.querySelectorAll('.mask-line'), { yPercent: 112, duration: 0.4, ease: 'power3.in', stagger: 0.04 }, 0.08)
  // The masks leave room for tall letters, so a sliver would stay in sight.
  tl.set(step.querySelectorAll('.mask-line'), { autoAlpha: 0 }, 0.54)
  tl.to(step.querySelectorAll('.kicker, .step-text'), { autoAlpha: 0, duration: 0.3 }, 0)
}

/** Swaps the two spoken lines that open the section. */
function introSwap(tl, stage) {
  const welcome = stage.querySelector('.churn-welcome')
  const [scoop, kicker] = welcome.querySelectorAll('.churn-welcome-scoop, .churn-welcome-kicker')
  tl.to(stage.querySelectorAll('.churn-opening .mask-line'), { yPercent: 112, duration: 0.42, ease: 'power2.in', stagger: 0.05 }, 0)
  tl.set(welcome, { autoAlpha: 1 }, 0.2)
  tl.fromTo(scoop, { scale: 0, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.75, ease: 'back.out(1.8)' }, 0.2)
  tl.fromTo(kicker, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.5)
  tl.fromTo(welcome.querySelectorAll('.mask-line'), { yPercent: 112 }, { yPercent: 0, duration: 0.8, ease: 'power2.out', stagger: 0.09 }, 0.6)
}

/** Opens a round window onto the next step; scrolling back closes it again. */
function iris(tl, stage, scene, at) {
  const ring = stage.querySelector('.churn-ring')
  const { clientWidth: w, clientHeight: h } = stage
  const full = Math.hypot(w, h) / 2 + 20
  const state = { r: 0 }
  const draw = () => {
    scene.style.clipPath = `circle(${state.r}px at 50% 50%)`
    ring.style.width = `${state.r * 2}px`
    ring.style.visibility = state.r > 2 && state.r < full - 2 ? 'visible' : 'hidden'
  }
  draw()
  tl.to(state, { r: full, duration: 0.9, ease: 'power1.in', onUpdate: draw }, at)
}

/** The change from scene `index` to the next one. */
export function churnTimeline(stage, index, label) {
  const steps = scenesOf(stage)
  const incoming = steps[index + 1 - INTRO]
  const outgoing = steps[index - INTRO]
  const tl = gsap.timeline({ data: 0.6 })
  used.add(incoming)
  if (!incoming) {
    introSwap(tl, stage)
    return tl
  }
  if (outgoing) leaveCopy(tl, outgoing)
  incoming.classList.add('is-top')
  iris(tl, stage, incoming.querySelector('.step-scene'), 0.05)
  enter(tl, incoming, 0.5, label)
  return tl
}
