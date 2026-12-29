import MaskLine from '../../../motion/MaskLine.jsx'

export default function ScoopsStep() {
  return (
    <article className="step theme-scoops" data-motion="drop" data-page-id="home" data-section-id="home-churnhouse-scoops">
      <div className="step-scene">
        <div className="drop-row">
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-heatwave" data-motion="scoop" src="/images/scoop-heatwave.webp" alt="Heatwave scoop" loading="lazy" width="432" height="379" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-golden-hour" data-motion="scoop" src="/images/scoop-golden-hour.webp" alt="Golden Hour scoop" loading="lazy" width="448" height="376" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-monsoon" data-motion="scoop" src="/images/scoop-monsoon.webp" alt="Monsoon scoop" loading="lazy" width="436" height="374" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-sunbreak" data-motion="scoop" src="/images/scoop-sunbreak.webp" alt="Sunbreak scoop" loading="lazy" width="468" height="376" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-thunderstorm" data-motion="scoop" src="/images/scoop-thunderstorm.webp" alt="Thunderstorm scoop" loading="lazy" width="434" height="368" />
          </div>
          <div className="drop">
            <span className="drop-shadow" data-motion="shadow" aria-hidden="true" />
            <img data-editable="home-churnhouse-scoops-image-whiteout" data-motion="scoop" src="/images/scoop-whiteout.webp" alt="Whiteout scoop" loading="lazy" width="442" height="382" />
          </div>
        </div>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-scoops-kicker" className="kicker">Step 06 / 08 · The churnhouse</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-scoops-title-1">Scooped</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-scoops-title-2">by hand.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-scoops-text" className="step-text">Six flavours, one scoop at a time, rolled into a curl you only get from a wrist.</p>
      </div>
    </article>
  )
}
