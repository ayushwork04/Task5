import { gsap } from '../../../../lib/gsap.js'
import { clearLiquid, drawLiquid } from '../../../../lib/liquid.js'
import { loadAhead } from '../../../../lib/scrollSteps.js'
import { scatter, scatterDelay } from '../../../../lib/scatter.js'
import { ribbonSet, ribbonTo } from '../../../../lib/ribbonState.js'

/** Slides a timeline has moved since they were last put back. */
const used = new Set()

function parts(slide) {
  const all = (selector) => [...slide.querySelectorAll(selector)]
  return {
    scene: slide.querySelector('.slide-scene'),
    words: all('.slide-word'),
    cone: slide.querySelector('.slide-cone'),
    ribbon: slide.querySelector('.ribbon'),
    floaters: all('.floater'),
    lines: all('.slide-title .mask-line'),
    fades: all('.slide-kicker, .slide-text, .slide-pills > *, .slide-copy .pill-button'),
    facts: all('.badge, .slide-facts > *'),
  }
}

/**
 * Distance from each floater's resting place to the middle of the stage. Read
 * in one go before anything is moved, so the browser lays the page out once.
 */
const toCentre = (floaters) => floaters.map((element) => {
  const { clientWidth, clientHeight } = element.offsetParent
  return {
    x: clientWidth * 0.5 - element.offsetLeft - element.offsetWidth / 2,
    y: clientHeight * 0.52 - element.offsetTop - element.offsetHeight / 2,
    depth: Number(element.dataset.depth),
  }
})

function addEntrance(timeline, p, centre, at) {
  const width = window.innerWidth
  timeline
    .from(p.words[0], { x: width * 0.5, duration: 0.95, ease: 'power2.out' }, at)
    .from(p.words[1], { x: width * 0.85, duration: 1.05, ease: 'power2.out' }, at + 0.1)
    .from(p.cone, { yPercent: 42, scale: 0.8, autoAlpha: 0, duration: 0.95, ease: 'power2.out' }, at + 0.22)
    .from(p.floaters, {
      x: (i) => centre[i].x,
      y: (i) => centre[i].y,
      scale: 0.15,
      rotation: (i) => scatter(i) * 160,
      autoAlpha: 0,
      duration: 1.05,
      ease: 'power2.out',
      stagger: scatterDelay(0.022),
    }, at + 0.34)
    .add(ribbonTo(p.ribbon, { end: 1, duration: 1.25, ease: 'power2.inOut' }), at + 0.5)
    .from(p.lines, { yPercent: 112, duration: 0.8, ease: 'power2.out', stagger: 0.09 }, at + 0.72)
    .from(p.fades, { autoAlpha: 0, y: 14, duration: 0.55, ease: 'power2.out', stagger: 0.06 }, at + 0.78)
    .from(p.facts, { autoAlpha: 0, y: 10, duration: 0.55, ease: 'power2.out', stagger: 0.06 }, at + 0.82)
}

function addExit(timeline, p, centre, at) {
  timeline
    .to(p.fades, { autoAlpha: 0, y: 12, duration: 0.3, ease: 'power1.in', stagger: 0.015 }, at)
    .to(p.facts, { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, at)
    .to(p.lines, { yPercent: 112, duration: 0.42, ease: 'power3.in', stagger: 0.05 }, at + 0.1)
    .to(p.words, { x: -window.innerWidth * 0.1, duration: 0.8, ease: 'power2.in' }, at)
    .to(p.cone, { yPercent: -4, scale: 1.05, duration: 0.8, ease: 'power2.in' }, at)
    .to(p.floaters, { x: (i) => centre[i].x * centre[i].depth * -0.42 + 40, y: (i) => centre[i].y * centre[i].depth * -0.42 - 30, rotation: 40, duration: 0.8, ease: 'power2.in' }, at)
    .add(ribbonTo(p.ribbon, { start: 1, duration: 0.7, ease: 'power2.in' }), at)
}

function reset(slide) {
  const p = parts(slide)
  gsap.set([...p.words, p.cone, ...p.floaters, ...p.lines, ...p.fades, ...p.facts], { clearProps: 'transform,opacity,visibility' })
  ribbonSet(p.ribbon, 0, 0)
}

function setVisible(slide, visible) {
  slide.classList.toggle('is-visible', visible)
  slide.inert = !visible
}

/** Shows slide `index` finished and everything else put away; 6 is the cream curtain. */
export function restHero(stage, index) {
  loadAhead([...stage.querySelectorAll('.slide')], index)
  stage.querySelectorAll('.slide').forEach((slide, i) => {
    setVisible(slide, i === index)
    if (used.delete(slide)) {
      reset(slide)
      slide.querySelector('.slide-scene').classList.remove('is-incoming')
      clearLiquid(slide.querySelector('.slide-scene'), stage.querySelector('.liquid-rim'))
    }
    if (i === index) ribbonSet(parts(slide).ribbon, 0, 1)
    else ribbonSet(parts(slide).ribbon, 0, 0)
  })
  stage.dataset.theme = stage.querySelectorAll('.slide')[index]?.dataset.theme ?? 'cream'
  const curtain = stage.querySelector('.hero-curtain')
  curtain.classList.remove('is-incoming')
  curtain.classList.toggle('is-visible', index === stage.querySelectorAll('.slide').length)
  clearLiquid(curtain, stage.querySelector('.liquid-rim'))
}

/** While the change is under way both slides are on stage, but only one can be used. */
export function placeHero(stage, index, amount, switched) {
  const slides = stage.querySelectorAll('.slide')
  const [outgoing, incoming] = [slides[index], slides[index + 1]]
  outgoing.inert = switched
  const theme = (switched ? incoming?.dataset.theme : outgoing.dataset.theme) ?? 'cream'
  if (stage.dataset.theme !== theme) stage.dataset.theme = theme
  if (!incoming) {
    stage.querySelector('.hero-curtain').classList.toggle('is-visible', amount > 0)
    return
  }
  setVisible(incoming, amount > 0)
  incoming.inert = !switched
}

/**
 * Slide change from `index` to the next: the old slide drifts apart while a
 * liquid edge carries the new backdrop across the stage. After the last slide
 * the plain cream curtain closes the section.
 */
export function heroTimeline(stage, index) {
  const slides = stage.querySelectorAll('.slide')
  const rim = stage.querySelector('.liquid-rim')
  const incoming = slides[index + 1]
  const [from, to] = [parts(slides[index]), incoming && parts(incoming)]
  const [fromCentre, intoCentre] = [toCentre(from.floaters), to && toCentre(to.floaters)]
  used.add(slides[index])
  used.add(incoming)
  const scene = to ? to.scene : stage.querySelector('.hero-curtain')
  rim.dataset.theme = incoming ? incoming.dataset.theme : 'cream'
  scene.classList.add('is-incoming')

  const wipe = { p: 0 }
  const draw = () => drawLiquid({ scene, svg: rim, progress: wipe.p, direction: 1 })
  draw()

  const timeline = gsap.timeline({ data: 0.85 })
  addExit(timeline, from, fromCentre, 0)
  timeline.to(wipe, { p: 1, duration: 0.95, ease: 'sine.inOut', onUpdate: draw }, 0.38)
  if (to) addEntrance(timeline, to, intoCentre, 0.72)
  return timeline
}
