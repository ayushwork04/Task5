import { Link } from 'react-router-dom'
import BadgeRing from '../../../motion/BadgeRing.jsx'
import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'

export default function HeatwaveSlide() {
  return (
    <article className="slide theme-heatwave" data-theme="heatwave" data-page-id="home" data-section-id="home-hero-heatwave">
      <div className="slide-scene">
        <img data-editable="home-hero-heatwave-backdrop" className="scene-backdrop" src="/images/bg-heatwave.webp" alt="" fetchPriority="high" width="1600" height="1000" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-heatwave-word-start" className="slide-word slide-word-start">Blood</span>
          <span data-editable="home-hero-heatwave-word-end" className="slide-word slide-word-end">Fizz</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-heatwave-cone" src="/images/bottle-heatwave.webp" alt="Chilled coral-red blood orange and chili craft soda bottle" fetchPriority="high" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.8} y={0.2} size={7.9} depth={1.4} blur={2} turn={17}>
          <img data-editable="home-hero-heatwave-float-01" src="/images/blood-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={36.4} y={8.4} size={6.6} depth={0.7} blur={0} turn={56}>
          <img data-editable="home-hero-heatwave-float-02" src="/images/blood-slice.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={57.1} y={9.8} size={4.8} depth={0.6} blur={0} turn={31}>
          <img data-editable="home-hero-heatwave-float-03" src="/images/chili.webp" alt="" loading="lazy" width="332" height="332" />
        </Floater>
        <Floater x={68.9} y={8.6} size={8.0} depth={1.1} blur={0} turn={21}>
          <img data-editable="home-hero-heatwave-float-04" src="/images/blood-orange.webp" alt="" loading="lazy" width="326" height="326" />
        </Floater>
        <Floater x={84.7} y={12.7} size={4.1} depth={0.6} blur={0} turn={58}>
          <img data-editable="home-hero-heatwave-float-05" src="/images/blood-slice.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={95.1} y={20.2} size={4.2} depth={0.7} blur={0} turn={-52}>
          <img data-editable="home-hero-heatwave-float-06" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={67.4} y={38.2} size={8.2} depth={1.3} blur={0} turn={39}>
          <img data-editable="home-hero-heatwave-float-07" src="/images/blood-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={31.5} y={60.8} size={4.6} depth={0.6} blur={0} turn={32}>
          <img data-editable="home-hero-heatwave-float-08" src="/images/chili.webp" alt="" loading="lazy" width="332" height="332" />
        </Floater>
        <Floater x={40.8} y={64.5} size={4.5} depth={0.7} blur={0} turn={-6}>
          <img data-editable="home-hero-heatwave-float-09" src="/images/chili.webp" alt="" loading="lazy" width="332" height="332" />
        </Floater>
        <Floater x={62.2} y={75.4} size={5.2} depth={0.8} blur={0} turn={59}>
          <img data-editable="home-hero-heatwave-float-10" src="/images/blood-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={73.3} y={79.4} size={3.6} depth={0.6} blur={0} turn={3}>
          <img data-editable="home-hero-heatwave-float-11" src="/images/blood-orange.webp" alt="" loading="lazy" width="326" height="326" />
        </Floater>
        <Floater x={47.6} y={86.2} size={6.5} depth={0.9} blur={0} turn={20}>
          <img data-editable="home-hero-heatwave-float-12" src="/images/blood-slice.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={-1.9} y={75.6} size={13.0} depth={1.7} blur={3} turn={13}>
          <img data-editable="home-hero-heatwave-float-13" src="/images/blood-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={79.5} y={78.4} size={8.2} depth={1.4} blur={1} turn={55}>
          <img data-editable="home-hero-heatwave-float-14" src="/images/chili.webp" alt="" loading="lazy" width="332" height="332" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-heatwave-kicker" className="slide-kicker kicker">Batch 01 / 06 · Blood Fizz</p>
        <h1 className="slide-title display">
          <MaskLine><span data-editable="home-hero-heatwave-title-1">Spark on</span></MaskLine>
          <MaskLine><span data-editable="home-hero-heatwave-title-2">purpose.</span></MaskLine>
        </h1>
        <p className="slide-text">
          <strong data-editable="home-hero-heatwave-flavour">Blood Orange &amp; Chili.</strong>{' '}
          <span data-editable="home-hero-heatwave-description">Cold-pressed Sicilian blood orange juice carbonated to a sharp snap, finished with a slow-blooming red chili warmth.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-heatwave-pill-1">Blood orange</li>
          <li data-editable="home-hero-heatwave-pill-2">Red chili</li>
          <li data-editable="home-hero-heatwave-pill-3">High fizz</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'heatwave' }} className="pill-button">
          <span data-editable="home-hero-heatwave-cta">Mix a blood fizz pack</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-heatwave-badge-text">High pressure · Sparkcraft ·</span></BadgeRing>
          <strong data-editable="home-hero-heatwave-badge-value" className="badge-value display">4°C</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-heatwave-fact-high-label" className="kicker">Serve at</dt>
            <dd data-editable="home-hero-heatwave-fact-high">4°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-heatwave-fact-texture-label" className="kicker">Fizz</dt>
            <dd data-editable="home-hero-heatwave-fact-texture">Crisp</dd>
          </div>
          <div>
            <dt data-editable="home-hero-heatwave-fact-scoops-label" className="kicker">Bottle</dt>
            <dd data-editable="home-hero-heatwave-fact-scoops">355 ml</dd>
          </div>
          <div>
            <dt data-editable="home-hero-heatwave-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-heatwave-fact-pairs">Long afternoons</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
