import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import HeatwaveSlide from './hero/HeatwaveSlide.jsx'
import GoldenHourSlide from './hero/GoldenHourSlide.jsx'
import MonsoonSlide from './hero/MonsoonSlide.jsx'
import SunbreakSlide from './hero/SunbreakSlide.jsx'
import ThunderstormSlide from './hero/ThunderstormSlide.jsx'
import WhiteoutSlide from './hero/WhiteoutSlide.jsx'
import { useGSAP, prefersReducedMotion } from '../../../lib/gsap.js'
import { isUnderHeader, setHeaderInk } from '../../../lib/headerInk.js'
import { createScrollSteps } from '../../../lib/scrollSteps.js'
import { heroTimeline, placeHero, restHero } from './hero/heroMotion.js'

const SLIDES = ['heatwave', 'golden', 'monsoon', 'sunbreak', 'thunder', 'whiteout']
const CURTAIN = SLIDES.length
const inkOf = (index) => SLIDES[index] ?? 'default'

export default function HeroSection() {
  const root = useRef(null)
  const steps = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const stage = root.current.querySelector('.hero-stage')
    steps.current = createScrollSteps({
      root: root.current,
      last: CURTAIN,
      tail: 0.12,
      rest: (index) => restHero(stage, index),
      build: (index) => heroTimeline(stage, index),
      place: (...state) => placeHero(stage, ...state),
      onToggle: (index) => setHeaderInk(inkOf(index)),
      onIndex: (index) => {
        if (isUnderHeader(root.current)) setHeaderInk(inkOf(index))
        setActive(Math.min(index, SLIDES.length - 1))
      },
    })
    return () => steps.current.kill()
  }, { scope: root })

  const showSlide = (index) => {
    window.scrollTo({ top: steps.current.offsetOf(index), behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  return (
    <section ref={root} id="forecasts" className="hero relative" data-page-id="home" data-section-id="home-hero">
      {/* Slow heat shimmer applied to the first slide's giant words. */}
      <svg className="heat-filter" aria-hidden="true">
        <filter id="heat-haze" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.016" numOctaves="2" seed="4" result="noise">
            <animate attributeName="baseFrequency" dur="14s" values="0.004 0.014;0.006 0.020;0.004 0.014" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="hero-stage sticky top-0 h-dvh overflow-hidden" data-theme="heatwave">
        <HeatwaveSlide />
        <GoldenHourSlide />
        <MonsoonSlide />
        <SunbreakSlide />
        <ThunderstormSlide />
        <WhiteoutSlide />
        <div className="hero-curtain" />

        <svg className="liquid-rim" data-theme="heatwave" aria-hidden="true">
          <path />
          <path />
          <circle r="7" />
          <circle r="5" />
          <circle r="7.5" />
          <circle r="4.5" />
          <circle r="6" />
          <circle r="5" />
        </svg>

      <div className="hero-controls absolute z-10 inset-x-[var(--gutter)] bottom-[clamp(1.2rem,2.5vw,2.6rem)] grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-[var(--slide-ink)] transition-colors duration-[450ms] ease-linear">
          <div className="hero-count kicker flex items-center gap-3">
            <span aria-live="polite">{`0${active + 1}`}</span>
            <span className="hero-count-total">{` / 0${SLIDES.length}`}</span>
            <span className="hero-bars flex gap-1.5" aria-hidden="true">
              {SLIDES.map((slide, i) => (
                <span key={slide} className={i === active ? 'is-active' : undefined} />
              ))}
            </span>
          </div>
          <p className="hero-hint kicker justify-self-center text-center opacity-75"><span data-editable="home-hero-hint">Scroll to change the weather</span></p>
          <div className="hero-arrows flex gap-2 justify-self-end">
            <button type="button" className="round-button" aria-label="Previous forecast" disabled={active === 0} onClick={() => showSlide(active - 1)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className="round-button" aria-label="Next forecast" disabled={active === SLIDES.length - 1} onClick={() => showSlide(active + 1)}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
