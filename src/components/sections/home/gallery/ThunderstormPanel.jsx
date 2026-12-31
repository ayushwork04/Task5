import { Link } from 'react-router-dom'
import Floater from '../../../motion/Floater.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import Ticker from '../../../motion/Ticker.jsx'

export default function ThunderstormPanel() {
  return (
    <article className="panel theme-thunderstorm" data-ink="thunder" data-page-id="home" data-section-id="home-gallery-thunderstorm">
      <img data-editable="home-gallery-thunderstorm-backdrop" className="scene-backdrop" src="/images/bg-thunderstorm.webp" alt="" loading="lazy" width="1600" height="1000" />
      <Ticker>
          <span data-editable="home-gallery-thunderstorm-ticker-1">Blackberry</span>
          <span data-editable="home-gallery-thunderstorm-ticker-2">4°C</span>
          <span data-editable="home-gallery-thunderstorm-ticker-3">Hibiscus Berry</span>
          <span data-editable="home-gallery-thunderstorm-ticker-4">Hibiscus</span>
      </Ticker>
      <p className="panel-words display" aria-hidden="true">
        <span data-editable="home-gallery-thunderstorm-word-start" className="slide-word-start">Hibiscus</span>
        <span data-editable="home-gallery-thunderstorm-word-end" className="slide-word-end">Berry</span>
      </p>
      <div className="panel-cone">
        <Ribbon variant="wrap">
          <img data-editable="home-gallery-thunderstorm-cone" src="/images/bottle-thunderstorm.webp" alt="Chilled purple hibiscus berry craft soda bottle" loading="lazy" width="501" height="1224" />
        </Ribbon>
      </div>
      <Floater x={20.1} y={13.4} size={4.8} depth={0.5} blur={0} turn={55}>
        <img data-editable="home-gallery-thunderstorm-float-01" src="/images/hibiscus.webp" alt="" loading="lazy" width="344" height="344" />
      </Floater>
      <Floater x={1.5} y={26.5} size={7.2} depth={1.3} blur={2} turn={-52}>
        <img data-editable="home-gallery-thunderstorm-float-02" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
      </Floater>
      <Floater x={65.8} y={10.1} size={4.2} depth={0.8} blur={0} turn={5}>
        <img data-editable="home-gallery-thunderstorm-float-03" src="/images/blackberry-a.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={81.0} y={11.1} size={3.9} depth={0.6} blur={0} turn={-60}>
        <img data-editable="home-gallery-thunderstorm-float-04" src="/images/blackberry-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={9.9} y={58.2} size={2.8} depth={0.5} blur={0} turn={-53}>
        <img data-editable="home-gallery-thunderstorm-float-05" src="/images/hibiscus-b.webp" alt="" loading="lazy" width="351" height="351" />
      </Floater>
      <Floater x={63.6} y={57.2} size={6.3} depth={1.2} blur={1} turn={-53}>
        <img data-editable="home-gallery-thunderstorm-float-06" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
      </Floater>
      <Floater x={63.0} y={73.1} size={3.9} depth={0.7} blur={0} turn={21}>
        <img data-editable="home-gallery-thunderstorm-float-07" src="/images/blackberry-a.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={75.4} y={67.4} size={3.4} depth={0.9} blur={0} turn={-3}>
        <img data-editable="home-gallery-thunderstorm-float-08" src="/images/hibiscus.webp" alt="" loading="lazy" width="344" height="344" />
      </Floater>
      <Floater x={47.1} y={84.5} size={4.1} depth={0.8} blur={0} turn={-10}>
        <img data-editable="home-gallery-thunderstorm-float-09" src="/images/blackberry-b.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={57.1} y={36.7} size={2.9} depth={0.5} blur={0} turn={-46}>
        <img data-editable="home-gallery-thunderstorm-float-10" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
      </Floater>
      <div className="panel-copy">
        <p data-editable="home-gallery-thunderstorm-kicker" className="kicker">Batch 05 / 06 · Hibiscus Berry</p>
        <p data-editable="home-gallery-thunderstorm-high" className="panel-high display">4°C</p>
        <h3 data-editable="home-gallery-thunderstorm-name" className="panel-name">Wild Berry &amp; Hibiscus</h3>
      </div>
      <Link to="/#build" state={{ forecast: 'thunderstorm' }} className="pill-button panel-link">
        <span data-editable="home-gallery-thunderstorm-cta">Mix with this</span>
        <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
