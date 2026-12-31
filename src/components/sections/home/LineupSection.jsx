import { useRef } from 'react'
import MaskLine from '../../motion/MaskLine.jsx'
import Ribbon from '../../motion/Ribbon.jsx'
import LineupFloaters from './LineupFloaters.jsx'
import { gsap, useGSAP, prefersReducedMotion } from '../../../lib/gsap.js'
import { setHeaderInk } from '../../../lib/headerInk.js'
import { scatter, scatterDelay } from '../../../lib/scatter.js'
import { ribbonTo } from '../../../lib/ribbonState.js'

// Bottles slide in from alternating sides, the middle of the row first.
const ARRIVAL = [4, 1, 0, 2, 3, 5]
const SIDE = [-1, -1, -1, 1, 1, 1]
// The sizes at which home.css pins this section.
const PINNED = '(min-width: 861px) and (min-height: 521px)'

export default function LineupSection() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.to({}, { scrollTrigger: { trigger: root.current, start: 'top 40', end: 'bottom 40', onToggle: ({ isActive }) => isActive && setHeaderInk('default') } })
    const ribbon = root.current.querySelector('.ribbon')
    if (prefersReducedMotion()) {
      ribbonTo(ribbon, { end: 1, duration: 0 })
      return
    }
    const heading = { trigger: root.current, start: 'top 75%', end: 'top 25%', scrub: 0.4 }
    gsap.from('.lineup-head .kicker, .lineup-head .lineup-text', { autoAlpha: 0, y: 12, ease: 'none', stagger: 0.2, scrollTrigger: heading })
    gsap.from('.lineup-head .mask-line', { yPercent: 112, ease: 'power2.out', scrollTrigger: heading })

    const cones = gsap.utils.toArray('.lineup-cone')
    const arrive = (cone, i) => gsap.from(cone, { x: () => SIDE[i] * window.innerWidth * 0.95, rotation: SIDE[i] * -24, duration: 1.35, ease: 'power2.out' })
    const media = gsap.matchMedia()

    media.add(PINNED, () => {
      const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 45%', end: 'bottom 125%', scrub: 0.5 } })
      cones.forEach((cone, i) => timeline.add(arrive(cone, i), ARRIVAL[i] * 0.17))
      timeline.add(ribbonTo(ribbon, { end: 1, duration: 1.7, ease: 'sine.inOut' }), 0.55)
      timeline.from('.floater', { x: (i) => scatter(i) * 260, y: 240, scale: 0.3, autoAlpha: 0, duration: 1.3, ease: 'power2.out', stagger: scatterDelay(0.035) }, 0.7)
      timeline.from('.lineup-label', { autoAlpha: 0, y: 10, duration: 0.5, stagger: { each: 0.08, from: 'center' } }, 1.25)
    })

    // Smaller screens scroll past the rows, so each bottle follows its own position.
    media.add(`not all and ${PINNED}`, () => {
      cones.forEach((cone, i) => {
        gsap.timeline({ scrollTrigger: { trigger: cone.parentElement, start: () => `top+=${cone.offsetTop} 100%`, end: () => `top+=${cone.offsetTop} 45%`, scrub: 0.4 } })
          .add(arrive(cone, i))
          .from(cone.querySelector('.lineup-label'), { autoAlpha: 0, duration: 0.4 }, 0.95)
      })
      ribbonTo(ribbon, { end: 1, ease: 'sine.inOut', scrollTrigger: { trigger: ribbon, start: 'top 75%', end: 'top 15%', scrub: 0.4 } })
      gsap.from('.floater', { y: 160, scale: 0.3, autoAlpha: 0, ease: 'power2.out', stagger: 0.02, scrollTrigger: { ...heading, end: 'top 5%' } })
    })
  }, { scope: root })

  return (
    <section ref={root} id="collection" className="lineup relative bg-lineup" data-page-id="home" data-section-id="home-lineup">
      <div className="lineup-stage">
        <img data-editable="home-lineup-backdrop" className="scene-backdrop" src="/images/bg-shelf-wall.webp" alt="" loading="lazy" width="1760" height="1100" />
        <div className="lineup-head relative z-[3] text-center max-w-[84rem] mx-auto px-[var(--gutter)]">
          <p data-editable="home-lineup-kicker" className="kicker kicker-accent text-accent">The lineup</p>
          <h2 className="display mt-4 text-accent text-[clamp(3.2rem,9.5vw,11rem)]"><MaskLine><span data-editable="home-lineup-title">Six craft sodas.</span></MaskLine></h2>
          <p data-editable="home-lineup-text" className="lineup-text max-w-[34rem] mx-auto mt-[clamp(0.8rem,1.6vw,1.6rem)] text-[clamp(1rem,1.25vw,1.3rem)]">All six, chilled and carbonated daily, from noon until the fridge is empty.</p>
        </div>
        <LineupFloaters />
        <Ribbon variant="wave" className="lineup-row">
          <figure className="lineup-cone">
            <img data-editable="home-lineup-image-heatwave" src="/images/bottle-heatwave.webp" alt="Blood orange and chili craft soda bottle" loading="lazy" width="501" height="1224" />
            <figcaption className="lineup-label">
              <span data-editable="home-lineup-forecast-heatwave" className="kicker">Blood Fizz</span>
              <span data-editable="home-lineup-name-heatwave">Blood Orange &amp; Chili</span>
            </figcaption>
          </figure>
          <figure className="lineup-cone">
            <img data-editable="home-lineup-image-golden-hour" src="/images/bottle-golden-hour.webp" alt="Espresso and smoked cola craft soda bottle" loading="lazy" width="501" height="1224" />
            <figcaption className="lineup-label">
              <span data-editable="home-lineup-forecast-golden-hour" className="kicker">Dark Cola</span>
              <span data-editable="home-lineup-name-golden-hour">Espresso &amp; Smoked Cola</span>
            </figcaption>
          </figure>
          <figure className="lineup-cone">
            <img data-editable="home-lineup-image-monsoon" src="/images/bottle-monsoon.webp" alt="Cucumber and yuzu mint botanical soda bottle" loading="lazy" width="501" height="1224" />
            <figcaption className="lineup-label">
              <span data-editable="home-lineup-forecast-monsoon" className="kicker">Yuzu Mint</span>
              <span data-editable="home-lineup-name-monsoon">Cucumber &amp; Yuzu Mint</span>
            </figcaption>
          </figure>
          <figure className="lineup-cone">
            <img data-editable="home-lineup-image-sunbreak" src="/images/bottle-sunbreak.webp" alt="Pineapple and fiery ginger craft soda bottle" loading="lazy" width="501" height="1224" />
            <figcaption className="lineup-label">
              <span data-editable="home-lineup-forecast-sunbreak" className="kicker">Ginger Pine</span>
              <span data-editable="home-lineup-name-sunbreak">Pineapple &amp; Fiery Ginger</span>
            </figcaption>
          </figure>
          <figure className="lineup-cone">
            <img data-editable="home-lineup-image-thunderstorm" src="/images/bottle-thunderstorm.webp" alt="Wild berry and hibiscus craft soda bottle" loading="lazy" width="501" height="1224" />
            <figcaption className="lineup-label">
              <span data-editable="home-lineup-forecast-thunderstorm" className="kicker">Hibiscus Berry</span>
              <span data-editable="home-lineup-name-thunderstorm">Wild Berry &amp; Hibiscus</span>
            </figcaption>
          </figure>
          <figure className="lineup-cone">
            <img data-editable="home-lineup-image-whiteout" src="/images/bottle-whiteout.webp" alt="Sparkling lychee and coconut water soda bottle" loading="lazy" width="501" height="1224" />
            <figcaption className="lineup-label">
              <span data-editable="home-lineup-forecast-whiteout" className="kicker">Glacier Lychee</span>
              <span data-editable="home-lineup-name-whiteout">Sparkling Lychee &amp; Coconut</span>
            </figcaption>
          </figure>
        </Ribbon>
      </div>
    </section>
  )
}
