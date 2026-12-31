import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import MaskLine from '../../motion/MaskLine.jsx'
import Ribbon from '../../motion/Ribbon.jsx'
import MixCone from './MixCone.jsx'
import { ScrollTrigger, gsap, useGSAP, prefersReducedMotion } from '../../../lib/gsap.js'
import { setHeaderInk } from '../../../lib/headerInk.js'
import { ribbonTo } from '../../../lib/ribbonState.js'

const MAX_SCOOPS = 3

export default function MixSection() {
  const root = useRef(null)
  const { key, state } = useLocation()
  const [seenKey, setSeenKey] = useState(null)
  const [scoops, setScoops] = useState(['golden-hour', 'thunderstorm'])
  const [drizzle, setDrizzle] = useState('caramel')
  const [topping, setTopping] = useState('honeycomb')

  // "Build with this" links carry the forecast they came from; start the glass with it.
  if (key !== seenKey) {
    setSeenKey(key)
    if (state?.forecast) setScoops([state.forecast])
  }

  const toggle = (id) => {
    setScoops((list) => {
      if (list.includes(id)) return list.filter((item) => item !== id)
      return list.length < MAX_SCOOPS ? [...list, id] : [...list.slice(0, -1), id]
    })
  }

  useGSAP(() => {
    ScrollTrigger.create({ trigger: root.current, start: 'top 40', end: 'bottom 40', onToggle: ({ isActive }) => isActive && setHeaderInk('default') })
    if (prefersReducedMotion()) return
    const arriving = { trigger: '.mix-title', start: 'top 92%', end: 'top 55%', scrub: 0.4 }
    gsap.from('.mix-title .mask-line', { yPercent: 112, ease: 'power2.out', stagger: 0.1, scrollTrigger: arriving })
    gsap.from('.mix-intro .kicker, .mix-text', { opacity: 0, y: 12, ease: 'none', stagger: 0.25, scrollTrigger: arriving })
    gsap.utils.toArray('.mix-group').forEach((group) => {
      gsap.from(group, { opacity: 0, y: 26, ease: 'power1.out', scrollTrigger: { trigger: group, start: 'top 97%', end: 'top 76%', scrub: 0.4 } })
    })
  }, { scope: root })

  // Redraw the drizzle whenever the stack or its colour changes.
  const stackKey = `${scoops.join()}|${drizzle}`
  useEffect(() => {
    const ribbon = root.current.querySelector('.ribbon')
    const shown = drizzle !== 'none' && !stackKey.startsWith('|')
    const reset = ribbonTo(ribbon, { start: 0, end: 0, duration: 0 })
    const draw = shown
      ? ribbonTo(ribbon, { end: 1, duration: 1.1, delay: 0.35, ease: 'power2.out' })
      : null
    return () => {
      reset.kill()
      draw?.kill()
    }
  }, [stackKey, drizzle])

  const top = scoops.at(-1)
  const bottom = scoops[0]
  const card = (id) => ({ type: 'button', className: 'mix-card', 'aria-pressed': scoops.includes(id), onClick: () => toggle(id) })
  const chip = (id) => ({ type: 'button', className: `mix-chip theme-${id}`, hidden: !scoops.includes(id), style: { order: scoops.indexOf(id) }, onClick: () => toggle(id) })
  const swatch = (id) => ({ type: 'button', className: `mix-swatch swatch-${id}`, 'aria-pressed': drizzle === id, onClick: () => setDrizzle(id) })
  const pill = (id) => ({ type: 'button', className: 'mix-pill', 'aria-pressed': topping === id, onClick: () => setTopping(id) })

  return (
    <section ref={root} id="build" className="mix relative grid grid-cols-[minmax(0,1fr)_minmax(24rem,1.08fr)] max-[860px]:grid-cols-[minmax(0,1fr)] gap-[clamp(2rem,5vw,6rem)] items-start px-[var(--gutter)] py-[clamp(5rem,10vw,10rem)] bg-surface-strong" data-page-id="home" data-section-id="home-mix">
      <div className="mix-preview sticky max-[860px]:relative max-[860px]:top-auto top-[clamp(4.5rem,8vw,6.5rem)]">
        <img data-editable="home-mix-backdrop" className="scene-backdrop" src="/images/bg-bar-window.webp" alt="" loading="lazy" width="1760" height="1100" />
        <div className="mix-preview-head relative z-[2]">
          <p data-editable="home-mix-preview-kicker" className="kicker">Live custom mix</p>
          {/* The mix is named after its base soda and accent flavour. */}
          <p className="mix-name display mt-1.5 text-[clamp(1.7rem,2.8vw,3.1rem)]" aria-live="polite">
            <span hidden={top !== 'heatwave'} data-editable="home-mix-live-first-heatwave">Blazing</span>
            <span hidden={top !== 'golden-hour'} data-editable="home-mix-live-first-golden-hour">Golden</span>
            <span hidden={top !== 'monsoon'} data-editable="home-mix-live-first-monsoon">Misty</span>
            <span hidden={top !== 'sunbreak'} data-editable="home-mix-live-first-sunbreak">Bright</span>
            <span hidden={top !== 'thunderstorm'} data-editable="home-mix-live-first-thunderstorm">Electric</span>
            <span hidden={top !== 'whiteout'} data-editable="home-mix-live-first-whiteout">Quiet</span>{' '}
            <span hidden={bottom !== 'heatwave'} data-editable="home-mix-live-last-heatwave">Wave</span>
            <span hidden={bottom !== 'golden-hour'} data-editable="home-mix-live-last-golden-hour">Hour</span>
            <span hidden={bottom !== 'monsoon'} data-editable="home-mix-live-last-monsoon">Rain</span>
            <span hidden={bottom !== 'sunbreak'} data-editable="home-mix-live-last-sunbreak">Break</span>
            <span hidden={bottom !== 'thunderstorm'} data-editable="home-mix-live-last-thunderstorm">Storm</span>
            <span hidden={bottom !== 'whiteout'} data-editable="home-mix-live-last-whiteout">Snow</span>
            <span hidden={scoops.length > 0} data-editable="home-mix-live-empty">Clear skies</span>
          </p>
        </div>
        <Ribbon variant="coil" color={drizzle === 'none' ? '' : `--drizzle-${drizzle}`} className={`mix-stage mix-stage-${scoops.length}`}>
          <MixCone scoops={scoops} topping={topping} />
        </Ribbon>
      </div>

      <div className="mix-panel grid gap-[clamp(1.8rem,3.5vw,3.5rem)]">
        <div className="mix-intro">
          <p data-editable="home-mix-kicker" className="kicker kicker-accent text-accent">Mix a soda</p>
          <h2 className="mix-title display mt-[0.9rem] text-accent text-[clamp(3.2rem,8.5vw,8.5rem)]">
            <MaskLine><span data-editable="home-mix-title-1">Craft your</span></MaskLine>
            <MaskLine><span data-editable="home-mix-title-2">own fizz.</span></MaskLine>
          </h2>
          <p data-editable="home-mix-text" className="mix-text max-w-[30rem] mt-[1.2rem] text-muted text-[clamp(1rem,1.25vw,1.3rem)]">Up to three soda bases, one botanical syrup, one garnish. We’ll name the pour.</p>
        </div>

        <div className="mix-group grid gap-4" role="group" aria-labelledby="mix-scoops-label">
          <div className="mix-group-head kicker flex items-baseline justify-between gap-4">
            <h3 id="mix-scoops-label"><span data-editable="home-mix-scoops-label">Bases</span></h3>
            <p><span>{`${scoops.length} / ${MAX_SCOOPS}`}</span> <span data-editable="home-mix-scoops-hint">· Layer order</span></p>
          </div>
          <div className="mix-cards grid grid-cols-3 max-[860px]:grid-cols-2 gap-[0.65rem]">
            <button {...card('heatwave')}>
              <img data-editable="home-mix-card-image-heatwave" src="/images/glass-heatwave.webp" alt="" loading="lazy" width="480" height="420" />
              <span data-editable="home-mix-card-heatwave">Blood Fizz</span>
            </button>
            <button {...card('golden-hour')}>
              <img data-editable="home-mix-card-image-golden-hour" src="/images/glass-golden-hour.webp" alt="" loading="lazy" width="480" height="420" />
              <span data-editable="home-mix-card-golden-hour">Dark Cola</span>
            </button>
            <button {...card('monsoon')}>
              <img data-editable="home-mix-card-image-monsoon" src="/images/glass-monsoon.webp" alt="" loading="lazy" width="480" height="420" />
              <span data-editable="home-mix-card-monsoon">Yuzu Mint</span>
            </button>
            <button {...card('sunbreak')}>
              <img data-editable="home-mix-card-image-sunbreak" src="/images/glass-sunbreak.webp" alt="" loading="lazy" width="480" height="420" />
              <span data-editable="home-mix-card-sunbreak">Ginger Pine</span>
            </button>
            <button {...card('thunderstorm')}>
              <img data-editable="home-mix-card-image-thunderstorm" src="/images/glass-thunderstorm.webp" alt="" loading="lazy" width="480" height="420" />
              <span data-editable="home-mix-card-thunderstorm">Hibiscus Berry</span>
            </button>
            <button {...card('whiteout')}>
              <img data-editable="home-mix-card-image-whiteout" src="/images/glass-whiteout.webp" alt="" loading="lazy" width="480" height="420" />
              <span data-editable="home-mix-card-whiteout">Glacier Lychee</span>
            </button>
          </div>
          <div className="mix-chips flex flex-wrap gap-2 items-center min-h-[2.6rem]">
            <button {...chip('heatwave')} aria-label="Remove Blood Fizz"><i aria-hidden="true" /><span data-editable="home-mix-chip-heatwave">Blood Fizz</span><X aria-hidden="true" /></button>
            <button {...chip('golden-hour')} aria-label="Remove Dark Cola"><i aria-hidden="true" /><span data-editable="home-mix-chip-golden-hour">Dark Cola</span><X aria-hidden="true" /></button>
            <button {...chip('monsoon')} aria-label="Remove Yuzu Mint"><i aria-hidden="true" /><span data-editable="home-mix-chip-monsoon">Yuzu Mint</span><X aria-hidden="true" /></button>
            <button {...chip('sunbreak')} aria-label="Remove Ginger Pine"><i aria-hidden="true" /><span data-editable="home-mix-chip-sunbreak">Ginger Pine</span><X aria-hidden="true" /></button>
            <button {...chip('thunderstorm')} aria-label="Remove Hibiscus Berry"><i aria-hidden="true" /><span data-editable="home-mix-chip-thunderstorm">Hibiscus Berry</span><X aria-hidden="true" /></button>
            <button {...chip('whiteout')} aria-label="Remove Glacier Lychee"><i aria-hidden="true" /><span data-editable="home-mix-chip-whiteout">Glacier Lychee</span><X aria-hidden="true" /></button>
            <p hidden={scoops.length > 0} className="mix-empty"><span data-editable="home-mix-empty">Pick at least one soda base to start.</span></p>
          </div>
        </div>

        <div className="mix-group grid gap-4" role="group" aria-labelledby="mix-drizzle-label">
          <div className="mix-group-head kicker flex items-baseline justify-between gap-4">
            <h3 id="mix-drizzle-label"><span data-editable="home-mix-drizzle-label">Syrup</span></h3>
            <p aria-live="polite">
              <span hidden={drizzle !== 'none'} data-editable="home-mix-drizzle-none">None</span>
              <span hidden={drizzle !== 'cherry'} data-editable="home-mix-drizzle-cherry">Cherry syrup</span>
              <span hidden={drizzle !== 'caramel'} data-editable="home-mix-drizzle-caramel">Caramel</span>
              <span hidden={drizzle !== 'cream'} data-editable="home-mix-drizzle-cream">Vanilla cream</span>
              <span hidden={drizzle !== 'passionfruit'} data-editable="home-mix-drizzle-passionfruit">Passionfruit</span>
              <span hidden={drizzle !== 'ube'} data-editable="home-mix-drizzle-ube">Ube</span>
            </p>
          </div>
          <div className="mix-swatches flex flex-wrap gap-[0.85rem]">
            <button {...swatch('none')} aria-label="No syrup" />
            <button {...swatch('cherry')} aria-label="Cherry syrup" />
            <button {...swatch('caramel')} aria-label="Caramel syrup" />
            <button {...swatch('cream')} aria-label="Vanilla cream syrup" />
            <button {...swatch('passionfruit')} aria-label="Passionfruit syrup" />
            <button {...swatch('ube')} aria-label="Ube syrup" />
          </div>
        </div>

        <div className="mix-group grid gap-4" role="group" aria-labelledby="mix-topping-label">
          <div className="mix-group-head kicker flex items-baseline justify-between gap-4">
            <h3 id="mix-topping-label"><span data-editable="home-mix-topping-label">Topping</span></h3>
          </div>
          <div className="mix-pills flex flex-wrap gap-[0.6rem]">
            <button {...pill('none')}><span data-editable="home-mix-topping-none">None</span></button>
            <button {...pill('cherries')}><span data-editable="home-mix-topping-cherries">Cherries</span></button>
            <button {...pill('honeycomb')}><span data-editable="home-mix-topping-honeycomb">Honeycomb</span></button>
            <button {...pill('blackberries')}><span data-editable="home-mix-topping-blackberries">Blackberries</span></button>
            <button {...pill('coconut')}><span data-editable="home-mix-topping-coconut">Coconut</span></button>
          </div>
        </div>

        <div className="mix-group mix-order flex flex-wrap items-center justify-between gap-4 pt-[1.8rem] border-t border-[var(--color-border)]">
          <div>
            <p data-editable="home-mix-order-kicker" className="kicker">Your forecast</p>
            {/* Same words as the "Live forecast" card; keep both lists in step. */}
            <p className="mix-name mix-name-accent display mt-1.5 text-[clamp(1.7rem,2.8vw,3.1rem)] text-accent">
              <span hidden={top !== 'heatwave'} data-editable="home-mix-order-first-heatwave">Blazing</span>
              <span hidden={top !== 'golden-hour'} data-editable="home-mix-order-first-golden-hour">Golden</span>
              <span hidden={top !== 'monsoon'} data-editable="home-mix-order-first-monsoon">Misty</span>
              <span hidden={top !== 'sunbreak'} data-editable="home-mix-order-first-sunbreak">Bright</span>
              <span hidden={top !== 'thunderstorm'} data-editable="home-mix-order-first-thunderstorm">Electric</span>
              <span hidden={top !== 'whiteout'} data-editable="home-mix-order-first-whiteout">Quiet</span>{' '}
              <span hidden={bottom !== 'heatwave'} data-editable="home-mix-order-last-heatwave">Wave</span>
              <span hidden={bottom !== 'golden-hour'} data-editable="home-mix-order-last-golden-hour">Hour</span>
              <span hidden={bottom !== 'monsoon'} data-editable="home-mix-order-last-monsoon">Rain</span>
              <span hidden={bottom !== 'sunbreak'} data-editable="home-mix-order-last-sunbreak">Break</span>
              <span hidden={bottom !== 'thunderstorm'} data-editable="home-mix-order-last-thunderstorm">Storm</span>
              <span hidden={bottom !== 'whiteout'} data-editable="home-mix-order-last-whiteout">Snow</span>
              <span hidden={scoops.length > 0} data-editable="home-mix-order-empty">Clear skies</span>
            </p>
          </div>
          <Link to="/contact" state={{ mix: { scoops, drizzle, topping } }} className="liquid-button" hidden={scoops.length === 0}>
            <span data-editable="home-mix-order-label">Order ·</span>
            {/* Sample prices for one, two and three bases. */}
            <span hidden={scoops.length !== 1} data-editable="home-mix-price-1">$4.70</span>
            <span hidden={scoops.length !== 2} data-editable="home-mix-price-2">$6.20</span>
            <span hidden={scoops.length !== 3} data-editable="home-mix-price-3">$7.70</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
