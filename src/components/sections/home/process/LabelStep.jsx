import MaskLine from '../../../motion/MaskLine.jsx'

export default function LabelStep() {
  return (
    <article className="step theme-label" data-motion="label" data-page-id="home" data-section-id="home-churnhouse-labels">
      <div className="step-scene">
        <img data-editable="home-churnhouse-labels-backdrop" className="scene-backdrop" src="/images/bg-clay-arches.webp" alt="" loading="lazy" width="1760" height="1100" />
        <span className="drop-shadow label-shadow" data-motion="shadow" aria-hidden="true" />
        <img data-editable="home-churnhouse-labels-plain" className="label-bottle label-plain" data-motion="plain" src="/images/bottle-plain.webp" alt="" loading="lazy" width="501" height="1224" />
        {/* The wrapping label is the middle third of this image, so replacing it updates both. */}
        <img data-editable="home-churnhouse-labels-sheet" className="label-sheet" data-motion="sheet" src="/images/label-sheet.webp" alt="Printed sheet of soda labels" loading="lazy" width="1500" height="1500" />
        <canvas className="label-wrap" data-motion="wrap" aria-hidden="true" />
        <img data-editable="home-churnhouse-labels-bottle" className="label-bottle label-finished" data-motion="bottle" src="/images/bottle-monsoon.webp" alt="Yuzu Mint soda bottle with its label on" loading="lazy" width="501" height="1224" />
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-labels-kicker" className="kicker">Step 07 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-labels-title-1">Labels,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-labels-title-2">wrapped by hand.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-labels-text" className="step-text">Printed on plain paper, trimmed to size and smoothed on one by one, so every bottle wears it straight.</p>
      </div>
    </article>
  )
}
