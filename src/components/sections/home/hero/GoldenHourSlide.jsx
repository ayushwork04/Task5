import { Link } from 'react-router-dom'
import BadgeRing from '../../../motion/BadgeRing.jsx'
import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import SkyCanvas from '../../../motion/SkyCanvas.jsx'
export default function GoldenHourSlide() {
  return (
    <article className="slide theme-golden-hour" data-theme="golden" data-page-id="home" data-section-id="home-hero-golden-hour">
      <div className="slide-scene">
        <img data-editable="home-hero-golden-hour-backdrop" className="scene-backdrop" src="/images/bg-golden-hour.webp" alt="" loading="lazy" width="1600" height="1000" />
        <SkyCanvas kind="dust" />
        <div className="sky-rays" aria-hidden="true" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-golden-hour-word-start" className="slide-word slide-word-start">Dark</span>
          <span data-editable="home-hero-golden-hour-word-end" className="slide-word slide-word-end">Cola</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-golden-hour-cone" src="/images/bottle-golden-hour.webp" alt="Chilled bronze-brown espresso smoked cola craft soda bottle" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.8} y={-1.9} size={7.9} depth={1.4} blur={2} turn={-41}>
          <img data-editable="home-hero-golden-hour-float-01" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={35.2} y={5.7} size={6.5} depth={0.7} blur={0} turn={-23}>
          <img data-editable="home-hero-golden-hour-float-02" src="/images/coffee-bean-a.webp" alt="" loading="lazy" width="354" height="354" />
        </Floater>
        <Floater x={57.0} y={12.3} size={4.7} depth={0.6} blur={0} turn={8}>
          <img data-editable="home-hero-golden-hour-float-03" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
        </Floater>
        <Floater x={68.6} y={8.3} size={8.7} depth={1.1} blur={0} turn={-27}>
          <img data-editable="home-hero-golden-hour-float-04" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
        </Floater>
        <Floater x={82.6} y={16.1} size={4.8} depth={0.6} blur={0} turn={43}>
          <img data-editable="home-hero-golden-hour-float-05" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={94.2} y={17.9} size={3.7} depth={0.7} blur={0} turn={-23}>
          <img data-editable="home-hero-golden-hour-float-06" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={68.9} y={37.1} size={9.8} depth={1.3} blur={0} turn={52}>
          <img data-editable="home-hero-golden-hour-float-07" src="/images/coffee-bean-a.webp" alt="" loading="lazy" width="354" height="354" />
        </Floater>
        <Floater x={32.6} y={60.7} size={4.5} depth={0.6} blur={0} turn={-11}>
          <img data-editable="home-hero-golden-hour-float-08" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
        </Floater>
        <Floater x={39.5} y={63.5} size={4.2} depth={0.7} blur={0} turn={-49}>
          <img data-editable="home-hero-golden-hour-float-09" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
        </Floater>
        <Floater x={63.9} y={75.5} size={5.8} depth={0.8} blur={0} turn={47}>
          <img data-editable="home-hero-golden-hour-float-10" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={73.9} y={82.0} size={4.1} depth={0.6} blur={0} turn={52}>
          <img data-editable="home-hero-golden-hour-float-11" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={47.9} y={85.3} size={6.1} depth={0.9} blur={0} turn={-6}>
          <img data-editable="home-hero-golden-hour-float-12" src="/images/coffee-bean-a.webp" alt="" loading="lazy" width="354" height="354" />
        </Floater>
        <Floater x={-2.7} y={75.7} size={11.2} depth={1.7} blur={3} turn={-21}>
          <img data-editable="home-hero-golden-hour-float-13" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
        </Floater>
        <Floater x={79.2} y={79.4} size={7.3} depth={1.4} blur={1} turn={-1}>
          <img data-editable="home-hero-golden-hour-float-14" src="/images/coffee-bean-b.webp" alt="" loading="lazy" width="349" height="349" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-golden-hour-kicker" className="slide-kicker kicker">Batch 02 / 06 · Dark Cola</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-golden-hour-title-1">Roasted,</span></MaskLine>
          <MaskLine><span data-editable="home-hero-golden-hour-title-2">slow gold.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-golden-hour-flavour">Espresso &amp; Smoked Cola.</strong>{' '}
          <span data-editable="home-hero-golden-hour-description">Cold-brewed single-origin espresso layered over caramelized kola nut, toasted vanilla bean, and crisp sparkling water.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-golden-hour-pill-1">Kola nut</li>
          <li data-editable="home-hero-golden-hour-pill-2">Espresso</li>
          <li data-editable="home-hero-golden-hour-pill-3">Burnt sugar</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'golden-hour' }} className="pill-button">
          <span data-editable="home-hero-golden-hour-cta">Mix a dark cola pack</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-golden-hour-badge-text">Dark Cola · Sparkcraft ·</span></BadgeRing>
          <strong data-editable="home-hero-golden-hour-badge-value" className="badge-value display">5°C</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-golden-hour-fact-high-label" className="kicker">Serve at</dt>
            <dd data-editable="home-hero-golden-hour-fact-high">5°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-golden-hour-fact-texture-label" className="kicker">Fizz</dt>
            <dd data-editable="home-hero-golden-hour-fact-texture">Velvet-brisk</dd>
          </div>
          <div>
            <dt data-editable="home-hero-golden-hour-fact-scoops-label" className="kicker">Bottle</dt>
            <dd data-editable="home-hero-golden-hour-fact-scoops">355 ml</dd>
          </div>
          <div>
            <dt data-editable="home-hero-golden-hour-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-golden-hour-fact-pairs">Late-night records</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
