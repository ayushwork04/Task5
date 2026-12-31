import { Link } from 'react-router-dom'
import Floater from '../../../motion/Floater.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import Ticker from '../../../motion/Ticker.jsx'

export default function GoldenHourPanel() {
  return (
    <article className="panel theme-golden-hour" data-ink="golden" data-page-id="home" data-section-id="home-gallery-golden-hour">
      <img data-editable="home-gallery-golden-hour-backdrop" className="scene-backdrop" src="/images/bg-golden-hour.webp" alt="" loading="lazy" width="1600" height="1000" />
      <Ticker>
          <span data-editable="home-gallery-golden-hour-ticker-1">Smoked cola</span>
          <span data-editable="home-gallery-golden-hour-ticker-2">5°C</span>
          <span data-editable="home-gallery-golden-hour-ticker-3">Dark Cola</span>
          <span data-editable="home-gallery-golden-hour-ticker-4">Espresso</span>
      </Ticker>
      <p className="panel-words display" aria-hidden="true">
        <span data-editable="home-gallery-golden-hour-word-start" className="slide-word-start">Dark</span>
        <span data-editable="home-gallery-golden-hour-word-end" className="slide-word-end">Cola</span>
      </p>
      <div className="panel-cone">
        <Ribbon variant="wrap">
          <img data-editable="home-gallery-golden-hour-cone" src="/images/bottle-golden-hour.webp" alt="Chilled bronze-brown espresso smoked cola craft soda bottle" loading="lazy" width="501" height="1224" />
        </Ribbon>
      </div>
      <Floater x={18.4} y={11.1} size={4.3} depth={0.5} blur={0} turn={27}>
        <img data-editable="home-gallery-golden-hour-float-01" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={1.5} y={29.2} size={6.6} depth={1.3} blur={2} turn={31}>
        <img data-editable="home-gallery-golden-hour-float-02" src="/images/coffee-bean-a.webp" alt="" loading="lazy" width="354" height="354" />
      </Floater>
      <Floater x={66.8} y={9.3} size={4.9} depth={0.8} blur={0} turn={24}>
        <img data-editable="home-gallery-golden-hour-float-03" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
      </Floater>
      <Floater x={78.6} y={11.7} size={4.2} depth={0.6} blur={0} turn={7}>
        <img data-editable="home-gallery-golden-hour-float-04" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
      </Floater>
      <Floater x={8.7} y={59.4} size={2.8} depth={0.5} blur={0} turn={-58}>
        <img data-editable="home-gallery-golden-hour-float-05" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <Floater x={64.9} y={57.9} size={5.9} depth={1.2} blur={1} turn={-34}>
        <img data-editable="home-gallery-golden-hour-float-06" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
      </Floater>
      <Floater x={61.5} y={70.4} size={4.2} depth={0.7} blur={0} turn={-34}>
        <img data-editable="home-gallery-golden-hour-float-07" src="/images/coffee-bean-a.webp" alt="" loading="lazy" width="354" height="354" />
      </Floater>
      <Floater x={76.7} y={67.6} size={3.8} depth={0.9} blur={0} turn={-53}>
        <img data-editable="home-gallery-golden-hour-float-08" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
      </Floater>
      <Floater x={48.5} y={85.6} size={3.9} depth={0.8} blur={0} turn={-34}>
        <img data-editable="home-gallery-golden-hour-float-09" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
      </Floater>
      <Floater x={55.9} y={39.4} size={2.8} depth={0.5} blur={0} turn={-49}>
        <img data-editable="home-gallery-golden-hour-float-10" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
      </Floater>
      <div className="panel-copy">
        <p data-editable="home-gallery-golden-hour-kicker" className="kicker">Batch 02 / 06 · Dark Cola</p>
        <p data-editable="home-gallery-golden-hour-high" className="panel-high display">5°C</p>
        <h3 data-editable="home-gallery-golden-hour-name" className="panel-name">Espresso &amp; Smoked Cola</h3>
      </div>
      <Link to="/#build" state={{ forecast: 'golden-hour' }} className="pill-button panel-link">
        <span data-editable="home-gallery-golden-hour-cta">Mix with this</span>
        <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
