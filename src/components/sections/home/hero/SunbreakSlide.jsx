import { Link } from 'react-router-dom'
import BadgeRing from '../../../motion/BadgeRing.jsx'
import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import SkyCanvas from '../../../motion/SkyCanvas.jsx'
export default function SunbreakSlide() {
  return (
    <article className="slide theme-sunbreak" data-theme="sunbreak" data-page-id="home" data-section-id="home-hero-sunbreak">
      <div className="slide-scene">
        <SkyCanvas kind="glow" />
        <div className="sky-rays" aria-hidden="true" />
        <p className="slide-words display" aria-hidden="true">
          <span data-editable="home-hero-sunbreak-word-start" className="slide-word slide-word-start">Sun</span>
          <span data-editable="home-hero-sunbreak-word-end" className="slide-word slide-word-end">Break</span>
        </p>
        <div className="slide-cone">
          <Ribbon variant="wrap">
            <img data-editable="home-hero-sunbreak-cone" src="/images/cone-sunbreak.webp" alt="Mandarin and mango sorbet cone with a mandarin slice" loading="lazy" width="501" height="1224" />
          </Ribbon>
        </div>
        <Floater x={-2.1} y={1.5} size={8.1} depth={1.4} blur={2} turn={-27}>
          <img data-editable="home-hero-sunbreak-float-01" src="/images/mandarin-half.webp" alt="" loading="lazy" width="328" height="328" />
        </Floater>
        <Floater x={35.0} y={6.3} size={6.6} depth={0.7} blur={0} turn={37}>
          <img data-editable="home-hero-sunbreak-float-02" src="/images/mandarin.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={56.8} y={10.1} size={4.5} depth={0.6} blur={0} turn={2}>
          <img data-editable="home-hero-sunbreak-float-03" src="/images/mandarin-slice-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={70.0} y={8.1} size={7.9} depth={1.1} blur={0} turn={8}>
          <img data-editable="home-hero-sunbreak-float-04" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={83.6} y={12.1} size={4.5} depth={0.6} blur={0} turn={29}>
          <img data-editable="home-hero-sunbreak-float-05" src="/images/mandarin-half-b.webp" alt="" loading="lazy" width="334" height="334" />
        </Floater>
        <Floater x={96.0} y={17.9} size={4.3} depth={0.7} blur={0} turn={27}>
          <img data-editable="home-hero-sunbreak-float-06" src="/images/mandarin-slice-b.webp" alt="" loading="lazy" width="346" height="346" />
        </Floater>
        <Floater x={67.2} y={35.6} size={10.1} depth={1.3} blur={0} turn={-14}>
          <img data-editable="home-hero-sunbreak-float-07" src="/images/mandarin.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={34.0} y={60.5} size={4.6} depth={0.6} blur={0} turn={-48}>
          <img data-editable="home-hero-sunbreak-float-08" src="/images/mandarin-slice-a.webp" alt="" loading="lazy" width="342" height="342" />
        </Floater>
        <Floater x={40.3} y={66.0} size={4.5} depth={0.7} blur={0} turn={-48}>
          <img data-editable="home-hero-sunbreak-float-09" src="/images/mandarin-half.webp" alt="" loading="lazy" width="328" height="328" />
        </Floater>
        <Floater x={63.9} y={74.4} size={4.9} depth={0.8} blur={0} turn={23}>
          <img data-editable="home-hero-sunbreak-float-10" src="/images/mandarin-slice-b.webp" alt="" loading="lazy" width="346" height="346" />
        </Floater>
        <Floater x={75.8} y={79.9} size={4.3} depth={0.6} blur={0} turn={-36}>
          <img data-editable="home-hero-sunbreak-float-11" src="/images/mandarin-half-b.webp" alt="" loading="lazy" width="334" height="334" />
        </Floater>
        <Floater x={48.5} y={84.7} size={6.8} depth={0.9} blur={0} turn={43}>
          <img data-editable="home-hero-sunbreak-float-12" src="/images/mandarin.webp" alt="" loading="lazy" width="338" height="338" />
        </Floater>
        <Floater x={-3.0} y={78.0} size={12.5} depth={1.7} blur={3} turn={-29}>
          <img data-editable="home-hero-sunbreak-float-13" src="/images/mandarin-slice-b.webp" alt="" loading="lazy" width="346" height="346" />
        </Floater>
        <Floater x={80.3} y={77.1} size={8.2} depth={1.4} blur={1} turn={-49}>
          <img data-editable="home-hero-sunbreak-float-14" src="/images/mandarin-half.webp" alt="" loading="lazy" width="328" height="328" />
        </Floater>
      </div>

      <div className="slide-copy">
        <p data-editable="home-hero-sunbreak-kicker" className="slide-kicker kicker">Forecast 04 / 06 · Sunbreak</p>
        <h2 className="slide-title display">
          <MaskLine><span data-editable="home-hero-sunbreak-title-1">Clouds</span></MaskLine>
          <MaskLine><span data-editable="home-hero-sunbreak-title-2">part here.</span></MaskLine>
        </h2>
        <p className="slide-text">
          <strong data-editable="home-hero-sunbreak-flavour">Passionfruit &amp; Yuzu Sorbet.</strong>{' '}
          <span data-editable="home-hero-sunbreak-description">A dairy-free sorbet that tastes like the first sun after a grey week: passionfruit pulp, yuzu zest and nothing heavy at all.</span>
        </p>
        <ul className="slide-pills">
          <li data-editable="home-hero-sunbreak-pill-1">Passionfruit</li>
          <li data-editable="home-hero-sunbreak-pill-2">Yuzu</li>
          <li data-editable="home-hero-sunbreak-pill-3">Dairy-free</li>
        </ul>
        <Link to="/#build" state={{ forecast: 'sunbreak' }} className="pill-button">
          <span data-editable="home-hero-sunbreak-cta">Build a sunbreak cone</span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="slide-side">
        <div className="badge">
          <BadgeRing><span data-editable="home-hero-sunbreak-badge-text">Sunbreak warning · Softspin ·</span></BadgeRing>
          <strong data-editable="home-hero-sunbreak-badge-value" className="badge-value display">−14°</strong>
        </div>
        <dl className="slide-facts">
          <div>
            <dt data-editable="home-hero-sunbreak-fact-high-label" className="kicker">High</dt>
            <dd data-editable="home-hero-sunbreak-fact-high">−14°C</dd>
          </div>
          <div>
            <dt data-editable="home-hero-sunbreak-fact-texture-label" className="kicker">Texture</dt>
            <dd data-editable="home-hero-sunbreak-fact-texture">Icy-bright</dd>
          </div>
          <div>
            <dt data-editable="home-hero-sunbreak-fact-scoops-label" className="kicker">Scoops</dt>
            <dd data-editable="home-hero-sunbreak-fact-scoops">Two</dd>
          </div>
          <div>
            <dt data-editable="home-hero-sunbreak-fact-pairs-label" className="kicker">Pairs with</dt>
            <dd data-editable="home-hero-sunbreak-fact-pairs">Sunglasses</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
