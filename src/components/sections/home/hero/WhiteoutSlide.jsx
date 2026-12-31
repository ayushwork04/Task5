import { Link } from 'react-router-dom'
import BadgeRing from '../../../motion/BadgeRing.jsx'
import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import SkyCanvas from '../../../motion/SkyCanvas.jsx'
export default function WhiteoutSlide() {
  return (
    <article className="slide theme-whiteout" data-theme="whiteout" data-page-id="home" data-section-id="home-hero-whiteout">
      <div className="slide-scene">
        <img data-editable="home-hero-whiteout-backdrop" className="scene-backdrop" src="/images/bg-whiteout.webp" alt="" loading="lazy" width="1600" height="1000" />
        <SkyCanvas kind="snow" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-whiteout-word-start" className="slide-word slide-word-start">Glacier</span>
          <span data-editable="home-hero-whiteout-word-end" className="slide-word slide-word-end">Lychee</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-whiteout-cone" src="/images/bottle-whiteout.webp" alt="Chilled frosted blue sparkling lychee soda bottle" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.9} y={2.2} size={7.4} depth={1.4} blur={2} turn={30}>
          <img data-editable="home-hero-whiteout-float-01" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={35.0} y={6.3} size={6.9} depth={0.7} blur={0} turn={4}>
          <img data-editable="home-hero-whiteout-float-02" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={55.1} y={11.7} size={5.0} depth={0.6} blur={0} turn={-2}>
          <img data-editable="home-hero-whiteout-float-03" src="/images/lychee-open.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={68.6} y={7.4} size={8.8} depth={1.1} blur={0} turn={-9}>
          <img data-editable="home-hero-whiteout-float-04" src="/images/coconut-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={82.2} y={12.7} size={4.0} depth={0.6} blur={0} turn={-26}>
          <img data-editable="home-hero-whiteout-float-05" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={95.1} y={18.9} size={4.4} depth={0.7} blur={0} turn={32}>
          <img data-editable="home-hero-whiteout-float-06" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={67.3} y={34.8} size={10.1} depth={1.3} blur={0} turn={-52}>
          <img data-editable="home-hero-whiteout-float-07" src="/images/ice-cube.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={32.6} y={60.6} size={4.2} depth={0.6} blur={0} turn={-53}>
          <img data-editable="home-hero-whiteout-float-08" src="/images/lychee-open.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={39.0} y={65.9} size={4.2} depth={0.7} blur={0} turn={23}>
          <img data-editable="home-hero-whiteout-float-09" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={62.6} y={72.6} size={5.6} depth={0.8} blur={0} turn={17}>
          <img data-editable="home-hero-whiteout-float-10" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={73.1} y={82.1} size={4.0} depth={0.6} blur={0} turn={-36}>
          <img data-editable="home-hero-whiteout-float-11" src="/images/ice-cube-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={47.4} y={85.7} size={6.5} depth={0.9} blur={0} turn={14}>
          <img data-editable="home-hero-whiteout-float-12" src="/images/lychee-open.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={-1.8} y={75.0} size={11.7} depth={1.7} blur={3} turn={52}>
          <img data-editable="home-hero-whiteout-float-13" src="/images/coconut-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={79.8} y={76.4} size={8.3} depth={1.4} blur={1} turn={8}>
          <img data-editable="home-hero-whiteout-float-14" src="/images/lychee.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-whiteout-kicker" className="slide-kicker kicker">Batch 06 / 06 · Glacier Lychee</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-whiteout-title-1">Pure,</span></MaskLine>
          <MaskLine><span data-editable="home-hero-whiteout-title-2">ice-cold.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-whiteout-flavour">Sparkling Lychee &amp; Coconut Water.</strong>{' '}
          <span data-editable="home-hero-whiteout-description">Delicate floral lychee nectar, chilled coconut water, and ultra-fine alpine carbonation. Cleanest sip in the fridge.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-whiteout-pill-1">Lychee nectar</li>
          <li data-editable="home-hero-whiteout-pill-2">Coconut water</li>
          <li data-editable="home-hero-whiteout-pill-3">Micro-bubbles</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'whiteout' }} className="pill-button">
          <span data-editable="home-hero-whiteout-cta">Mix a glacier lychee pack</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-whiteout-badge-text">Glacier Lychee · Sparkcraft ·</span></BadgeRing>
          <strong data-editable="home-hero-whiteout-badge-value" className="badge-value display">2°C</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-whiteout-fact-high-label" className="kicker">Serve at</dt>
            <dd data-editable="home-hero-whiteout-fact-high">2°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-whiteout-fact-texture-label" className="kicker">Fizz</dt>
            <dd data-editable="home-hero-whiteout-fact-texture">Silky-fine</dd>
          </div>
          <div>
            <dt data-editable="home-hero-whiteout-fact-scoops-label" className="kicker">Bottle</dt>
            <dd data-editable="home-hero-whiteout-fact-scoops">355 ml</dd>
          </div>
          <div>
            <dt data-editable="home-hero-whiteout-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-whiteout-fact-pairs">Doing nothing</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
