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
        <SkyCanvas kind="dust" />
        <div className="sky-rays" aria-hidden="true" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-golden-hour-word-start" className="slide-word slide-word-start">Golden</span>
          <span data-editable="home-hero-golden-hour-word-end" className="slide-word slide-word-end">Hour</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-golden-hour-cone" src="/images/cone-golden-hour.webp" alt="Brown butter cone topped with hazelnuts and amber brittle" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.8} y={-1.9} size={7.9} depth={1.4} blur={2} turn={-41}>
          <img data-editable="home-hero-golden-hour-float-01" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={35.2} y={5.7} size={6.5} depth={0.7} blur={0} turn={-23}>
          <img data-editable="home-hero-golden-hour-float-02" src="/images/brittle-a.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={57.0} y={12.3} size={4.7} depth={0.6} blur={0} turn={8}>
          <img data-editable="home-hero-golden-hour-float-03" src="/images/hazelnut-a.webp" alt="" loading="lazy" width="348" height="348" />
        </Floater>
        <Floater x={68.6} y={8.3} size={8.7} depth={1.1} blur={0} turn={-27}>
          <img data-editable="home-hero-golden-hour-float-04" src="/images/brittle-b.webp" alt="" loading="lazy" width="304" height="304" />
        </Floater>
        <Floater x={82.6} y={16.1} size={4.8} depth={0.6} blur={0} turn={43}>
          <img data-editable="home-hero-golden-hour-float-05" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={94.2} y={17.9} size={3.7} depth={0.7} blur={0} turn={-23}>
          <img data-editable="home-hero-golden-hour-float-06" src="/images/hazelnut-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={68.9} y={37.1} size={9.8} depth={1.3} blur={0} turn={52}>
          <img data-editable="home-hero-golden-hour-float-07" src="/images/brittle-a.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={32.6} y={60.7} size={4.5} depth={0.6} blur={0} turn={-11}>
          <img data-editable="home-hero-golden-hour-float-08" src="/images/hazelnut-a.webp" alt="" loading="lazy" width="348" height="348" />
        </Floater>
        <Floater x={39.5} y={63.5} size={4.2} depth={0.7} blur={0} turn={-49}>
          <img data-editable="home-hero-golden-hour-float-09" src="/images/brittle-b.webp" alt="" loading="lazy" width="304" height="304" />
        </Floater>
        <Floater x={63.9} y={75.5} size={5.8} depth={0.8} blur={0} turn={47}>
          <img data-editable="home-hero-golden-hour-float-10" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={73.9} y={82.0} size={4.1} depth={0.6} blur={0} turn={52}>
          <img data-editable="home-hero-golden-hour-float-11" src="/images/hazelnut-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={47.9} y={85.3} size={6.1} depth={0.9} blur={0} turn={-6}>
          <img data-editable="home-hero-golden-hour-float-12" src="/images/brittle-a.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={-2.7} y={75.7} size={11.2} depth={1.7} blur={3} turn={-21}>
          <img data-editable="home-hero-golden-hour-float-13" src="/images/brittle-b.webp" alt="" loading="lazy" width="304" height="304" />
        </Floater>
        <Floater x={79.2} y={79.4} size={7.3} depth={1.4} blur={1} turn={-1}>
          <img data-editable="home-hero-golden-hour-float-14" src="/images/hazelnut-a.webp" alt="" loading="lazy" width="348" height="348" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-golden-hour-kicker" className="slide-kicker kicker">Forecast 02 / 06 · Golden Hour</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-golden-hour-title-1">Late light,</span></MaskLine>
          <MaskLine><span data-editable="home-hero-golden-hour-title-2">slow gold.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-golden-hour-flavour">Salted Caramel &amp; Honeycomb.</strong>{' '}
          <span data-editable="home-hero-golden-hour-description">Caramel taken right to the edge of burnt, rippled through brown-butter cream, with shards of honeycomb that shatter like glass.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-golden-hour-pill-1">Burnt caramel</li>
          <li data-editable="home-hero-golden-hour-pill-2">Honeycomb</li>
          <li data-editable="home-hero-golden-hour-pill-3">Sea salt</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'golden-hour' }} className="pill-button">
          <span data-editable="home-hero-golden-hour-cta">Build a golden hour cone</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-golden-hour-badge-text">Golden Hour warning · Softspin ·</span></BadgeRing>
          <strong data-editable="home-hero-golden-hour-badge-value" className="badge-value display">−11°</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-golden-hour-fact-high-label" className="kicker">High</dt>
            <dd data-editable="home-hero-golden-hour-fact-high">−11°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-golden-hour-fact-texture-label" className="kicker">Texture</dt>
            <dd data-editable="home-hero-golden-hour-fact-texture">Chewy-crisp</dd>
          </div>
          <div>
            <dt data-editable="home-hero-golden-hour-fact-scoops-label" className="kicker">Scoops</dt>
            <dd data-editable="home-hero-golden-hour-fact-scoops">Two</dd>
          </div>
          <div>
            <dt data-editable="home-hero-golden-hour-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-golden-hour-fact-pairs">The last hour of sun</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
