import { useRef } from 'react'
import { Link } from 'react-router-dom'
import MaskLine from '../components/motion/MaskLine.jsx'
import usePageReveal from '../hooks/usePageReveal.js'

export default function StockistsPage() {
  const root = useRef(null)
  usePageReveal(root)

  return (
    <div ref={root} className="relative min-h-[78svh] px-[var(--gutter)] pt-[clamp(7rem,13vw,13rem)] pb-[clamp(6rem,12vw,12rem)]">
      <section data-page-id="stockists" data-section-id="stockists-intro">
        <p data-editable="stockists-kicker" className="kicker">Stockists</p>
        <h1 className="display my-[1.2rem] mb-[1.5rem] text-accent text-[clamp(3.2rem,11.5vw,13rem)]">
          <MaskLine><span data-editable="stockists-title-1">Find your</span></MaskLine>
          <MaskLine><span data-editable="stockists-title-2">cold front.</span></MaskLine>
        </h1>
        <p data-editable="stockists-text" className="page-text max-w-[36rem] text-[clamp(1.05rem,1.35vw,1.4rem)]">Three taprooms keep all six craft sodas chilled on tap and in bottles. If the batch you want has sold out, ask what is carbonating next.</p>
      </section>

      {/* Sample locations for a fictional brand: replace with confirmed names, streets and hours. */}
      <section className="grid mt-[clamp(3rem,6vw,6rem)] border-t-2 border-text" data-page-id="stockists" data-section-id="stockists-list" aria-label="Counters">
        <article className="stockist group grid grid-cols-[6rem_1.2fr_1.4fr_auto] max-[860px]:grid-cols-[4rem_1fr] gap-y-4 gap-x-8 items-center py-[1.4rem] border-b border-[var(--color-border)]">
          <img className="w-20 max-[860px]:w-16 transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[6%] group-hover:-rotate-7" data-editable="stockists-1-image" src="/images/cap-heatwave.webp" alt="" loading="lazy" width="434" height="339" />
          <h2 data-editable="stockists-1-name" className="display text-[clamp(1.7rem,3.2vw,3.4rem)]">The Taproom</h2>
          <p className="max-[860px]:col-start-2" data-editable="stockists-1-address">1 Sample Street, Old Town</p>
          <p data-editable="stockists-1-hours" className="kicker max-[860px]:col-start-2">12:00 until late</p>
        </article>
        <article className="stockist group grid grid-cols-[6rem_1.2fr_1.4fr_auto] max-[860px]:grid-cols-[4rem_1fr] gap-y-4 gap-x-8 items-center py-[1.4rem] border-b border-[var(--color-border)]">
          <img className="w-20 max-[860px]:w-16 transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[6%] group-hover:-rotate-7" data-editable="stockists-2-image" src="/images/cap-monsoon.webp" alt="" loading="lazy" width="434" height="339" />
          <h2 data-editable="stockists-2-name" className="display text-[clamp(1.7rem,3.2vw,3.4rem)]">Harbour Kiosk</h2>
          <p className="max-[860px]:col-start-2" data-editable="stockists-2-address">Pier 2, Sample Harbour</p>
          <p data-editable="stockists-2-hours" className="kicker max-[860px]:col-start-2">11:00 to 20:00</p>
        </article>
        <article className="stockist group grid grid-cols-[6rem_1.2fr_1.4fr_auto] max-[860px]:grid-cols-[4rem_1fr] gap-y-4 gap-x-8 items-center py-[1.4rem] border-b border-[var(--color-border)]">
          <img className="w-20 max-[860px]:w-16 transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[6%] group-hover:-rotate-7" data-editable="stockists-3-image" src="/images/cap-thunderstorm.webp" alt="" loading="lazy" width="434" height="339" />
          <h2 data-editable="stockists-3-name" className="display text-[clamp(1.7rem,3.2vw,3.4rem)]">Market Hall</h2>
          <p className="max-[860px]:col-start-2" data-editable="stockists-3-address">Stall 14, Sample Market</p>
          <p data-editable="stockists-3-hours" className="kicker max-[860px]:col-start-2">10:00 to 18:00</p>
        </article>
      </section>

      <section data-page-id="stockists" data-section-id="stockists-outro" className="mt-12">
        <Link to="/contact" className="pill-button">
          <span data-editable="stockists-cta">Stock Sparkcraft</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  )
}
