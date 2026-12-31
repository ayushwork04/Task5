import { Link } from 'react-router-dom'
import Floater from '../../../motion/Floater.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import Ticker from '../../../motion/Ticker.jsx'

export default function MonsoonPanel() {
  return (
    <article className="panel theme-monsoon" data-ink="monsoon" data-page-id="home" data-section-id="home-gallery-monsoon">
      <img data-editable="home-gallery-monsoon-backdrop" className="scene-backdrop" src="/images/bg-monsoon.webp" alt="" loading="lazy" width="1600" height="1000" />
      <Ticker>
          <span data-editable="home-gallery-monsoon-ticker-1">Spearmint</span>
          <span data-editable="home-gallery-monsoon-ticker-2">3°C</span>
          <span data-editable="home-gallery-monsoon-ticker-3">Yuzu Mint</span>
          <span data-editable="home-gallery-monsoon-ticker-4">Cucumber</span>
      </Ticker>
      <p className="panel-words display" aria-hidden="true">
        <span data-editable="home-gallery-monsoon-word-start" className="slide-word-start">Yuzu</span>
        <span data-editable="home-gallery-monsoon-word-end" className="slide-word-end">Mint</span>
      </p>
      <div className="panel-cone">
        <Ribbon variant="wrap">
          <img data-editable="home-gallery-monsoon-cone" src="/images/bottle-monsoon.webp" alt="Chilled emerald-mint botanical yuzu soda bottle" loading="lazy" width="501" height="1224" />
        </Ribbon>
      </div>
      <Floater x={18.6} y={11.6} size={4.3} depth={0.5} blur={0} turn={55}>
        <img data-editable="home-gallery-monsoon-float-01" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
      </Floater>
      <Floater x={2.2} y={24.7} size={5.9} depth={1.3} blur={2} turn={-19}>
        <img data-editable="home-gallery-monsoon-float-02" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
      </Floater>
      <Floater x={66.0} y={12.6} size={4.7} depth={0.8} blur={0} turn={60}>
        <img data-editable="home-gallery-monsoon-float-03" src="/images/cucumber-slice.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={81.6} y={12.9} size={4.1} depth={0.6} blur={0} turn={9}>
        <img data-editable="home-gallery-monsoon-float-04" src="/images/yuzu-half.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={9.8} y={55.2} size={2.7} depth={0.5} blur={0} turn={33}>
        <img data-editable="home-gallery-monsoon-float-05" src="/images/yuzu-slice.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={64.9} y={54.6} size={5.8} depth={1.2} blur={1} turn={58}>
        <img data-editable="home-gallery-monsoon-float-06" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
      </Floater>
      <Floater x={61.0} y={69.0} size={3.5} depth={0.7} blur={0} turn={7}>
        <img data-editable="home-gallery-monsoon-float-07" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
      </Floater>
      <Floater x={74.8} y={66.4} size={3.3} depth={0.9} blur={0} turn={-54}>
        <img data-editable="home-gallery-monsoon-float-08" src="/images/cucumber-slice.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={48.3} y={84.3} size={3.8} depth={0.8} blur={0} turn={-1}>
        <img data-editable="home-gallery-monsoon-float-09" src="/images/yuzu-half.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={56.4} y={40.1} size={2.6} depth={0.5} blur={0} turn={44}>
        <img data-editable="home-gallery-monsoon-float-10" src="/images/yuzu-slice.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <div className="panel-copy">
        <p data-editable="home-gallery-monsoon-kicker" className="kicker">Batch 03 / 06 · Yuzu Mint</p>
        <p data-editable="home-gallery-monsoon-high" className="panel-high display">3°C</p>
        <h3 data-editable="home-gallery-monsoon-name" className="panel-name">Cucumber &amp; Yuzu Mint</h3>
      </div>
      <Link to="/#build" state={{ forecast: 'monsoon' }} className="pill-button panel-link">
        <span data-editable="home-gallery-monsoon-cta">Mix with this</span>
        <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
