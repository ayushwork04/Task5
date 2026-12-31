import MaskLine from '../../../motion/MaskLine.jsx'

// Decorative droplets: x %, y %, size in vw.
const DROPLETS = [[36, 10, 1.5], [42, 7, 0.9], [44, 13, 1.7], [48, 5, 1], [52, 9, 1.4], [55, 6, 0.8], [58, 12, 1.2], [70, 15, 1.1], [31, 30, 1.6], [29, 60, 1], [66, 46, 0.9], [60, 72, 1.3], [46, 88, 1.4], [71, 78, 0.8]]

export default function CreamStep() {
  return (
    <article className="step theme-cream" data-motion="splash" data-page-id="home" data-section-id="home-churnhouse-cream">
      <div className="step-scene">
        <img data-editable="home-churnhouse-cream-backdrop" className="scene-backdrop" src="/images/bg-sparkling-water.webp" alt="" loading="lazy" width="1600" height="1000" />
        <div className="splash" data-motion="splash">
          <img data-editable="home-churnhouse-cream-image" src="/images/water-splash.webp" alt="Sparkling water splashing up into a crown" loading="lazy" width="716" height="666" />
        </div>
        {DROPLETS.map(([x, y, size]) => (
          <span key={`${x}-${y}`} className="droplet" data-motion="droplet" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, width: `${size}vw` }} />
        ))}
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-cream-kicker" className="kicker">Step 02 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-cream-title-1">Water,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-cream-title-2">charged cold.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-cream-text" className="step-text">Spring water from one source, chilled to four degrees and charged until the bubbles turn to silk.</p>
      </div>
    </article>
  )
}
