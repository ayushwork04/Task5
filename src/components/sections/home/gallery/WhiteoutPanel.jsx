import { Link } from 'react-router-dom'
import Floater from '../../../motion/Floater.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import Ticker from '../../../motion/Ticker.jsx'

export default function WhiteoutPanel() {
  return (
    <article className="panel theme-whiteout" data-ink="whiteout" data-page-id="home" data-section-id="home-gallery-whiteout">
      <img data-editable="home-gallery-whiteout-backdrop" className="scene-backdrop" src="/images/bg-whiteout.webp" alt="" loading="lazy" width="1600" height="1000" />
      <Ticker>
          <span data-editable="home-gallery-whiteout-ticker-1">Coconut water</span>
          <span data-editable="home-gallery-whiteout-ticker-2">2°C</span>
          <span data-editable="home-gallery-whiteout-ticker-3">Glacier Lychee</span>
          <span data-editable="home-gallery-whiteout-ticker-4">Lychee</span>
      </Ticker>
      <p className="panel-words display" aria-hidden="true">
        <span data-editable="home-gallery-whiteout-word-start" className="slide-word-start">Glacier</span>
        <span data-editable="home-gallery-whiteout-word-end" className="slide-word-end">Lychee</span>
      </p>
      <div className="panel-cone">
        <Ribbon variant="wrap">
          <img data-editable="home-gallery-whiteout-cone" src="/images/bottle-whiteout.webp" alt="Chilled frosted blue sparkling lychee soda bottle" loading="lazy" width="501" height="1224" />
        </Ribbon>
      </div>
      <Floater x={20.2} y={14.2} size={4.7} depth={0.5} blur={0} turn={50}>
        <img data-editable="home-gallery-whiteout-float-01" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={1.9} y={26.7} size={6.2} depth={1.3} blur={2} turn={-53}>
        <img data-editable="home-gallery-whiteout-float-02" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={66.8} y={12.2} size={5.1} depth={0.8} blur={0} turn={-25}>
        <img data-editable="home-gallery-whiteout-float-03" src="/images/lychee-open.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={80.5} y={14.5} size={4.4} depth={0.6} blur={0} turn={59}>
        <img data-editable="home-gallery-whiteout-float-04" src="/images/coconut-half.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={9.8} y={56.3} size={3.3} depth={0.5} blur={0} turn={-59}>
        <img data-editable="home-gallery-whiteout-float-05" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={62.7} y={56.0} size={6.4} depth={1.2} blur={1} turn={-17}>
        <img data-editable="home-gallery-whiteout-float-06" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={62.6} y={68.8} size={3.6} depth={0.7} blur={0} turn={-19}>
        <img data-editable="home-gallery-whiteout-float-07" src="/images/ice-cube.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={74.7} y={67.2} size={3.7} depth={0.9} blur={0} turn={1}>
        <img data-editable="home-gallery-whiteout-float-08" src="/images/lychee-open.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={48.1} y={82.0} size={3.7} depth={0.8} blur={0} turn={-51}>
        <img data-editable="home-gallery-whiteout-float-09" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={57.6} y={36.2} size={3.0} depth={0.5} blur={0} turn={-4}>
        <img data-editable="home-gallery-whiteout-float-10" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <div className="panel-copy">
        <p data-editable="home-gallery-whiteout-kicker" className="kicker">Batch 06 / 06 · Glacier Lychee</p>
        <p data-editable="home-gallery-whiteout-high" className="panel-high display">2°C</p>
        <h3 data-editable="home-gallery-whiteout-name" className="panel-name">Sparkling Lychee &amp; Coconut</h3>
      </div>
      <Link to="/#build" state={{ forecast: 'whiteout' }} className="pill-button panel-link">
        <span data-editable="home-gallery-whiteout-cta">Mix with this</span>
        <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
