import { Link } from 'react-router-dom'
import Floater from '../../../motion/Floater.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import Ticker from '../../../motion/Ticker.jsx'

export default function HeatwavePanel() {
  return (
    <article className="panel theme-heatwave" data-ink="heatwave" data-page-id="home" data-section-id="home-gallery-heatwave">
      <Ticker>
          <span data-editable="home-gallery-heatwave-ticker-1">Melt on purpose</span>
          <span data-editable="home-gallery-heatwave-ticker-2">−12°C</span>
          <span data-editable="home-gallery-heatwave-ticker-3">Heatwave</span>
          <span data-editable="home-gallery-heatwave-ticker-4">Black cherry</span>
      </Ticker>
      <p className="panel-words display" aria-hidden="true">
        <span data-editable="home-gallery-heatwave-word-start" className="slide-word-start">Heat</span>
        <span data-editable="home-gallery-heatwave-word-end" className="slide-word-end">Wave</span>
      </p>
      <div className="panel-cone">
        <Ribbon variant="wrap">
          <img data-editable="home-gallery-heatwave-cone" src="/images/cone-heatwave.webp" alt="Raspberry and dark chocolate cone topped with raspberries" loading="lazy" width="501" height="1224" />
        </Ribbon>
      </div>
      <Floater x={20.1} y={12.0} size={4.0} depth={0.5} blur={0} turn={23}>
        <img data-editable="home-gallery-heatwave-float-01" src="/images/raspberry-a.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={4.0} y={29.3} size={5.9} depth={1.3} blur={2} turn={-12}>
        <img data-editable="home-gallery-heatwave-float-02" src="/images/raspberry-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={66.5} y={13.3} size={4.6} depth={0.8} blur={0} turn={6}>
        <img data-editable="home-gallery-heatwave-float-03" src="/images/raspberry-c.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={81.6} y={11.8} size={3.7} depth={0.6} blur={0} turn={-40}>
        <img data-editable="home-gallery-heatwave-float-04" src="/images/choc-shard.webp" alt="" loading="lazy" width="320" height="320" />
      </Floater>
      <Floater x={10.3} y={58.5} size={3.1} depth={0.5} blur={0} turn={-9}>
        <img data-editable="home-gallery-heatwave-float-05" src="/images/raspberry-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={65.5} y={56.7} size={6.1} depth={1.2} blur={1} turn={-52}>
        <img data-editable="home-gallery-heatwave-float-06" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
      </Floater>
      <Floater x={61.7} y={69.8} size={3.9} depth={0.7} blur={0} turn={-25}>
        <img data-editable="home-gallery-heatwave-float-07" src="/images/raspberry-a.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={76.8} y={68.3} size={3.8} depth={0.9} blur={0} turn={21}>
        <img data-editable="home-gallery-heatwave-float-08" src="/images/choc-curl.webp" alt="" loading="lazy" width="328" height="328" />
      </Floater>
      <Floater x={47.2} y={86.3} size={4.1} depth={0.8} blur={0} turn={59}>
        <img data-editable="home-gallery-heatwave-float-09" src="/images/raspberry-c.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={56.4} y={39.6} size={3.1} depth={0.5} blur={0} turn={-28}>
        <img data-editable="home-gallery-heatwave-float-10" src="/images/raspberry-a.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <div className="panel-copy">
        <p data-editable="home-gallery-heatwave-kicker" className="kicker">Front 01 / 06 · Heatwave</p>
        <p data-editable="home-gallery-heatwave-high" className="panel-high display">−12°</p>
        <h3 data-editable="home-gallery-heatwave-name" className="panel-name">Black Cherry Ripple</h3>
      </div>
      <Link to="/#build" state={{ forecast: 'heatwave' }} className="pill-button panel-link">
        <span data-editable="home-gallery-heatwave-cta">Build with this</span>
        <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
