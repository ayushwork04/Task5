import { useRef, useState } from 'react'
import MaskLine from '../../motion/MaskLine.jsx'
import CherriesStep from './process/CherriesStep.jsx'
import CreamStep from './process/CreamStep.jsx'
import CaramelStep from './process/CaramelStep.jsx'
import MatchaStep from './process/MatchaStep.jsx'
import PassionfruitStep from './process/PassionfruitStep.jsx'
import ScoopsStep from './process/ScoopsStep.jsx'
import WaffleStep from './process/WaffleStep.jsx'
import ReadyStep from './process/ReadyStep.jsx'
import { gsap, useGSAP, prefersReducedMotion } from '../../../lib/gsap.js'
import { isUnderHeader, setHeaderInk } from '../../../lib/headerInk.js'
import { createScrollSteps } from '../../../lib/scrollSteps.js'
import { churnTimeline, placeChurn, prepareChurnhouse, restChurn } from './process/churnMotion.js'

// Two spoken intro lines, then eight steps.
const INKS = ['default', 'default', 'heatwave', 'default', 'caramel', 'monsoon', 'sunbreak', 'default', 'sunbreak', 'default']
const INTRO = 2

export default function ChurnhouseSection() {
  const root = useRef(null)
  const steps = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const stage = root.current.querySelector('.churn-stage')
    const waffle = prepareChurnhouse(stage)
    steps.current = createScrollSteps({
      root: root.current,
      last: INKS.length - 1,
      tail: 0.35,
      rest: (index) => restChurn(stage, index),
      build: (index) => churnTimeline(stage, index, waffle),
      place: (...state) => placeChurn(stage, ...state),
      onToggle: (index) => setHeaderInk(INKS[index]),
      onIndex: (index) => {
        if (isUnderHeader(root.current)) setHeaderInk(INKS[index])
        setActive(index)
      },
    })
    if (!prefersReducedMotion()) {
      // Uses y, because the first change moves the same lines by yPercent.
      gsap.from('.churn-opening .mask-line', {
        y: (_, line) => line.offsetHeight * 1.12,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'top 10%', scrub: 0.4 },
      })
    }
    return () => {
      steps.current.kill()
      waffle.dispose()
    }
  }, { scope: root })

  const showStep = (event) => {
    const top = steps.current.offsetOf(Number(event.currentTarget.dataset.step) + INTRO - 1)
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }
  const current = (step) => (active === step + INTRO - 1 ? 'step' : undefined)

  return (
    <section ref={root} id="churnhouse" className="churn relative bg-background" data-page-id="home" data-section-id="home-churnhouse">
      <div className="churn-stage sticky top-0 h-dvh overflow-hidden">
        <div className="churn-intro">
          <h2 className="churn-opening display">
            <MaskLine><span data-editable="home-churnhouse-opening-1">Every scoop</span></MaskLine>
            <MaskLine><span data-editable="home-churnhouse-opening-2">is a forecast.</span></MaskLine>
          </h2>
          <div className="churn-welcome">
            <img data-editable="home-churnhouse-welcome-image" className="churn-welcome-scoop" src="/images/scoop-sunbreak.webp" alt="A scoop of mandarin and mango sorbet" loading="lazy" width="468" height="376" />
            <p data-editable="home-churnhouse-welcome-kicker" className="kicker churn-welcome-kicker">The churnhouse</p>
            <p className="display churn-welcome-title">
              <MaskLine><span data-editable="home-churnhouse-welcome-1">Here’s how we</span></MaskLine>
              <MaskLine><span data-editable="home-churnhouse-welcome-2">make the weather.</span></MaskLine>
            </p>
          </div>
        </div>

        <CherriesStep />
        <CreamStep />
        <CaramelStep />
        <MatchaStep />
        <PassionfruitStep />
        <ScoopsStep />
        <WaffleStep />
        <ReadyStep />
        <span className="churn-ring" aria-hidden="true" />

        <nav className={`churn-nav kicker ${active >= INTRO ? 'is-visible' : ''}`} aria-label="Churnhouse steps" inert={active < INTRO}>
          <button type="button" data-step="1" aria-current={current(1)} onClick={showStep}><span data-editable="home-churnhouse-nav-1">Cherries 01</span></button>
          <button type="button" data-step="2" aria-current={current(2)} onClick={showStep}><span data-editable="home-churnhouse-nav-2">Cream 02</span></button>
          <button type="button" data-step="3" aria-current={current(3)} onClick={showStep}><span data-editable="home-churnhouse-nav-3">Caramel 03</span></button>
          <button type="button" data-step="4" aria-current={current(4)} onClick={showStep}><span data-editable="home-churnhouse-nav-4">Matcha 04</span></button>
          <button type="button" data-step="5" aria-current={current(5)} onClick={showStep}><span data-editable="home-churnhouse-nav-5">Passionfruit 05</span></button>
          <button type="button" data-step="6" aria-current={current(6)} onClick={showStep}><span data-editable="home-churnhouse-nav-6">Scoops 06</span></button>
          <button type="button" data-step="7" aria-current={current(7)} onClick={showStep}><span data-editable="home-churnhouse-nav-7">Waffles 07</span></button>
          <button type="button" data-step="8" aria-current={current(8)} onClick={showStep}><span data-editable="home-churnhouse-nav-8">Ready 08</span></button>
        </nav>
      </div>
    </section>
  )
}
