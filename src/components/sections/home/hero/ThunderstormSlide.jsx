import { Link } from 'react-router-dom'
import BadgeRing from '../../../motion/BadgeRing.jsx'
import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import SkyCanvas from '../../../motion/SkyCanvas.jsx'
export default function ThunderstormSlide() {
  return (
    <article className="slide theme-thunderstorm" data-theme="thunder" data-page-id="home" data-section-id="home-hero-thunderstorm">
      <div className="slide-scene">
        <img data-editable="home-hero-thunderstorm-backdrop" className="scene-backdrop" src="/images/bg-thunderstorm.webp" alt="" loading="lazy" width="1600" height="1000" />
        <SkyCanvas kind="storm" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-thunderstorm-word-start" className="slide-word slide-word-start">Hibiscus</span>
          <span data-editable="home-hero-thunderstorm-word-end" className="slide-word slide-word-end">Berry</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-thunderstorm-cone" src="/images/bottle-thunderstorm.webp" alt="Chilled purple hibiscus berry craft soda bottle" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.6} y={-1.7} size={8.3} depth={1.4} blur={2} turn={-51}>
          <img data-editable="home-hero-thunderstorm-float-01" src="/images/hibiscus.webp" alt="" loading="lazy" width="344" height="344" />
        </Floater>
        <Floater x={37.5} y={6.1} size={6.6} depth={0.7} blur={0} turn={56}>
          <img data-editable="home-hero-thunderstorm-float-02" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={56.0} y={8.8} size={5.0} depth={0.6} blur={0} turn={-52}>
          <img data-editable="home-hero-thunderstorm-float-03" src="/images/blackberry-a.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={68.2} y={7.2} size={7.3} depth={1.1} blur={0} turn={12}>
          <img data-editable="home-hero-thunderstorm-float-04" src="/images/blackberry-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={82.3} y={12.7} size={4.6} depth={0.6} blur={0} turn={-53}>
          <img data-editable="home-hero-thunderstorm-float-05" src="/images/hibiscus-b.webp" alt="" loading="lazy" width="351" height="351" />
        </Floater>
        <Floater x={95.2} y={18.5} size={4.5} depth={0.7} blur={0} turn={-55}>
          <img data-editable="home-hero-thunderstorm-float-06" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={68.7} y={34.2} size={8.9} depth={1.3} blur={0} turn={9}>
          <img data-editable="home-hero-thunderstorm-float-07" src="/images/blackberry-a.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={31.8} y={58.1} size={5.0} depth={0.6} blur={0} turn={-37}>
          <img data-editable="home-hero-thunderstorm-float-08" src="/images/hibiscus.webp" alt="" loading="lazy" width="344" height="344" />
        </Floater>
        <Floater x={38.2} y={65.3} size={4.0} depth={0.7} blur={0} turn={-48}>
          <img data-editable="home-hero-thunderstorm-float-09" src="/images/blackberry-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={62.7} y={71.9} size={4.7} depth={0.8} blur={0} turn={-34}>
          <img data-editable="home-hero-thunderstorm-float-10" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={74.5} y={80.2} size={4.3} depth={0.6} blur={0} turn={-1}>
          <img data-editable="home-hero-thunderstorm-float-11" src="/images/hibiscus-b.webp" alt="" loading="lazy" width="351" height="351" />
        </Floater>
        <Floater x={48.8} y={83.8} size={6.3} depth={0.9} blur={0} turn={41}>
          <img data-editable="home-hero-thunderstorm-float-12" src="/images/blackberry-a.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={-4.0} y={77.3} size={11.0} depth={1.7} blur={3} turn={-22}>
          <img data-editable="home-hero-thunderstorm-float-13" src="/images/blackberry-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={80.1} y={79.8} size={8.5} depth={1.4} blur={1} turn={-24}>
          <img data-editable="home-hero-thunderstorm-float-14" src="/images/blackberry-a.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-thunderstorm-kicker" className="slide-kicker kicker">Batch 05 / 06 · Hibiscus Berry</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-thunderstorm-title-1">Tart, floral,</span></MaskLine>
          <MaskLine><span data-editable="home-hero-thunderstorm-title-2">electric.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-thunderstorm-flavour">Wild Berry &amp; Hibiscus.</strong>{' '}
          <span data-editable="home-hero-thunderstorm-description">Steeped crimson hibiscus petals, crushed wild blackberries, and a crisp botanical tonic finish.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-thunderstorm-pill-1">Hibiscus</li>
          <li data-editable="home-hero-thunderstorm-pill-2">Blackberry</li>
          <li data-editable="home-hero-thunderstorm-pill-3">Botanicals</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'thunderstorm' }} className="pill-button">
          <span data-editable="home-hero-thunderstorm-cta">Mix a hibiscus berry pack</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-thunderstorm-badge-text">Hibiscus Berry · Sparkcraft ·</span></BadgeRing>
          <strong data-editable="home-hero-thunderstorm-badge-value" className="badge-value display">4°C</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-high-label" className="kicker">Serve at</dt>
            <dd data-editable="home-hero-thunderstorm-fact-high">4°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-texture-label" className="kicker">Fizz</dt>
            <dd data-editable="home-hero-thunderstorm-fact-texture">Lively-tart</dd>
          </div>
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-scoops-label" className="kicker">Bottle</dt>
            <dd data-editable="home-hero-thunderstorm-fact-scoops">355 ml</dd>
          </div>
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-thunderstorm-fact-pairs">Turning the lights off</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
