import { Link } from 'react-router-dom'
import BadgeRing from '../../../motion/BadgeRing.jsx'
import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import SkyCanvas from '../../../motion/SkyCanvas.jsx'
export default function MonsoonSlide() {
  return (
    <article className="slide theme-monsoon" data-theme="monsoon" data-page-id="home" data-section-id="home-hero-monsoon">
      <div className="slide-scene">
        <SkyCanvas kind="rain" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-monsoon-word-start" className="slide-word slide-word-start">Mon</span>
          <span data-editable="home-hero-monsoon-word-end" className="slide-word slide-word-end">Soon</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-monsoon-cone" src="/images/cone-monsoon.webp" alt="Pistachio cone topped with mint leaves and a pistachio" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-2.6} y={1.2} size={8.6} depth={1.4} blur={2} turn={60}>
          <img data-editable="home-hero-monsoon-float-01" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={37.6} y={8.7} size={6.5} depth={0.7} blur={0} turn={47}>
          <img data-editable="home-hero-monsoon-float-02" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={55.9} y={13.1} size={5.2} depth={0.6} blur={0} turn={55}>
          <img data-editable="home-hero-monsoon-float-03" src="/images/pistachio-b.webp" alt="" loading="lazy" width="294" height="294" />
        </Floater>
        <Floater x={67.9} y={6.4} size={8.7} depth={1.1} blur={0} turn={-12}>
          <img data-editable="home-hero-monsoon-float-04" src="/images/white-shard.webp" alt="" loading="lazy" width="302" height="302" />
        </Floater>
        <Floater x={83.6} y={14.4} size={4.0} depth={0.6} blur={0} turn={-33}>
          <img data-editable="home-hero-monsoon-float-05" src="/images/pistachio-a.webp" alt="" loading="lazy" width="314" height="314" />
        </Floater>
        <Floater x={94.7} y={17.5} size={4.4} depth={0.7} blur={0} turn={-11}>
          <img data-editable="home-hero-monsoon-float-06" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={67.4} y={37.4} size={8.4} depth={1.3} blur={0} turn={19}>
          <img data-editable="home-hero-monsoon-float-07" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={32.8} y={57.2} size={5.1} depth={0.6} blur={0} turn={-60}>
          <img data-editable="home-hero-monsoon-float-08" src="/images/pistachio-b.webp" alt="" loading="lazy" width="294" height="294" />
        </Floater>
        <Floater x={38.6} y={63.6} size={4.7} depth={0.7} blur={0} turn={51}>
          <img data-editable="home-hero-monsoon-float-09" src="/images/white-shard.webp" alt="" loading="lazy" width="302" height="302" />
        </Floater>
        <Floater x={61.4} y={73.1} size={4.9} depth={0.8} blur={0} turn={52}>
          <img data-editable="home-hero-monsoon-float-10" src="/images/pistachio-a.webp" alt="" loading="lazy" width="314" height="314" />
        </Floater>
        <Floater x={75.1} y={78.6} size={4.4} depth={0.6} blur={0} turn={28}>
          <img data-editable="home-hero-monsoon-float-11" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={47.5} y={86.2} size={6.4} depth={0.9} blur={0} turn={-58}>
          <img data-editable="home-hero-monsoon-float-12" src="/images/pistachio-b.webp" alt="" loading="lazy" width="294" height="294" />
        </Floater>
        <Floater x={-3.4} y={74.4} size={11.2} depth={1.7} blur={3} turn={-52}>
          <img data-editable="home-hero-monsoon-float-13" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={79.5} y={79.5} size={8.2} depth={1.4} blur={1} turn={16}>
          <img data-editable="home-hero-monsoon-float-14" src="/images/white-shard.webp" alt="" loading="lazy" width="302" height="302" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-monsoon-kicker" className="slide-kicker kicker">Forecast 03 / 06 · Monsoon</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-monsoon-title-1">Green</span></MaskLine>
          <MaskLine><span data-editable="home-hero-monsoon-title-2">after rain.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-monsoon-flavour">Matcha &amp; White Chocolate.</strong>{' '}
          <span data-editable="home-hero-monsoon-description">Stone-ground ceremonial matcha, grassy and bright, churned with white chocolate and a pinch of sea salt. Clears the air.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-monsoon-pill-1">Uji matcha</li>
          <li data-editable="home-hero-monsoon-pill-2">White chocolate</li>
          <li data-editable="home-hero-monsoon-pill-3">Mochi</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'monsoon' }} className="pill-button">
          <span data-editable="home-hero-monsoon-cta">Build a monsoon cone</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-monsoon-badge-text">Monsoon warning · Softspin ·</span></BadgeRing>
          <strong data-editable="home-hero-monsoon-badge-value" className="badge-value display">−12°</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-monsoon-fact-high-label" className="kicker">High</dt>
            <dd data-editable="home-hero-monsoon-fact-high">−12°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-monsoon-fact-texture-label" className="kicker">Texture</dt>
            <dd data-editable="home-hero-monsoon-fact-texture">Velvet</dd>
          </div>
          <div>
            <dt data-editable="home-hero-monsoon-fact-scoops-label" className="kicker">Scoops</dt>
            <dd data-editable="home-hero-monsoon-fact-scoops">Two</dd>
          </div>
          <div>
            <dt data-editable="home-hero-monsoon-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-monsoon-fact-pairs">Rain on the window</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
