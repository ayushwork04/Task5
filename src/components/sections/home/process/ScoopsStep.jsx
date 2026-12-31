import MaskLine from '../../../motion/MaskLine.jsx'

export default function ScoopsStep() {
  return (
    <article className="step theme-scoops" data-motion="drop" data-page-id="home" data-section-id="home-churnhouse-scoops">
      <div className="step-scene">
        <img data-editable="home-churnhouse-scoops-backdrop" className="scene-backdrop" src="/images/bg-taproom-tiles.webp" alt="" loading="lazy" width="1600" height="1000" />
        <div className="drop-row">
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-heatwave" data-motion="scoop" src="/images/cap-heatwave.webp" alt="Blood Fizz bottle cap" loading="lazy" width="434" height="339" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-golden-hour" data-motion="scoop" src="/images/cap-golden-hour.webp" alt="Dark Cola bottle cap" loading="lazy" width="434" height="339" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-monsoon" data-motion="scoop" src="/images/cap-monsoon.webp" alt="Yuzu Mint bottle cap" loading="lazy" width="434" height="339" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-sunbreak" data-motion="scoop" src="/images/cap-sunbreak.webp" alt="Ginger Pine bottle cap" loading="lazy" width="434" height="339" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-thunderstorm" data-motion="scoop" src="/images/cap-thunderstorm.webp" alt="Hibiscus Berry bottle cap" loading="lazy" width="434" height="339" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-whiteout" data-motion="scoop" src="/images/cap-whiteout.webp" alt="Glacier Lychee bottle cap" loading="lazy" width="434" height="339" />
          </div>
        </div>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-scoops-kicker" className="kicker">Step 06 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-scoops-title-1">Capped</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-scoops-title-2">by hand.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-scoops-text" className="step-text">Six flavours, one cap at a time, crimped tight so the fizz stays in until you open it.</p>
      </div>
    </article>
  )
}
