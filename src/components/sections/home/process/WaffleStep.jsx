import MaskLine from '../../../motion/MaskLine.jsx'

export default function WaffleStep() {
  return (
    <article className="step theme-waffle" data-motion="waffle" data-page-id="home" data-section-id="home-churnhouse-waffles">
      <div className="step-scene">
        <span className="drop-shadow waffle-shadow" data-motion="shadow" aria-hidden="true" />
        {/* The rolling wedge reads its texture from this image, so replacing it updates both. */}
        <img data-editable="home-churnhouse-waffles-disc" className="waffle-disc" data-motion="disc" src="/images/waffle-disc.webp" alt="Round waffle, fresh off the iron" loading="lazy" width="900" height="901" />
        <canvas className="waffle-roll" data-motion="roll" aria-hidden="true" />
        <img data-editable="home-churnhouse-waffles-cone" className="waffle-cone" data-motion="cone" src="/images/waffle-cone.webp" alt="Rolled waffle cone" loading="lazy" width="480" height="809" />
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-waffles-kicker" className="kicker">Step 07 / 08 · The churnhouse</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-waffles-title-1">Waffles,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-waffles-title-2">rolled warm.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-waffles-text" className="step-text">Pressed on a cast-iron grid and rolled while still warm, so every cone has a real seam.</p>
      </div>
    </article>
  )
}
