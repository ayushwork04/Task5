import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'

export default function PassionfruitStep() {
  return (
    <article className="step theme-peel" data-motion="split" data-page-id="home" data-section-id="home-churnhouse-passionfruit">
      <div className="step-scene">
        <img data-editable="home-churnhouse-passionfruit-backdrop" className="scene-backdrop" src="/images/bg-fruit-grove.webp" alt="" loading="lazy" width="1600" height="1000" />
        <div className="half half-left" data-motion="half">
          <img data-editable="home-churnhouse-passionfruit-half-left" src="/images/passionfruit-half.webp" alt="Passionfruit cut in half" loading="lazy" width="360" height="360" />
        </div>
        <div className="half half-right" data-motion="half">
          <img data-editable="home-churnhouse-passionfruit-half-right" src="/images/passionfruit-half-b.webp" alt="" loading="lazy" width="360" height="360" />
        </div>
        <Floater x={22.9} y={23.6} size={4.4} depth={0.7} blur={0} turn={57}>
          <img data-editable="home-churnhouse-passionfruit-float-01" src="/images/passionfruit-half-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={11.6} y={34.6} size={5.8} depth={0.9} blur={0} turn={56}>
          <img data-editable="home-churnhouse-passionfruit-float-02" src="/images/passionfruit-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={-2.0} y={3.5} size={7.6} depth={1.5} blur={2} turn={44}>
          <img data-editable="home-churnhouse-passionfruit-float-03" src="/images/passionfruit.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={5.9} y={45.3} size={4.2} depth={0.8} blur={0} turn={-7}>
          <img data-editable="home-churnhouse-passionfruit-float-04" src="/images/passionfruit-half-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={29.8} y={15.1} size={4.6} depth={0.8} blur={0} turn={26}>
          <img data-editable="home-churnhouse-passionfruit-float-05" src="/images/passionfruit.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={-0.7} y={70.1} size={10.3} depth={1.6} blur={2} turn={15}>
          <img data-editable="home-churnhouse-passionfruit-float-06" src="/images/passionfruit-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={71.5} y={31.4} size={6.1} depth={1} blur={0} turn={-35}>
          <img data-editable="home-churnhouse-passionfruit-float-07" src="/images/passionfruit-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={53.7} y={65.7} size={6.0} depth={0.9} blur={0} turn={54}>
          <img data-editable="home-churnhouse-passionfruit-float-08" src="/images/passionfruit-half-b.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={69.1} y={72.2} size={4.7} depth={0.8} blur={0} turn={-15}>
          <img data-editable="home-churnhouse-passionfruit-float-09" src="/images/passionfruit.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={88.0} y={21.2} size={5.3} depth={1} blur={0} turn={6}>
          <img data-editable="home-churnhouse-passionfruit-float-10" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={73.0} y={75.6} size={4.6} depth={0.7} blur={0} turn={-33}>
          <img data-editable="home-churnhouse-passionfruit-float-11" src="/images/passionfruit-half.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-passionfruit-kicker" className="kicker">Step 05 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-passionfruit-title-1">Passionfruit,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-passionfruit-title-2">split open.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-passionfruit-text" className="step-text">Halved, scraped and sieved by hand. Only the juice goes in the bottle.</p>
      </div>
    </article>
  )
}
