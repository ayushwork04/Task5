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
        <SkyCanvas kind="snow" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-whiteout-word-start" className="slide-word slide-word-start">White</span>
          <span data-editable="home-hero-whiteout-word-end" className="slide-word slide-word-end">Out</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-whiteout-cone" src="/images/cone-whiteout.webp" alt="Vanilla cone topped with toasted marshmallows and a vanilla pod" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-3.9} y={2.2} size={7.4} depth={1.4} blur={2} turn={30}>
          <img data-editable="home-hero-whiteout-float-01" src="/images/mallow-toasted.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={35.0} y={6.3} size={6.9} depth={0.7} blur={0} turn={4}>
          <img data-editable="home-hero-whiteout-float-02" src="/images/coco-flake.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={55.1} y={11.7} size={5.0} depth={0.6} blur={0} turn={-2}>
          <img data-editable="home-hero-whiteout-float-03" src="/images/mallow.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={68.6} y={7.4} size={8.8} depth={1.1} blur={0} turn={-9}>
          <img data-editable="home-hero-whiteout-float-04" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={82.2} y={12.7} size={4.0} depth={0.6} blur={0} turn={-26}>
          <img data-editable="home-hero-whiteout-float-05" src="/images/coco-flake.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={95.1} y={18.9} size={4.4} depth={0.7} blur={0} turn={32}>
          <img data-editable="home-hero-whiteout-float-06" src="/images/mallow-toasted.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={67.3} y={34.8} size={10.1} depth={1.3} blur={0} turn={-52}>
          <img data-editable="home-hero-whiteout-float-07" src="/images/white-curl.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={32.6} y={60.6} size={4.2} depth={0.6} blur={0} turn={-53}>
          <img data-editable="home-hero-whiteout-float-08" src="/images/mallow.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={39.0} y={65.9} size={4.2} depth={0.7} blur={0} turn={23}>
          <img data-editable="home-hero-whiteout-float-09" src="/images/coco-flake.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={62.6} y={72.6} size={5.6} depth={0.8} blur={0} turn={17}>
          <img data-editable="home-hero-whiteout-float-10" src="/images/mallow-toasted.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={73.1} y={82.1} size={4.0} depth={0.6} blur={0} turn={-36}>
          <img data-editable="home-hero-whiteout-float-11" src="/images/coco-flake.webp" alt="" loading="lazy" width="276" height="276" />
        </Floater>
        <Floater x={47.4} y={85.7} size={6.5} depth={0.9} blur={0} turn={14}>
          <img data-editable="home-hero-whiteout-float-12" src="/images/mallow.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={-1.8} y={75.0} size={11.7} depth={1.7} blur={3} turn={52}>
          <img data-editable="home-hero-whiteout-float-13" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={79.8} y={76.4} size={8.3} depth={1.4} blur={1} turn={8}>
          <img data-editable="home-hero-whiteout-float-14" src="/images/mallow-toasted.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-whiteout-kicker" className="slide-kicker kicker">Forecast 06 / 06 · Whiteout</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-whiteout-title-1">Quiet,</span></MaskLine>
          <MaskLine><span data-editable="home-hero-whiteout-title-2">then snow.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-whiteout-flavour">Toasted Coconut &amp; Vanilla.</strong>{' '}
          <span data-editable="home-hero-whiteout-description">Madagascan vanilla bean and coconut cream under a drift of toasted flakes. The calmest thing in the freezer.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-whiteout-pill-1">Vanilla bean</li>
          <li data-editable="home-hero-whiteout-pill-2">Toasted coconut</li>
          <li data-editable="home-hero-whiteout-pill-3">Coconut cream</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'whiteout' }} className="pill-button">
          <span data-editable="home-hero-whiteout-cta">Build a whiteout cone</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-whiteout-badge-text">Whiteout warning · Softspin ·</span></BadgeRing>
          <strong data-editable="home-hero-whiteout-badge-value" className="badge-value display">−13°</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-whiteout-fact-high-label" className="kicker">High</dt>
            <dd data-editable="home-hero-whiteout-fact-high">−13°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-whiteout-fact-texture-label" className="kicker">Texture</dt>
            <dd data-editable="home-hero-whiteout-fact-texture">Snowdrift</dd>
          </div>
          <div>
            <dt data-editable="home-hero-whiteout-fact-scoops-label" className="kicker">Scoops</dt>
            <dd data-editable="home-hero-whiteout-fact-scoops">Two</dd>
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
