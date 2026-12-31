import MaskLine from '../../../motion/MaskLine.jsx'

export default function ReadyStep() {
  return (
    <article className="step theme-encore" data-motion="row" data-page-id="home" data-section-id="home-churnhouse-ready">
      <div className="step-scene">
        <img data-editable="home-churnhouse-ready-backdrop" className="scene-backdrop" src="/images/bg-ice-shelf.webp" alt="" loading="lazy" width="1600" height="1000" />
        <div className="encore-row">
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-heatwave" src="/images/bottle-heatwave.webp" alt="Blood orange and chili craft soda bottle" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-golden-hour" src="/images/bottle-golden-hour.webp" alt="Espresso and smoked cola craft soda bottle" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-monsoon" src="/images/bottle-monsoon.webp" alt="Cucumber and yuzu mint botanical soda bottle" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-sunbreak" src="/images/bottle-sunbreak.webp" alt="Pineapple and fiery ginger craft soda bottle" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-thunderstorm" src="/images/bottle-thunderstorm.webp" alt="Wild berry and hibiscus craft soda bottle" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-whiteout" src="/images/bottle-whiteout.webp" alt="Sparkling lychee and coconut water soda bottle" loading="lazy" width="501" height="1224" />
          </div>
        </div>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-ready-kicker" className="kicker">Step 08 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-ready-title-1">Chilled for</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-ready-title-2">any moment.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-ready-text" className="step-text">Six bottled craft sodas. Every one of them a different pour.</p>
      </div>
    </article>
  )
}
