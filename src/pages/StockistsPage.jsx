import { useRef } from 'react'
import { Link } from 'react-router-dom'
import MaskLine from '../components/motion/MaskLine.jsx'
import usePageReveal from '../hooks/usePageReveal.js'

export default function StockistsPage() {
  const root = useRef(null)
  usePageReveal(root)

  return (
    <div ref={root} className="page">
      <section data-page-id="stockists" data-section-id="stockists-intro">
        <p data-editable="stockists-kicker" className="kicker">Stockists</p>
        <h1 className="page-title display">
          <MaskLine><span data-editable="stockists-title-1">Find your</span></MaskLine>
          <MaskLine><span data-editable="stockists-title-2">cold front.</span></MaskLine>
        </h1>
        <p data-editable="stockists-text" className="page-text">Three counters keep all six forecasts in the freezer. If the one you want has sold out, ask what is coming in next.</p>
      </section>

      {/* Sample locations for a fictional brand: replace with confirmed names, streets and hours. */}
      <section className="stockist-list" data-page-id="stockists" data-section-id="stockists-list" aria-label="Counters">
        <article className="stockist">
          <img data-editable="stockists-1-image" src="/images/scoop-heatwave.webp" alt="" loading="lazy" width="432" height="379" />
          <h2 data-editable="stockists-1-name" className="display">The Churnhouse</h2>
          <p data-editable="stockists-1-address">1 Sample Street, Old Town</p>
          <p data-editable="stockists-1-hours" className="kicker">12:00 until late</p>
        </article>
        <article className="stockist">
          <img data-editable="stockists-2-image" src="/images/scoop-monsoon.webp" alt="" loading="lazy" width="436" height="374" />
          <h2 data-editable="stockists-2-name" className="display">Harbour Kiosk</h2>
          <p data-editable="stockists-2-address">Pier 2, Sample Harbour</p>
          <p data-editable="stockists-2-hours" className="kicker">11:00 to 20:00</p>
        </article>
        <article className="stockist">
          <img data-editable="stockists-3-image" src="/images/scoop-thunderstorm.webp" alt="" loading="lazy" width="434" height="368" />
          <h2 data-editable="stockists-3-name" className="display">Market Hall</h2>
          <p data-editable="stockists-3-address">Stall 14, Sample Market</p>
          <p data-editable="stockists-3-hours" className="kicker">10:00 to 18:00</p>
        </article>
      </section>

      <section data-page-id="stockists" data-section-id="stockists-outro" style={{ marginTop: '3rem' }}>
        <Link to="/contact" className="pill-button">
          <span data-editable="stockists-cta">Stock Softspin</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  )
}
