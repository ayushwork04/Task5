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
        <SkyCanvas kind="storm" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-thunderstorm-word-start" className="slide-word slide-word-start">Thunder</span>
          <span data-editable="home-hero-thunderstorm-word-end" className="slide-word slide-word-end">Storm</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-thunderstorm-cone" src="/images/cone-thunderstorm.webp" alt="Blueberry cone topped with whole blueberries and violet sugar" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.6} y={-1.7} size={8.3} depth={1.4} blur={2} turn={-51}>
          <img data-editable="home-hero-thunderstorm-float-01" src="/images/crystal-a.webp" alt="" loading="lazy" width="306" height="306" />
        </Floater>
        <Floater x={37.5} y={6.1} size={6.6} depth={0.7} blur={0} turn={56}>
          <img data-editable="home-hero-thunderstorm-float-02" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={56.0} y={8.8} size={5.0} depth={0.6} blur={0} turn={-52}>
          <img data-editable="home-hero-thunderstorm-float-03" src="/images/blueberry-trio.webp" alt="" loading="lazy" width="314" height="314" />
        </Floater>
        <Floater x={68.2} y={7.2} size={7.3} depth={1.1} blur={0} turn={12}>
          <img data-editable="home-hero-thunderstorm-float-04" src="/images/blueberry-b.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={82.3} y={12.7} size={4.6} depth={0.6} blur={0} turn={-53}>
          <img data-editable="home-hero-thunderstorm-float-05" src="/images/crystal-b.webp" alt="" loading="lazy" width="330" height="330" />
        </Floater>
        <Floater x={95.2} y={18.5} size={4.5} depth={0.7} blur={0} turn={-55}>
          <img data-editable="home-hero-thunderstorm-float-06" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={68.7} y={34.2} size={8.9} depth={1.3} blur={0} turn={9}>
          <img data-editable="home-hero-thunderstorm-float-07" src="/images/blueberry-trio.webp" alt="" loading="lazy" width="314" height="314" />
        </Floater>
        <Floater x={31.8} y={58.1} size={5.0} depth={0.6} blur={0} turn={-37}>
          <img data-editable="home-hero-thunderstorm-float-08" src="/images/crystal-a.webp" alt="" loading="lazy" width="306" height="306" />
        </Floater>
        <Floater x={38.2} y={65.3} size={4.0} depth={0.7} blur={0} turn={-48}>
          <img data-editable="home-hero-thunderstorm-float-09" src="/images/blueberry-b.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={62.7} y={71.9} size={4.7} depth={0.8} blur={0} turn={-34}>
          <img data-editable="home-hero-thunderstorm-float-10" src="/images/blueberry-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={74.5} y={80.2} size={4.3} depth={0.6} blur={0} turn={-1}>
          <img data-editable="home-hero-thunderstorm-float-11" src="/images/crystal-b.webp" alt="" loading="lazy" width="330" height="330" />
        </Floater>
        <Floater x={48.8} y={83.8} size={6.3} depth={0.9} blur={0} turn={41}>
          <img data-editable="home-hero-thunderstorm-float-12" src="/images/blueberry-trio.webp" alt="" loading="lazy" width="314" height="314" />
        </Floater>
        <Floater x={-4.0} y={77.3} size={11.0} depth={1.7} blur={3} turn={-22}>
          <img data-editable="home-hero-thunderstorm-float-13" src="/images/blueberry-b.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={80.1} y={79.8} size={8.5} depth={1.4} blur={1} turn={-24}>
          <img data-editable="home-hero-thunderstorm-float-14" src="/images/blueberry-trio.webp" alt="" loading="lazy" width="314" height="314" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-thunderstorm-kicker" className="slide-kicker kicker">Forecast 05 / 06 · Thunderstorm</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-thunderstorm-title-1">Loud, purple,</span></MaskLine>
          <MaskLine><span data-editable="home-hero-thunderstorm-title-2">electric.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-thunderstorm-flavour">Ube &amp; Blackberry.</strong>{' '}
          <span data-editable="home-hero-thunderstorm-description">Roasted ube cream with a blackberry ripple that lands like a bass note, under a crackle of violet sugar.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-thunderstorm-pill-1">Roasted ube</li>
          <li data-editable="home-hero-thunderstorm-pill-2">Blackberry</li>
          <li data-editable="home-hero-thunderstorm-pill-3">Violet sugar</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'thunderstorm' }} className="pill-button">
          <span data-editable="home-hero-thunderstorm-cta">Build a thunderstorm cone</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-thunderstorm-badge-text">Thunderstorm warning · Softspin ·</span></BadgeRing>
          <strong data-editable="home-hero-thunderstorm-badge-value" className="badge-value display">−12°</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-high-label" className="kicker">High</dt>
            <dd data-editable="home-hero-thunderstorm-fact-high">−12°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-texture-label" className="kicker">Texture</dt>
            <dd data-editable="home-hero-thunderstorm-fact-texture">Plush</dd>
          </div>
          <div>
            <dt data-editable="home-hero-thunderstorm-fact-scoops-label" className="kicker">Scoops</dt>
            <dd data-editable="home-hero-thunderstorm-fact-scoops">Two</dd>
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
