import { Link } from 'react-router-dom'
import Floater from '../../../motion/Floater.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'
import Ticker from '../../../motion/Ticker.jsx'

export default function SunbreakPanel() {
  return (
    <article className="panel theme-sunbreak" data-ink="sunbreak" data-page-id="home" data-section-id="home-gallery-sunbreak">
      <Ticker>
          <span data-editable="home-gallery-sunbreak-ticker-1">Yuzu sorbet</span>
          <span data-editable="home-gallery-sunbreak-ticker-2">−14°C</span>
          <span data-editable="home-gallery-sunbreak-ticker-3">Sunbreak</span>
          <span data-editable="home-gallery-sunbreak-ticker-4">Passionfruit</span>
      </Ticker>
      <p className="panel-words display" aria-hidden="true">
        <span data-editable="home-gallery-sunbreak-word-start" className="slide-word-start">Sun</span>
        <span data-editable="home-gallery-sunbreak-word-end" className="slide-word-end">Break</span>
      </p>
      <div className="panel-cone">
        <Ribbon variant="wrap">
          <img data-editable="home-gallery-sunbreak-cone" src="/images/cone-sunbreak.webp" alt="Mandarin and mango sorbet cone with a mandarin slice" loading="lazy" width="501" height="1224" />
        </Ribbon>
      </div>
      <Floater x={20.2} y={13.6} size={4.8} depth={0.5} blur={0} turn={-25}>
        <img data-editable="home-gallery-sunbreak-float-01" src="/images/mandarin-half.webp" alt="" loading="lazy" width="328" height="328" />
      </Floater>
      <Floater x={2.9} y={28.8} size={6.6} depth={1.3} blur={2} turn={7}>
        <img data-editable="home-gallery-sunbreak-float-02" src="/images/mandarin.webp" alt="" loading="lazy" width="338" height="338" />
      </Floater>
      <Floater x={65.0} y={11.7} size={4.8} depth={0.8} blur={0} turn={4}>
        <img data-editable="home-gallery-sunbreak-float-03" src="/images/mandarin-slice-a.webp" alt="" loading="lazy" width="342" height="342" />
      </Floater>
      <Floater x={79.4} y={13.9} size={4.0} depth={0.6} blur={0} turn={-24}>
        <img data-editable="home-gallery-sunbreak-float-04" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
      </Floater>
      <Floater x={10.4} y={57.7} size={2.9} depth={0.5} blur={0} turn={-21}>
        <img data-editable="home-gallery-sunbreak-float-05" src="/images/mandarin-half-b.webp" alt="" loading="lazy" width="334" height="334" />
      </Floater>
      <Floater x={64.1} y={57.9} size={6.4} depth={1.2} blur={1} turn={50}>
        <img data-editable="home-gallery-sunbreak-float-06" src="/images/mandarin-slice-b.webp" alt="" loading="lazy" width="346" height="346" />
      </Floater>
      <Floater x={62.8} y={70.6} size={4.1} depth={0.7} blur={0} turn={58}>
        <img data-editable="home-gallery-sunbreak-float-07" src="/images/mandarin.webp" alt="" loading="lazy" width="338" height="338" />
      </Floater>
      <Floater x={75.4} y={69.3} size={3.4} depth={0.9} blur={0} turn={50}>
        <img data-editable="home-gallery-sunbreak-float-08" src="/images/mandarin-slice-a.webp" alt="" loading="lazy" width="342" height="342" />
      </Floater>
      <Floater x={45.6} y={86.3} size={3.9} depth={0.8} blur={0} turn={-33}>
        <img data-editable="home-gallery-sunbreak-float-09" src="/images/mandarin-half.webp" alt="" loading="lazy" width="328" height="328" />
      </Floater>
      <Floater x={58.6} y={35.9} size={2.7} depth={0.5} blur={0} turn={23}>
        <img data-editable="home-gallery-sunbreak-float-10" src="/images/mandarin-slice-b.webp" alt="" loading="lazy" width="346" height="346" />
      </Floater>
      <div className="panel-copy">
        <p data-editable="home-gallery-sunbreak-kicker" className="kicker">Front 04 / 06 · Sunbreak</p>
        <p data-editable="home-gallery-sunbreak-high" className="panel-high display">−14°</p>
        <h3 data-editable="home-gallery-sunbreak-name" className="panel-name">Passionfruit &amp; Yuzu Sorbet</h3>
      </div>
      <Link to="/#build" state={{ forecast: 'sunbreak' }} className="pill-button panel-link">
        <span data-editable="home-gallery-sunbreak-cta">Build with this</span>
        <span className="arrow" aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
