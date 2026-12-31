import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'
import PowderBurst from '../../../motion/PowderBurst.jsx'

export default function MatchaStep() {
  return (
    <article className="step theme-powder" data-motion="powder" data-page-id="home" data-section-id="home-churnhouse-matcha">
      <div className="step-scene">
        <img data-editable="home-churnhouse-matcha-backdrop" className="scene-backdrop" src="/images/bg-tea-terraces.webp" alt="" loading="lazy" width="1600" height="1000" />
        <PowderBurst />
        <Floater x={79.8} y={16.0} size={9.9} depth={1.4} blur={1} turn={1}>
          <img data-editable="home-churnhouse-matcha-float-01" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={47.5} y={12.5} size={2.8} depth={0.5} blur={0} turn={24}>
          <img data-editable="home-churnhouse-matcha-float-02" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={40.0} y={23.0} size={4.2} depth={0.6} blur={0} turn={47}>
          <img data-editable="home-churnhouse-matcha-float-03" src="/images/ice-cube.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={19.8} y={43.9} size={5.2} depth={0.8} blur={0} turn={60}>
          <img data-editable="home-churnhouse-matcha-float-04" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={35.2} y={27.2} size={3.3} depth={0.5} blur={0} turn={26}>
          <img data-editable="home-churnhouse-matcha-float-05" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={69.5} y={32.8} size={6.6} depth={1} blur={0} turn={16}>
          <img data-editable="home-churnhouse-matcha-float-06" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={75.7} y={26.7} size={4.3} depth={0.7} blur={0} turn={-6}>
          <img data-editable="home-churnhouse-matcha-float-07" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={70.8} y={60.3} size={7.0} depth={1} blur={0} turn={-47}>
          <img data-editable="home-churnhouse-matcha-float-08" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={58.3} y={53.8} size={2.9} depth={0.5} blur={0} turn={-18}>
          <img data-editable="home-churnhouse-matcha-float-09" src="/images/ice-cube.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={93.8} y={22.0} size={5.4} depth={1.2} blur={1} turn={57}>
          <img data-editable="home-churnhouse-matcha-float-10" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-matcha-kicker" className="kicker">Step 04 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-matcha-title-1">Matcha,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-matcha-title-2">whisked twice.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-matcha-text" className="step-text">Stone-ground leaf, whisked once to wake it up and once more to make it sing.</p>
      </div>
    </article>
  )
}
