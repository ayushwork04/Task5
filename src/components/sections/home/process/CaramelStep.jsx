import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import Ribbon from '../../../motion/Ribbon.jsx'

export default function CaramelStep() {
  return (
    <article className="step theme-golden-hour" data-motion="ribbon" data-page-id="home" data-section-id="home-churnhouse-caramel">
      <div className="step-scene">
        <img data-editable="home-churnhouse-caramel-backdrop" className="scene-backdrop" src="/images/bg-golden-hour.webp" alt="" loading="lazy" width="1600" height="1000" />
        <Ribbon variant="infinity" className="churn-loop" />
        <Floater x={53.4} y={6.4} size={6.7} depth={0.9} blur={0} turn={-30}>
          <img data-editable="home-churnhouse-caramel-float-01" src="/images/honeycomb.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={24.3} y={18.1} size={3.8} depth={0.6} blur={0} turn={-39}>
          <img data-editable="home-churnhouse-caramel-float-02" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={39.0} y={15.4} size={3.8} depth={0.6} blur={0} turn={21}>
          <img data-editable="home-churnhouse-caramel-float-03" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={10.9} y={35.2} size={4.6} depth={0.8} blur={0} turn={6}>
          <img data-editable="home-churnhouse-caramel-float-04" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={11.5} y={50.8} size={5.5} depth={0.8} blur={0} turn={22}>
          <img data-editable="home-churnhouse-caramel-float-05" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={65.9} y={20.6} size={7.3} depth={1.1} blur={0} turn={9}>
          <img data-editable="home-churnhouse-caramel-float-06" src="/images/honeycomb.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={79.8} y={37.7} size={7.4} depth={1.1} blur={1} turn={60}>
          <img data-editable="home-churnhouse-caramel-float-07" src="/images/honeycomb.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={40.4} y={67.2} size={3.0} depth={0.5} blur={0} turn={-59}>
          <img data-editable="home-churnhouse-caramel-float-08" src="/images/vanilla-pod.webp" alt="" loading="lazy" width="322" height="322" />
        </Floater>
        <Floater x={51.4} y={58.0} size={8.0} depth={1.1} blur={0} turn={28}>
          <img data-editable="home-churnhouse-caramel-float-09" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={74.4} y={58.5} size={8.3} depth={1.3} blur={1} turn={-57}>
          <img data-editable="home-churnhouse-caramel-float-10" src="/images/caramel.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-caramel-kicker" className="kicker">Step 03 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-caramel-title-1">Caramel,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-caramel-title-2">pushed too far.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-caramel-text" className="step-text">We cook the sugar a shade past brave, then stop it with cold water and flaky salt.</p>
      </div>
    </article>
  )
}
