import MaskLine from '../../../motion/MaskLine.jsx'

export default function ReadyStep() {
  return (
    <article className="step theme-encore" data-motion="row" data-page-id="home" data-section-id="home-churnhouse-ready">
      <div className="step-scene">
        <div className="encore-row">
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-heatwave" src="/images/cone-heatwave.webp" alt="Raspberry and dark chocolate cone topped with raspberries" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-golden-hour" src="/images/cone-golden-hour.webp" alt="Brown butter cone topped with hazelnuts and amber brittle" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-monsoon" src="/images/cone-monsoon.webp" alt="Pistachio cone topped with mint leaves and a pistachio" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-sunbreak" src="/images/cone-sunbreak.webp" alt="Mandarin and mango sorbet cone with a mandarin slice" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-thunderstorm" src="/images/cone-thunderstorm.webp" alt="Blueberry cone topped with whole blueberries and violet sugar" loading="lazy" width="501" height="1224" />
          </div>
          <div className="encore-cone" data-motion="cone">
            <img data-editable="home-churnhouse-ready-image-whiteout" src="/images/cone-whiteout.webp" alt="Vanilla cone topped with toasted marshmallows and a vanilla pod" loading="lazy" width="501" height="1224" />
          </div>
        </div>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-ready-kicker" className="kicker">Step 08 / 08 · The churnhouse</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-ready-title-1">Ready for</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-ready-title-2">any weather.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-ready-text" className="step-text">Six finished cones. Every one of them a different sky.</p>
      </div>
    </article>
  )
}
